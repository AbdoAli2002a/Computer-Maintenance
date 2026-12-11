export interface ArchitectureNode {
  id: string;
  titleAr: string;
  titleEn: string;
  category: 'cpu' | 'chipset' | 'highspeed' | 'io';
  busName: string;
  roleAr: string;
  connectionDetail: string;
}

export const ARCHITECTURE_NODES: ArchitectureNode[] = [
  {
    id: 'cpu',
    titleAr: 'المعالج المركزي',
    titleEn: 'Intel Core 2 Processor',
    category: 'cpu',
    busName: 'Front Side Bus (FSB)',
    roleAr: 'وحدة المعالجة المركزية التي تنفذ التعليمات والعمليات الحسابية والمنطقية.',
    connectionDetail:
      'يتصل المعالج مباشرة بشريحة الجسر الشمالي (Northbridge) عبر الناقل الأمامي السريع (Front Side Bus — FSB).',
  },
  {
    id: 'northbridge',
    titleAr: 'شريحة الجسر الشمالي',
    titleEn: 'Northbridge Chip',
    category: 'chipset',
    busName: 'FSB / Memory Bus / PCIe / DMI',
    roleAr:
      'المتحكم الرئيسي بالاتصالات عالية السرعة في المعمارية الكلاسيكية؛ يربط المعالج بالذاكرة وبطاقة الرسوميات والجسر الجنوبي.',
    connectionDetail:
      'تتفرع منه خطوط سريعة مباشرة نحو وحدات الذاكرة RAM (قناتي DDR2) ومنفذ PCI Express x16 للرسوميات، ويرتبط بالجسر الجنوبي عبر واجهة DMI.',
  },
  {
    id: 'ram',
    titleAr: 'وحدات الذاكرة العشوائية',
    titleEn: 'System Memory (DDR2 Ch A & B)',
    category: 'highspeed',
    busName: 'Dual Channel DDR2 Bus',
    roleAr:
      'الذاكرة الرئيسية للنظام؛ تتوزع في المخطط على قناتين: القناة A (فتحتان DDR2) والقناة B (فتحتان DDR2).',
    connectionDetail:
      'تتصل مباشرة بالجسر الشمالي لتوفير أقصى عرض نطاق وأقل زمن تأخير ممكن مع المعالج.',
  },
  {
    id: 'pcie-gfx',
    titleAr: 'بطاقة الرسوميات',
    titleEn: 'PCI Express x16 Graphics',
    category: 'highspeed',
    busName: 'PCI Express x16 Bus',
    roleAr: 'منفذ التوسعة فائق السرعة المخصص لبطاقة العرض الرسومية (Graphics Card).',
    connectionDetail:
      'يرتبط مباشرة بالجسر الشمالي نظراً لحاجة المعالجة الرسومية إلى تدفق بيانات ضخم وسريع مع المعالج والذاكرة.',
  },
  {
    id: 'southbridge',
    titleAr: 'شريحة الجسر الجنوبي',
    titleEn: 'Southbridge Chip',
    category: 'chipset',
    busName: 'DMI Interface',
    roleAr:
      'المتحكم في وحدات الإدخال والإخراج الطرفية والمنافذ الأبطأ نسبياً وإدارة الطاقة والتوقيت.',
    connectionDetail:
      'يتصل بالجسر الشمالي عبر وصلة DMI Interface، ويدير كلاً من BIOS، ومنافذ SATA وUSB، وإدارة الطاقة، وتوليد النبضات، وناقل PCI.',
  },
  {
    id: 'bios',
    titleAr: 'ذاكرة النظام الأساسية',
    titleEn: 'BIOS (Flash Memory)',
    category: 'io',
    busName: 'SPI / LPC Bus',
    roleAr: 'ذاكرة فلاش غير متطايرة تحتوي على البرنامج الثابت لبدء التشغيل وفحص العتاد (POST).',
    connectionDetail: 'مرتبطة مباشرة بشريحة الجسر الجنوبي لتمرير تعليمات الإقلاع عند تشغيل الحاسب.',
  },
  {
    id: 'sata-usb',
    titleAr: 'منافذ التخزين والمحيطيات',
    titleEn: 'Serial ATA & USB Ports',
    category: 'io',
    busName: 'Southbridge I/O Controllers',
    roleAr: 'توصيل الأقراص الصلبة ومحركات الأقراص عبر SATA، والأجهزة الطرفية عبر منافذ USB.',
    connectionDetail: 'يديرهما الجسر الجنوبي لإبعاد حركة البيانات الطرفية عن عنق الزجاجة بين المعالج والذاكرة.',
  },
  {
    id: 'power-clock-pci',
    titleAr: 'إدارة الطاقة والتوقيت وناقل PCI',
    titleEn: 'Power Mgmt • Clock Gen • PCI Bus',
    category: 'io',
    busName: 'System Control & Legacy Expansion',
    roleAr:
      'تنظيم حالات الطاقة (Power Management)، توليد إشارات التزامن (Clock Generation)، وتشغيل فتحات التوسعة القياسية PCI Bus.',
    connectionDetail: 'عناصر تحكم وتوسعة متصلة بشريحة الجسر الجنوبي ضمن منظومة اللوحة الأم.',
  },
];

