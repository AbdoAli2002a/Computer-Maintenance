import { MOTHERBOARD_PARTS, REAR_IO_PORTS } from '../data/motherboardData';
import { PC_COMPONENTS } from '../data/pcComponentsData';
import {
  RAM_FORM_FACTORS,
  DDR_GENERATIONS,
  BUS_TYPES_DATA,
  RAM_LECTURE_QUIZ,
} from '../data/ramGuideData';
import {
  STORAGE_BUSES,
  SSD_FORMS,
  M2_SIZES,
  STORAGE_KEY_FACTS,
} from '../data/storageGuideData';
import {
  VOLTAGE_RAILS,
  PSU_CONNECTOR_GUIDES,
  PSU_PROTECTION_CIRCUITS,
  PSU_EFFICIENCY_TIERS,
  PSU_INSTALL_STEPS,
} from '../data/psuGuideData';
import {
  ARCHITECTURE_NODES,
  CPU_INSTALL_STEPS,
  RAM_INSTALL_STEPS,
  RAM_CRITICAL_RULES,
  HDD_ANATOMY_PARTS,
  PATA_JUMPER_MODES,
} from '../data/maintenanceLabsData';
import {
  SOFTWARE_LAYERS,
  BIOS_FOUR_FUNCTIONS,
  CMOS_STORED_ITEMS,
  BIOS_FAULT_SCENARIOS,
  SYSTEM_STARTUP_PHASES,
  F8_ADVANCED_OPTIONS,
} from '../data/biosBootData';
import { BOOT_SEQUENCE_STEPS } from '../data/simulatorData';
import { GLOSSARY_TERMS, DDR_COMPARISON, FORM_FACTORS } from '../data/learningData';
import { COMPONENT_GALLERY_ITEMS } from '../data/componentGalleryData';

export interface KnowledgeDoc {
  id: string;
  title: string;
  sectionLabel: string;
  sectionHref: string;
  keywords: string[];
  answer: string;
  bullets?: string[];
  priorityBoost?: number;
}

export interface ChatbotResponse {
  found: boolean;
  title: string;
  answer: string;
  bullets?: string[];
  sourceLabel?: string;
  sourceHref?: string;
  relatedTopics?: { label: string; query: string }[];
}

const STOP_WORDS = new Set([
  'في',
  'من',
  'على',
  'علي',
  'الى',
  'إلى',
  'عن',
  'هل',
  'ما',
  'ماذا',
  'كيف',
  'كم',
  'كام',
  'هو',
  'هي',
  'هم',
  'او',
  'أو',
  'و',
  'اللي',
  'ده',
  'دي',
  'ايه',
  'إيه',
  'ليه',
  'اشرح',
  'عايز',
  'اريد',
  'قولي',
  'ممكن',
  'بس',
  'كل',
  'بين',
  'مع',
  'this',
  'what',
  'how',
  'is',
  'are',
  'the',
  'and',
  'or',
  'for',
  'to',
  'of',
  'in',
]);

const SYNONYM_REPLACEMENTS: [RegExp, string][] = [
  [/power\s*su?p?l?a?y|power\s*splay|باور\s*سبلاي|الباور\s*سبلاي|الباور|باور|مصدر\s*الطاقه|مزود\s*الطاقه/gi, 'psu مزود الطاقه باور سبلاي'],
  [/بروسيسور|البروسيسور|المعالج\s*المركزي/gi, 'cpu المعالج'],
  [/كرت\s*الشاشه|كارت\s*الشاشه|بطاقه\s*الرسوميات|كروت\s*الشاشه|فيجا|vga/gi, 'gpu بطاقه الرسوميات كرت الشاشه'],
  [/رامات|الرامات|الرام|رام|الذاكره\s*العشوائيه/gi, 'ram الذاكره العشوائيه'],
  [/ماذربورد|مذربورد|بوردة|بورده|اللوحه\s*الام|لوحه\s*ام/gi, 'motherboard اللوحه الام'],
  [/هاردسك|الهارد|هارد|قرص\s*صلب|الاقراص/gi, 'hdd القرص الصلب التخزين'],
  [/بيوس|البيوس|بايوس/gi, 'bios'],
  [/سيموس|حجر\s*البطاريه|بطاريه\s*اللوحه/gi, 'cmos'],
  [/الفرق|مقارنه|اختلاف|يفرق/gi, 'الفرق مقارنه'],
  [/فولتيه|فولت|جهد|كام\s*فولت/gi, 'فولت جهد volt'],
  [/فيشه|سلك|كابل|كابلات|توصيل/gi, 'كابل موصل توصيل تركيب'],
  [/شاشه\s*زرقاء|صفاره|صفارات|بيب|beep/gi, 'beep اعطال bios'],
  [/قانون|حساب|احسب|معادله/gi, 'حساب قانون rate'],
];

export function normalizeText(raw: string): string {
  let s = raw
    .toLowerCase()
    .replace(/[\u064B-\u065F\u0670]/g, '') // strip Arabic diacritics
    .replace(/[أإآ]/g, 'ا')
    .replace(/ة/g, 'ه')
    .replace(/ى/g, 'ي')
    .replace(/[^\u0600-\u06FFa-z0-9+.\-\s]/g, ' ');

  for (const [pattern, replacement] of SYNONYM_REPLACEMENTS) {
    s = s.replace(pattern, ` ${replacement} `);
  }

  return s.replace(/\s+/g, ' ').trim();
}

function tokenize(raw: string): string[] {
  const norm = normalizeText(raw);
  return norm
    .split(' ')
    .map((t) => t.trim())
    .filter((t) => t.length >= 2 && !STOP_WORDS.has(t));
}

