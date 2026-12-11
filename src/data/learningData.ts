import { GlossaryTerm, QuizQuestion } from '../types/hardware';

export interface FormFactorSpec {
  id: string;
  name: string;
  widthMm: number;
  heightMm: number;
  maxRamSlots: string;
  maxPcieSlots: string;
  m2Slots: string;
  idealCase: string;
  color: string;
  summary: string;
}

export const FORM_FACTORS: FormFactorSpec[] = [
  {
    id: 'eatx',
    name: 'E-ATX (Extended)',
    widthMm: 277,
    heightMm: 305,
    maxRamSlots: '4 – 8 شقوق',
    maxPcieSlots: 'حتى 7–8 شقوق',
    m2Slots: '4 – 5 منافذ',
    idealCase: 'Full Tower / Large Mid',
    color: '#4F46E5',
    summary: 'مخصصة لمحطات العمل، الخوادم، واللوحات الرائدة ذات دوائر VRM الضخمة.',
  },
  {
    id: 'atx',
    name: 'ATX (Standard)',
    widthMm: 244,
    heightMm: 305,
    maxRamSlots: '4 شقوق',
    maxPcieSlots: 'حتى 7 شقوق',
    m2Slots: '3 – 4 منافذ',
    idealCase: 'Mid Tower القياسي',
    color: '#107C56',
    summary: 'المعيار الذهبي الأشهر؛ توازن مثالي بين التوسعة، التبريد، ووفرة المنافذ.',
  },
  {
    id: 'matx',
    name: 'Micro-ATX (mATX)',
    widthMm: 244,
    heightMm: 244,
    maxRamSlots: '2 – 4 شقوق',
    maxPcieSlots: 'حتى 4 شقوق',
    m2Slots: '2 – 3 منافذ',
    idealCase: 'Mini / Mid Tower',
    color: '#B4721C',
    summary: 'نفس عرض ATX لكن أقصر طولاً؛ خيار اقتصادي وعملي ممتاز لمعظم التجميعات.',
  },
  {
    id: 'itx',
    name: 'Mini-ITX (SFF)',
    widthMm: 170,
    heightMm: 170,
    maxRamSlots: '2 شق فقط',
    maxPcieSlots: '1 شق x16 فقط',
    m2Slots: '1 – 2 منفذ',
    idealCase: 'ITX / SFF المدمج',
    color: '#2563EB',
    summary: 'لوحة مربعة صغيرة جداً للحواسيب المصغرة الأنيقة عالية الكثافة الهندسية.',
  },
];

export const STORAGE_COMPARISON = [
  {
    name: 'HDD (ميكانيكي 7200RPM)',
    interface: 'SATA III (AHCI)',
    seqRead: 180,
    maxLabel: '180 MB/s',
    latency: '~10 ms',
    movingParts: 'نعم (أقراص ورأس)',
    noise: 'مسموع ويهتز',
    costPerGb: 'الأرخص ($)',
    bestUse: 'الأرشفة والنسخ الاحتياطي وسعات 4TB+',
    color: '#64748B',
  },
  {
    name: '2.5" SATA SSD',
    interface: 'SATA III (AHCI)',
    seqRead: 550,
    maxLabel: '550 MB/s',
    latency: '~0.1 ms',
    movingParts: 'لا (فلاش NAND)',
    noise: 'صامت تماماً',
    costPerGb: 'اقتصادي ($$)',
    bestUse: 'تحديث الحواسيب القديمة وتخزين ثانوي',
    color: '#0D9488',
  },
  {
    name: 'M.2 NVMe PCIe 3.0 x4',
    interface: 'PCIe 3.0 (NVMe)',
    seqRead: 3500,
    maxLabel: '3,500 MB/s',
    latency: '~0.05 ms',
    movingParts: 'لا (فلاش NAND)',
    noise: 'صامت تماماً',
    costPerGb: 'متوازن ($$)',
    bestUse: 'استخدام يومي سريع وألعاب بتكلفة معقولة',
    color: '#107C56',
  },
  {
    name: 'M.2 NVMe PCIe 4.0 x4',
    interface: 'PCIe 4.0 (NVMe)',
    seqRead: 7400,
    maxLabel: '7,400 MB/s',
    latency: '~0.03 ms',
    movingParts: 'لا (فلاش NAND)',
    noise: 'صامت (يُفضّل مشتت)',
    costPerGb: 'ممتاز ($$$)',
    bestUse: 'الخيار الأمثل اليوم للنظام والألعاب والمونتاج',
    color: '#2563EB',
  },
  {
    name: 'M.2 NVMe PCIe 5.0 x4',
    interface: 'PCIe 5.0 (NVMe)',
    seqRead: 14200,
    maxLabel: '14,200 MB/s',
    latency: '~0.02 ms',
    movingParts: 'لا (فلاش NAND)',
    noise: 'صامت (مشتت قوي إلزامي)',
    costPerGb: 'مرتفع ($$$$)',
    bestUse: 'محطات العمل، تحرير 8K RAW، والبيانات الضخمة',
    color: '#B4721C',
  },
];