export interface MarkingSpecRow {
  id: string;
  labelAr: string;
  answer: string;
  hint: string;
  highlightToken: string;
}

export const CPU_Q6600_SPECS: MarkingSpecRow[] = [
  {
    id: 'name',
    labelAr: 'اسم الوحدة',
    answer: 'Intel Core 2 Quad Q6600',
    hint: 'يُقرأ من السطر الأول والثاني على سطح المعالج: INTEL CORE 2 QUAD + الطراز Q6600',
    highlightToken: 'Q6600',
  },
  {
    id: 'tech',
    labelAr: 'تقنية العمل',
    answer: 'Core 2 Quad (معالج رباعي النواة)',
    hint: 'كلمة QUAD تدل على احتواء الرقاقة على أربع أنوية معالجة.',
    highlightToken: 'CORE™2 QUAD',
  },
  {
    id: 'cache',
    labelAr: 'حجم الذاكرة المخبأة',
    answer: '8 MB (ذاكرة كاش L2 بسعة 8 ميجابايت)',
    hint: 'الرمز 8M في السطر الرابع يعني 8MB L2 Cache.',
    highlightToken: '8M',
  },
  {
    id: 'fsb',
    labelAr: 'سرعة الناقل الأمامي',
    answer: '1066 MHz (FSB)',
    hint: 'الرقم 1066 بعد علامة الكسر في السطر الرابع يحدد تردد الناقل الأمامي.',
    highlightToken: '1066',
  },
  {
    id: 'freq',
    labelAr: 'تردد الوحدة',
    answer: '2.40 GHz',
    hint: 'القيمة الأولى في السطر الرابع 2.40GHZ تعبّر عن سرعة الساعة القياسية للمعالج.',
    highlightToken: '2.40GHZ',
  },
];

export interface InstallationStep {
  step: number;
  title: string;
  detail: string;
  visualType: string;
  caution?: string;
}

export const CPU_INSTALL_STEPS: InstallationStep[] = [
  {
    step: 1,
    title: 'تهيئة اللوحة على سطح معزول',
    detail:
      'ضع اللوحة الأم فوق كيس أو فرش مضاد للكهرباء الساكنة (Anti-Static) على سطح صلب ومستوٍ لمنع انحناء اللوحة أو تلف الدوائر.',
    visualType: 'antistatic',
  },
  {
    step: 2,
    title: 'تحرير ذراع التثبيت المعدني',
    detail:
      'حدد مقبس المعالج (Socket)، ثم اضغط على الذراع المعدني (Metal Lever) قليلاً للأسفل وبعيداً عن القاعدة لتحريره، وارفعه للخلف بالكامل.',
    visualType: 'lever-open',
  },
  {
    step: 3,
    title: 'فتح الإطار وإزالة الغطاء الواقي',
    detail:
      'اضغط برفق على بروز الإطار المعدني وافتحه للخلف، ثم أزل الغطاء البلاستيكي الواقي (Protective Cover) مع تجنب لمس سنون القاعدة تماماً.',
    visualType: 'cover-remove',
    caution: 'لا تلمس الإبر/السنون الحساسة داخل مقبس LGA أبداً لأن أي التواء يتلف القاعدة.',
  },
  {
    step: 4,
    title: 'إمساك المعالج من الحواف الجانبية',
    detail:
      'امسك المعالج من حوافه الجانبية فقط بإصبعي الإبهام والسبابة دون لمس نقاط التلامس الذهبية السفلية أو المكونات السطحية.',
    visualType: 'edge-grip',
  },
  {
    step: 5,
    title: 'مطابقة دليل التركيب (Notches & Triangle)',
    detail:
      'طابق الفجوتين الجانبيتين في ركيزة المعالج مع البروزين في قاعدة المقبس، وتأكد من مطابقة المثلث الذهبي بركن المعالج مع علامة الركن رقم 1 بالمقبس.',
    visualType: 'align-notches',
  },
  {
    step: 6,
    title: 'إنزال المعالج رأسياً برفق',
    detail:
      'أنزل المعالج أفقياً وموازياً لسطح القاعدة بهدوء تام حتى يستقر في مكانه بوزنه الطبيعي دون أي دفع أو ضغط على الإطلاق.',
    visualType: 'drop-vertical',
    caution: 'المعالج يسقط في مكانه بسلاسة دون قوة؛ إذا لم يستقر لا تضغط وتأكد من الاتجاه.',
  },
  {
    step: 7,
    title: 'إغلاق الإطار المعدني فوق المعالج',
    detail:
      'أنزل الإطار المعدني (Load Plate) فوق المعالج؛ ستلاحظ أنه لا ينغلق بالكامل في هذه اللحظة حتى يتم الضغط بذراع القفل.',
    visualType: 'close-frame',
  },
  {
    step: 8,
    title: 'تثبيت ذراع القفل في مكانه',
    detail:
      'اضغط برفق على حافة الغطاء أثناء إنزال الذراع المعدني للأسفل وأدخله أسفل نتوء التثبيت بالقاعدة حتى يستقر بإحكام. (وللفك تُعكس هذه الخطوات).',
    visualType: 'lock-lever',
  },
];