function buildKnowledgeBase(): KnowledgeDoc[] {
  const docs: KnowledgeDoc[] = [];

  // 1. High-priority curated summary guides derived strictly from site sections
  docs.push(
    {
      id: 'faq-psu-all-voltages',
      title: 'كل مكون يأخذ كام فولت من مزود الطاقة (PSU)',
      sectionLabel: 'مزود الطاقة والفولتيات',
      sectionHref: '#psu-guide',
      priorityBoost: 2.2,
      keywords: ['فولت', 'voltage', 'psu', 'مزود الطاقه', '12v', '5v', '3.3v', '5vsb', 'مكون'],
      answer:
        'يوزع مزود الطاقة جهوداً مستمرة قياسية على المكونات، ثم تقوم دوائر التنظيم (VRM / PMIC) بخفضها للعمل الدقيق:',
      bullets: [
        'المعالج (CPU): يدخل له +12V عبر كابل 4+4 Pin ثم يخفضه VRM إلى ~0.9V–1.45V.',
        'كرت الشاشة (GPU): يتغذى على +12V (من PCIe x16 حتى 75W + كابلات 6+2 / 12V-2x6) وتُخفض داخلياً إلى ~0.8V–1.15V.',
        'اللوحة الأم والشيبست: تأخذ +12V و +5V و +3.3V، ويبقى خط +5VSB يعمل لاستشعار زر الباور.',
        'الذاكرة RAM: تستمد الطاقة من اللوحة (+3.3V/+5V) لتعمل عند 1.5V (DDR3) أو 1.2V (DDR4) أو 1.1V (DDR5 عبر PMIC).',
        'أقراص M.2 NVMe / SATA: تعمل مباشرة على +3.3V من شق اللوحة دون كابلات.',
        'أقراص 2.5" SATA SSD: تأخذ +5V عبر كابل SATA Power، بينما قرص 3.5" HDD يأخذ +12V للمحرك و +5V للوحة التحكم.',
        'منافذ USB وإضاءة ARGB: تعمل على +5V (بينما المراوح وRGB القديم 12V).',
      ],
    },
    {
      id: 'faq-psu-installation-warnings',
      title: 'دليل تركيب مزود الطاقة وتحذيرات الخلط الخطيرة',
      sectionLabel: 'دليل تركيب مزود الطاقة',
      sectionHref: '#psu-guide',
      priorityBoost: 2.0,
      keywords: ['تركيب', 'psu', 'مزود الطاقه', 'كابل', 'modular', '4+4', '6+2', 'مروحه'],
      answer:
        'عند تركيب مزود الطاقة اتبع الترتيب السليم وتحذيرات الأقطاب التالية:',
      bullets: [
        'اتجاه المروحة: للأسفل إذا كان أسفل الصندوق فتحة تهوية بفلتر غبار، وللأعلى إذا كان القاع مغلقاً.',
        'الكابلات المعيارية (Modular): ركّب الكابلات في المزود قبل تثبيته في الصندوق، ولا تخلط أبداً كابلات مزود مع مزود من شركة أو موديل آخر لاختلاف ترتيب الدبابيس!',
        'تحذير CPU (4+4) مقابل PCIe (6+2): لا تجبر أحدهما مكان الآخر لأن ترتيب الأقطاب (+12V والأرضي) معكوس تماماً.',
        'كابل 24-Pin ATX: اسند اللوحة من الخلف واضغط بثبات حتى إغلاق المشبك، وتأكد من ضبط مفتاح الباور على (O) أثناء التركيب.',
      ],
    },
    {
      id: 'faq-psu-compatibility',
      title: 'توافقية مزود الطاقة مع مكونات الجهاز',
      sectionLabel: 'مختبر توافقية الباور سبلاي',
      sectionHref: '#psu-guide',
      priorityBoost: 1.8,
      keywords: ['توافق', 'توافقيه', 'psu', 'مزود الطاقه', 'واط', '12v', 'atx', 'sfx', 'امبير'],
      answer:
        'توافق الباور سبلاي لا يعتمد على الرقم الإجمالي للواط فقط، بل على 4 شروط هندسية:',
      bullets: [
        'قدرة خط +12V الفعلية: المزود الأصلي 80+ يوفر ~94% من قدرته على خط +12V لتغذية CPU و GPU، بينما المزودات التجارية تعطي ~55% فقط.',
        'هامش الأمان: اترك هامشاً 25%–35% فوق الاستهلاك الأقصى للقطع لضمان الكفاءة والعمر الطويل.',
        'توافق المقاس: ATX القياسي للصناديق العادية مقابل SFX / SFX-L لصناديق Mini-ITX الصغيرة.',
        'توافق الكابلات ومعيار ATX 3.0/3.1: البطاقات الرائدة تتطلب كابل 12V-2x6 أو كابلات PCIe 8-Pin مستقلة لكل منفذ.',
      ],
    },
    {
      id: 'faq-sram-vs-dram',
      title: 'الفرق بين SRAM و DRAM',
      sectionLabel: 'دليل الذاكرة العشوائية RAM',
      sectionHref: '#ram-guide',
      priorityBoost: 2.2,
      keywords: ['sram', 'dram', 'refresh', 'cache', 'ram', 'الفرق', 'انعاش'],
      answer:
        'كلاهما من الذاكرة العشوائية المتطايرة، لكن استخدامهما وسرعتهما مختلفان تماماً:',
      bullets: [
        'SRAM (Static RAM): سريعة جداً، لا تحتاج إلى Refresh مستمر، تصنيعها أغلى، وتُستخدم في ذاكرة Cache داخل المعالج.',
        'DRAM (Dynamic RAM): أبطأ من SRAM، تحتاج إلى إنعاش (Refresh) دوري مستمر للحفاظ على الشحنات، تكلفتها أقل، وهي الرام الرئيسية للجهاز.',
      ],
    },
    {
      id: 'faq-ram-formulas',
      title: 'قوانين حساب Data Rate و Transfer Rate للرام',
      sectionLabel: 'حاسبة سرعة الذاكرة',
      sectionHref: '#ram-guide',
      priorityBoost: 2.0,
      keywords: ['data rate', 'transfer rate', 'clock', 'حساب', 'قانون', '100', '200', '1600', 'ram'],
      answer:
        'تعتمد ذاكرة DDR (Double Data Rate) على نقل البيانات مرتين في الدورة الواحدة مع ناقل بعرض 64 بت (8 بايت):',
      bullets: [
        'Data Rate = Clock × 2 (بوحدة MT/s).',
        'Transfer Rate = Data Rate × 8 (بوحدة MB/s).',
        'مثال المحاضرة (DDR1 بتردد Clock = 100): Data Rate = 100 × 2 = 200 MT/s، و Transfer Rate = 200 × 8 = 1600 MB/s.',
        'وللحساب العكسي: نقسم Transfer Rate على 8 للحصول على Data Rate، ثم على 2 للحصول على Clock.',
      ],
    },
    {
      id: 'faq-ram-dual-channel',
      title: 'فائدة تقنية Dual Channel وهل تضاعف السعة؟',
      sectionLabel: 'دليل الذاكرة العشوائية RAM',
      sectionHref: '#ram-guide',
      priorityBoost: 2.0,
      keywords: ['dual channel', 'channel', 'bandwidth', 'ram', 'سعه', 'قناتين'],
      answer:
        'تقنية Dual Channel لا تضاعف سعة الرام، بل تجمع القناتين لرفع عرض النطاق الترددي (Bandwidth) وسرعة تدفق البيانات بين الرام والمعالج:',
      bullets: [
        'مثال: تركيب رامتين 4GB + 4GB يعطي سعة إجمالية 8GB وليس 16GB، لكنه يضاعف عرض مسار النقل (128-bit بدل 64-bit).',
        'يجب تركيب الشريحتين في الشقوق المخصصة للقناتين على اللوحة الأم (غالباً A2 + B2 أو الشقوق متطابقة اللون).',
      ],
    },
    {
      id: 'faq-m2-sata-vs-nvme',
      title: 'الفرق بين M.2 SATA و M.2 NVMe وقواعد الفجوات (Notches)',
      sectionLabel: 'دليل التخزين ومقاسات M.2',
      sectionHref: '#storage-guide',
      priorityBoost: 2.2,
      keywords: ['m.2', 'nvme', 'sata', 'notches', 'notch', 'فجوه', 'فجوتين', 'pcie', 'الفرق'],
      answer:
        'يمكن التمييز بينهما بسهولة من الناقل وعدد الفجوات عند الموصلات الذهبية:',
      bullets: [
        'M.2 SATA: تعمل بناقل SATA وبها فجوتان (2 Notches) عند الموصلات، وهي أعلى سرعة وتكلفة من SATA العادية.',
        'M.2 NVMe: تستخدم ناقل PCIe السريع وبها فجوة واحدة فقط (1 Notch) عند الموصلات.',
        'قاعدة التوافق: يمكن توصيل M.2 SATA مكان M.2 NVMe (في المنافذ الهجينة الداعمة للناقلين)، بينما العكس لا يصح أبداً.',
        'المقاسات القياسية (مثل 2280 و 22110 و 2260 و 2242 و 2230): أول رقمين 22 هما العرض بالمليمتر والأرقام التالية هي الطول.',
      ],
    },
    {
      id: 'faq-ide-sata-scsi',
      title: 'الفرق بين واجهات IDE و SATA و SCSI للأقراص الصلبة',
      sectionLabel: 'واجهات توصيل التخزين',
      sectionHref: '#storage-guide',
      priorityBoost: 2.0,
      keywords: ['ide', 'sata', 'scsi', 'ata', '150', '300', '600', 'قناة', 'محركين'],
      answer:
        'تختلف واجهات توصيل الأقراص على اللوحة الأم في طريقة النقل وعدد الأقراص بكل قناة:',
      bullets: [
        'واجهة IDE (ATA العادي): كانت الأكثر انتشاراً قديماً، وتربط محركين (2 قرص صلب: Master و Slave) بكل قناة IDE على اللوحة الأم.',
        'واجهة SATA (Serial ATA): تنقل البيانات تسلسلياً بسرعة 150 ثم 300 ثم 600 ميجابايت/ثانية، ويُوصل قرص صلب واحد فقط بكل قناة SATA.',
        'واجهة SCSI: واجهة احترافية يُركب جهاز التحكم الخاص بها (Controller) على اللوحة الأم على هيئة بطاقة توسعة.',
      ],
    },
    {
      id: 'faq-bios-vs-cmos',
      title: 'الفرق بين BIOS و CMOS ووظائفهم',
      sectionLabel: 'مختبر BIOS والإقلاع',
      sectionHref: '#bios-boot-lab',
      priorityBoost: 2.0,
      keywords: ['bios', 'cmos', 'الفرق', 'بطاريه', 'post', 'setup', 'اعدادات'],
      answer:
        'BIOS برنامج ثابت محفوظ على رقاقة ROM لا يضيع بانقطاع الكهرباء، بينما CMOS ذاكرة تحفظ الإعدادات المتغيرة:',
      bullets: [
        'وظائف BIOS الأربع: POST (الفحص الذاتي)، Bootstrap Loader (البحث عن نظام التشغيل)، Drivers (توفير تعريفات البدء)، و CMOS Setup (برنامج الإعداد).',
        'ذاكرة CMOS: تحفظ التاريخ والوقت وترتيب الإقلاع وحالة المنافذ وكلمة مرور Setup، وتعتمد على بطارية اللوحة الأم (CR2032)؛ إذا ضعفت البطارية يُنسى الوقت وتعود الإعدادات الافتراضية.',
      ],
    }
  );

  // 2. Index all 14 Motherboard Parts
  MOTHERBOARD_PARTS.forEach((p) => {
    docs.push({
      id: `mobo-${p.id}`,
      title: `${p.nameAr} (${p.nameEn})`,
      sectionLabel: 'مستكشف اللوحة الأم',
      sectionHref: '#motherboard-explorer',
      keywords: [
        p.nameAr,
        p.nameEn,
        p.shortTag,
        p.subsystem,
        ...p.specs.map((s) => `${s.label} ${s.value}`),
      ],
      answer: `${p.summary} ${p.howItWorks}`,
      bullets: [
        ...p.keyFunctions.slice(0, 3),
        ...p.specs.slice(0, 3).map((s) => `${s.label}: ${s.value}`),
      ],
    });
  });

  // 3. Index Rear I/O Ports
  REAR_IO_PORTS.forEach((port) => {
    docs.push({
      id: `rear-${port.id}`,
      title: `${port.nameAr} (${port.nameEn})`,
      sectionLabel: 'المنافذ الخلفية للوحة الأم',
      sectionHref: '#motherboard-explorer',
      keywords: [port.nameAr, port.nameEn, port.code, port.speed, 'منفذ', 'خلفي'],
      answer: `${port.purpose} — السرعة/المواصفة: ${port.speed}.`,
      bullets: [port.notes],
    });
  });

  // 4. Index PC Components
  PC_COMPONENTS.forEach((c) => {
    docs.push({
      id: `pc-${c.id}`,
      title: `${c.nameAr} (${c.nameEn})`,
      sectionLabel: 'موسوعة مكونات الحاسب',
      sectionHref: '#pc-components',
      keywords: [
        c.nameAr,
        c.nameEn,
        c.roleBadge,
        c.categoryLabel,
        ...c.quickSpecs.map((s) => `${s.label} ${s.value}`),
      ],
      answer: c.shortSummary,
      bullets: [
        c.detailedIntro.slice(0, 220) + (c.detailedIntro.length > 220 ? '...' : ''),
        ...c.compatibilityTips.slice(0, 2),
      ],
    });
  });

  // 5. Index RAM Form Factors, DDR1-DDR5, Buses & Quiz items
  RAM_FORM_FACTORS.forEach((ff) => {
    docs.push({
      id: `ram-ff-${ff.id}`,
      title: `وحدة الذاكرة ${ff.name} (${ff.pinsInfo})`,
      sectionLabel: 'دليل الذاكرة العشوائية RAM',
      sectionHref: '#ram-guide',
      keywords: [ff.name, ff.fullName, ff.pinsInfo, 'ram', 'سنون', 'pins'],
      answer: `${ff.fullName} — عدد السنون: ${ff.pinsInfo}. ${ff.description}`,
    });
  });

  DDR_GENERATIONS.forEach((d) => {
    docs.push({
      id: `ram-ddr-${d.gen}`,
      title: `مواصفات ذاكرة ${d.gen}`,
      sectionLabel: 'أجيال الذاكرة DDR',
      sectionHref: '#ram-guide',
      keywords: [d.gen, `${d.pins}`, d.voltage, 'ram', 'فولت', 'سنون', 'pins'],
      answer: `${d.gen}: تأتي بعدد ${d.pins} سن (Pins)، وتعمل بفولت ${d.voltage}، وتردد ساعة نموذجي ${d.clockExample}. ${d.note}`,
    });
  });

  BUS_TYPES_DATA.forEach((b) => {
    docs.push({
      id: `bus-${b.id}`,
      title: `${b.nameAr} (${b.nameEn})`,
      sectionLabel: 'نواقل الذاكرة والمعالج',
      sectionHref: '#ram-guide',
      keywords: [b.nameAr, b.nameEn, b.id, b.connects, 'ناقل', 'bus'],
      answer: `يربط: ${b.connects}. ${b.description}`,
      bullets: [b.eraNote],
    });
  });

  RAM_LECTURE_QUIZ.forEach((q) => {
    docs.push({
      id: `ram-quiz-${q.id}`,
      title: q.q,
      sectionLabel: 'معلومة من شرح الذاكرة العشوائية',
      sectionHref: '#ram-guide',
      keywords: [q.q, q.options[q.correctIndex], q.explanation, 'ram'],
      answer: `الإجابة: ${q.options[q.correctIndex]}. ${q.explanation}`,
    });
  });

  // 6. Index Storage items
  STORAGE_BUSES.forEach((sb) => {
    docs.push({
      id: `storage-bus-${sb.id}`,
      title: sb.nameAr,
      sectionLabel: 'واجهات التخزين',
      sectionHref: '#storage-guide',
      keywords: [sb.nameAr, sb.nameEn, sb.speedText, sb.capacityRule],
      answer: `${sb.summary} ${sb.details}`,
      bullets: [`السعة: ${sb.capacityRule}`, `السرعة: ${sb.speedText}`],
    });
  });

  SSD_FORMS.forEach((sf) => {
    docs.push({
      id: `ssd-form-${sf.id}`,
      title: `قرص ${sf.label} (${sf.subLabel})`,
      sectionLabel: 'أشكال أقراص SSD',
      sectionHref: '#storage-guide',
      keywords: [sf.label, sf.bus, sf.notches, sf.speedNote, 'ssd'],
      answer: sf.desc,
      bullets: [`الناقل: ${sf.bus}`, `الموصل: ${sf.notches}`, `السرعة: ${sf.speedNote}`],
    });
  });

  M2_SIZES.forEach((sz) => {
    docs.push({
      id: `m2-size-${sz.code}`,
      title: `مقاس M.2 ${sz.code}`,
      sectionLabel: 'مقاسات M.2 SSD',
      sectionHref: '#storage-guide',
      keywords: [sz.code, 'm.2', 'مقاس', `${sz.lengthMm}`, `${sz.widthMm}`],
      answer: `مقاس M.2 ${sz.code} أبعاده ${sz.widthMm}mm عرض × ${sz.lengthMm}mm طول (${sz.label}). الاستخدام: ${sz.usage}`,
    });
  });

  STORAGE_KEY_FACTS.forEach((f, i) => {
    docs.push({
      id: `storage-fact-${i}`,
      title: f.title,
      sectionLabel: 'حقائق التخزين',
      sectionHref: '#storage-guide',
      keywords: [f.title, f.detail, 'قرص صلب', 'platter', 'ssd'],
      answer: f.detail,
    });
  });

  // 7. Index PSU rails, connectors, protections, efficiency & install steps
  VOLTAGE_RAILS.forEach((r) => {
    docs.push({
      id: `psu-rail-${r.id}`,
      title: `مسار الفولتية ${r.rail} (${r.wireColorAr})`,
      sectionLabel: 'فولتيات مزود الطاقة',
      sectionHref: '#psu-guide',
      keywords: [
        r.rail,
        r.wireColorAr,
        r.titleAr,
        ...r.componentsFed.map((c) => `${c.component} ${c.connector}`),
      ],
      answer: `${r.titleAr} — اللون القياسي: ${r.wireColorAr} (النطاق: ${r.tolerance}). ${r.roleSummary}`,
      bullets: r.componentsFed.map((c) => `${c.component} (${c.connector}): ${c.detail}`),
    });
  });

  PSU_CONNECTOR_GUIDES.forEach((c) => {
    docs.push({
      id: `psu-conn-${c.id}`,
      title: c.name,
      sectionLabel: 'دليل كابلات مزود الطاقة',
      sectionHref: '#psu-guide',
      keywords: [c.name, c.pins, c.voltage, c.target, 'psu', 'كابل'],
      answer: `الأطراف: ${c.pins} • الجهد: ${c.voltage} • المكان: ${c.target}. ${c.keyRule}`,
      bullets: c.dangerNote ? [c.dangerNote] : undefined,
    });
  });

  PSU_PROTECTION_CIRCUITS.forEach((p) => {
    docs.push({
      id: `psu-prot-${p.code}`,
      title: `${p.nameAr} (${p.code})`,
      sectionLabel: 'دوائر حماية مزود الطاقة',
      sectionHref: '#psu-guide',
      keywords: [p.code, p.nameAr, 'حمايه', 'psu'],
      answer: p.desc,
    });
  });

  PSU_EFFICIENCY_TIERS.forEach((t) => {
    docs.push({
      id: `psu-eff-${t.tier}`,
      title: `شهادة كفاءة ${t.tier}`,
      sectionLabel: 'كفاءة مزود الطاقة',
      sectionHref: '#psu-guide',
      keywords: [t.tier, t.load50, '80 plus', 'كفاءه', 'psu'],
      answer: `كفاءتها عند 50% حمل تصل إلى ${t.load50}. ${t.note}`,
    });
  });

  PSU_INSTALL_STEPS.forEach((s) => {
    docs.push({
      id: `psu-step-${s.step}`,
      title: s.title,
      sectionLabel: 'خطوات تركيب مزود الطاقة',
      sectionHref: '#psu-guide',
      keywords: [s.title, s.detail, 'تركيب', 'psu'],
      answer: s.detail,
    });
  });

  // 8. Maintenance Labs
  ARCHITECTURE_NODES.forEach((n) => {
    docs.push({
      id: `arch-${n.id}`,
      title: `${n.titleAr} (${n.titleEn})`,
      sectionLabel: 'التدريبات العملية للمكونات',
      sectionHref: '#maintenance-labs',
      keywords: [n.titleAr, n.titleEn, n.busName, n.roleAr],
      answer: `${n.roleAr} (الناقل: ${n.busName}).`,
      bullets: [n.connectionDetail],
    });
  });

  CPU_INSTALL_STEPS.forEach((st, idx) => {
    docs.push({
      id: `lab-cpu-${idx}`,
      title: `تركيب المعالج: ${st.title}`,
      sectionLabel: 'تدريب تركيب المعالج',
      sectionHref: '#maintenance-labs',
      keywords: [st.title, st.detail, 'تركيب المعالج', 'cpu', 'معجون'],
      answer: st.detail,
      bullets: st.caution ? [st.caution] : undefined,
    });
  });

  RAM_INSTALL_STEPS.forEach((st, idx) => {
    docs.push({
      id: `lab-ram-${idx}`,
      title: `تركيب الرام: ${st.title}`,
      sectionLabel: 'تدريب تركيب الرام',
      sectionHref: '#maintenance-labs',
      keywords: [st.title, st.detail, 'تركيب الرام', 'ram'],
      answer: st.detail,
    });
  });

  RAM_CRITICAL_RULES.forEach((r, idx) => {
    docs.push({
      id: `lab-ram-rule-${idx}`,
      title: r.title,
      sectionLabel: 'قواعد صيانة الذاكرة',
      sectionHref: '#maintenance-labs',
      keywords: [r.title, r.detail, r.tag, 'ram'],
      answer: r.detail,
    });
  });

  HDD_ANATOMY_PARTS.forEach((h) => {
    docs.push({
      id: `lab-hdd-${h.num}`,
      title: `${h.nameAr} (${h.nameEn})`,
      sectionLabel: 'تشريح وتركيب القرص الصلب',
      sectionHref: '#maintenance-labs',
      keywords: [h.nameAr, h.nameEn, h.desc, 'hdd', 'القرص الصلب'],
      answer: h.desc,
    });
  });

  PATA_JUMPER_MODES.forEach((j) => {
    docs.push({
      id: `jumper-${j.id}`,
      title: `إعداد Jumper: ${j.nameAr} (${j.code})`,
      sectionLabel: 'تجهيز أقراص IDE / PATA',
      sectionHref: '#maintenance-labs',
      keywords: [j.nameAr, j.code, j.description, 'jumper', 'master', 'slave', 'ide', 'pata'],
      answer: `${j.description} (${j.cablePos}).`,
    });
  });

  // 9. BIOS, CMOS, Boot Sequence & F8
  SOFTWARE_LAYERS.forEach((l) => {
    docs.push({
      id: `bios-layer-${l.id}`,
      title: `${l.titleAr} (${l.titleEn})`,
      sectionLabel: 'طبقات النظام و BIOS',
      sectionHref: '#bios-boot-lab',
      keywords: [l.titleAr, l.titleEn, l.role, l.interactionNote, 'bios'],
      answer: `${l.role} ${l.interactionNote}`,
    });
  });

  BIOS_FOUR_FUNCTIONS.forEach((fn, i) => {
    docs.push({
      id: `bios-fn-${i}`,
      title: `وظيفة BIOS: ${fn.titleAr}`,
      sectionLabel: 'وظائف BIOS الأربع',
      sectionHref: '#bios-boot-lab',
      keywords: [fn.titleAr, fn.termEn, fn.detail, 'bios', 'post', 'bootstrap'],
      answer: fn.detail,
    });
  });

  CMOS_STORED_ITEMS.forEach((cm) => {
    docs.push({
      id: `cmos-item-${cm.id}`,
      title: `محتويات CMOS: ${cm.labelAr}`,
      sectionLabel: 'ذاكرة CMOS وإعداداتها',
      sectionHref: '#bios-boot-lab',
      keywords: [cm.labelAr, cm.termEn, cm.description, 'cmos', 'bios'],
      answer: `${cm.description} (الحالة السليمة: ${cm.healthyVal} | عند ضعف البطارية: ${cm.deadBatteryVal}).`,
    });
  });

  BIOS_FAULT_SCENARIOS.forEach((err) => {
    docs.push({
      id: `bios-err-${err.id}`,
      title: `عطل BIOS: ${err.titleAr}`,
      sectionLabel: 'تشخيص أعطال BIOS والصفارات',
      sectionHref: '#bios-boot-lab',
      keywords: [
        err.titleAr,
        err.beepPatternLabel || '',
        err.screenLines.join(' '),
        err.causeAr,
        err.remedyAr,
        'bios',
        'beep',
      ],
      answer: `السبب: ${err.causeAr}`,
      bullets: [
        ...(err.beepPatternLabel ? [`نمط الصفارة: ${err.beepPatternLabel}`] : []),
        `العلاج: ${err.remedyAr}`,
      ],
    });
  });

  SYSTEM_STARTUP_PHASES.forEach((ph) => {
    docs.push({
      id: `startup-${ph.step}`,
      title: `${ph.phaseAr} (${ph.phaseEn})`,
      sectionLabel: 'مراحل إقلاع النظام',
      sectionHref: '#bios-boot-lab',
      keywords: [ph.phaseAr, ph.phaseEn, ph.summaryAr, ph.detailAr, ph.component, 'اقلاع', 'boot', 'windows', 'winresume'],
      answer: `${ph.summaryAr} ${ph.detailAr}`,
    });
  });

  F8_ADVANCED_OPTIONS.forEach((opt) => {
    docs.push({
      id: `f8-${opt.id}`,
      title: `خيار F8: ${opt.labelAr} (${opt.labelEn})`,
      sectionLabel: 'خيارات الإقلاع المتقدمة F8',
      sectionHref: '#bios-boot-lab',
      keywords: [opt.labelAr, opt.labelEn, opt.desc, 'f8', 'safe mode'],
      answer: opt.desc,
    });
  });

  // 10. Boot sequence & Glossary & Form factors & DDR comparison
  BOOT_SEQUENCE_STEPS.forEach((b) => {
    docs.push({
      id: `boot-seq-${b.id}`,
      title: `تسلسل التشغيل #${b.id}: ${b.title}`,
      sectionLabel: 'محاكي تدفق البيانات والإقلاع',
      sectionHref: '#data-flow',
      keywords: [b.title, b.subtitle, b.description, b.code, 'boot', 'post', 'ps_on'],
      answer: `${b.description} (${b.technicalNote})`,
    });
  });

  FORM_FACTORS.forEach((ff) => {
    docs.push({
      id: `ff-${ff.id}`,
      title: `مقاس اللوحة الأم ${ff.name}`,
      sectionLabel: 'مقاسات اللوحات الأم',
      sectionHref: '#comparisons',
      keywords: [ff.name, ff.summary, ff.idealCase, 'atx', 'itx', 'matx'],
      answer: `${ff.summary} (الأبعاد: ${ff.heightMm}×${ff.widthMm}mm، الرام: ${ff.maxRamSlots}، M.2: ${ff.m2Slots}).`,
    });
  });

  DDR_COMPARISON.forEach((row) => {
    docs.push({
      id: `ddr-cmp-${row.metric}`,
      title: `مقارنة DDR حسب ${row.metric}`,
      sectionLabel: 'مقارنة DDR3 و DDR4 و DDR5',
      sectionHref: '#comparisons',
      keywords: [row.metric, row.ddr3, row.ddr4, row.ddr5, 'ddr3', 'ddr4', 'ddr5'],
      answer: `${row.metric} — DDR3: ${row.ddr3} | DDR4: ${row.ddr4} | DDR5: ${row.ddr5}.`,
    });
  });

  GLOSSARY_TERMS.forEach((g) => {
    docs.push({
      id: `gloss-${g.term}`,
      title: `${g.term} — ${g.arabicName}`,
      sectionLabel: `قاموس المصطلحات (${g.category})`,
      sectionHref: '#quiz-glossary',
      keywords: [g.term, g.fullName, g.arabicName, g.category, g.definition],
      answer: `${g.fullName}: ${g.definition}`,
    });
  });

  // 11. Index Component Gallery (73 real hardware & schematic photos)
  COMPONENT_GALLERY_ITEMS.forEach((img) => {
    docs.push({
      id: img.id,
      title: img.titleAr,
      sectionLabel: `صور المكونات (${img.categoryLabel})`,
      sectionHref: '#component-gallery',
      keywords: [img.titleAr, img.modelEn, img.categoryLabel, ...img.visibleMarks],
      answer: `${img.modelEn} — ${img.whatItIs}`,
      bullets: [
        `العلامات الظاهرة: ${img.visibleMarks.join(' • ')}`,
        `نصيحة الصيانة: ${img.maintenanceTip}`,
      ],
    });
  });

  return docs;
}