export const DDR_COMPARISON = [
  { metric: 'سنة الانتشار', ddr3: '2007 (قديم)', ddr4: '2014 (ناضج وشائع)', ddr5: '2021 (المعيار الحديث)' },
  { metric: 'عدد الدبابيس (DIMM)', ddr3: '240 Pins', ddr4: '288 Pins', ddr5: '288 Pins (شق مختلف!)' },
  { metric: 'سرعة النقل (MT/s)', ddr3: '800 – 2133', ddr4: '2133 – 4000+', ddr5: '4800 – 8400+' },
  { metric: 'جهد التشغيل القياسي', ddr3: '1.5V (1.35V L)', ddr4: '1.2V', ddr5: '1.1V (أوفر للطاقة)' },
  { metric: 'تنظيم الجهد (PMIC)', ddr3: 'على اللوحة الأم', ddr4: 'على اللوحة الأم', ddr5: 'مدمج على شريحة الرام' },
  { metric: 'أقصى سعة للشريحة', ddr3: '16 GB', ddr4: '32 GB', ddr5: '64 – 128 GB' },
  { metric: 'قنوات الشريحة الواحدة', ddr3: '1 × 64-bit', ddr4: '1 × 64-bit', ddr5: '2 × 32-bit مستقلتان' },
  { metric: 'تصحيح أخطاء داخلي', ddr3: 'لا يوجد (عادي)', ddr4: 'لا يوجد (عادي)', ddr5: 'On-Die ECC مدمج' },
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    difficulty: 'أساسي',
    topic: 'اللوحة الأم — الطاقة',
    question: 'ما الوظيفة الأساسية لدائرة تنظيم الجهد (VRM) المحيطة بمقبس المعالج على اللوحة الأم؟',
    options: [
      'رفع سرعة الإنترنت اللاسلكي والبلوتوث',
      'خفض جهد 12V القادم من مزود الطاقة إلى جهد دقيق ومستقر (~1.1–1.35V) لتغذية المعالج',
      'حفظ التاريخ والوقت عند فصل الكهرباء عن الحاسب',
      'تسريع قراءة ملفات النظام من قرص SATA',
    ],
    correctIndex: 1,
    explanation:
      'المعالج يعمل بجهد منخفض جداً (حوالي 1.1–1.35V) وتيار عالٍ للغاية؛ لذا تعمل دائرة VRM كمحوّل خافض للجهد (Buck Converter) متعدد المراحل لتحويل +12V بدقة وثبات وحماية المعالج من التذبذب.',
  },
  {
    id: 2,
    difficulty: 'أساسي',
    topic: 'الذاكرة العشوائية RAM',
    question: 'في لوحة أم تحتوي على 4 شقوق للذاكرة (A1, A2, B1, B2)، ما الموضعان الموصى بهما عادةً عند تركيب شريحتين فقط لتفعيل Dual-Channel؟',
    options: [
      'A1 و A2 المتجاوران بجوار المعالج',
      'B1 و B2 المتجاوران في الطرف الأبعد',
      'A2 و B2 (الشق الثاني والرابع بعيداً عن المعالج)',
      'لا يهم الترتيب إطلاقاً؛ كل الشقوق تعطي نفس الأداء',
    ],
    correctIndex: 2,
    explanation:
      'تركيب الشريحتين في A2 و B2 يفعّل القناة المزدوجة (Dual-Channel) لمضاعفة عرض النطاق، كما يمنع انعكاس الإشارة الكهربائية (Signal Reflection) في تصميم Daisy-Chain المستخدم في معظم اللوحات الحديثة.',
  },
  {
    id: 3,
    difficulty: 'أساسي',
    topic: 'المنافذ الخلفية والرسوميات',
    question: 'بعد تجميع حاسب يحتوي على بطاقة رسوميات منفصلة (GPU)، بقيت الشاشة سوداء رغم دوران المراوح. ما الخطأ الأكثر شيوعاً؟',
    options: [
      'توصيل كابل الفأرة في منفذ USB 2.0 الأسود',
      'توصيل كابل HDMI/DisplayPort في اللوحة الأم بدلاً من بطاقة الرسوميات المنفصلة',
      'تركيب قرص NVMe في المنفذ العلوي الأول',
      'عدم تركيب هوائي الـ Wi-Fi الخلفي',
    ],
    correctIndex: 1,
    explanation:
      'عند تركيب بطاقة رسوميات خارجية في شق PCIe x16، يجب دائماً توصيل كابل الشاشة بمنافذ البطاقة نفسها في الخلف؛ لأن منافذ اللوحة الأم تتصل بالمعالج المدمج (iGPU) فقط والذي غالباً ما يتعطل تلقائياً أو لا يوجد أصلاً.',
  },
  {
    id: 4,
    difficulty: 'أساسي',
    topic: 'BIOS و CMOS',
    question: 'لاحظت أن ساعة وتاريخ الحاسب يعودان لسنوات سابقة كلما فصلت كابل الكهرباء مع رسالة خطأ CMOS. ما السبب الأرجح؟',
    options: [
      'تلف بطاقة الرسوميات GPU',
      'امتلاء مساحة قرص NVMe SSD',
      'نفاد بطارية الليثيوم الفضية CR2032 على اللوحة الأم',
      'عدم تفعيل ملف XMP للذاكرة',
    ],
    correctIndex: 2,
    explanation:
      'بطارية CR2032 بجهد 3 فولت مسؤولة عن تغذية ساعة النظام الحقيقية (RTC) وحفظ إعدادات CMOS عند فصل الكهرباء. استبدالها بسيط وغير مكلف ويعيد النظام لطبيعته فوراً.',
  },
  {
    id: 5,
    difficulty: 'متوسط',
    topic: 'شقوق التوسعة PCIe',
    question: 'لماذا يجب تركيب بطاقة الرسوميات (GPU) في أقرب شق PCIe x16 للمعالج المركزي؟',
    options: [
      'لأنه الشق الوحيد المتصل بكابل SATA III',
      'لأنه متصل مباشرة بـ 16 مساراً سريعاً من المعالج دون المرور بالشريحة الرئيسية',
      'لأن الشقوق السفلية لا تحتوي على كهرباء',
      'فقط لتحسين الشكل الجمالي داخل الصندوق',
    ],
    correctIndex: 1,
    explanation:
      'الشق الأول يرتبط مباشرة بمتحكم PCIe داخل المعالج بـ 16 مساراً كاملة وبأقل زمن استجابة وأقصر مسافة نحاسية، وغالباً ما يكون مدعماً بالفولاذ؛ بينما الشقوق السفلية تتصل عادةً بالشريحة PCH بـ 4 مسارات فقط.',
  },
  {
    id: 6,
    difficulty: 'متوسط',
    topic: 'منافذ التخزين',
    question: 'كم تبلغ تقريباً السرعة القصوى الفعلية لمنفذ SATA III مقارنةً بقرص M.2 NVMe PCIe 4.0 x4؟',
    options: [
      'SATA أسرع بمرتين من NVMe',
      'كلاهما يعمل بنفس السرعة (550 MB/s)',
      'SATA حوالي 550–600 MB/s، بينما NVMe Gen4 يصل إلى ~7,000–7,500 MB/s',
      'SATA يصل إلى 5,000 MB/s وNVMe إلى 10,000 MB/s',
    ],
    correctIndex: 2,
    explanation:
      'حد معيار SATA III هو 6 جيجابت/ثانية (حوالي 550–600 ميجابايت/ثانية فعلياً)، بينما يستفيد NVMe Gen4 من 4 مسارات PCIe وبروتوكول حديث ليصل إلى أكثر من 12 ضعف سرعة SATA SSD.',
  },
  {
    id: 7,
    difficulty: 'متوسط',
    topic: 'أمان التركيب والطاقة',
    question: 'ما الخطر الشديد عند استخدام كابلات مزود طاقة معياري (Modular PSU) من شركة أو موديل مختلف؟',
    options: [
      'لا يوجد أي خطر؛ جميع كابلات المزودات موحدة من الجهتين',
      'سينخفض تردد الذاكرة العشوائية قليلاً فقط',
      'ترتيب الدبابيس في جهة الـ PSU غير موحّد، مما قد يرسل 12V لمسار أرضي أو 5V ويحرق القطع فوراً',
      'ستعمل المراوح بالاتجاه المعاكس فقط',
    ],
    correctIndex: 2,
    explanation:
      'معيار ATX يوحّد ترتيب الدبابيس في جهة اللوحة الأم والقطع فقط، أما جهة مزود الطاقة المعياري فتختلف بين الشركات وحتى بين موديلات نفس الشركة! استخدم دائماً الكابلات المرفقة مع المزود نفسه.',
  },
  {
    id: 8,
    difficulty: 'متوسط',
    topic: 'معمارية اللوحة الأم',
    question: 'أين ذهبت وظائف "الجسر الشمالي" (Northbridge) الذي كان موجوداً في اللوحات الأم القديمة؟',
    options: [
      'أُلغيت ولم يعد الحاسب يحتاجها',
      'نُقلت إلى داخل مزود الطاقة PSU',
      'دُمجت مباشرة داخل المعالج المركزي (CPU) لتقليل زمن الاستجابة وزيادة السرعة',
      'نُقلت إلى شريحة الصوت المعزولة',
    ],
    correctIndex: 2,
    explanation:
      'في المعماريات الحديثة دُمج متحكم الذاكرة (IMC) ومسارات PCIe الرئيسية داخل المعالج نفسه، وبقيت شريحة واحدة فقط على اللوحة الأم تُعرف باسم Chipset / PCH لإدارة المنافذ والتخزين الإضافي.',
  },
  {
    id: 9,
    difficulty: 'متوسط',
    topic: 'التبريد واللوحة الأم',
    question: 'ماذا يعني الدبوس الرابع في رأس المروحة القياسي (4-Pin PWM Fan Header)؟',
    options: [
      'تشغيل إضاءة ARGB للمروحة',
      'إرسال نبضات رقمية لتنظيم سرعة دوران المروحة بدقة حسب حرارة النظام',
      'توفير خط طاقة إضافي بجهد 24 فولت',
      'قياس رطوبة الهواء داخل صندوق الحاسب',
    ],
    correctIndex: 1,
    explanation:
      'دبابيس 4-Pin هي: أرضي (GND)، طاقة (+12V)، حساس سرعة (Tachometer RPM)، وإشارة PWM (تضمين عرض النبضة) للتحكم السلس والهادئ بسرعة المروحة دون خفض الجهد.',
  },
  {
    id: 10,
    difficulty: 'متقدم',
    topic: 'الذاكرة DDR5',
    question: 'ما التغيير المعماري البارز الذي قدمته شرائح DDR5 مقارنةً بـ DDR4 في إدارة الطاقة؟',
    options: [
      'زيادة الجهد إلى 1.8V لتحسين الثبات',
      'نقل شريحة تنظيم الجهد (PMIC) من اللوحة الأم إلى شريحة الذاكرة DDR5 نفسها',
      'إلغاء الحاجة لقناة مزدوجة',
      'استخدام كابل SATA للطاقة لكل شريحة رام',
    ],
    correctIndex: 1,
    explanation:
      'تتلقى DDR5 جهد 5V من اللوحة وتقوم شريحة PMIC المدمجة على كل قطعة رام بتحويله وتنظيمه بدقة إلى 1.1V، مما يقلل الضوضاء الكهربائية ويحسن استقرار الترددات العالية جداً.',
  },
  {
    id: 11,
    difficulty: 'متقدم',
    topic: 'تسلسل الإقلاع',
    question: 'ما الترتيب الصحيح لمراحل إقلاع الحاسب من لحظة ضغط زر التشغيل حتى سطح المكتب؟',
    options: [
      'نظام التشغيل ← POST ← مزود الطاقة ← Bootloader',
      'إشارة PS_ON# و PWR_OK ← تفعيل VRM/CPU ← فحص POST من UEFI ← تهيئة RAM/GPU ← Bootloader ← نواة النظام',
      'فحص POST ← ضغط زر التشغيل ← VRM ← تحميل نواة النظام',
      'تحميل RAM ← تشغيل الشاشة ← إشارة PWR_OK ← BIOS',
    ],
    correctIndex: 1,
    explanation:
      'تبدأ الطاقة أولاً وتستقر (PWR_OK)، ثم يغذي VRM المعالج، فيقرأ UEFI/BIOS لإجراء فحص POST، تليها معايرة RAM وتفعيل GPU، ثم قراءة Bootloader من التخزين لتحميل نواة نظام التشغيل.',
  },
  {
    id: 12,
    difficulty: 'متقدم',
    topic: 'تصميم اللوحة الأم PCB',
    question: 'لماذا نرى خطوطاً نحاسية متعرجة كالأفعى (Serpentine Traces) بين مقبس المعالج وشقوق RAM على اللوحة الأم؟',
    options: [
      'للزينة وجمال مظهر اللوحة الأم فقط',
      'لمطابقة طول جميع مسارات الإشارة (Length Matching) بحيث تصل البيانات في نفس اللحظة بالبيكو-ثانية',
      'لزيادة حرارة اللوحة الأم في الشتاء',
      'لتقليل كمية النحاس المستخدمة في التصنيع',
    ],
    correctIndex: 1,
    explanation:
      'عند ترددات جيجاهرتز العالية، يؤثر اختلاف طول بمليمتر واحد على توقيت وصول الإشارة الكهربائية (Clock Skew)! لذا يُعرّج المهندسون المسارات الأقصر لتتساوى أطوال جميع الخطوط المتوازية بدقة متناهية.',
  },
];