export const CPU_SAFETY_NOTES: string[] = [
  'امسك المعالج من جانبيه فقط دون لمس نقاط التوصيل السفلية أو المكونات الدقيقة.',
  'تجنب تماماً لمس سنون/دبابيس القاعدة داخل مقبس اللوحة الأم لشدة حساسيتها.',
  'المعالج لا يركب إلا في اتجاه واحد فقط يحدده المثلث الذهبي والفجوات (قاعدة السن رقم 1 — Pin-1 Rule).',
  'يجب إدخال المعالج بشكل أفقي وموازٍ تماماً للقاعدة دون أي إمالة جانبية.',
  'إذا واجهت أي صعوبة أو مقاومة فلا تستخدم القوة أبداً؛ راجع التوافقية مع اللوحة واتجاه دليل التركيب.',
];

export const RAM_STICKER_SPECS: MarkingSpecRow[] = [
  {
    id: 'form',
    labelAr: 'شكل الذاكرة',
    answer: 'DIMM (240-Pin Desktop Module)',
    hint: 'طول اللوحة القياسي للحواسيب المكتبية مع فجوة واحدة أسفل الموصل يناسب شقوق DIMM.',
    highlightToken: 'DIMM',
  },
  {
    id: 'type',
    labelAr: 'نوع الذاكرة',
    answer: 'DDR3 SDRAM (سعة 8GB: شريحتان × 4GB)',
    hint: 'موضح على الملصق DDR3-1600 ومعه التكوين 4GBx2.',
    highlightToken: 'DDR3',
  },
  {
    id: 'speed',
    labelAr: 'السرعة والتوقيت',
    answer: '1600 MHz (PC3-12800 • CL9-9-9-24)',
    hint: 'DDR3-1600 يعبر عن التردد، وPC3-12800 عن عرض النطاق النظري 12.8 GB/s.',
    highlightToken: '1600 / PC3-12800',
  },
  {
    id: 'voltage',
    labelAr: 'الجهد الكهربي',
    answer: '1.5V (فولت)',
    hint: 'آخر رقم في سطر المواصفات السفلي 1.5v يحدد جهد التشغيل القياسي لـ DDR3.',
    highlightToken: '1.5v',
  },
  {
    id: 'slot',
    labelAr: 'فتحة الذاكرة المتوافقة',
    answer: 'منفذ DDR3 DIMM على اللوحة الأم',
    hint: 'لا يمكن تركيب شريحة DDR3 في فتحات DDR2 أو DDR4 لاختلاف موضع الفجوة والجهد.',
    highlightToken: 'DDR3 Slot',
  },
];

