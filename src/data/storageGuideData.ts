export interface StorageBusInfo {
  id: 'ide' | 'sata' | 'scsi';
  nameAr: string;
  nameEn: string;
  eraBadge: string;
  accent: string;
  capacityRule: string;
  speedText: string;
  summary: string;
  details: string;
}

export const STORAGE_BUSES: StorageBusInfo[] = [
  {
    id: 'ide',
    nameAr: 'واجهة IDE (ATA العادي)',
    nameEn: 'Parallel ATA / IDE',
    eraBadge: 'الجيل الكلاسيكي',
    accent: '#B4721C',
    capacityRule: 'محركان (2 قرص صلب) لكل قناة',
    speedText: 'حتى 133 MB/s (توازٍ)',
    summary:
      'تُعد الأكثر انتشاراً قديماً، وتمكّن واجهة IDE من ربط محركين (2 قرص صلب) بكل وحدة/قناة IDE على اللوحة الأم.',
    details:
      'إذا كانت اللوحة الأم تحتوي على قناتي IDE، يمكن توصيل محركين في كل قناة (بإعداد Master و Slave على نفس الكابل الشريطي).',
  },
  {
    id: 'sata',
    nameAr: 'واجهة SATA التسلسلية',
    nameEn: 'Serial ATA (SATA I / II / III)',
    eraBadge: 'المعيار القياسي الحديث',
    accent: '#107C56',
    capacityRule: 'قرص صلب واحد فقط لكل قناة',
    speedText: '150 ← 300 ← 600 MB/s',
    summary:
      'تقوم بنقل البيانات تسلسلياً بسرعات متدرجة: 150 ميجابايت/ثانية، ثم 300، ثم 600 ميجابايت/ثانية حسب الجيل.',
    details:
      'تحدد اللوحة الأم عدد منافذ SATA المتوفرة، وعلى عكس IDE يُوصل قرص صلب واحد فقط بكل قناة SATA مباشرة.',
  },
  {
    id: 'scsi',
    nameAr: 'واجهة SCSI الاحترافية',
    nameEn: 'Small Computer System Interface',
    eraBadge: 'بطاقة توسعة متخصصة',
    accent: '#4F46E5',
    capacityRule: 'عبر بطاقة تحكم مخصصة',
    speedText: 'متحكم على هيئة Expansion Card',
    summary:
      'واجهة أقراص يتم تركيب جهاز التحكم الخاص بها (Controller) على اللوحة الأم على هيئة بطاقة توسعة.',
    details:
      'تتيح توسيع قدرات ربط الأقراص في محطات العمل والخوادم عبر بطاقة التحكم المثبّتة في شق التوسعة على اللوحة الأم.',
  },
];

export interface SSDFormItem {
  id: 'sata25' | 'msata' | 'm2sata' | 'm2nvme';
  label: string;
  subLabel: string;
  bus: string;
  notches: string;
  speedNote: string;
  desc: string;
}

export const SSD_FORMS: SSDFormItem[] = [
  {
    id: 'sata25',
    label: '2.5" SATA',
    subLabel: 'القرص المعبّأ القياسي',
    bus: 'ناقل SATA III (كابل بيانات + طاقة)',
    notches: 'موصل SATA L-Shape قياسي',
    speedNote: 'حتى ~550–600 MB/s',
    desc: 'أقراص SSD بمقاس 2.5 بوصة؛ تُوصَل بكابل SATA مباشر للوحة الأم وكابل طاقة من مزوّد القدرة.',
  },
  {
    id: 'm2nvme',
    label: 'M.2 NVMe',
    subLabel: 'أعلى أداء عبر ناقل PCIe',
    bus: 'ناقل PCIe السريع',
    notches: 'فجوة واحدة فقط (1 Notch — M-Key)',
    speedNote: '3,500 – 14,500 MB/s',
    desc: 'أقراص SSD تعمل على واجهة M.2 NVMe وتستخدم ناقل PCIe السريع، وتتميز بوجود فجوة واحدة فقط (1 Notch) عند الموصلات.',
  },
  {
    id: 'm2sata',
    label: 'M.2 SATA',
    subLabel: 'مدمج بفجوتين عند الموصلات',
    bus: 'ناقل SATA عبر مقبس M.2',
    notches: 'فجوتان عند الموصلات (2 Notches)',
    speedNote: 'أعلى سرعة وتكلفة من SATA العادية',
    desc: 'أقراص SSD تعمل على واجهة M.2 SATA وتتميز بوجود فجوتين (2 Notches) عند الموصلات، وهي أعلى سرعة وتكلفة من واجهة SATA العادية ويمكن تركيبها مكان M.2 NVMe.',
  },
  {
    id: 'msata',
    label: 'mSATA',
    subLabel: 'الشكل المصغّر السابق',
    bus: 'ناقل SATA المصغّر',
    notches: 'موصل mSATA بفجوة جانبية',
    speedNote: 'حتى ~550–600 MB/s',
    desc: 'أقراص SSD صغيرة الحجم ظهرت في الأجهزة المحمولة واللوحات المدمجة قبل انتشار معيار M.2 الموحد.',
  },
];

