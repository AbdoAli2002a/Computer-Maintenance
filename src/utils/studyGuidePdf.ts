import { jsPDF } from 'jspdf';
import {
  MOTHERBOARD_PARTS,
  REAR_IO_PORTS,
  getSubsystemMeta,
} from '../data/motherboardData';
import { GLOSSARY_TERMS } from '../data/learningData';
import { GlossaryTerm, MotherboardPart, RearIOPort } from '../types/hardware';

export interface StudyGuideExportOptions {
  includeMotherboard: boolean;
  motherboardScope: 'all' | 'studied';
  motherboardDetail: 'summary' | 'detailed';
  includeRearIO: boolean;
  includeGlossary: boolean;
  glossaryCategory: string; // 'الكل' or specific category
  studiedIds: string[];
  onProgress?: (percent: number, stage: string) => void;
}

const PAGE_W = 1400;
const PAGE_H = 1980; // Exact A4 aspect ratio (210 x 297)
const MARGIN_X = 76;
const CONTENT_W = PAGE_W - MARGIN_X * 2; // 1248
const RIGHT_X = PAGE_W - MARGIN_X; // 1324 (RTL start)
const LEFT_X = MARGIN_X; // 76 (RTL end)
const TOP_CONTENT_Y = 128;
const BOTTOM_LIMIT_Y = PAGE_H - 104; // 1876

const FONT_AR = '"IBM Plex Sans Arabic", system-ui, -apple-system, "Segoe UI", sans-serif';
const FONT_MONO = '"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace';

interface PageRecord {
  canvas: HTMLCanvasElement;
  ctx: CanvasRenderingContext2D;
  sectionLabel: string;
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + w - radius, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + radius);
  ctx.lineTo(x + w, y + h - radius);
  ctx.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
  ctx.lineTo(x + radius, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
}

function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
  font: string,
  dir: 'rtl' | 'ltr' = 'rtl'
): string[] {
  ctx.save();
  ctx.font = font;
  ctx.direction = dir;

  const paragraphs = text.split('\n');
  const lines: string[] = [];

  for (const para of paragraphs) {
    const trimmed = para.trim();
    if (!trimmed) {
      lines.push('');
      continue;
    }
    const words = trimmed.split(/\s+/);
    let current = '';

    for (const word of words) {
      const candidate = current ? `${current} ${word}` : word;
      if (ctx.measureText(candidate).width <= maxWidth) {
        current = candidate;
      } else {
        if (current) {
          lines.push(current);
          current = word;
        } else {
          // Single very long token fallback
          let chunk = '';
          for (const ch of word) {
            if (ctx.measureText(chunk + ch).width <= maxWidth) {
              chunk += ch;
            } else {
              if (chunk) lines.push(chunk);
              chunk = ch;
            }
          }
          current = chunk;
        }
      }
    }
    if (current) lines.push(current);
  }

  ctx.restore();
  return lines;
}

function drawWrappedLines(
  ctx: CanvasRenderingContext2D,
  lines: string[],
  x: number,
  startY: number,
  lineHeight: number,
  font: string,
  color: string,
  dir: 'rtl' | 'ltr' = 'rtl',
  align: CanvasTextAlign = 'right'
): number {
  ctx.save();
  ctx.font = font;
  ctx.fillStyle = color;
  ctx.direction = dir;
  ctx.textAlign = align;
  ctx.textBaseline = 'top';

  let y = startY;
  for (const line of lines) {
    if (line) {
      ctx.fillText(line, x, y);
    }
    y += lineHeight;
  }
  ctx.restore();
  return y;
}

function measureBadgeWidth(
  ctx: CanvasRenderingContext2D,
  text: string,
  font: string,
  padX: number
): number {
  ctx.save();
  ctx.font = font;
  const w = ctx.measureText(text).width;
  ctx.restore();
  return Math.ceil(w + padX * 2);
}

function drawPill(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  h: number,
  padX: number,
  font: string,
  bgColor: string,
  textColor: string,
  borderColor?: string,
  dir: 'rtl' | 'ltr' = 'rtl'
): number {
  ctx.save();
  ctx.font = font;
  ctx.direction = dir;
  const w = Math.ceil(ctx.measureText(text).width + padX * 2);
  drawRoundedRect(ctx, x, y, w, h, 8);
  ctx.fillStyle = bgColor;
  ctx.fill();
  if (borderColor) {
    ctx.strokeStyle = borderColor;
    ctx.lineWidth = 1.5;
    ctx.stroke();
  }
  ctx.fillStyle = textColor;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, x + w / 2, y + h / 2 + 1);
  ctx.restore();
  return w;
}