export const RAM_INSTALL_STEPS: InstallationStep[] = [
  {
    step: 1,
    title: 'تحديد المنافذ وترتيب التركيب',
    detail:
      'حدّد فتحات الذاكرة المطلوبة وفق كتيب اللوحة الأم (مثل DIMM0/1/2 أو DDR1/2/3)، خاصة عند استخدام وضع القناة المزدوجة (Dual Channel).',
    visualType: 'ram-slots',
  },
  {
    step: 2,
    title: 'فتح العتلات البلاستيكية الجانبية',
    detail:
      'ادفع المزالج/العتلات البلاستيكية الموجودة على طرفي شق الذاكرة للخارج حتى تصبح في وضع الفتح الكامل.',
    visualType: 'ram-latches',
  },
  {
    step: 3,
    title: 'محاذاة الفجوة (Notch Alignment)',
    detail:
      'قارن الفجوة السفلية في موصل شريحة الذاكرة مع البروز الموجود داخل شق اللوحة الأم؛ لا تطابقها إلا في اتجاه واحد فقط.',
    visualType: 'ram-notch',
  },
  {
    step: 4,
    title: 'الإدخال العمودي بزاوية 90 درجة',
    detail:
      'أمسك الشريحة من الحافة العلوية والجانبين دون لمس الشرائح الإلكترونية، وأنزلها عمودياً داخل المجرى بزاوية 90° تماماً.',
    visualType: 'ram-90deg',
  },
  {
    step: 5,
    title: 'الضغط المتساوي حتى سماع صوت «تكة»',
    detail:
      'اضغط بإبهاميك على طرفي الشريحة العلويين بقوة معتدلة ومتساوية بزاوية 90° حتى تغلق العتلات الجانبية وتسمع صوت طقطقة القفل.',
    visualType: 'ram-click',
  },
  {
    step: 6,
    title: 'التحقق النهائي من استقرار العتلتين',
    detail:
      'افحص طرفي الشريحة للتأكد من إغلاق العتلتين البلاستيكيتين بإحكام داخل الفتحتين الجانبيتين على اللوحة قبل توصيل الكهرباء.',
    visualType: 'ram-verify',
  },
];

export const RAM_CRITICAL_RULES: { title: string; detail: string; tag: string }[] = [
  {
    tag: 'حماية اللوحة',
    title: 'تثبيت اللوحة على سطح مستوٍ',
    detail: 'يجب أن تستقر اللوحة الأم على سطح مستوٍ صلب قبل الضغط لتركيب الذاكرة حتى لا تنثني أو تنكسر مساراتها.',
  },
  {
    tag: 'التوافقية',
    title: 'منع خلط أنواع مختلفة',
    detail: 'لا تركّب نوعين مختلفين من الذاكرة معاً على نفس اللوحة (مثل خلط أجيال أو تقنيات غير مدعومة معاً).',
  },
  {
    tag: 'ترتيب الفتحات',
    title: 'البدء بالمنفذ الأول والسعة الأكبر',
    detail: 'ابدأ دائماً بالمنفذ الأول (DIMM0/DDR1) ما لم يوصِ الكتيب بغير ذلك، وفي DIMM ركّب الشريحة ذات السعة الأكبر أولاً.',
  },
  {
    tag: 'ذاكرة SIMM القديمة',
    title: 'تركيب أزواج وبزاوية 45–60°',
    detail: 'تُركب شرائح SIMM في أزواج متماثلة (1&2 أو 3&4)، وتُدخل مائلة بزاوية 45–60° ثم تُدفع أفقياً حتى تثبت عمودياً بزاوية 90°.',
  },
  {
    tag: 'ذاكرة RDRAM',
    title: 'ملء المنافذ الفارغة بـ C-RIMM',
    detail: 'في أنظمة RDRAM القديمة يجب ملء أي منفذ ذاكرة غير مستخدم بشريحة مواءمة/إنهاء تُسمى C-RIMM لاستمرار الدائرة.',
  },
  {
    tag: 'الفحص المسبق',
    title: 'التحقق من Bus Speed وVoltage',
    detail: 'تأكد قبل التركيب من مطابقة تردد الذاكرة لسرعة الناقل (أو أعلى) وتوافق الجهد الكهربي وفصل كابل الطاقة وتفريغ الشحنات.',
  },
];

