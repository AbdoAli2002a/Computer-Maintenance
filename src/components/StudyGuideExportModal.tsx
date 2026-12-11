import React, { useState, useEffect, useMemo } from 'react';
import {
  X,
  FileDown,
  Layers,
  Cable,
  BookOpen,
  CheckCircle2,
  Loader2,
  Sparkles,
} from 'lucide-react';
import { MOTHERBOARD_PARTS, REAR_IO_PORTS } from '../data/motherboardData';
import { GLOSSARY_TERMS } from '../data/learningData';
import { generateStudyGuidePdf } from '../utils/studyGuidePdf';

interface StudyGuideExportModalProps {
  open: boolean;
  onClose: () => void;
  studiedIds: string[];
  defaultGlossaryCategory?: string;
}

export const StudyGuideExportModal: React.FC<StudyGuideExportModalProps> = ({
  open,
  onClose,
  studiedIds,
  defaultGlossaryCategory = 'الكل',
}) => {
  const [includeMotherboard, setIncludeMotherboard] = useState(true);
  const [motherboardScope, setMotherboardScope] = useState<'all' | 'studied'>('all');
  const [motherboardDetail, setMotherboardDetail] = useState<'summary' | 'detailed'>('detailed');
  const [includeRearIO, setIncludeRearIO] = useState(true);
  const [includeGlossary, setIncludeGlossary] = useState(true);
  const [glossaryCategory, setGlossaryCategory] = useState<string>(defaultGlossaryCategory);

  const [isExporting, setIsExporting] = useState(false);
  const [progress, setProgress] = useState(0);
  const [stageLabel, setStageLabel] = useState('');
  const [exportResult, setExportResult] = useState<{
    filename: string;
    pageCount: number;
    itemCount: number;
  } | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const glossaryCategories = useMemo(() => {
    const cats = new Set(GLOSSARY_TERMS.map((t) => t.category));
    return ['الكل', ...Array.from(cats)];
  }, []);

  useEffect(() => {
    if (open) {
      setGlossaryCategory(defaultGlossaryCategory || 'الكل');
      setExportResult(null);
      setErrorMsg(null);
      setProgress(0);
      setStageLabel('');
      if (studiedIds.length === 0 && motherboardScope === 'studied') {
        setMotherboardScope('all');
      }
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [open, defaultGlossaryCategory, studiedIds.length, motherboardScope]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !isExporting) {
        onClose();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, isExporting, onClose]);

  const moboCount = useMemo(() => {
    if (!includeMotherboard) return 0;
    return motherboardScope === 'studied' ? studiedIds.length : MOTHERBOARD_PARTS.length;
  }, [includeMotherboard, motherboardScope, studiedIds.length]);

  const rearCount = includeRearIO ? REAR_IO_PORTS.length : 0;

  const glossaryCount = useMemo(() => {
    if (!includeGlossary) return 0;
    if (glossaryCategory === 'الكل') return GLOSSARY_TERMS.length;
    return GLOSSARY_TERMS.filter((t) => t.category === glossaryCategory).length;
  }, [includeGlossary, glossaryCategory]);

  const totalItems = moboCount + rearCount + glossaryCount;

  if (!open) return null;

  const handleExport = async () => {
    if (totalItems === 0 || isExporting) return;
    setIsExporting(true);
    setErrorMsg(null);
    setExportResult(null);
    setProgress(4);
    setStageLabel('جارٍ التحضير...');

    try {
      const result = await generateStudyGuidePdf({
        includeMotherboard,
        motherboardScope,
        motherboardDetail,
        includeRearIO,
        includeGlossary,
        glossaryCategory,
        studiedIds,
        onProgress: (pct, stage) => {
          setProgress(pct);
          setStageLabel(stage);
        },
      });
      setExportResult(result);
    } catch (err) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : 'حدث خطأ غير متوقع أثناء إنشاء ملف PDF. يرجى المحاولة مرة أخرى.'
      );
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0A1410]/65 backdrop-blur-xs"
      onClick={() => {
        if (!isExporting) onClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-label="تصدير دليل المذاكرة بصيغة PDF"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-2xl bg-white rounded-2xl border border-[#CBD5E1] shadow-2xl overflow-hidden animate-modal-enter max-h-[92vh] flex flex-col"
      >
        {/* Header */}
        <div className="px-5 sm:px-6 py-4 bg-[#0D1814] text-white flex items-center justify-between gap-4 border-b border-[#243E34]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#13241E] border border-[#2B4B3F] flex items-center justify-center text-[#E2B35B] shrink-0">
              <FileDown className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-[16.5px] font-bold leading-snug">
                تصدير دليل المذاكرة الهندسي (PDF)
              </h3>
              <p className="text-[12px] text-[#9CB0A7]">
                مستند A4 منسّق للطباعة والمذاكرة دون اتصال بالإنترنت
              </p>
            </div>
          </div>
          <button
            type="button"
            disabled={isExporting}
            onClick={onClose}
            className="p-1.5 rounded-lg text-[#9CB0A7] hover:bg-white/10 hover:text-white disabled:opacity-40 transition-colors"
            aria-label="إغلاق النافذة"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-5 sm:p-6 space-y-4 overflow-y-auto flex-1 bg-[#F8F9FA]">
          {/* Section 1: Motherboard Summary */}
          <div
            className={`rounded-xl border transition-colors p-4 ${
              includeMotherboard
                ? 'bg-white border-[#CBD5E1]'
                : 'bg-[#F1F5F9]/60 border-[#E2E6EC] opacity-75'
            }`}
          >
            <label className="flex items-start gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={includeMotherboard}
                onChange={(e) => setIncludeMotherboard(e.target.checked)}
                className="mt-1 w-4 h-4 accent-[#0D1814] rounded cursor-pointer"
              />
              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Layers className="w-4 h-4 text-[#C6923A]" />
                    <span className="text-[14.5px] font-bold text-[#0F172A]">
                      ملخص مكونات اللوحة الأم
                    </span>
                  </div>
                  <span className="text-[11.5px] font-mono font-semibold px-2 py-0.5 rounded bg-[#FEF3E2] text-[#8C520A]">
                    {moboCount} / {MOTHERBOARD_PARTS.length}
                  </span>
                </div>
                <p className="text-[12.5px] text-[#64748B] mt-1">
                  يشمل تشريح المكونات، الوظائف الرئيسية، المواصفات القياسية، ونصائح الفنيين.
                </p>
              </div>
            </label>

            {includeMotherboard && (
              <div className="mt-3.5 pt-3.5 border-t border-[#F1F5F9] grid grid-cols-1 sm:grid-cols-2 gap-3 pr-7">
                <div>
                  <div className="text-[11.5px] font-semibold text-[#475569] mb-1.5">
                    نطاق المكونات
                  </div>
                  <div className="inline-flex p-0.5 rounded-lg bg-[#F1F5F9] border border-[#E2E6EC] w-full">
                    <button
                      type="button"
                      onClick={() => setMotherboardScope('all')}
                      className={`flex-1 py-1.5 px-2 rounded-md text-[12px] font-semibold transition-all ${
                        motherboardScope === 'all'
                          ? 'bg-white text-[#0F172A] shadow-2xs'
                          : 'text-[#64748B]'
                      }`}
                    >
                      الكل ({MOTHERBOARD_PARTS.length})
                    </button>
                    <button
                      type="button"
                      disabled={studiedIds.length === 0}
                      onClick={() => setMotherboardScope('studied')}
                      className={`flex-1 py-1.5 px-2 rounded-md text-[12px] font-semibold transition-all disabled:opacity-40 ${
                        motherboardScope === 'studied'
                          ? 'bg-white text-[#0F172A] shadow-2xs'
                          : 'text-[#64748B]'
                      }`}
                    >
                      المدروسة ({studiedIds.length})
                    </button>
                  </div>
                </div>

                <div>
                  <div className="text-[11.5px] font-semibold text-[#475569] mb-1.5">
                    مستوى التفصيل
                  </div>
                  <div className="inline-flex p-0.5 rounded-lg bg-[#F1F5F9] border border-[#E2E6EC] w-full">
                    <button
                      type="button"
                      onClick={() => setMotherboardDetail('detailed')}
                      className={`flex-1 py-1.5 px-2 rounded-md text-[12px] font-semibold transition-all ${
                        motherboardDetail === 'detailed'
                          ? 'bg-white text-[#0F172A] shadow-2xs'
                          : 'text-[#64748B]'
                      }`}
                    >
                      شامل + نصائح
                    </button>
                    <button
                      type="button"
                      onClick={() => setMotherboardDetail('summary')}
                      className={`flex-1 py-1.5 px-2 rounded-md text-[12px] font-semibold transition-all ${
                        motherboardDetail === 'summary'
                          ? 'bg-white text-[#0F172A] shadow-2xs'
                          : 'text-[#64748B]'
                      }`}
                    >
                      مختصر
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Section 2: Rear I/O */}
          <div
            className={`rounded-xl border transition-colors p-4 ${
              includeRearIO
                ? 'bg-white border-[#CBD5E1]'
                : 'bg-[#F1F5F9]/60 border-[#E2E6EC] opacity-75'
            }`}
          >
            <label className="flex items-start gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={includeRearIO}
                onChange={(e) => setIncludeRearIO(e.target.checked)}
                className="mt-1 w-4 h-4 accent-[#0D1814] rounded cursor-pointer"
              />
              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Cable className="w-4 h-4 text-[#2563EB]" />
                    <span className="text-[14.5px] font-bold text-[#0F172A]">
                      دليل المنافذ الخلفية Rear I/O
                    </span>
                  </div>
                  <span className="text-[11.5px] font-mono font-semibold px-2 py-0.5 rounded bg-[#EBF2FF] text-[#1D4ED8]">
                    {REAR_IO_PORTS.length} منافذ
                  </span>
                </div>
                <p className="text-[12.5px] text-[#64748B] mt-1">
                  مرجع سريع لسرعات وألوان منافذ USB ومخارج العرض والشبكة والصوت.
                </p>
              </div>
            </label>
          </div>

          {/* Section 3: Technical Glossary */}
          <div
            className={`rounded-xl border transition-colors p-4 ${
              includeGlossary
                ? 'bg-white border-[#CBD5E1]'
                : 'bg-[#F1F5F9]/60 border-[#E2E6EC] opacity-75'
            }`}
          >
            <label className="flex items-start gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={includeGlossary}
                onChange={(e) => setIncludeGlossary(e.target.checked)}
                className="mt-1 w-4 h-4 accent-[#0D1814] rounded cursor-pointer"
              />
              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <BookOpen className="w-4 h-4 text-[#107C56]" />
                    <span className="text-[14.5px] font-bold text-[#0F172A]">
                      قاموس المصطلحات التقنية
                    </span>
                  </div>
                  <span className="text-[11.5px] font-mono font-semibold px-2 py-0.5 rounded bg-[#E6F6EF] text-[#0B5D40]">
                    {glossaryCount} / {GLOSSARY_TERMS.length}
                  </span>
                </div>
                <p className="text-[12.5px] text-[#64748B] mt-1">
                  أشهر المصطلحات الهندسية (POST, VRM, NVMe, XMP, PCIe...) مع التعريف والأمثلة.
                </p>
              </div>
            </label>

            {includeGlossary && (
              <div className="mt-3.5 pt-3.5 border-t border-[#F1F5F9] pr-7">
                <label className="block text-[11.5px] font-semibold text-[#475569] mb-1.5">
                  تصفية تصنيف القاموس
                </label>
                <select
                  value={glossaryCategory}
                  onChange={(e) => setGlossaryCategory(e.target.value)}
                  className="w-full sm:w-72 px-3 py-2 rounded-lg bg-[#F8F9FA] border border-[#CBD5E1] text-[13px] font-medium text-[#0F172A] focus:outline-none focus:border-[#0D1814]"
                >
                  {glossaryCategories.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat === 'الكل' ? `جميع التصنيفات (${GLOSSARY_TERMS.length})` : cat}
                    </option>
                  ))}
                </select>
              </div>
            )}
          </div>

          {/* Progress or Success feedback */}
          {isExporting && (
            <div className="p-4 rounded-xl bg-white border border-[#A7E3CA] space-y-2 animate-fade-slide">
              <div className="flex items-center justify-between text-[12.5px]">
                <span className="font-semibold text-[#065F46] flex items-center gap-2">
                  <Loader2 className="w-4 h-4 animate-spin text-[#107C56]" />
                  {stageLabel}
                </span>
                <span className="font-mono font-bold text-[#107C56]" dir="ltr">
                  {progress}%
                </span>
              </div>
              <div className="h-2 rounded-full bg-[#ECFDF5] overflow-hidden">
                <div
                  className="h-full bg-[#107C56] rounded-full transition-all duration-200"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          )}

          {exportResult && !isExporting && (
            <div className="p-4 rounded-xl bg-[#ECFDF5] border border-[#6EE7B7] flex items-start gap-3 animate-fade-slide">
              <CheckCircle2 className="w-5 h-5 text-[#107C56] shrink-0 mt-0.5" />
              <div className="text-[13px] text-[#064E3B] space-y-0.5">
                <div className="font-bold">
                  تم إنشاء وتحميل الدليل بنجاح!
                </div>
                <div>
                  الملف <span className="font-mono font-semibold" dir="ltr">{exportResult.filename}</span> —{' '}
                  <strong>{exportResult.pageCount}</strong> صفحات A4 تحتوي على{' '}
                  <strong>{exportResult.itemCount}</strong> عنصراً.
                </div>
              </div>
            </div>
          )}

          {errorMsg && (
            <div className="p-3.5 rounded-xl bg-[#FEF2F2] border border-[#FECACA] text-[13px] text-[#991B1B]">
              {errorMsg}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-5 sm:px-6 py-4 bg-white border-t border-[#E2E6EC] flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-[12.5px] text-[#475569]">
            <Sparkles className="w-4 h-4 text-[#C6923A]" />
            <span>
              إجمالي المحتوى المختار:{' '}
              <strong className="text-[#0F172A] font-mono">{totalItems}</strong> عنصر
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              disabled={isExporting}
              onClick={onClose}
              className="px-4 py-2 rounded-xl border border-[#CBD5E1] text-[13px] font-semibold text-[#334155] hover:bg-[#F8FAFC] disabled:opacity-40 transition-colors"
            >
              إغلاق
            </button>
            <button
              type="button"
              disabled={totalItems === 0 || isExporting}
              onClick={handleExport}
              className="inline-flex items-center gap-2 px-5 py-2 rounded-xl bg-[#0D1814] text-white text-[13.5px] font-semibold hover:bg-[#172B23] disabled:opacity-40 transition-all shadow-xs"
            >
              {isExporting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin text-[#E2B35B]" />
                  <span>جارٍ التصدير...</span>
                </>
              ) : (
                <>
                  <FileDown className="w-4 h-4 text-[#E2B35B]" />
                  <span>تحميل الدليل PDF</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