async function ensureFontsReady(): Promise<void> {
  if (typeof document === 'undefined' || !('fonts' in document)) return;
  try {
    await Promise.race([
      Promise.all([
        document.fonts.ready,
        document.fonts.load(`400 22px ${FONT_AR}`),
        document.fonts.load(`700 26px ${FONT_AR}`),
        document.fonts.load(`600 18px ${FONT_MONO}`),
      ]),
      new Promise<void>((resolve) => setTimeout(resolve, 1800)),
    ]);
  } catch {
    // Proceed cleanly with fallback fonts
  }
}

function createPage(sectionLabel: string): PageRecord {
  const canvas = document.createElement('canvas');
  canvas.width = PAGE_W;
  canvas.height = PAGE_H;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('تعذر تهيئة سياق الرسم لإنشاء ملف PDF.');
  }

  // Crisp paper background
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(0, 0, PAGE_W, PAGE_H);

  // Top subtle accent strip
  ctx.fillStyle = '#0D1814';
  ctx.fillRect(0, 0, PAGE_W, 8);
  ctx.fillStyle = '#C6923A';
  ctx.fillRect(PAGE_W - 280, 0, 280, 8);

  // Running Header
  ctx.save();
  ctx.font = `700 18px ${FONT_AR}`;
  ctx.fillStyle = '#0D1814';
  ctx.direction = 'rtl';
  ctx.textAlign = 'right';
  ctx.textBaseline = 'middle';
  ctx.fillText('صيانة الحاسب — دليل المذاكرة الهندسي', RIGHT_X, 60);

  ctx.font = `600 15px ${FONT_MONO}`;
  ctx.fillStyle = '#8C5E14';
  ctx.direction = 'ltr';
  ctx.textAlign = 'left';
  ctx.fillText(sectionLabel, LEFT_X, 60);

  ctx.strokeStyle = '#E2E6EC';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(LEFT_X, 92);
  ctx.lineTo(RIGHT_X, 92);
  ctx.stroke();
  ctx.restore();

  return { canvas, ctx, sectionLabel };
}

function stampFooter(page: PageRecord, pageNum: number, totalPages: number) {
  const { ctx } = page;
  ctx.save();
  const footerLineY = PAGE_H - 76;
  ctx.strokeStyle = '#E2E6EC';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(LEFT_X, footerLineY);
  ctx.lineTo(RIGHT_X, footerLineY);
  ctx.stroke();

  ctx.font = `500 16px ${FONT_AR}`;
  ctx.fillStyle = '#475569';
  ctx.direction = 'rtl';
  ctx.textAlign = 'right';
  ctx.textBaseline = 'middle';
  ctx.fillText(`صفحة ${pageNum} من ${totalPages}`, RIGHT_X, PAGE_H - 44);

  ctx.font = `500 14px ${FONT_MONO}`;
  ctx.fillStyle = '#64748B';
  ctx.direction = 'ltr';
  ctx.textAlign = 'left';
  ctx.fillText('ATLAS AL-ATAD // HARDWARE REFERENCE STUDY GUIDE', LEFT_X, PAGE_H - 44);
  ctx.restore();
}