export const EXPANSION_STEPS: InstallationStep[] = [
  {
    step: 1,
    title: 'تحرير دعامة تثبيت البطاقات أو المسمار',
    detail:
      'إذا كان صندوق الحاسب يحتوي على دعامة مشتركة (Expansion Card Bracket)، فك مساميرها وارفعها؛ أو فك المسمار الفردي للفتحة المطلوبة.',
    visualType: 'bracket',
  },
  {
    step: 2,
    title: 'إزالة الغطاء المعدني للفتحة الجديدة',
    detail:
      'عند التركيب في منفذ جديد فارغ، فك وأزل الغطاء المعدني الخلفي (Expansion Slot Cover) الموازي لمجرى التوسعة على اللوحة الأم.',
    visualType: 'slot-cover',
  },
  {
    step: 3,
    title: 'فك البطاقة القديمة عند الاستبدال',
    detail:
      'افصل كافة الأسلاك المتصلة بالبطاقة، فك مسمار التثبيت، ثم أمسكها من الحافة العلوية واسحبها لأعلى بتساوٍ بحركة ارتجاعية خفيفة للأمام والخلف.',
    visualType: 'pull-card',
  },
  {
    step: 4,
    title: 'تجهيز البطاقة واختيار المنفذ المتوافق',
    detail:
      'اختر المنفذ المتوافق على اللوحة (مثل PCIe أو AGP أو PCI أو ISA قديماً)، وأخرج البطاقة الجديدة ممسكاً إياها من الحواف دون لمس الموصلات السفلية.',
    visualType: 'choose-slot',
  },
  {
    step: 5,
    title: 'المحاذاة والإدخال العمودي المحسوب',
    detail:
      'حاذي الموصلات السفلية مع المجرى واللسان المعدني الخلفي مع فتحة الصندوق، ثم اضغط عمودياً برفق وثبات حتى تستقر كل نقاط الاتصال.',
    visualType: 'seat-card',
  },
  {
    step: 6,
    title: 'تثبيت مسمار الصندوق والتحقق من الثبات',
    detail:
      'اربط مسمار التثبيت في هيكل الصندوق (أو أعد دعامة التثبيت لمكانها)، وتأكد من ثبات البطاقة وعدم وجود ميلان قبل إغلاق الغطاء.',
    visualType: 'tighten-screw',
  },
];

export const EXPANSION_NOTES: string[] = [
  'تحقق من توافق واجهة التوصيل بدقة (مثال: بطاقة AGP 2x تتطلب لوحة تدعم نفس المعايير والجهد).',
  'لا تحاول أبداً تركيب بطاقة في نوع منفذ مختلف (مثل إقحام بطاقة PCI في منفذ AGP أو العكس).',
  'أثناء الإدخال اضغط عمودياً فقط ولا تمِل البطاقة أو تضغط عليها جانبياً حتى لا يتكسر المجرى.',
  'راجع دليل اللوحة الأم ودليل البطاقة لمعرفة ترتيب الشقوق المثلى ومسارات PCIe المتاحة.',
  'لا تقم بالتركيب أو الإزالة قبل فصل التيار الكهربائي تماماً وفك مسامير التثبيت.',
  'تأكد عند الاستبدال من فصل كل كابلات الطاقة الإضافية والشاشات المتصلة بالبطاقة قبل سحبها.',
];

export interface HddPart {
  num: number;
  nameAr: string;
  nameEn: string;
  desc: string;
  x: number;
  y: number;
}

export const HDD_ANATOMY_PARTS: HddPart[] = [
  {
    num: 1,
    nameAr: 'الأسطوانة الممغنطة',
    nameEn: 'Magnetic Platter',
    desc: 'القرص الدائري المصقول المطلي بمادة مغناطيسية تُخزن عليها البيانات في مسارات (Tracks) وقطاعات (Sectors).',
    x: 112,
    y: 108,
  },
  {
    num: 2,
    nameAr: 'محور الدوران والمحرك',
    nameEn: 'Spindle & Hub Motor',
    desc: 'القلب الدوّار في مركز الأسطوانة المسؤول عن تدوير الأقراص بسرعة ثابتة عالية (مثل 5400 أو 7200 RPM).',
    x: 150,
    y: 146,
  },
  {
    num: 3,
    nameAr: 'منافذ التوصيل والواجهة',
    nameEn: 'Interface & Power Connectors',
    desc: 'أطراف توصيل كابل البيانات والطاقة باللوحة الأم ومزود الطاقة (سواء SATA أو PATA + Molex مع دبابيس Jumpers).',
    x: 56,
    y: 256,
  },
  {
    num: 4,
    nameAr: 'ذراع القراءة والكتابة ورأس القراءة',
    nameEn: 'Actuator Arm & Read/Write Head',
    desc: 'الذراع المثلثة الدقيقة التي تحمل رأس القراءة/الكتابة ليمسح سطح الأسطوانة الدوارة دون ملامستها فعلياً.',
    x: 204,
    y: 178,
  },
  {
    num: 5,
    nameAr: 'مشغّل الذراع المغناطيسي',
    nameEn: 'Voice Coil Actuator',
    desc: 'الملف والمغناطيس في قاعدة الذراع المسؤول عن تحريك رأس القراءة بين المسارات بسرعة ودقة فائقة.',
    x: 222,
    y: 238,
  },
];