export interface M2SizeSpec {
  code: string;
  widthMm: number;
  lengthMm: number;
  scalePx: number;
  label: string;
  usage: string;
}

export const M2_SIZES: M2SizeSpec[] = [
  {
    code: '22110',
    widthMm: 22,
    lengthMm: 110,
    scalePx: 264,
    label: 'المقاس الأطول (Enterprise)',
    usage: 'الخوادم ومحطات العمل ومكثفات الحماية من انقطاع الطاقة.',
  },
  {
    code: '2280',
    widthMm: 22,
    lengthMm: 80,
    scalePx: 192,
    label: 'المقاس القياسي الأشهر (Standard)',
    usage: 'المقاس السائد في معظم اللوحات الأم المكتبية وأجهزة اللابتوب الحديثة.',
  },
  {
    code: '2260',
    widthMm: 22,
    lengthMm: 60,
    scalePx: 144,
    label: 'مقاس متوسط',
    usage: 'بعض اللوحات الصناعية أو الحواسيب المحمولة متوسطة الحجم.',
  },
  {
    code: '2242',
    widthMm: 22,
    lengthMm: 42,
    scalePx: 101,
    label: 'مقاس قصير للأجهزة النحيفة',
    usage: 'الأجهزة المحمولة خفيفة الوزن وبعض بطاقات التوسعة المدمجة.',
  },
  {
    code: '2230',
    widthMm: 22,
    lengthMm: 30,
    scalePx: 72,
    label: 'الأصغر حجماً (Compact)',
    usage: 'أجهزة الألعاب المحمولة والأجهزة اللوحية المصغرة.',
  },
];

export interface HddTrackInfo {
  trackIndex: number;
  label: string;
  radiusPx: number;
  armAngleDeg: number;
  note: string;
}

export const HDD_TRACKS: HddTrackInfo[] = [
  {
    trackIndex: 0,
    label: 'المسار الخارجي (Track 0)',
    radiusPx: 74,
    armAngleDeg: -14,
    note: 'أبعد مسار عن المركز؛ يضم عادةً بيانات الإقلاع الأولى وأعلى كثافة قراءة خطية مع دوران الأسطوانة.',
  },
  {
    trackIndex: 1,
    label: 'المسار المتوسط الخارجي (Track 1)',
    radiusPx: 58,
    armAngleDeg: -6,
    note: 'يمرّ كل قطاع تحت رأس القراءة والكتابة مع استمرار دوران الأسطوانة (Platter).',
  },
  {
    trackIndex: 2,
    label: 'المسار المتوسط الداخلي (Track 2)',
    radiusPx: 42,
    armAngleDeg: 3,
    note: 'يتحرك الذراع الميكانيكي (Actuator Arm) للداخل بدقة نانومترية للوصول إلى هذا المسار.',
  },
  {
    trackIndex: 3,
    label: 'المسار الداخلي (Track 3)',
    radiusPx: 26,
    armAngleDeg: 11,
    note: 'أقرب مسار إلى محور الدوران (Spindle)، وبفضل الدوران المستمر يقرأ الرأس جميع المسارات كاملة.',
  },
];