export async function generateStudyGuidePdf(
  options: StudyGuideExportOptions
): Promise<{ filename: string; pageCount: number; itemCount: number }> {
  const { onProgress } = options;
  onProgress?.(6, 'جارٍ تحميل الخطوط العربية والهندسية...');
  await ensureFontsReady();

  const selectedParts: MotherboardPart[] = options.includeMotherboard
    ? options.motherboardScope === 'studied'
      ? MOTHERBOARD_PARTS.filter((p) => options.studiedIds.includes(p.id))
      : MOTHERBOARD_PARTS
    : [];

  const selectedRearPorts: RearIOPort[] = options.includeRearIO ? REAR_IO_PORTS : [];

  const selectedGlossary: GlossaryTerm[] = options.includeGlossary
    ? options.glossaryCategory === 'الكل'
      ? GLOSSARY_TERMS
      : GLOSSARY_TERMS.filter((t) => t.category === options.glossaryCategory)
    : [];

  const pages: PageRecord[] = [];
  let currentPage = createPage('STUDY GUIDE // OVERVIEW');
  pages.push(currentPage);
  let cursorY = TOP_CONTENT_Y;

  const ensureSpace = (neededHeight: number, nextSectionLabel: string) => {
    if (cursorY + neededHeight > BOTTOM_LIMIT_Y) {
      currentPage = createPage(nextSectionLabel);
      pages.push(currentPage);
      cursorY = TOP_CONTENT_Y;
    }
  };

  // =========================================================================
  // COVER BANNER (Page 1 Top)
  // =========================================================================
  onProgress?.(14, 'إنشاء غلاف الدليل الدراسي...');
  {
    const ctx = currentPage.ctx;
    const bannerH = 290;
    drawRoundedRect(ctx, LEFT_X, cursorY, CONTENT_W, bannerH, 20);
    ctx.fillStyle = '#0D1814';
    ctx.fill();
    ctx.strokeStyle = '#28463B';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Gold vertical bar on RTL start edge (right)
    drawRoundedRect(ctx, RIGHT_X - 10, cursorY + 24, 10, bannerH - 48, 5);
    ctx.fillStyle = '#C6923A';
    ctx.fill();

    // Eyebrow
    ctx.save();
    ctx.font = `600 16px ${FONT_MONO}`;
    ctx.fillStyle = '#22D395';
    ctx.direction = 'ltr';
    ctx.textAlign = 'right';
    ctx.textBaseline = 'top';
    ctx.fillText('COMPUTER MAINTENANCE // PRINTABLE STUDY GUIDE', RIGHT_X - 36, cursorY + 28);

    // Main Title
    ctx.font = `700 38px ${FONT_AR}`;
    ctx.fillStyle = '#FFFFFF';
    ctx.direction = 'rtl';
    ctx.textAlign = 'right';
    ctx.fillText('صيانة الحاسب — الدليل الدراسي المختصر', RIGHT_X - 36, cursorY + 60);

    // Subtitle
    ctx.font = `400 20px ${FONT_AR}`;
    ctx.fillStyle = '#CBD5E1';
    ctx.fillText(
      'ملخص هندسي منسّق لمكونات اللوحة الأم والمنافذ الخلفية وقاموس المصطلحات التقنية',
      RIGHT_X - 36,
      cursorY + 118
    );

    // Date on left
    const dateStr = new Date().toLocaleDateString('ar-EG', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
    ctx.font = `500 16px ${FONT_AR}`;
    ctx.fillStyle = '#E2B35B';
    ctx.textAlign = 'left';
    ctx.fillText(`تاريخ الإصدار: ${dateStr}`, LEFT_X + 32, cursorY + 32);
    ctx.restore();

    // Stat boxes at bottom of cover banner
    const boxY = cursorY + 178;
    const boxH = 84;
    const gap = 18;
    const boxW = (CONTENT_W - 72 - gap * 2) / 3;
    const stats = [
      {
        num: `${selectedParts.length}`,
        label: 'مكوّن لوحة أم',
        accent: '#E2B35B',
      },
      {
        num: `${selectedRearPorts.length}`,
        label: 'منفذ خلفي I/O',
        accent: '#60A5FA',
      },
      {
        num: `${selectedGlossary.length}`,
        label: 'مصطلح تقني',
        accent: '#22D395',
      },
    ];

    stats.forEach((st, idx) => {
      const bx = RIGHT_X - 36 - (idx + 1) * boxW - idx * gap;
      drawRoundedRect(ctx, bx, boxY, boxW, boxH, 12);
      ctx.fillStyle = '#13241E';
      ctx.fill();
      ctx.strokeStyle = '#244035';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      ctx.save();
      ctx.font = `700 30px ${FONT_MONO}`;
      ctx.fillStyle = st.accent;
      ctx.direction = 'ltr';
      ctx.textAlign = 'right';
      ctx.textBaseline = 'top';
      ctx.fillText(st.num, bx + boxW - 20, boxY + 14);

      ctx.font = `600 17px ${FONT_AR}`;
      ctx.fillStyle = '#E2E8F0';
      ctx.direction = 'rtl';
      ctx.textAlign = 'right';
      ctx.fillText(st.label, bx + boxW - 20, boxY + 50);
      ctx.restore();
    });

    cursorY += bannerH + 34;
  }

  // Helper to draw a Section Banner
  const drawSectionHeading = (
    code: string,
    titleAr: string,
    subtitleAr: string,
    accentHex: string,
    sectionLabel: string
  ) => {
    ensureSpace(120, sectionLabel);
    currentPage.sectionLabel = sectionLabel;
    const ctx = currentPage.ctx;

    drawRoundedRect(ctx, LEFT_X, cursorY, CONTENT_W, 88, 14);
    ctx.fillStyle = '#F8FAFC';
    ctx.fill();
    ctx.strokeStyle = '#E2E6EC';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Accent pill on right
    drawRoundedRect(ctx, RIGHT_X - 8, cursorY + 14, 8, 60, 4);
    ctx.fillStyle = accentHex;
    ctx.fill();

    ctx.save();
    ctx.font = `700 14px ${FONT_MONO}`;
    ctx.fillStyle = accentHex;
    ctx.direction = 'ltr';
    ctx.textAlign = 'right';
    ctx.textBaseline = 'top';
    ctx.fillText(code, RIGHT_X - 28, cursorY + 16);

    ctx.font = `700 25px ${FONT_AR}`;
    ctx.fillStyle = '#0F172A';
    ctx.direction = 'rtl';
    ctx.textAlign = 'right';
    ctx.fillText(titleAr, RIGHT_X - 28, cursorY + 42);

    ctx.font = `500 16px ${FONT_AR}`;
    ctx.fillStyle = '#64748B';
    ctx.textAlign = 'left';
    ctx.fillText(subtitleAr, LEFT_X + 24, cursorY + 34);
    ctx.restore();

    cursorY += 108;
  };

  // =========================================================================
  // SECTION 1: MOTHERBOARD COMPONENT SUMMARY
  // =========================================================================
  if (selectedParts.length > 0) {
    const moboSectionLabel = 'SECTION 01 // MOTHERBOARD SUMMARY';
    drawSectionHeading(
      moboSectionLabel,
      'أولاً: ملخص مكونات اللوحة الأم (ATX Architecture)',
      `${selectedParts.length} مكوّن رئيسي`,
      '#C6923A',
      moboSectionLabel
    );

    const isDetailed = options.motherboardDetail === 'detailed';

    for (let i = 0; i < selectedParts.length; i++) {
      const part = selectedParts[i];
      const meta = getSubsystemMeta(part.subsystem);
      const isStudied = options.studiedIds.includes(part.id);

      if (i % 2 === 0) {
        const pct = 20 + Math.round((i / Math.max(selectedParts.length, 1)) * 38);
        onProgress?.(pct, `تنسيق مكونات اللوحة الأم (${i + 1}/${selectedParts.length})...`);
        await new Promise((r) => setTimeout(r, 0));
      }

      // Pre-measure card height accurately
      const measureCtx = currentPage.ctx;
      const innerW = CONTENT_W - 64; // 32px pad each side
      const summaryLines = wrapText(measureCtx, part.summary, innerW, `400 18.5px ${FONT_AR}`, 'rtl');

      const fnWrappedList = isDetailed
        ? part.keyFunctions.slice(0, 3).map((fn) =>
            wrapText(measureCtx, fn, innerW - 28, `400 17px ${FONT_AR}`, 'rtl')
          )
        : [];
      const tipLines =
        isDetailed && part.proTip
          ? wrapText(measureCtx, `نصيحة هندسية: ${part.proTip}`, innerW - 36, `500 16.5px ${FONT_AR}`, 'rtl')
          : [];

      let cardH = 22; // top padding
      cardH += 44; // header row (number + title + tag)
      cardH += 26; // English subtitle row
      cardH += 14; // divider gap
      cardH += summaryLines.length * 29;

      if (isDetailed) {
        if (fnWrappedList.length > 0) {
          cardH += 14 + 26; // section label
          for (const lines of fnWrappedList) {
            cardH += lines.length * 25 + 4;
          }
        }
        if (part.specs.length > 0) {
          cardH += 14;
          const specRows = Math.ceil(Math.min(part.specs.length, 4) / 2);
          cardH += specRows * 46 + 8;
        }
        if (tipLines.length > 0) {
          cardH += 12 + tipLines.length * 25 + 22;
        }
      } else if (part.specs.length > 0) {
        // Compact specs strip even in summary mode (top 2 specs)
        cardH += 14 + 46;
      }

      cardH += 20; // bottom padding

      ensureSpace(cardH + 18, moboSectionLabel);

      const ctx = currentPage.ctx;
      const cardX = LEFT_X;
      const cardY = cursorY;

      // Card container
      drawRoundedRect(ctx, cardX, cardY, CONTENT_W, cardH, 16);
      ctx.fillStyle = '#FFFFFF';
      ctx.fill();
      ctx.strokeStyle = '#DCE2EA';
      ctx.lineWidth = 1.8;
      ctx.stroke();

      // Right colored subsystem bar
      drawRoundedRect(ctx, RIGHT_X - 7, cardY + 14, 7, cardH - 28, 4);
      ctx.fillStyle = meta.color;
      ctx.fill();

      let y = cardY + 22;

      // Header row: [Number Badge] [Arabic Name] ... [Studied badge] [Subsystem Pill] [shortTag]
      const numBoxSize = 38;
      drawRoundedRect(ctx, RIGHT_X - 28 - numBoxSize, y, numBoxSize, numBoxSize, 10);
      ctx.fillStyle = meta.color;
      ctx.fill();
      ctx.save();
      ctx.font = `700 18px ${FONT_MONO}`;
      ctx.fillStyle = '#FFFFFF';
      ctx.direction = 'ltr';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(part.number, RIGHT_X - 28 - numBoxSize / 2, y + numBoxSize / 2 + 1);
      ctx.restore();

      // Arabic Name
      ctx.save();
      ctx.font = `700 23px ${FONT_AR}`;
      ctx.fillStyle = '#0F172A';
      ctx.direction = 'rtl';
      ctx.textAlign = 'right';
      ctx.textBaseline = 'middle';
      ctx.fillText(part.nameAr, RIGHT_X - 28 - numBoxSize - 14, y + 19);
      ctx.restore();

      // Left-side badges in header row
      let leftCursor = LEFT_X + 26;
      const tagW = drawPill(
        ctx,
        part.shortTag,
        leftCursor,
        y + 3,
        32,
        12,
        `600 14px ${FONT_MONO}`,
        '#0D1814',
        '#E2B35B',
        undefined,
        'ltr'
      );
      leftCursor += tagW + 8;

      const subW = drawPill(
        ctx,
        meta.shortLabel,
        leftCursor,
        y + 3,
        32,
        12,
        `600 14px ${FONT_AR}`,
        meta.badgeBg,
        meta.badgeText,
        meta.borderColor,
        'rtl'
      );
      leftCursor += subW + 8;

      if (isStudied) {
        drawPill(
          ctx,
          'تمت دراسته ✓',
          leftCursor,
          y + 3,
          32,
          10,
          `600 13.5px ${FONT_AR}`,
          '#ECFDF5',
          '#065F46',
          '#A7F3D0',
          'rtl'
        );
      }

      y += 44;

      // English technical name
      ctx.save();
      ctx.font = `500 15.5px ${FONT_MONO}`;
      ctx.fillStyle = '#64748B';
      ctx.direction = 'ltr';
      ctx.textAlign = 'right';
      ctx.textBaseline = 'top';
      ctx.fillText(part.nameEn, RIGHT_X - 28 - numBoxSize - 14, y);
      ctx.restore();
      y += 26;

      // Subtle divider
      ctx.strokeStyle = '#F1F5F9';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(LEFT_X + 26, y);
      ctx.lineTo(RIGHT_X - 28, y);
      ctx.stroke();
      y += 14;

      // Summary paragraph
      y = drawWrappedLines(
        ctx,
        summaryLines,
        RIGHT_X - 28,
        y,
        29,
        `400 18.5px ${FONT_AR}`,
        '#1E293B',
        'rtl',
        'right'
      );

      if (isDetailed) {
        if (fnWrappedList.length > 0) {
          y += 14;
          ctx.save();
          ctx.font = `700 16.5px ${FONT_AR}`;
          ctx.fillStyle = '#0F172A';
          ctx.direction = 'rtl';
          ctx.textAlign = 'right';
          ctx.textBaseline = 'top';
          ctx.fillText('الوظائف الرئيسية:', RIGHT_X - 28, y);
          ctx.restore();
          y += 26;

          for (const fnLines of fnWrappedList) {
            // Bullet dot
            ctx.beginPath();
            ctx.arc(RIGHT_X - 36, y + 12, 4, 0, Math.PI * 2);
            ctx.fillStyle = meta.color;
            ctx.fill();

            y = drawWrappedLines(
              ctx,
              fnLines,
              RIGHT_X - 50,
              y,
              25,
              `400 17px ${FONT_AR}`,
              '#334155',
              'rtl',
              'right'
            );
            y += 4;
          }
        }

        const displaySpecs = part.specs.slice(0, 4);
        if (displaySpecs.length > 0) {
          y += 14;
          const colGap = 14;
          const colW = (innerW - colGap) / 2;
          displaySpecs.forEach((sp, sIdx) => {
            const col = sIdx % 2; // 0 = right, 1 = left
            const row = Math.floor(sIdx / 2);
            const sx = col === 0 ? RIGHT_X - 28 - colW : RIGHT_X - 28 - colW * 2 - colGap;
            const sy = y + row * 46;

            drawRoundedRect(ctx, sx, sy, colW, 38, 8);
            ctx.fillStyle = '#F8FAFC';
            ctx.fill();
            ctx.strokeStyle = '#E2E6EC';
            ctx.lineWidth = 1;
            ctx.stroke();

            ctx.save();
            ctx.font = `600 15px ${FONT_AR}`;
            ctx.fillStyle = '#475569';
            ctx.direction = 'rtl';
            ctx.textAlign = 'right';
            ctx.textBaseline = 'middle';
            ctx.fillText(sp.label, sx + colW - 14, sy + 19);

            ctx.font = sp.isMono ? `600 14px ${FONT_MONO}` : `600 15px ${FONT_AR}`;
            ctx.fillStyle = '#0F172A';
            ctx.direction = sp.isMono ? 'ltr' : 'rtl';
            ctx.textAlign = 'left';
            ctx.fillText(sp.value, sx + 14, sy + 19);
            ctx.restore();
          });
          y += Math.ceil(displaySpecs.length / 2) * 46 + 8;
        }

        if (tipLines.length > 0) {
          y += 12;
          const tipH = tipLines.length * 25 + 22;
          drawRoundedRect(ctx, LEFT_X + 26, y, innerW, tipH, 10);
          ctx.fillStyle = '#FEF8EC';
          ctx.fill();
          ctx.strokeStyle = '#F3DCAB';
          ctx.lineWidth = 1.5;
          ctx.stroke();

          drawWrappedLines(
            ctx,
            tipLines,
            RIGHT_X - 44,
            y + 11,
            25,
            `500 16.5px ${FONT_AR}`,
            '#5C3D0E',
            'rtl',
            'right'
          );
        }
      } else {
        // Compact mode: show top 2 key specs
        const compactSpecs = part.specs.slice(0, 2);
        if (compactSpecs.length > 0) {
          y += 14;
          const colGap = 14;
          const colW = (innerW - colGap) / 2;
          compactSpecs.forEach((sp, sIdx) => {
            const sx = sIdx === 0 ? RIGHT_X - 28 - colW : RIGHT_X - 28 - colW * 2 - colGap;
            drawRoundedRect(ctx, sx, y, colW, 38, 8);
            ctx.fillStyle = '#F8FAFC';
            ctx.fill();
            ctx.strokeStyle = '#E2E6EC';
            ctx.lineWidth = 1;
            ctx.stroke();

            ctx.save();
            ctx.font = `600 15px ${FONT_AR}`;
            ctx.fillStyle = '#475569';
            ctx.direction = 'rtl';
            ctx.textAlign = 'right';
            ctx.textBaseline = 'middle';
            ctx.fillText(sp.label, sx + colW - 14, y + 19);

            ctx.font = sp.isMono ? `600 14px ${FONT_MONO}` : `600 15px ${FONT_AR}`;
            ctx.fillStyle = '#0F172A';
            ctx.direction = sp.isMono ? 'ltr' : 'rtl';
            ctx.textAlign = 'left';
            ctx.fillText(sp.value, sx + 14, y + 19);
            ctx.restore();
          });
        }
      }

      cursorY += cardH + 18;
    }
  }

  // =========================================================================
  // SECTION 2: REAR I/O PORTS SUMMARY (Optional)
  // =========================================================================
  if (selectedRearPorts.length > 0) {
    const rearSectionLabel = 'SECTION 02 // REAR I/O PANEL';
    onProgress?.(62, 'تنسيق جدول المنافذ الخلفية Rear I/O...');
    drawSectionHeading(
      rearSectionLabel,
      'ثانياً: مرجع المنافذ الخلفية للوحة الأم (Rear I/O)',
      `${selectedRearPorts.length} منافذ قياسية`,
      '#2563EB',
      rearSectionLabel
    );

    for (const port of selectedRearPorts) {
      const ctxMeasure = currentPage.ctx;
      const innerW = CONTENT_W - 56;
      const purposeLines = wrapText(ctxMeasure, port.purpose, innerW, `400 17.5px ${FONT_AR}`, 'rtl');
      const notesLines = wrapText(
        ctxMeasure,
        `ملاحظة: ${port.notes}`,
        innerW,
        `500 16px ${FONT_AR}`,
        'rtl'
      );
      const rowH = 20 + 38 + 10 + purposeLines.length * 26 + 6 + notesLines.length * 24 + 18;

      ensureSpace(rowH + 14, rearSectionLabel);

      const ctx = currentPage.ctx;
      const ry = cursorY;
      drawRoundedRect(ctx, LEFT_X, ry, CONTENT_W, rowH, 14);
      ctx.fillStyle = '#FFFFFF';
      ctx.fill();
      ctx.strokeStyle = '#DCE2EA';
      ctx.lineWidth = 1.6;
      ctx.stroke();

      // Left speed badge & right code badge
      let y = ry + 18;
      const codeW = drawPill(
        ctx,
        port.code,
        RIGHT_X - 24 - measureBadgeWidth(ctx, port.code, `700 14px ${FONT_MONO}`, 12),
        y + 2,
        32,
        12,
        `700 14px ${FONT_MONO}`,
        port.colorHex,
        '#FFFFFF',
        undefined,
        'ltr'
      );

      ctx.save();
      ctx.font = `700 21px ${FONT_AR}`;
      ctx.fillStyle = '#0F172A';
      ctx.direction = 'rtl';
      ctx.textAlign = 'right';
      ctx.textBaseline = 'middle';
      ctx.fillText(port.nameAr, RIGHT_X - 24 - codeW - 14, y + 18);
      ctx.restore();

      const speedW = drawPill(
        ctx,
        port.speed,
        LEFT_X + 24,
        y + 2,
        32,
        12,
        `600 14px ${FONT_MONO}`,
        '#F1F5F9',
        '#0F172A',
        '#E2E6EC',
        'ltr'
      );

      ctx.save();
      ctx.font = `500 14.5px ${FONT_MONO}`;
      ctx.fillStyle = '#64748B';
      ctx.direction = 'ltr';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText(port.nameEn, LEFT_X + 24 + speedW + 14, y + 18);
      ctx.restore();

      y += 44;

      y = drawWrappedLines(
        ctx,
        purposeLines,
        RIGHT_X - 26,
        y,
        26,
        `400 17.5px ${FONT_AR}`,
        '#334155',
        'rtl',
        'right'
      );
      y += 6;
      drawWrappedLines(
        ctx,
        notesLines,
        RIGHT_X - 26,
        y,
        24,
        `500 16px ${FONT_AR}`,
        '#8C520A',
        'rtl',
        'right'
      );

      cursorY += rowH + 14;
    }
  }

  // =========================================================================
  // SECTION 3: TECHNICAL GLOSSARY
  // =========================================================================
  if (selectedGlossary.length > 0) {
    const glossSectionLabel = 'SECTION 03 // TECHNICAL GLOSSARY';
    const sectionOrderTitle = selectedRearPorts.length > 0 ? 'ثالثاً' : selectedParts.length > 0 ? 'ثانياً' : 'أولاً';

    drawSectionHeading(
      glossSectionLabel,
      `${sectionOrderTitle}: قاموس المصطلحات التقنية والهندسية`,
      options.glossaryCategory === 'الكل'
        ? `${selectedGlossary.length} مصطلحاً تقنياً`
        : `${options.glossaryCategory} (${selectedGlossary.length})`,
      '#107C56',
      glossSectionLabel
    );

    for (let i = 0; i < selectedGlossary.length; i++) {
      const term = selectedGlossary[i];

      if (i % 3 === 0) {
        const pct = 68 + Math.round((i / Math.max(selectedGlossary.length, 1)) * 22);
        onProgress?.(pct, `تنسيق قاموس المصطلحات (${i + 1}/${selectedGlossary.length})...`);
        await new Promise((r) => setTimeout(r, 0));
      }

      const ctxMeasure = currentPage.ctx;
      const innerW = CONTENT_W - 56;
      const defLines = wrapText(ctxMeasure, term.definition, innerW, `400 18px ${FONT_AR}`, 'rtl');

      let cardH = 20; // top pad
      cardH += 38; // badge + arabicName + category
      cardH += 24; // fullName
      cardH += 10; // gap
      cardH += defLines.length * 28;
      if (term.example) {
        cardH += 28;
      }
      cardH += 18; // bottom pad

      ensureSpace(cardH + 14, glossSectionLabel);

      const ctx = currentPage.ctx;
      const ty = cursorY;

      drawRoundedRect(ctx, LEFT_X, ty, CONTENT_W, cardH, 14);
      ctx.fillStyle = '#F8FAFC';
      ctx.fill();
      ctx.strokeStyle = '#DCE2EA';
      ctx.lineWidth = 1.6;
      ctx.stroke();

      // Right emerald bar
      drawRoundedRect(ctx, RIGHT_X - 6, ty + 14, 6, cardH - 28, 3);
      ctx.fillStyle = '#107C56';
      ctx.fill();

      let y = ty + 20;

      // Term dark pill on right
      const termBadgeW = measureBadgeWidth(ctx, term.term, `700 16px ${FONT_MONO}`, 14);
      drawPill(
        ctx,
        term.term,
        RIGHT_X - 24 - termBadgeW,
        y,
        34,
        14,
        `700 16px ${FONT_MONO}`,
        '#0D1814',
        '#E2B35B',
        undefined,
        'ltr'
      );

      // Arabic title next to term pill
      ctx.save();
      ctx.font = `700 21px ${FONT_AR}`;
      ctx.fillStyle = '#0F172A';
      ctx.direction = 'rtl';
      ctx.textAlign = 'right';
      ctx.textBaseline = 'middle';
      ctx.fillText(term.arabicName, RIGHT_X - 24 - termBadgeW - 14, y + 17);
      ctx.restore();

      // Category pill on left
      drawPill(
        ctx,
        term.category,
        LEFT_X + 24,
        y + 2,
        30,
        12,
        `600 14px ${FONT_AR}`,
        '#FFFFFF',
        '#475569',
        '#E2E6EC',
        'rtl'
      );

      y += 40;

      // English full name
      ctx.save();
      ctx.font = `500 15px ${FONT_MONO}`;
      ctx.fillStyle = '#64748B';
      ctx.direction = 'ltr';
      ctx.textAlign = 'right';
      ctx.textBaseline = 'top';
      ctx.fillText(term.fullName, RIGHT_X - 24 - termBadgeW - 14, y);
      ctx.restore();

      y += 28;

      y = drawWrappedLines(
        ctx,
        defLines,
        RIGHT_X - 26,
        y,
        28,
        `400 18px ${FONT_AR}`,
        '#334155',
        'rtl',
        'right'
      );

      if (term.example) {
        y += 4;
        ctx.save();
        ctx.font = `600 14.5px ${FONT_MONO}`;
        ctx.fillStyle = '#107C56';
        ctx.direction = 'ltr';
        ctx.textAlign = 'right';
        ctx.textBaseline = 'top';
        ctx.fillText(`e.g. ${term.example}`, RIGHT_X - 26, y);
        ctx.restore();
      }

      cursorY += cardH + 14;
    }
  }

  // =========================================================================
  // COMPOSE MULTI-PAGE PDF
  // =========================================================================
  onProgress?.(92, 'تجميع صفحات ملف PDF...');
  await new Promise((r) => setTimeout(r, 0));

  const pdf = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
    compress: true,
  });

  const totalPages = pages.length;
  for (let i = 0; i < totalPages; i++) {
    const page = pages[i];
    stampFooter(page, i + 1, totalPages);
    const imgData = page.canvas.toDataURL('image/jpeg', 0.92);
    if (i > 0) pdf.addPage('a4', 'portrait');
    pdf.addImage(imgData, 'JPEG', 0, 0, 210, 297, undefined, 'FAST');
    // Release canvas bitmap memory
    page.canvas.width = 0;
    page.canvas.height = 0;
  }

  onProgress?.(100, 'جاهز للتحميل!');
  const filename = 'atlas-atad-study-guide.pdf';
  pdf.save(filename);

  return {
    filename,
    pageCount: totalPages,
    itemCount: selectedParts.length + selectedRearPorts.length + selectedGlossary.length,
  };
}