export interface HddMountStep {
  step: number;
  title: string;
  detail: string;
}

export const HDD_MOUNT_STEPS: HddMountStep[] = [
  {
    step: 1,
    title: 'إخراج القرص من الحافظة الإستاتيكية',
    detail:
      'أمسك القرص الصلب من جانبيه المعدنيين فقط بعد تفريغ الشحنات (سوار Anti-Static)، وتجنب تماماً لمس اللوحة الإلكترونية الخضراء المكشوفة أسفله.',
  },
  {
    step: 2,
    title: 'ضبط وصلات القفز Jumpers (لأقراص PATA فقط)',
    detail:
      'إذا كان القرص من نوع IDE/PATA اضبط وصلة Jumper بالخلف على Master (MA) أو Slave (SL) أو Cable Select (CS). أما أقراص SATA فتتخطى هذه الخطوة كلياً.',
  },
  {
    step: 3,
    title: 'تحديد اتجاه القرص ومحاذاة الحجيرة',
    detail:
      'تكون الدائرة الإلكترونية للقرص متجهة لأسفل ومنافذ البيانات والطاقة متجهة للخلف (نحو داخل الصندوق) لتسهيل توصيل الكابلات.',
  },
  {
    step: 4,
    title: 'إدخال القرص داخل حجيرة 3.5 بوصة',
    detail:
      'ادفع القرص برفق في مجرى حجيرة 3.5" الداخلية (أسفل حجيرات 5.25" لمحركات الأقراص الليزرية) وتأكد من تطابق الثقوب الجانبية الثلاثة دون احتكاك.',
  },
  {
    step: 5,
    title: 'التثبيت بمسامير قصيرة 24x من الجانبين',
    detail:
      'ثبّت القرص بمسمارين قصيرين (24x) على كل جانب لإحكام التثبيت ومنع الاهتزاز، مع الحذر الشديد من استخدام مسامير أطول قد تثقب اللوحة الإلكترونية.',
  },
];

export interface JumperMode {
  id: 'MA' | 'SL' | 'CS';
  code: string;
  nameAr: string;
  cablePos: string;
  pinsDiagram: [boolean, boolean, boolean, boolean]; // 4 columns visual jumper position
  description: string;
}

export const PATA_JUMPER_MODES: JumperMode[] = [
  {
    id: 'MA',
    code: 'MA — Master',
    nameAr: 'القرص الرئيسي (Master)',
    cablePos: 'يُوصل عادة بالطرف الأبعد في كابل PATA (أو قرص منفرد)',
    pinsDiagram: [true, false, false, false],
    description:
      'يُعد القرص هو المحرك الأساسي على قناة IDE، ويُنصح بتركيب وصلة التوصيل في خانة Master عند تشغيل قرص واحد أو كقرص نظام رئيسي.',
  },
  {
    id: 'SL',
    code: 'SL — Slave',
    nameAr: 'القرص التابع (Slave)',
    cablePos: 'يُوصل بالموصل الأوسط في كابل PATA ذي المحركين',
    pinsDiagram: [false, true, false, false],
    description:
      'يُستخدم عند مشاركة نفس كابل PATA مع قرص رئيسي آخر، بحيث يأخذ القرص الثاني وضعية التابع (Slave) لتفادي تعارض العناوين.',
  },
  {
    id: 'CS',
    code: 'CS — Cable Select',
    nameAr: 'التحديد التلقائي بالكابل (Cable Select)',
    cablePos: 'يحدد الكابل من نوع Ultra ATA دوره تلقائياً حسب الموصل',
    pinsDiagram: [false, false, true, false],
    description:
      'يضبط القرصين تلقائياً؛ حيث يُصبح المتصل بالطرف الأبعد Master والمتصل بالطرف الأوسط Slave بشرط دعم اللوحة وكابل Ultra ATA لهذه الميزة.',
  },
];