export const STORAGE_KEY_FACTS: { title: string; detail: string }[] = [
  {
    title: 'تصنيف القرص الصلب',
    detail: 'يُعد القرص الصلب من وحدات التخزين الداخلية الثانوية التي تحفظ البيانات بشكل دائم.',
  },
  {
    title: 'آلية قراءة المسارات',
    detail: 'دوران أسطوانة القرص الصلب (Platter) يمكّن رأس القراءة والكتابة من قراءة مسارات القرص كاملة.',
  },
  {
    title: 'واجهتا M.2 لأقراص SSD',
    detail: 'تعمل أقراص SSD على واجهة M.2 SATA وواجهة M.2 NVMe إلى جانب 2.5" SATA و mSATA.',
  },
  {
    title: 'الفرق في التكلفة والسرعة',
    detail: 'واجهة M.2 SATA أعلى سرعة وتكلفة من سرعة SATA العادية، بينما تعتمد M.2 NVMe على ناقل PCIe.',
  },
  {
    title: 'التمييز بعدد الفجوات (Notches)',
    detail: 'موصل M.2 SATA يحتوي على فجوتين (2 Notches)، بينما موصل M.2 NVMe يحتوي على فجوة واحدة فقط.',
  },
  {
    title: 'قاعدة التركيب التبادلي',
    detail: 'يمكن توصيل M.2 SATA مكان M.2 NVMe (في المنافذ الداعمة للناقلين)، بينما العكس غير ممكن إطلاقاً.',
  },
];

export interface StorageQuizItem {
  id: number;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export const STORAGE_QUIZ_ITEMS: StorageQuizItem[] = [
  {
    id: 1,
    question: 'كم محرك قرص صلب يمكن ربطه بكل قناة IDE واحدة على اللوحة الأم؟',
    options: ['قرص واحد فقط', 'محركان (2 قرص صلب)', 'أربعة أقراص في قناة واحدة'],
    correctIndex: 1,
    explanation: 'تمكّن واجهة IDE من ربط محركين (2 قرص صلب) لكل وحدة/قناة IDE (بنظام Master و Slave).',
  },
  {
    id: 2,
    question: 'ما تدرّج سرعات نقل البيانات في واجهة SATA بالميجابايت في الثانية؟',
    options: ['100 - 200 - 400 MB/s', '150 - 300 - 600 MB/s', '300 - 600 - 1200 MB/s'],
    correctIndex: 1,
    explanation: 'تنقل واجهة SATA البيانات بسرعة 150 ثم 300 ثم 600 ميجابايت/ثانية، ويُوصل قرص واحد فقط بكل قناة.',
  },
  {
    id: 3,
    question: 'كيف يتم تركيب جهاز التحكم الخاص بواجهة SCSI على اللوحة الأم؟',
    options: ['مدمج دائماً داخل المعالج', 'على هيئة بطاقة توسعة (Expansion Card)', 'عبر منفذ USB خلفي'],
    correctIndex: 1,
    explanation: 'واجهة SCSI يتم تركيب جهاز التحكم الخاص بها على اللوحة الأم على هيئة بطاقة توسعة.',
  },
  {
    id: 4,
    question: 'ما الذي يمكّن رأس القراءة والكتابة في القرص الصلب من قراءة مسارات القرص كاملة؟',
    options: ['حرارة وحدة التغذية', 'دوران أسطوانة القرص الصلب (Platter)', 'توصيل كابل الشاشة'],
    correctIndex: 1,
    explanation: 'دوران أسطوانة القرص الصلب (Platter) مع حركة الذراع يمكّن رأس القراءة والكتابة من الوصول لجميع المسارات.',
  },
  {
    id: 5,
    question: 'كم عدد الفجوات (Notches) الموجودة عند موصلات M.2 NVMe مقارنة بـ M.2 SATA؟',
    options: ['فجوتان في NVMe وفجوة في SATA', 'فجوة واحدة في M.2 NVMe وفجوتان في M.2 SATA', 'ثلاث فجوات في كليهما'],
    correctIndex: 1,
    explanation: 'موصل M.2 NVMe (ناقل PCIe) به Notch واحدة فقط، بينما M.2 SATA به 2 Notches.',
  },
  {
    id: 6,
    question: 'ماذا يعني الرقم 2280 في مقاسات أقراص M.2 SSD؟',
    options: ['عرض 22mm وطول 80mm', 'سرعة 2280 MB/s', 'عدد 22 سن وطول 80mm'],
    correctIndex: 0,
    explanation: 'في مقاسات M.2 (مثل 22110 و 2280 و 2260 و 2242 و 2230)، أول رقمين هما العرض 22mm والباقي يمثل الطول بالمليمتر.',
  },
];