export const GLOSSARY_TERMS: GlossaryTerm[] = [
  {
    term: 'POST',
    fullName: 'Power-On Self-Test',
    arabicName: 'الاختبار الذاتي عند التشغيل',
    category: 'الإقلاع والنظام',
    definition: 'سلسلة فحوصات سريعة يجريها UEFI/BIOS فور تشغيل الحاسب للتأكد من سلامة المعالج والذاكرة وكرت الشاشة والأقراص قبل تحميل نظام التشغيل.',
  },
  {
    term: 'UEFI / BIOS',
    fullName: 'Unified Extensible Firmware Interface',
    arabicName: 'البرنامج الثابت للوحة الأم',
    category: 'الإقلاع والنظام',
    definition: 'البديل الحديث للـ BIOS التقليدي؛ يربط العتاد بنظام التشغيل، ويدعم الفأرة والواجهة الرسومية والأقراص الأكبر من 2TB (GPT) والإقلاع الآمن Secure Boot.',
  },
  {
    term: 'VRM',
    fullName: 'Voltage Regulator Module',
    arabicName: 'وحدة تنظيم الجهد',
    category: 'الطاقة واللوحة الأم',
    definition: 'دائرة إلكترونية متعددة المراحل حول مقبس المعالج تخفض جهد +12V إلى ~1.1–1.35V مستقر وعالي التيار لتغذية المعالج بأمان.',
    example: '16+2+1 Phase 90A SPS',
  },
  {
    term: 'PCH / Chipset',
    fullName: 'Platform Controller Hub',
    arabicName: 'الشريحة الرئيسية (مجموعة الشرائح)',
    category: 'الطاقة واللوحة الأم',
    definition: 'شريحة مركزية على اللوحة الأم تدير المنافذ الطرفية (USB, SATA, LAN, Audio) وشقوق التوسعة الإضافية وتربطها بالمعالج عبر ناقل DMI.',
    example: 'Intel Z790 / B760 • AMD X670E / B650',
  },
  {
    term: 'PCIe Lanes',
    fullName: 'PCI Express Serial Lanes',
    arabicName: 'مسارات ناقل التوسعة السريع',
    category: 'النواقل والتوسعة',
    definition: 'قنوات اتصال نقطية مزدوجة الاتجاه لنقل البيانات؛ تأخذ بطاقة الرسوميات 16 مساراً (x16) ويأخذ قرص NVMe غالباً 4 مسارات (x4).',
  },
  {
    term: 'DMI',
    fullName: 'Direct Media Interface',
    arabicName: 'واجهة الوسائط المباشرة',
    category: 'النواقل والتوسعة',
    definition: 'الجسر السريع الذي يربط المعالج المركزي بشريحة اللوحة الأم (Chipset/PCH) لنقل بيانات USB وSATA والشبكة وأقراص M.2 الثانوية.',
  },
  {
    term: 'LGA / PGA',
    fullName: 'Land / Pin Grid Array',
    arabicName: 'مصفوفة الوسادات / الدبابيس',
    category: 'المعالج CPU',
    definition: 'في LGA تكون الدبابيس داخل مقبس اللوحة الأم (Intel الحديثة وAMD AM5)، بينما في PGA تكون الدبابيس مثبتة أسفل المعالج نفسه (AMD AM4).',
  },
  {
    term: 'IPC',
    fullName: 'Instructions Per Clock',
    arabicName: 'التعليمات لكل نبضة ساعة',
    category: 'المعالج CPU',
    definition: 'مقياس كفاءة معمارية المعالج؛ يوضح عدد التعليمات المنجزة في كل دورة تردد واحدة، وهو لا يقل أهمية عن رقم الجيجاهرتز (GHz).',
  },
  {
    term: 'TDP',
    fullName: 'Thermal Design Power',
    arabicName: 'قدرة التصميم الحراري',
    category: 'المعالج CPU',
    definition: 'القيمة التقديرية بالواط لكمية الحرارة التي يولّدها المعالج ويجب على نظام التبريد تشتيتها للحفاظ على الأداء الأساسي.',
  },
  {
    term: 'SMT',
    fullName: 'Simultaneous Multithreading',
    arabicName: 'تعدد الخيوط المتزامن',
    category: 'المعالج CPU',
    definition: 'تقنية (تسميها Intel: Hyper-Threading) تمكّن النواة الفيزيائية الواحدة من معالجة خيطي أوامر (2 Threads) في نفس الوقت لاستغلال الموارد الخاملة.',
  },
  {
    term: 'XMP / EXPO',
    fullName: 'Extreme Memory Profile',
    arabicName: 'ملف تسريع الذاكرة الجاهز',
    category: 'الذاكرة RAM',
    definition: 'إعداد مبرمج مسبقاً داخل شرائح RAM يُفعّل بضغطة زر في BIOS لتشغيل الذاكرة بترددها وتواقيتها المعلنة بدلاً من السرعة الافتراضية البطيئة.',
    example: 'Intel XMP 3.0 • AMD EXPO',
  },
  {
    term: 'CAS Latency',
    fullName: 'Column Address Strobe (CL)',
    arabicName: 'زمن تأخير الذاكرة',
    category: 'الذاكرة RAM',
    definition: 'عدد نبضات الساعة بين لحظة طلب المعالج لبيان معين من RAM ولحظة جاهزيته (مثل CL16 أو CL30). الأصغر أفضل عند نفس التردد.',
  },
  {
    term: 'NVMe',
    fullName: 'Non-Volatile Memory Express',
    arabicName: 'بروتوكول الذاكرة غير المتطايرة السريع',
    category: 'التخزين',
    definition: 'بروتوكول اتصال حديث صُمم خصيصاً لأقراص SSD عبر ناقل PCIe، يدعم عشرات آلاف طوابير الأوامر المتوازية مقارنة بطابور واحد في AHCI/SATA.',
  },
  {
    term: 'IOPS',
    fullName: 'Input/Output Operations Per Second',
    arabicName: 'عمليات الإدخال والإخراج بالثانية',
    category: 'التخزين',
    definition: 'يقيس سرعة القرص في التعامل مع آلاف الملفات الصغيرة العشوائية، وهو العامل الأهم لسرعة استجابة نظام التشغيل والبرامج.',
  },
  {
    term: 'TBW',
    fullName: 'Terabytes Written',
    arabicName: 'إجمالي التيرابايتات المكتوبة',
    category: 'التخزين',
    definition: 'مؤشر العمر الافتراضي لتحمّل خلايا الفلاش في قرص SSD قبل انتهاء ضمان الكتابة (مثلاً 600 TBW تعني كتابة 164GB يومياً لعشر سنوات!).',
  },
  {
    term: 'PWM',
    fullName: 'Pulse Width Modulation',
    arabicName: 'تضمين عرض النبضة',
    category: 'التبريد والطاقة',
    definition: 'طريقة ذكية للتحكم في سرعة المراوح (4-Pin) وتنظيم جهد VRM عبر تشغيل وإطفاء الإشارة بنبضات سريعة جداً بنسب زمنية متغيرة.',
  },
  {
    term: 'ARGB vs RGB',
    fullName: 'Addressable RGB (5V vs 12V)',
    arabicName: 'الإضاءة القابلة للعنونة',
    category: 'التوصيلات',
    definition: 'ARGB (ثلاثي الدبابيس 5V) يسمح بتلوين كل مصباح LED بلون مستقل، بينما RGB (رباعي 12V) يعرض لوناً واحداً موحداً للشريط بالكامل. غير متوافقين كهربائياً!',
  },
  {
    term: '80 PLUS',
    fullName: 'PSU Efficiency Certification',
    arabicName: 'شهادة كفاءة مزود الطاقة',
    category: 'التبريد والطاقة',
    definition: 'تصنيف عالمي يضمن أن كفاءة تحويل الكهرباء في المزود لا تقل عن 80%، ويتدرج من Bronze إلى Silver وGold وPlatinum وTitanium.',
  },
  {
    term: '12V-2x6',
    fullName: 'ATX 3.1 GPU Power Connector',
    arabicName: 'موصل طاقة البطاقات الحديث',
    category: 'التبريد والطاقة',
    definition: 'الإصدار المحسّن والأكثر أماناً من كابل 12VHPWR (ذو 12+4 دبابيس) القادر على تزويد بطاقات الرسوميات الحديثة حتى 600 واط عبر كابل واحد.',
  },
  {
    term: 'Bottleneck',
    fullName: 'System Performance Bottleneck',
    arabicName: 'عنق الزجاجة',
    category: 'الأداء والتوافق',
    definition: 'تفاوت كبير في القوة بين قطعتين (مثل معالج قديم جداً مع بطاقة رسوميات رائدة) بحيث تُقيّد القطعة الأضعف أداء القطعة الأقوى وتمنع استغلالها كاملاً.',
  },
];