const KNOWLEDGE_BASE = buildKnowledgeBase();

function tryComputeRamFormula(rawQuery: string): ChatbotResponse | null {
  const norm = normalizeText(rawQuery);
  const clockMatch = norm.match(/(?:clock|تردد\s*الساعه|تردد)\s*[=:]?\s*(\d{2,4})/);
  const dataRateMatch = norm.match(/(?:data\s*rate|معدل\s*البيانات)\s*[=:]?\s*(\d{2,5})/);
  const transferMatch = norm.match(/(?:transfer\s*rate|معدل\s*النقل)\s*[=:]?\s*(\d{3,6})/);

  if (clockMatch) {
    const clock = Number(clockMatch[1]);
    if (clock >= 50 && clock <= 8000) {
      const dr = clock * 2;
      const tr = dr * 8;
      return {
        found: true,
        title: `حساب سرعة الذاكرة عند Clock = ${clock} MHz`,
        answer: `تم تطبيق قوانين حساب الذاكرة الموجودة في قسم الذاكرة العشوائية بالموقع:`,
        bullets: [
          `Data Rate = Clock × 2 = ${clock} × 2 = ${dr.toLocaleString('en-US')} MT/s`,
          `Transfer Rate = Data Rate × 8 = ${dr.toLocaleString('en-US')} × 8 = ${tr.toLocaleString('en-US')} MB/s`,
        ],
        sourceLabel: 'حاسبة الذاكرة العشوائية (RAM)',
        sourceHref: '#ram-guide',
        relatedTopics: [
          { label: 'ما فائدة Dual Channel؟', query: 'ما فائدة Dual Channel؟' },
          { label: 'كم عدد سنون DDR4؟', query: 'مواصفات DDR4' },
        ],
      };
    }
  }

  if (dataRateMatch) {
    const dr = Number(dataRateMatch[1]);
    if (dr >= 100 && dr <= 16000) {
      const clock = dr / 2;
      const tr = dr * 8;
      return {
        found: true,
        title: `حساب السرعة عند Data Rate = ${dr} MT/s`,
        answer: `طبقاً لقانون الموقع (ناقل 64 بت = 8 بايت):`,
        bullets: [
          `Clock = Data Rate ÷ 2 = ${dr} ÷ 2 = ${clock} MHz`,
          `Transfer Rate = Data Rate × 8 = ${dr} × 8 = ${tr.toLocaleString('en-US')} MB/s`,
        ],
        sourceLabel: 'حاسبة الذاكرة العشوائية (RAM)',
        sourceHref: '#ram-guide',
      };
    }
  }

  if (transferMatch) {
    const tr = Number(transferMatch[1]);
    if (tr >= 400 && tr <= 128000) {
      const dr = Math.round((tr / 8) * 100) / 100;
      const clock = Math.round((dr / 2) * 100) / 100;
      return {
        found: true,
        title: `الحساب العكسي عند Transfer Rate = ${tr} MB/s`,
        answer: `بقسمة معدل النقل على 8 ثم على 2 كما في شرح الموقع:`,
        bullets: [
          `Data Rate = ${tr} ÷ 8 = ${dr.toLocaleString('en-US')} MT/s`,
          `Clock = ${dr} ÷ 2 = ${clock} MHz`,
        ],
        sourceLabel: 'حاسبة الذاكرة العشوائية (RAM)',
        sourceHref: '#ram-guide',
      };
    }
  }

  return null;
}

export function answerFromSite(query: string): ChatbotResponse {
  const trimmed = query.trim();
  if (!trimmed) {
    return {
      found: false,
      title: 'أدخل سؤالك أولاً',
      answer: 'اكتب سؤالك حول أي موضوع داخل الموقع وسأبحث لك مباشرة في محتواه المحلي.',
    };
  }

  // Handle simple greetings politely
  const norm = normalizeText(trimmed);
  if (/^(اهلا|مرحبا|السلام عليكم|هاي|hello|hi|ازيك|صباح الخير|مساء الخير)$/.test(norm)) {
    return {
      found: true,
      title: 'أهلاً بك في المساعد المحلي لموقع صيانة الحاسب',
      answer:
        'أنا أعمل محلياً بالكامل داخل متصفحك وأجيب فقط من المعلومات والرسوم الموجودة في صفحات الموقع دون أي سيرفر أو اتصال خارجي.',
      relatedTopics: [
        { label: 'كل مكون يأخذ كام فولت؟', query: 'كل مكون بياخد كام فولت من الباور سبلاي؟' },
        { label: 'الفرق بين M.2 SATA و NVMe', query: 'الفرق بين M.2 SATA و M.2 NVMe' },
        { label: 'الفرق بين SRAM و DRAM', query: 'الفرق بين SRAM و DRAM' },
      ],
    };
  }

  // Try deterministic RAM formula calculation if user asks with numbers
  const formulaAnswer = tryComputeRamFormula(trimmed);
  if (formulaAnswer) return formulaAnswer;

  const queryTokens = tokenize(trimmed);
  if (queryTokens.length === 0) {
    return {
      found: false,
      title: 'معلومة غير موجودة في الموقع',
      answer:
        'عذراً، هذا السؤال عام جداً أو خارج محتوى الموقع. هذا الشات بوت المحلي يجيب فقط عن مكونات اللوحة الأم، الذاكرة RAM، التخزين وM.2، مزود الطاقة والفولتيات، التدريبات العملية، وBIOS والإقلاع.',
    };
  }

  const scored: { doc: KnowledgeDoc; score: number }[] = [];

  for (const doc of KNOWLEDGE_BASE) {
    const titleNorm = normalizeText(doc.title);
    const keywordsNorm = normalizeText(doc.keywords.join(' '));
    const bodyNorm = normalizeText(`${doc.answer} ${(doc.bullets || []).join(' ')}`);

    let score = 0;

    // Exact phrase boost
    if (norm.length >= 4 && (titleNorm.includes(norm) || keywordsNorm.includes(norm))) {
      score += 4.5;
    }

    let matchedTokenCount = 0;
    for (const token of queryTokens) {
      let tokenMatched = false;
      if (titleNorm.includes(token)) {
        score += token.length >= 4 ? 2.4 : 1.7;
        tokenMatched = true;
      }
      if (keywordsNorm.includes(token)) {
        score += token.length >= 4 ? 1.8 : 1.2;
        tokenMatched = true;
      }
      if (bodyNorm.includes(token)) {
        score += 0.9;
        tokenMatched = true;
      }
      if (tokenMatched) matchedTokenCount += 1;
    }

    if (matchedTokenCount === 0) continue;

    // Coverage ratio bonus so matching most query tokens ranks higher
    const coverage = matchedTokenCount / queryTokens.length;
    score += coverage * 2.2;

    if (doc.priorityBoost && coverage >= 0.45) {
      score += doc.priorityBoost;
    }

    scored.push({ doc, score });
  }

  scored.sort((a, b) => b.score - a.score);

  const best = scored[0];
  if (!best || best.score < 2.6) {
    return {
      found: false,
      title: 'لم يتم العثور على إجابة في محتوى الموقع',
      answer:
        'عذراً، هذا الشات بوت المحلي مخصص للإجابة فقط من المعلومات الموجودة داخل موقع «صيانة الحاسب» (اللوحة الأم، المكونات، الذاكرة RAM، التخزين وM.2، مزود الطاقة والفولتيات، التدريبات العملية، وBIOS والإقلاع). لم أجد تطابقاً كافياً لسؤالك في محتوى الموقع.',
      relatedTopics: [
        { label: 'فولتيات مزود الطاقة', query: 'كل مكون بياخد كام فولت من الباور سبلاي؟' },
        { label: 'تحذيرات كابلات الباور', query: 'تحذيرات تركيب كابلات الباور سبلاي' },
        { label: 'أشكال وفجوات M.2', query: 'الفرق بين M.2 SATA و M.2 NVMe' },
        { label: 'وظائف BIOS و CMOS', query: 'الفرق بين BIOS و CMOS' },
      ],
    };
  }

  const relatedTopics = scored
    .slice(1, 4)
    .filter((s) => s.score >= 2.6 && s.doc.id !== best.doc.id)
    .map((s) => ({
      label: s.doc.title.length > 42 ? `${s.doc.title.slice(0, 40)}...` : s.doc.title,
      query: s.doc.title,
    }));

  return {
    found: true,
    title: best.doc.title,
    answer: best.doc.answer,
    bullets: best.doc.bullets,
    sourceLabel: best.doc.sectionLabel,
    sourceHref: best.doc.sectionHref,
    relatedTopics: relatedTopics.length > 0 ? relatedTopics : undefined,
  };
}
