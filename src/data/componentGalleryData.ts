export type GalleryCategoryId =
  | 'all'
  | 'motherboards'
  | 'slots'
  | 'cards'
  | 'ports'
  | 'cpus'
  | 'ram'
  | 'storage';

export interface GalleryCategoryMeta {
  id: GalleryCategoryId;
  label: string;
  shortDesc: string;
}

export interface ComponentGalleryItem {
  id: string;
  pageNumber: number;
  image: string;
  category: Exclude<GalleryCategoryId, 'all'>;
  categoryLabel: string;
  titleAr: string;
  modelEn: string;
  whatItIs: string;
  visibleMarks: string[];
  maintenanceTip: string;
}

export const GALLERY_CATEGORIES: GalleryCategoryMeta[] = [
  {
    id: 'all',
    label: 'الكل',
    shortDesc: 'جميع صور المكونات واللوحات والشروحات المصورة (73 صورة)',
  },
  {
    id: 'motherboards',
    label: 'اللوحات الأم والمقابس',
    shortDesc: 'مقاسات اللوحات الأم ومقابس المعالجات والمخططات الهندسية',
  },
  {
    id: 'slots',
    label: 'شقوق التوسعة',
    shortDesc: 'لقطات مقربة لشقوق AGP و PCI و PCIe x1/x16 و CNR على اللوحة',
  },
  {
    id: 'cards',
    label: 'بطاقات التوسعة',
    shortDesc: 'كروت الشاشة والصوت والمودم والشبكة و SCSI و ISA CGA',
  },
  {
    id: 'ports',
    label: 'المنافذ الخلفية',
    shortDesc: 'موسوعة المنافذ والوصلات الخارجية القياسية والقديمة',
  },
  {
    id: 'cpus',
    label: 'المعالجات والتسمية',
    shortDesc: 'معالجات Intel الحقيقية ودلالات تسمية Intel و AMD Ryzen',
  },
  {
    id: 'ram',
    label: 'الذاكرة RAM',
    shortDesc: 'شرائح SDRAM و DDR1–DDR4 وفروق الفجوات وقراءة الملصق',
  },
  {
    id: 'storage',
    label: 'التخزين والكابلات',
    shortDesc: 'منافذ وكابلات IDE و SATA و Molex وقرص WD Purple',
  },
];

export const COMPONENT_GALLERY_ITEMS: ComponentGalleryItem[] = [
  // ======================== 1. اللوحات الأم والمقابس (10 صور) ========================
  {
    id: 'gal-p01',
    pageNumber: 1,
    image: './images/gallery/p01.jpg',
    category: 'motherboards',
    categoryLabel: 'اللوحات الأم والمقابس',
    titleAr: 'مقارنة مقاسات اللوحات الأم القياسية (Form Factors)',
    modelEn: 'Standard-ATX vs Micro-ATX vs Mini-ITX vs Nano-ITX vs Pico-ITX',
    whatItIs:
      'صورة مقارنة حقيقية توضح تدرج الأحجام القياسية للوحات الأم بجانب قلم لتقريب المقياس: من Standard-ATX الأكبر والأكثر توفراً في شقوق التوسعة إلى Pico-ITX متناهية الصغر للأنظمة المدمجة.',
    visibleMarks: ['Standard-ATX', 'Micro-ATX', 'Mini-ITX', 'Nano-ITX', 'Pico-ITX'],
    maintenanceTip:
      'تأكد من مطابقة مقاس اللوحة الأم مع فتحات التثبيت (Standoffs) داخل صندوق الحاسب حتى لا يحدث تلامس وقصر كهربائي أسفل اللوحة.',
  },
  {
    id: 'gal-p18',
    pageNumber: 18,
    image: './images/gallery/p18.jpg',
    category: 'motherboards',
    categoryLabel: 'اللوحات الأم والمقابس',
    titleAr: 'لوحة أم كلاسيكية بشقوق ISA و PCI و AGP وأربع شقوق DIMM',
    modelEn: 'Classic ATX Motherboard (Winbond BIOS + ITE Super I/O)',
    whatItIs:
      'لوحة أم من الجيل الانتقالي تجمع بين شقوق ISA السوداء القديمة، وشقوق PCI البيضاء، وشق AGP البني لكرت الشاشة، مع رقاقة BIOS من Winbond ومنظم الإدخال ITE Super I/O وبطارية CMOS.',
    visibleMarks: ['4x DIMM', 'AGP', '4x PCI', '3x ISA', 'CR2032', 'Winbond W29C020'],
    maintenanceTip:
      'في اللوحات القديمة يسهل تمييز الجسر الشمالي (بالمشتت) عن الجسر الجنوبي قرب شقوق PCI، ويجب التأكد من سلامة بطارية CR2032 عند فقدان الوقت.',
  },
  {
    id: 'gal-p19',
    pageNumber: 19,
    image: './images/gallery/p19.jpg',
    category: 'motherboards',
    categoryLabel: 'اللوحات الأم والمقابس',
    titleAr: 'لوحة أم ASUS P4VP-MX بمقبس 478 وشق AGP',
    modelEn: 'ASUS P4VP-MX (Micro-ATX • Socket 478 • VIA Chipset)',
    whatItIs:
      'لوحة أم Micro-ATX صفراء من ASUS مخصصة لمعالجات Intel Pentium 4 / Celeron بمقبس Socket 478، مزودة بشق AGP لكرت الشاشة، و3 شقوق PCI، ومنفذ IDE وFloppy، ومنفذ طابعة متوازي LPT.',
    visibleMarks: ['ASUS P4VP-MX', 'Socket 478', 'AGP', 'PCI', '20-Pin ATX', 'LPT1'],
    maintenanceTip:
      'عند صيانة هذه اللوحات تحقق من مكثفات دائرة تغذية المعالج حول المقبس لأنها تتأثر بالحرارة مع تقادم العمر.',
  },
  {
    id: 'gal-p20',
    pageNumber: 20,
    image: './images/gallery/p20.jpg',
    category: 'motherboards',
    categoryLabel: 'اللوحات الأم والمقابس',
    titleAr: 'لوحة أم ASRock 775i65G بمقبس LGA 775 وشقي DDR',
    modelEn: 'ASRock 775i65G (LGA 775 • Dual Channel DDR • AGP 8X + SATA)',
    whatItIs:
      'لوحة أم زرقاء من ASRock تجمع بين معالجات LGA 775 ومنافذ SATA مع الاحتفاظ بشق AGP 8X لكروت الشاشة وذواكر DDR ثنائية القناة ومقبس طاقة 20-Pin مع منفذ المعالج 4-Pin 12V.',
    visibleMarks: ['ASRock 775i65G', 'LGA 775', 'AGP 8X', 'SATA + IDE', '20-Pin + 4-Pin 12V'],
    maintenanceTip:
      'لا تنسَ توصيل كابل 4-Pin ATX 12V الأبيض المربع قرب المعالج، فبدونه تدور المراوح دون أن يقلع الجهاز أو يعرض صورة.',
  },
  {
    id: 'gal-p21',
    pageNumber: 21,
    image: './images/gallery/p21.jpg',
    category: 'motherboards',
    categoryLabel: 'اللوحات الأم والمقابس',
    titleAr: 'لقطة مقربة لدبابيس مقبس المعالج FOXCONN LGA 775 ودائرة VRM',
    modelEn: 'FOXCONN LGA 775 Socket Pins & VRM Inductors (R60)',
    whatItIs:
      'تصوير مقرب لمقبس المعالج LGA 775 يظهر مصفوفة الدبابيس النحاسية الدقيقة داخل السوكت، وبجواره ملفات الخنق R60 والمكثفات الصلبة والترانزستورات الخاصة بدائرة تنظيم الجهد VRM.',
    visibleMarks: ['FOXCONN LGA775', 'دبابيس السوكت', 'ملفات R60', 'مكثفات VRM'],
    maintenanceTip:
      'انحناء أو كسر دبوس واحد داخل مقبس LGA يمنع المعالج من العمل أو يعطّل إحدى قنوات الذاكرة؛ استخدم الغطاء البلاستيكي دائماً عند خلو المقبس.',
  },
  {
    id: 'gal-p22',
    pageNumber: 22,
    image: './images/gallery/p22.jpg',
    category: 'motherboards',
    categoryLabel: 'اللوحات الأم والمقابس',
    titleAr: 'إطار تثبيت المعالج المعدني 65WA FOXCONN LF-LGA775',
    modelEn: 'LGA 775 Retention Frame (65WA FOXCONN LF-LGA775)',
    whatItIs:
      'صورة جانبية لإطار التثبيت المعدني لمقبس LGA 775 يوضح اسم الصانع FOXCONN ورقم السوكت وطريقة ضغط ذراع التثبيت لإحكام تلامس المعالج مع الدبابيس.',
    visibleMarks: ['65WA FOXCONN', 'LF-LGA775', 'إطار التثبيت المعدني'],
    maintenanceTip:
      'عند تركيب معالجات LGA افتح الذراع بلطف، طابق المثلث الذهبي للزاوية، ولا تضغط بيدك على الدبابيس قبل إغلاق الغطاء المعدني.',
  },
  {
    id: 'gal-p23',
    pageNumber: 23,
    image: './images/gallery/p23.jpg',
    category: 'motherboards',
    categoryLabel: 'اللوحات الأم والمقابس',
    titleAr: 'لوحة أم MSI MS-6787 حمراء بشق AGP و PCI و CNR',
    modelEn: 'MSI MS-6787 VER:2 (Socket 478 • AGP + 3x PCI + CNR)',
    whatItIs:
      'لوحة أم من MSI باللون الأحمر تدعم معالجات Socket 478 مع مشتت ذهبي على الجسر الشمالي وشقين للذاكرة DDR وشق AGP وثلاثة شقوق PCI وشق CNR البني للاتصالات.',
    visibleMarks: ['MSI MS-6787 VER:2', 'Socket 478', 'AGP', '3x PCI', 'CNR'],
    maintenanceTip:
      'رقم الطراز والإصدار (VER:2) المطبوع بين الشقوق ضروري جداً للبحث عن ملفات BIOS والتعريفات الصحيحة للوحة.',
  },
  {
    id: 'gal-p24',
    pageNumber: 24,
    image: './images/gallery/p24.jpg',
    category: 'motherboards',
    categoryLabel: 'اللوحات الأم والمقابس',
    titleAr: 'لوحة أم Gigabyte GA-G41MT-S2PT بدعم DDR3 و PCIe x16',
    modelEn: 'Gigabyte GA-G41MT-S2PT (LGA 775 • DDR3 1333 • DualBIOS)',
    whatItIs:
      'لوحة أم أحدث من فئة LGA 775 تدعم ذاكرة DDR3 ثنائية القناة حتى 1333MHz، وتضم شق PCIe x16 الأزرق لكرت الشاشة، وشقي PCIe x1، وشق PCI، و4 منافذ SATA2، وتقنية DualBIOS لحماية النظام.',
    visibleMarks: ['GA-G41MT-S2PT', 'DualBIOS', 'DDR3 1333', 'PCIe x16', '4x SATA2'],
    maintenanceTip:
      'وجود رقاقتي M_BIOS و B_BIOS على لوحات جيجابايت يحمي اللوحة من التلف إذا انقطع التيار أثناء تحديث البيوس.',
  },
  {
    id: 'gal-p63',
    pageNumber: 63,
    image: './images/gallery/p63.jpg',
    category: 'motherboards',
    categoryLabel: 'اللوحات الأم والمقابس',
    titleAr: 'مخطط إنجليزي مؤشَّر لأهم مناطق اللوحة الأم',
    modelEn: 'Gigabyte Motherboard Annotated Architecture Diagram',
    whatItIs:
      'رسم توضيحي شامل على لوحة جيجابايت يشير إلى: المنافذ الخارجية (External Ports)، مقبس المعالج، شقوق الذاكرة، موصل الطاقة 24-Pin، رقم موديل اللوحة، منافذ SATA، وشقوق PCIe x16 و x1 و PCI.',
    visibleMarks: ['CPU Socket', 'Memory Slots', 'Power Connector', 'SATA Ports', 'PCIe x16 / x1'],
    maintenanceTip:
      'استخدم هذا المخطط كمرجع سريع لتحديد موقع كل منفذ قبل فتح الصندوق لترقية كرت شاشة أو قرص SATA.',
  },
  {
    id: 'gal-p68',
    pageNumber: 68,
    image: './images/gallery/p68.jpg',
    category: 'motherboards',
    categoryLabel: 'اللوحات الأم والمقابس',
    titleAr: 'مخطط عربي مشروح لأجزاء اللوحة الأم الكلاسيكية',
    modelEn: 'Annotated Arabic Diagram of Motherboard Components',
    whatItIs:
      'خريطة تعليمية بالعربية توضح موضع مقبس المعالج، مقبس الطاقة، ثلاث شقوق للرام، شقوق PCI و ISA، رقاقة البيوس، بطارية سيموس، منفذ القرص المرن Floppy، مقبسي IDE، والمنافذ الخلفية.',
    visibleMarks: ['مقبس المعالج', 'شقوق الذاكرة', 'رقاقة البيوس', 'بطارية سيموس', 'مقبسا IDE'],
    maintenanceTip:
      'مقارنة موضع الشقوق على هذه اللوحة يساعدك على فهم كيف تطورت اللوحة الأم من عصر ISA و IDE إلى عصر PCIe و M.2.',
  },

  // ======================== 2. شقوق التوسعة (13 صورة) ========================
  {
    id: 'gal-p47',
    pageNumber: 47,
    image: './images/gallery/p47.jpg',
    category: 'slots',
    categoryLabel: 'شقوق التوسعة',
    titleAr: 'شق التوسعة CNR (Communication and Networking Riser)',
    modelEn: 'CNR1 Riser Slot on Motherboard',
    whatItIs:
      'لقطة مقربة لشق CNR1 البني القصير أسفل شقوق PCI، وهو شق مخصص لبطاقات المودم والشبكة والصوت المبسطة المعتمدة على معالجة المعالج الرئيسي واللوحة الأم في أوائل الألفينات.',
    visibleMarks: ['CNR1', 'PCI3', 'PCI2'],
    maintenanceTip:
      'شق CNR لا يقبل بطاقات PCI العادية ولا كروت الصوت أو الشبكة القياسية؛ رغم تقارب شكله، إلا أن توزيع دبابيسه مختلف تماماً.',
  },
  {
    id: 'gal-p48',
    pageNumber: 48,
    image: './images/gallery/p48.jpg',
    category: 'slots',
    categoryLabel: 'شقوق التوسعة',
    titleAr: 'شق كرت الشاشة AGP1 أسفل المشتت الذهبي',
    modelEn: 'AGP1 Accelerated Graphics Port Slot (MSI Board)',
    whatItIs:
      'صورة مقربة لشق AGP1 البني المخصص لبطاقات الرسوميات، ويتميز بموقعه المنزاح عن حافة اللوحة مقارنة بشقوق PCI وبسرعة نقل أعلى ومباشرة إلى الجسر الشمالي.',
    visibleMarks: ['AGP1', 'MSI Heatsink', 'شريحة الجسر الشمالي'],
    maintenanceTip:
      'يُحظر تماماً محاولة تركيب بطاقة PCI في شق AGP أو العكس؛ لاحظ الفارق في الإزاحة والفجوة ووجود الجهد 1.5V/3.3V.',
  },
  {
    id: 'gal-p49',
    pageNumber: 49,
    image: './images/gallery/p49.jpg',
    category: 'slots',
    categoryLabel: 'شقوق التوسعة',
    titleAr: 'تمييز شقوق PCI1 و PCI2 و PCI3 على لوحة MSI',
    modelEn: 'PCI1, PCI2, PCI3 Slots vs AGP & CNR (MS-6787)',
    whatItIs:
      'لقطة تشير بدوائر خضراء إلى شقوق التوسعة القياسية البيضاء الثلاثة (PCI1 و PCI2 و PCI3) المخصصة لبطاقات الصوت والشبكة والمودم وبطاقات SCSI، وتظهر فوقها شق AGP وتحتها CNR.',
    visibleMarks: ['PCI1 / PCI2 / PCI3', 'SST BIOS Chip', 'AGP1', 'CNR1'],
    maintenanceTip:
      'بطاقات PCI متوافقة في أي من الشقوق البيضاء الثلاثة، لكن يفضّل ترك مسافة هوائية أسفل كرت الشاشة لتسهيل التبريد.',
  },
  {
    id: 'gal-p50',
    pageNumber: 50,
    image: './images/gallery/p50.jpg',
    category: 'slots',
    categoryLabel: 'شقوق التوسعة',
    titleAr: 'شقوق PCI1 و PCI2 بجوار شريحة الجسر الجنوبي VIA VT8235',
    modelEn: 'PCI1 & PCI2 near VIA VT8235 Southbridge (ASUS P4VP-MX)',
    whatItIs:
      'تصوير موضعي لشقوق PCI1 و PCI2 على لوحة ASUS بجانب رقاقة الجسر الجنوبي VIA VT8235 التي تدير اتصال شقوق PCI ومنافذ USB و IDE.',
    visibleMarks: ['PCI1', 'PCI2', 'VIA VT8235 Southbridge', 'Winbond IC'],
    maintenanceTip:
      'إذا تعطلت جميع منافذ PCI و USB و IDE معاً فجأة في اللوحات القديمة، فغالباً العطل من شريحة الجسر الجنوبي أو تغذيتها.',
  },
  {
    id: 'gal-p51',
    pageNumber: 51,
    image: './images/gallery/p51.jpg',
    category: 'slots',
    categoryLabel: 'شقوق التوسعة',
    titleAr: 'مشبك تثبيت شق AGP ومسارات النحاس على اللوحة',
    modelEn: 'AGP Retention Latch & PCB Copper Traces (ASUS)',
    whatItIs:
      'صورة مقربة لمشبك القفل البلاستيكي في نهاية شق AGP البني، وتظهر بوضوح المسارات النحاسية (Traces) التي تنقل الإشارات بين الشق ومكونات اللوحة.',
    visibleMarks: ['مشبك تثبيت AGP', 'PCB Traces', 'شعار ASUS'],
    maintenanceTip:
      'اسحب مشبك القفل أو اضغطه جانبياً برفق قبل سحب كرت الشاشة حتى لا تنكسر قاعدة الشق أو تنقطع المسارات المحيطة.',
  },
  {
    id: 'gal-p52',
    pageNumber: 52,
    image: './images/gallery/p52.jpg',
    category: 'slots',
    categoryLabel: 'شقوق التوسعة',
    titleAr: 'شق PCI Express x16 الأزرق بجانب شقوق PCIe x1 و PCI',
    modelEn: 'PCIEX16 Slot + PCIEX1 vs Legacy PCI (Gigabyte)',
    whatItIs:
      'لقطة واضحة للفرق الفيزيائي بين شق كرت الشاشة الحديث PCIe x16 الأزرق، والشق القصير جداً PCIe x1، وشقوق PCI البيضاء التقليدية، وتظهر بجوارها شريحتا DualBIOS.',
    visibleMarks: ['PCIEX16', 'PCIEX1', 'PCI1 / PCI2', 'M_BIOS & B_BIOS'],
    maintenanceTip:
      'رغم تشابه طول PCIe x16 مع PCI تقريباً، فإن فجوة الفصل في PCIe x16 تقع قرب الحافة الخلفية عكس شق PCI.',
  },
  {
    id: 'gal-p53',
    pageNumber: 53,
    image: './images/gallery/p53.jpg',
    category: 'slots',
    categoryLabel: 'شقوق التوسعة',
    titleAr: 'شقوق PCI2 و PCI3 بجوار رقاقة BIOS ومنظم Super I/O',
    modelEn: 'PCI2 & PCI3 + Winbond W83697HF & SST BIOS',
    whatItIs:
      'صورة تفصيلية توضح شقوق PCI2 و PCI3 مع رقاقة Winbond W83697HF المسؤولة عن مراقبة الحرارات والمراوح والمنافذ التسلسلية، ورقاقة BIOS المربّعة SST 49LF030A القابلة للنزع.',
    visibleMarks: ['PCI2', 'PCI3', 'Winbond W83697HF', 'SST 49LF030A BIOS'],
    maintenanceTip:
      'شرائح البيوس المثبتة داخل قاعدة PLCC مربعة يمكن فكها بمفك/ملقاط مخصص لإعادة برمجتها خارجياً عند تلف الإقلاع.',
  },
  {
    id: 'gal-p54',
    pageNumber: 54,
    image: './images/gallery/p54.jpg',
    category: 'slots',
    categoryLabel: 'شقوق التوسعة',
    titleAr: 'موضع شقوق PCI1 و PCI2 أمام منافذ التوصيل الأمامية F_USB و FDD',
    modelEn: 'PCI1, PCI2, PCIe x16 & ITE IT8718F-S Super I/O',
    whatItIs:
      'لقطة حافة اللوحة الأم تظهر شقي PCI1 و PCI2 بجانب شق PCIe x16 الأزرق، ومعهم رقاقة ITE IT8718F-S وموصلات F_USB الصفراء ومقبس القرص المرن FDD.',
    visibleMarks: ['PCI1', 'PCI2', 'PCIe x16', 'ITE IT8718F-S', 'F_USB1 / F_USB2', 'SPDIF_O'],
    maintenanceTip:
      'انتبه عند توصيل أسلاك الفلاش الأمامي بمقبس F_USB الأصفر؛ التوصيل الخاطئ بين أقطاب الطاقة والأرضي قد يحرق منافذ USB.',
  },
  {
    id: 'gal-p55',
    pageNumber: 55,
    image: './images/gallery/p55.jpg',
    category: 'slots',
    categoryLabel: 'شقوق التوسعة',
    titleAr: 'شق AGP البني فوق نواة شريحة الجسر المكشوفة',
    modelEn: 'AGP Slot Adjacent to Intel Chipset Bare Die',
    whatItIs:
      'لقطة مقربة تظهر شق AGP البني مباشرة بجانب قالب السيليكون المكشوف لشريحة إنتل (بعد إزالة المشتت) وبدايات مسارات التوصيل الدقيقة.',
    visibleMarks: ['AGP Slot', 'Intel Chipset Die', 'مكونات سطحية SMD'],
    maintenanceTip:
      'لا تشغّل اللوحة الأم أبداً دون إعادة تركيب المشتت الحراري ومعجون التبريد على شرائح الجسر الشمالي والجنوبي.',
  },
  {
    id: 'gal-p57',
    pageNumber: 57,
    image: './images/gallery/p57.jpg',
    category: 'slots',
    categoryLabel: 'شقوق التوسعة',
    titleAr: 'شق AGP 8X البني المطبوع اسمه على لوحة ASRock 775i65G',
    modelEn: 'AGP 8X Slot & Intel ICH5 Southbridge (ASRock)',
    whatItIs:
      'صورة توثيقية توضح طباعة عبارة AGP 8X بجوار الشق البني، ومعه شقوق PCI البيضاء ورقاقة الجسر الجنوبي Intel ICH5 ومنافذ SATA.',
    visibleMarks: ['AGP 8X', 'PCI1', 'Intel ICH5 Southbridge', 'SATA1 / SATA2'],
    maintenanceTip:
      'معيار AGP 8X يوفّر عرض نطاق 2.1 جيجابايت/ثانية عند جهد 0.8V/1.5V، ولا يقبل كروت AGP 2X القديمة ذات جهد 3.3V.',
  },
  {
    id: 'gal-p58',
    pageNumber: 58,
    image: './images/gallery/p58.jpg',
    category: 'slots',
    categoryLabel: 'شقوق التوسعة',
    titleAr: 'شقوق PCI1 و PCI2 البيضاء بجانب دائرة المراقبة Winbond',
    modelEn: 'PCI1 & PCI2 Slots on ASRock 775i65G',
    whatItIs:
      'تصوير مائل لشقوق PCI1 و PCI2 البيضاء يبرز الفجوة الفاصلة لجهد 5V و 3.3V داخل الشق بجانب منظم الإدخال Winbond.',
    visibleMarks: ['PCI1', 'PCI2', 'Winbond Chip', 'CLR_CMOS'],
    maintenanceTip:
      'تنظيف الغبار داخل شقوق التوسعة باستخدام منفاخ هواء وفرشاة جافة يمنع أخطاء عدم تعرف اللوحة على البطاقات.',
  },
  {
    id: 'gal-p60',
    pageNumber: 60,
    image: './images/gallery/p60.jpg',
    category: 'slots',
    categoryLabel: 'شقوق التوسعة',
    titleAr: 'مقارنة شقوق PCI1 و PCI2 مع شقوق PCIe و CLR_CMOS',
    modelEn: 'PCI1/PCI2 vs PCIe x16 & DualBIOS Jumpers',
    whatItIs:
      'لقطة تظهر شقي PCI1 و PCI2 البيضاوين أسفل شق PCIe x16 الأزرق وشقي PCIe x1، إضافة إلى دبابيس تصفير البيوس CLR_CMOS وبناء مسارات DualBIOS.',
    visibleMarks: ['PCI1 / PCI2', 'PCIe x16', 'PCIe x1', 'CLR_CMOS', 'M_BIOS'],
    maintenanceTip:
      'لتصفير إعدادات البيوس الفاسدة عند عدم الإقلاع، يمكن إغلاق دبابيس CLR_CMOS لثوانٍ بعد فصل كابل الكهرباء.',
  },
  {
    id: 'gal-p61',
    pageNumber: 61,
    image: './images/gallery/p61.jpg',
    category: 'slots',
    categoryLabel: 'شقوق التوسعة',
    titleAr: 'مقارنة مباشرة بين شق PCIE_16 وشق PCIE_1',
    modelEn: 'PCIE_16 (Blue) vs PCIE_1 (Black) Side-by-Side',
    whatItIs:
      'لقطة تعليمية مركّزة تقارن طول وشكل شق PCIE_16 ذي الـ 16 مساراً المخصص لكروت الشاشة مع شق PCIE_1 القصير ذي المسار الواحد المخصص لكروت الصوت والشبكة و USB.',
    visibleMarks: ['PCIE_16 (16 مساراً)', 'PCIE_1 (مسار واحد)', 'Gigabyte GA-945GCM'],
    maintenanceTip:
      'ملاحظة هندسية مهمة: يمكن تركيب بطاقة PCIe x1 الصغيرة داخل شق PCIe x16 الكبير وتعمل بكفاءة تامة، والعكس مستحيل.',
  },

  // ======================== 3. بطاقات التوسعة والرسوميات (20 صورة) ========================
  {
    id: 'gal-p02',
    pageNumber: 2,
    image: './images/gallery/p02.jpg',
    category: 'cards',
    categoryLabel: 'بطاقات التوسعة',
    titleAr: 'بطاقة توسعة قياسية بواجهة PCI ومنفذ تسلسلي/فيديو 9-Pin',
    modelEn: 'Standard PCI Expansion Card (DB-9 Port)',
    whatItIs:
      'بطاقة توسعة خضراء نموذجية توضح شكل حافة الاتصال الذهبية الخاصة بواجهة PCI (بشقها المميز) مع شريحة التحكم والمكثفات ومنفذ خارجي DB-9.',
    visibleMarks: ['واجهة PCI', 'منفذ DB-9', 'شريحة تحكم + مكثفات'],
    maintenanceTip:
      'لاحظ الفجوتين أو الفجوة الموجهة على مشط التوصيل الذهبي لتحديد ما إذا كانت البطاقة PCI تعمل بجهد 5V أو 3.3V أو عام (Universal).',
  },
  {
    id: 'gal-p05',
    pageNumber: 5,
    image: './images/gallery/p05.jpg',
    category: 'cards',
    categoryLabel: 'بطاقات التوسعة',
    titleAr: 'بطاقة صوت احترافية Creative Audio PCI (شريحة ES1371)',
    modelEn: 'Creative Sound Blaster AudioPCI (Ensoniq ES1371)',
    whatItIs:
      'بطاقة صوت شهيرة بواجهة PCI تعتمد على معالج الصوت Creative ES1371، وتحتوي على 3 موصلات داخلية لربط صوت مشغلات CD والملحقات ومنفذ خلفي للألعاب ومقابس الصوت.',
    visibleMarks: ['Creative ES1371', 'Ensoniq 1998', 'CD Audio In Headers', 'PCI'],
    maintenanceTip:
      'تُعد بطاقة ES1371 من أشهر بطاقات الصوت المستخدمة في مختبرات الصيانة لتدريب الفنيين على تمييز مداخل الصوت الداخلية والخارجية.',
  },
  {
    id: 'gal-p11',
    pageNumber: 11,
    image: './images/gallery/p11.jpg',
    category: 'cards',
    categoryLabel: 'بطاقات التوسعة',
    titleAr: 'بطاقة صوت Creative ES1371 (زاوية عرض واضحة للمنافذ الخلفية)',
    modelEn: 'Creative AudioPCI ES1371 — Rear Audio & Game/MIDI View',
    whatItIs:
      'زاوية تصوير إضافية لبطاقة الصوت Creative ES1371 تُبرز مقابس الصوت الملونة على اللوحة المعدنية الخلفية ومنفذ Game/MIDI 15-Pin ومشط توصيل PCI الذهبي.',
    visibleMarks: ['Creative ES1371', 'Game/MIDI Port', 'مقابس الصوت الخلفية'],
    maintenanceTip:
      'إذا لم يصدر صوت بعد تركيب البطاقة في شق PCI، تأكد من تثبيتها حتى القاع ومن عدم تعطيل بطاقة PCI من BIOS أو نقص التعريف.',
  },
  {
    id: 'gal-p06',
    pageNumber: 6,
    image: './images/gallery/p06.jpg',
    category: 'cards',
    categoryLabel: 'بطاقات التوسعة',
    titleAr: 'بطاقة صوت كلاسيكية بواجهة ISA (شريحة Crystal CX4236B)',
    modelEn: '16-Bit ISA Sound Card (Crystal CX4236B-XQ3 + TEA2025)',
    whatItIs:
      'بطاقة صوت أثرية تعمل على شق ISA الطويل الأسود، مزودة بمضخم صوت TEA2025، ووصلات CD-IN و CD_GND الداخلية، ومنفذ Gameport ومقابس 3.5mm.',
    visibleMarks: ['واجهة ISA', 'Crystal CX4236B', 'CD-IN / GAME_PORT', 'TEA2025 Amp'],
    maintenanceTip:
      'تتميز بطاقات ISA بمشط التوصيل العريض ذي الأسنان المتباعدة وطولها الأكبر، ولا توجد شقوقها في اللوحات الحديثة بعد جيل Pentium III/4.',
  },
  {
    id: 'gal-p07',
    pageNumber: 7,
    image: './images/gallery/p07.jpg',
    category: 'cards',
    categoryLabel: 'بطاقات التوسعة',
    titleAr: 'بطاقة صوت PCI مدمجة (شريحة Crystal CS4281-CM)',
    modelEn: 'Slim PCI Sound Card (Crystal CS4281-CM)',
    whatItIs:
      'بطاقة صوت خضراء نحيفة تعمل على شق PCI وتستخدم شريحة Crystal CS4281، مع أربعة مقابس صوت 3.5mm ملونة (أخضر، أزرق، أسود، وردي) ومنفذ Game/MIDI.',
    visibleMarks: ['Crystal CS4281-CM', '4 مقابس صوت', 'Game/MIDI Port', 'PCI'],
    maintenanceTip:
      'قارن لون مشط هذه البطاقة النحيفة بمشط بطاقة ISA؛ بطاقات PCI أقصر وأكثر كثافة في الدبابيس الذهبية.',
  },
  {
    id: 'gal-p08',
    pageNumber: 8,
    image: './images/gallery/p08.jpg',
    category: 'cards',
    categoryLabel: 'بطاقات التوسعة',
    titleAr: 'بطاقة فاكس مودم هاتفية PCI (شريحة Motorola 62412-51)',
    modelEn: 'PCI 56K Dial-up Fax/Modem Card (Motorola 62412-51)',
    whatItIs:
      'بطاقة مودم للاتصال بالإنترنت عبر خط الهاتف الأرضي قديماً؛ يظهر عليها منفذا RJ-11 (Line و Phone)، ومحول العزل الصوتي، والمرحل (Relay)، وسماعة صوتية مدمجة لإصدار نغمة الاتصال.',
    visibleMarks: ['Motorola 62412-51', '2x RJ-11', 'محول عزل + سماعة Buzzer', 'PCI'],
    maintenanceTip:
      'لا تخلط بين منفذ المودم RJ-11 ذي الـ 4 أسلاك الضيق ومنفذ الشبكة RJ-45 ذي الـ 8 أسلاك الأوسع!',
  },
  {
    id: 'gal-p09',
    pageNumber: 9,
    image: './images/gallery/p09.jpg',
    category: 'cards',
    categoryLabel: 'بطاقات التوسعة',
    titleAr: 'بطاقة صوت حمراء PCI (شريحة ESS Solo-1 ES1938S)',
    modelEn: 'ESS Solo-1 ES1938S Red PCI Sound Card',
    whatItIs:
      'بطاقة صوت باللوحة الحمراء تعتمد على معالج ESS Solo-1، تضم منفذ 15-Pin للألعاب والأجهزة الموسيقية وأربعة مقابس صوتية لربط الميكروفون والسماعات ومدخل Line-In.',
    visibleMarks: ['ESS Solo-1 ES1938S', 'لوحة PCB حمراء', '4 Audio Jacks + Gameport'],
    maintenanceTip:
      'تعرّف على البطاقة من اسم المعالج الرئيسي المطبوع عليها وليس من لون اللوحة فقط، فالألوان تختلف باختلاف المصنعين.',
  },
  {
    id: 'gal-p10',
    pageNumber: 10,
    image: './images/gallery/p10.jpg',
    category: 'cards',
    categoryLabel: 'بطاقات التوسعة',
    titleAr: 'بطاقة تحكم الأقراص Adaptec PCI SCSI (شريحة AIC-7856T)',
    modelEn: 'Adaptec AVA-2902E PCI SCSI Host Adapter (AIC-7856T)',
    whatItIs:
      'بطاقة توسعة حقيقية لوحدة تحكم واجهة SCSI (تُركب على شق PCI لإضافة أقراص وماسحات ضوئية احترافية)، وتظهر فيها وصلة كابل SCSI الداخلي ذات الـ 50 سنّاً مع بايوس مدمج خاص بالبطاقة.',
    visibleMarks: ['Adaptec AIC-7856T', 'SCSI 50-Pin Header', 'Adapter BIOS', 'PCI'],
    maintenanceTip:
      'تُجسّد هذه البطاقة عملياً شرح الدرس بأن واجهة SCSI لا تأتي مدمجة في اللوحات العادية بل يُركب لها متحكم على هيئة بطاقة توسعة.',
  },
  {
    id: 'gal-p12',
    pageNumber: 12,
    image: './images/gallery/p12.jpg',
    category: 'cards',
    categoryLabel: 'بطاقات التوسعة',
    titleAr: 'كرت شاشة كلاسيكي S3 Trio 3D/2X بواجهة AGP',
    modelEn: 'S3 Trio 3D/2X (86C362) AGP Video Card',
    whatItIs:
      'بطاقة عرض رسومي بواجهة AGP ذات لوحة بنية اللون تعتمد على شريحة S3 Trio 3D/2X، مع منفذ شاشة أزرق VGA ومشط التوصيل المتدرج الخاص بشق AGP.',
    visibleMarks: ['S3 Trio 3D/2X', 'Winbond Chip', 'VGA 15-Pin', 'AGP Edge Connector'],
    maintenanceTip:
      'لاحظ الأسنان المتداخلة على مستويين في مشط AGP، وهي السمة الشكلية الأوضح لتمييزه عن PCI و PCIe.',
  },
  {
    id: 'gal-p13',
    pageNumber: 13,
    image: './images/gallery/p13.jpg',
    category: 'cards',
    categoryLabel: 'بطاقات التوسعة',
    titleAr: 'كرت شاشة AGP بمشتت أسود وذاكرة مدمجة وشريحة BIOS قابلة للنزع',
    modelEn: 'Green PCB AGP Graphics Card with Passive Heatsink & VGA',
    whatItIs:
      'بطاقة رسوميات بواجهة AGP مزودة بمشتت حراري أسود صامت (دون مروحة)، وشريحة Video BIOS مثبتة في قاعدة قابلة للتبديل، ومنفذ VGA أزرق للشاشة.',
    visibleMarks: ['مشتت ألمنيوم صامت', 'Video BIOS Socket', 'VGA Out', 'AGP'],
    maintenanceTip:
      'الكروت ذات التبريد الصامت تحتاج لتدفق هواء جيد داخل الصندوق لأن حرارتها تتبدد بالاعتماد على مراوح الكيس.',
  },
  {
    id: 'gal-p14',
    pageNumber: 14,
    image: './images/gallery/p14.jpg',
    category: 'cards',
    categoryLabel: 'بطاقات التوسعة',
    titleAr: 'كرت شاشة NVIDIA GeForce2 MX 400 بواجهة AGP',
    modelEn: 'NVIDIA GeForce2 MX 400 (GeForce2 DDR Gold PCB • AGP)',
    whatItIs:
      'بطاقة رسوميات تاريخية من NVIDIA على لوحة صفراء ذهبية بشريحة GeForce2 MX 400 وشرائح ذاكرة فيديو حولها، مع منفذ VGA أزرق ومقبس أبيض لمروحة التبريد.',
    visibleMarks: ['NVIDIA GeForce2 MX 400', 'GeForce2 DDR', 'VRAM Chips', 'AGP 4X'],
    maintenanceTip:
      'يحتوي المشط الذهبي في GeForce2 MX على فجوتين لتوافقه مع شقوق AGP 1.5V و 3.3V على حد سواء.',
  },
  {
    id: 'gal-p15',
    pageNumber: 15,
    image: './images/gallery/p15.jpg',
    category: 'cards',
    categoryLabel: 'بطاقات التوسعة',
    titleAr: 'كرت شاشة AGP بلوحة حمراء ومشتت ألمنيوم فضي',
    modelEn: 'Red PCB AGP Video Card with Silver Heatsink',
    whatItIs:
      'بطاقة عرض AGP أخرى بلون أحمر ومشتت فضي ومنفذ VGA أزرق، تبرز اختلاف ألوان وتصميمات التبريد لدى الشركات المصنعة لنفس نوع الواجهة.',
    visibleMarks: ['لوحة حمراء', 'مشتت فضي', 'منفذ VGA', 'مشط AGP'],
    maintenanceTip:
      'تأكد من نظافة الأسنان الذهبية على مشط البطاقة بممحاة بيضاء ناعمة إذا كانت الشاشة لا تعرض إشارة رغم عمل المراوح.',
  },
  {
    id: 'gal-p16',
    pageNumber: 16,
    image: './images/gallery/p16.jpg',
    category: 'cards',
    categoryLabel: 'بطاقات التوسعة',
    titleAr: 'بطاقة رسوميات احترافية NVIDIA Quadro بواجهة PCIe x16',
    modelEn: 'NVIDIA Quadro PCIe x16 Workstation GPU (Dual DVI)',
    whatItIs:
      'كرت شاشة لمحطات العمل الهندسية من سلسلة NVIDIA Quadro يعمل بواجهة PCI Express x16 الحديثة ومزوّد بمروحة طرد مركزي (Blower) ومخرجين رقميين DVI للشاشات الاحترافية.',
    visibleMarks: ['NVIDIA Quadro', 'PCIe x16', 'مروحة Blower', 'مخرجا DVI'],
    maintenanceTip:
      'قارن مشط PCIe x16 ذا الصف الواحد من الدبابيس والفجوة القريبة من الواجهة الخلفية بمشط AGP المتدرج.',
  },
  {
    id: 'gal-p56',
    pageNumber: 56,
    image: './images/gallery/p56.jpg',
    category: 'cards',
    categoryLabel: 'بطاقات التوسعة',
    titleAr: 'كرت NVIDIA Quadro PCIe x16 بجانب شق AGP للمقارنة الشكلية',
    modelEn: 'NVIDIA Quadro PCIe x16 Beside Motherboard AGP Slot',
    whatItIs:
      'صورة تعليمية تضع بطاقة NVIDIA Quadro (PCIe x16) بجانب لوحة أم تحتوي على شق AGP بني وشق PCI أبيض لإظهار عدم إمكانية تركيب كرت PCIe في شقوق AGP أو PCI.',
    visibleMarks: ['NVIDIA Quadro PCIe', 'مشط PCIe x16', 'شق AGP البني للمقارنة'],
    maintenanceTip:
      'أثناء ترقية كرت الشاشة يجب التأكد أولاً أن اللوحة الأم تمتلك شق PCIe x16 وليس AGP القديم.',
  },
  {
    id: 'gal-p17',
    pageNumber: 17,
    image: './images/gallery/p17.jpg',
    category: 'cards',
    categoryLabel: 'بطاقات التوسعة',
    titleAr: 'مقابس الصوت الخلفية ومنفذ الألعاب 15-Pin على بطاقة الصوت',
    modelEn: 'Sound Card I/O Bracket: Line In / Line Out / Mic / Gameport',
    whatItIs:
      'لقطة مقربة للواجهة الخلفية لبطاقة صوت توضح الترميز اللوني المعتمد: الأزرق (Line In)، الأخضر (Line Out للسماعات)، الوردي/البرتقالي (Mic للميكروفون)، والمنفذ الأصفر 15-Pin لعصا الألعاب و MIDI.',
    visibleMarks: ['أزرق Line In', 'أخضر Line Out', 'وردي Mic', '15-Pin Game/MIDI'],
    maintenanceTip:
      'اللون الأخضر دائماً لمخرج السماعات الرئيسية، والوردي للميكروفون؛ هذا الترميز موحد في البطاقات المدمجة والمنفصلة.',
  },
  {
    id: 'gal-p25',
    pageNumber: 25,
    image: './images/gallery/p25.jpg',
    category: 'cards',
    categoryLabel: 'بطاقات التوسعة',
    titleAr: 'بطاقة شبكة سلكية Intel Ethernet NIC بواجهة PCI',
    modelEn: 'Intel PCI Gigabit/Fast Ethernet Network Adapter (RJ-45)',
    whatItIs:
      'كرت شبكة من Intel يركب في شق PCI لإضافة منفذ إيثرنت RJ-45 عند تعطل كرت الشبكة المدمج في اللوحة الأم أو للحاجة إلى منفذ إضافي.',
    visibleMarks: ['Intel Network IC', 'منفذ RJ-45', 'مشط PCI عام بفجوتين'],
    maintenanceTip:
      'تعطل منفذ الشبكة المدمج بسبب صاعقة أو تيار كهربائي لا يعني تلف اللوحة كلها؛ يكفي تعطيله من BIOS وتركيب كرت شبكة PCI أو PCIe.',
  },
  {
    id: 'gal-p26',
    pageNumber: 26,
    image: './images/gallery/p26.jpg',
    category: 'cards',
    categoryLabel: 'بطاقات التوسعة',
    titleAr: 'مقارنة أطوال ومشط توصيل بطاقات PCIe: x1 و x4 و x8 و x16',
    modelEn: 'PCI Express Edge Connector Lanes Comparison (x1 / x4 / x8 / x16)',
    whatItIs:
      'صورة مقارنة بصرية دقيقة لأطراف التوصيل الذهبية الخاصة بمعيار PCI Express حسب عدد مسارات البيانات: x1 الأقصر، ثم x4، ثم x8، ثم x16 الأطول لكروت الشاشة.',
    visibleMarks: ['PCIe x1', 'PCIe x4', 'PCIe x8', 'PCIe x16'],
    maintenanceTip:
      'كلما زاد رقم المسارات (x1 -> x16) ارتفع عرض النطاق الترددي؛ ويدعم المعيار التوافق التصاعدي (بطاقة x1 أو x4 تعمل في شق x16).',
  },
  {
    id: 'gal-p27',
    pageNumber: 27,
    image: './images/gallery/p27.jpg',
    category: 'cards',
    categoryLabel: 'بطاقات التوسعة',
    titleAr: 'كرت شاشة AGP ثلاثي المخارج (VGA + TV-Out + DVI)',
    modelEn: 'AGP Graphics Card with Hynix VRAM (VGA + S-Video + DVI)',
    whatItIs:
      'كرت شاشة AGP يضم شرائح ذاكرة Hynix ومشتت ألمنيوم فضي مع ثلاثة مخارج فيديو خلفية: VGA التماثلي، ومنفذ التلفاز الدائري S-Video/Composite، ومنفذ DVI الرقمي الأبيض.',
    visibleMarks: ['AGP', 'Hynix VRAM', 'VGA', 'TV-Out', 'DVI'],
    maintenanceTip:
      'وجود منفذ DVI إلى جانب VGA مثّل مرحلة الانتقال من الشاشات التماثلية CRT إلى شاشات LCD الرقمية.',
  },
  {
    id: 'gal-p59',
    pageNumber: 59,
    image: './images/gallery/p59.jpg',
    category: 'cards',
    categoryLabel: 'بطاقات التوسعة',
    titleAr: 'صورة جماعية لمقارنة بطاقات التوسعة المختلفة (صوت ومودم و ISA)',
    modelEn: 'Workbench Comparison: Creative PCI, ESS Red PCI, Motorola Modem & ISA Sound',
    whatItIs:
      'صورة مقارنة عملية على طاولة الصيانة تجمع أربع بطاقات توسعة: كرت صوت Creative PCI، وكرت صوت ESS الأحمر، وكرت مودم Motorola، وكرت صوت ISA قديم لإظهار الفوارق الحجمية وعدد المنافذ.',
    visibleMarks: ['Creative PCI', 'ESS Solo-1', 'Motorola Modem', 'ISA Sound Card'],
    maintenanceTip:
      'الطريقة الأسرع لفرز البطاقات في ورشة الصيانة هي النظر أولاً إلى المنافذ الخلفية ثم إلى شكل المشط الذهبي السفلي.',
  },
  {
    id: 'gal-p69',
    pageNumber: 69,
    image: './images/gallery/p69.jpg',
    category: 'cards',
    categoryLabel: 'بطاقات التوسعة',
    titleAr: 'بطاقة رسوميات أثرية Color Graphics Adapter (CGA) بواجهة ISA',
    modelEn: '8-Bit ISA Color Graphics Adapter (Cycle Logic ATF1508-CGA6845)',
    whatItIs:
      'بطاقة عرض تاريخية من أوائل عصور الحواسب الشخصية (CGA) تعمل على شق ISA ذي الـ 8 بت، مزودة بشرائح منطقية وبروم Color Graphics Adapter ومنفذ شاشة قديم 9-Pin.',
    visibleMarks: ['ISA 8-Bit', 'Color Graphics Adapter (CGA)', 'MC6845P', 'Cycle Logic ATF1508'],
    maintenanceTip:
      'تذكّر أن تطور كروت الشاشة بدأ من ISA (مثل CGA/EGA) ثم VLB و PCI ثم AGP ثم PCI Express اليوم.',
  },

  // ======================== 4. المنافذ الخلفية والوصلات (2 صورة) ========================
  {
    id: 'gal-p03',
    pageNumber: 3,
    image: './images/gallery/p03.jpg',
    category: 'ports',
    categoryLabel: 'المنافذ الخلفية',
    titleAr: 'الموسوعة البصرية لمنافذ الحاسب (Ports Chart)',
    modelEn: 'Visual Guide to Legacy & Modern Computer Ports',
    whatItIs:
      'لوحة مرجعية شاملة تجمع عشرات المنافذ الحقيقية بأسمائها الدقيقة: من منافذ USB 2.0/3.0 و Ethernet RJ-45 و HDMI و DisplayPort و DVI و VGA و e-SATA و Optical Toslink، حتى المنافذ التاريخية مثل FireWire و PS/2 و DB-25 و Centronics SCSI و S-Video.',
    visibleMarks: ['USB A / 3.0', 'RJ-45 / RJ-11', 'HDMI / DP / DVI / VGA', 'PS/2 / RS232 / SCSI / e-SATA'],
    maintenanceTip:
      'احتفظ بهذه اللوحة للتعرف فوراً على أي منفذ غريب يطلبه عميل أو تصادفه في أجهزة قديمة أو معدات صناعية.',
  },
  {
    id: 'gal-p70',
    pageNumber: 70,
    image: './images/gallery/p70.jpg',
    category: 'ports',
    categoryLabel: 'المنافذ الخلفية',
    titleAr: 'مخطط عربي مشروح لمنافذ الإدخال والإخراج الخلفية للوحة الأم',
    modelEn: 'Annotated Arabic Rear I/O Panel Ports Diagram',
    whatItIs:
      'صورة تعليمية مترجمة للوحة المنافذ الخلفية (Rear I/O) توضح: منفذ لوحة المفاتيح والفأرة PS/2، منافذ USB، منفذ الشبكة Ethernet، المنفذ التسلسلي Serial، منفذ الطابعة المتوازي LPT1، منفذ الشاشة VGA، ومقابس الصوت والـ Game Port.',
    visibleMarks: ['PS/2 لوحة المفاتيح والفأرة', 'USB', 'Ethernet', 'LPT1 المتوازي', 'VGA', 'الصوت'],
    maintenanceTip:
      'في منافذ PS/2: البنفسجي مخصص للوحة المفاتيح والأخضر للفأرة، ولا يُنصح بفصلهما وتوصيلهما أثناء تشغيل الجهاز عكس USB.',
  },

  // ======================== 5. المعالجات ودلالات التسمية (8 صور) ========================
  {
    id: 'gal-p04',
    pageNumber: 4,
    image: './images/gallery/p04.jpg',
    category: 'cpus',
    categoryLabel: 'المعالجات والتسمية',
    titleAr: 'معالج Intel Celeron D 336 حقيقي بمقبس LGA 775',
    modelEn: 'Intel Celeron D 336 (SL8H9 • 2.80GHz / 256K / 533 FSB)',
    whatItIs:
      'صورة حقيقية باليد لمعالج Intel Celeron D 336 يظهر على غطائه المعدني (IHS) كامل مواصفاته المطبوعة: التردد 2.80GHz، ذاكرة الكاش 256KB، سرعة الناقل 533MHz FSB، ورمز المواصفة SL8H9.',
    visibleMarks: ['CELERON D 336', 'SL8H9', '2.80GHZ/256/533/04A', 'LGA 775'],
    maintenanceTip:
      'البيانات المحفورة بالليزر على سطح المعالج تساعدك على تحديد التردد والناقل والبحث عن اللوحات الداعمة له قبل الشراء.',
  },
  {
    id: 'gal-p62',
    pageNumber: 62,
    image: './images/gallery/p62.jpg',
    category: 'cpus',
    categoryLabel: 'المعالجات والتسمية',
    titleAr: 'معالج خوادم Intel Xeon E5-2620 v4',
    modelEn: 'Intel Xeon E5-2620 v4 (SR2R6 • 2.10GHz • LGA 2011-3)',
    whatItIs:
      'معالج خوادم ومحطات عمل من فئة Xeon E5 v4 بمقبس LGA 2011-3، يتميز بدعم ذواكر ECC Register، وعدد مسارات PCIe كبير، وعمل متواصل 24/7 في السيرفرات.',
    visibleMarks: ['XEON E5-2620 V4', 'SR2R6', '2.10GHZ', 'LGA 2011-3'],
    maintenanceTip:
      'معالجات Xeon لا تعمل على لوحات المستهلكين العادية وتحتاج لوحات شرائح C612/X99 داعمة، وغالباً لا تحتوي على كرت شاشة مدمج.',
  },
  {
    id: 'gal-p64',
    pageNumber: 64,
    image: './images/gallery/p64.jpg',
    category: 'cpus',
    categoryLabel: 'المعالجات والتسمية',
    titleAr: 'معالج Intel Core 2 Duo E6750 مركب داخل مقبس LGA 775',
    modelEn: 'Intel Core 2 Duo E6750 (SLA9V • 2.66GHz / 4M / 1333 FSB)',
    whatItIs:
      'صورة قريبة لمعالج ثنائي النواة Intel Core 2 Duo E6750 جالساً داخل مقبس LGA 775 مع تطابق المثلث الذهبي في الزاوية السفلى اليسرى، وتردد 2.66GHz وذاكرة كاش 4MB وناقل 1333MHz.',
    visibleMarks: ['CORE 2 DUO E6750', 'SLA9V', '2.66GHZ/4M/1333/06', 'المثلث الذهبي للمحاذاة'],
    maintenanceTip:
      'لاحظ وجود التجويفين الجانبيين في حافة المعالج والمثلث الذهبي؛ إذا لم ينزل المعالج بسلاسة تامة في المقبس لا تضغط عليه بالقوة أبداً.',
  },
  {
    id: 'gal-p66',
    pageNumber: 66,
    image: './images/gallery/p66.jpg',
    category: 'cpus',
    categoryLabel: 'المعالجات والتسمية',
    titleAr: 'معالج الأداء الفائق Intel Core i9-10980XE (منصة HEDT)',
    modelEn: 'Intel Core i9-10980XE Extreme Edition (3.00GHz • LGA 2066)',
    whatItIs:
      'معالج فئة عليا (Extreme Edition) بـ 18 نواة و 36 مساراً يعمل على مقبس LGA 2066 الكبير ويدعم ذواكر رباعية القناة (Quad-Channel) لأعمال المونتاج والمحاكاة.',
    visibleMarks: ['CORE i9-10980XE', '3.00GHZ', 'LGA 2066', 'X-Series HEDT'],
    maintenanceTip:
      'الحرف XE في نهاية التسمية يدل على فئة Extreme Edition ذات الاستهلاك الحراري المرتفع التي تتطلب تبريداً مائياً أو هوائياً احترافياً.',
  },
  {
    id: 'gal-p67',
    pageNumber: 67,
    image: './images/gallery/p67.jpg',
    category: 'cpus',
    categoryLabel: 'المعالجات والتسمية',
    titleAr: 'معالج Intel Core i5-7400 (الجيل السابع • LGA 1151)',
    modelEn: 'Intel Core i5-7400 (SR32W • 3.00GHz • 7th Gen Kaby Lake)',
    whatItIs:
      'معالج مكتبي من الجيل السابع (الرقم 7 بعد الشرطة) رباعي النواة بتردد 3.00GHz ومقبس LGA 1151، مزود ببطاقة رسوميات مدمجة Intel HD Graphics.',
    visibleMarks: ['i5-7400', 'SR32W', '3.00GHZ', 'الجيل السابع LGA 1151'],
    maintenanceTip:
      'قارن مقبس LGA 1151 (الجيل 6/7) بنفس الشكل مع الجيل 8/9: رغم تشابه عدد الدبابيس، لا يتوافق الجيل الثامن كهربائياً مع لوحات الجيل السابع.',
  },
  {
    id: 'gal-p71',
    pageNumber: 71,
    image: './images/gallery/p71.jpg',
    category: 'cpus',
    categoryLabel: 'المعالجات والتسمية',
    titleAr: 'دلالة تسمية معالجات AMD Ryzen (مثال Ryzen 7 1700X)',
    modelEn: 'AMD RYZEN 7 1700X Naming Breakdown Infographic',
    whatItIs:
      'إنفوجرافيك عربي يشرح قراءة اسم المعالج: RYZEN هي العلامة التجارية (البراند)، والرقم 7 هو السلسلة (الفئة)، والرقم 1 يدل على الجيل الأول، و 700X يعبر عن قوة الأداء ومستواه داخل الفئة.',
    visibleMarks: ['البراند: RYZEN', 'السلسلة: 7', 'الجيل: 1', 'قوة الأداء: 700X'],
    maintenanceTip:
      'نفس القاعدة تنطبق على Ryzen 3 و 5 و 7 و 9: الرقم الأول من خانة الآلاف يحدد الجيل دائماً (مثلاً 3600 جيل ثالث، 5600 جيل خامس).',
  },
  {
    id: 'gal-p72',
    pageNumber: 72,
    image: './images/gallery/p72.jpg',
    category: 'cpus',
    categoryLabel: 'المعالجات والتسمية',
    titleAr: 'دلالة تسمية معالجات Intel Core والحروف النهائية (11700F / K)',
    modelEn: 'Intel Core i7-11700F Naming & Suffixes (F / K / بدون حرف)',
    whatItIs:
      'شرح مصور لقراءة معالج Intel Core i7-11700F: الفئة i7، الجيل الحادي عشر (11)، السلسلة 700، مع توضيح الحروف الختامية: F = بدون كرت شاشة مدمج، K = مفتوح لكسر السرعة، وبدون حرف = يحتوي كرت شاشة مدمج.',
    visibleMarks: ['الجيل: 11', 'السلسلة: 700', 'F = بدون كرت شاشة مدمج', 'K = مفتوح لكسر السرعة'],
    maintenanceTip:
      'تحذير صيانة شائع: إذا ركّبت معالجاً ينتهي بحرف F أو KF دون كرت شاشة خارجي، فلن تحصل على صورة من منافذ اللوحة الأم!',
  },
  {
    id: 'gal-p73',
    pageNumber: 73,
    image: './images/gallery/p73.jpg',
    category: 'cpus',
    categoryLabel: 'المعالجات والتسمية',
    titleAr: 'دلالة تسمية معالجات AMD Ryzen 5000 والحروف النهائية (X / G)',
    modelEn: 'AMD Ryzen 7 5800X Naming & Suffixes (X / G / بدون حرف)',
    whatItIs:
      'إنفوجرافيك يوضح قراءة اسم Ryzen 7 5800X: الجيل الخامس (5)، السلسلة (800)، مع تفسير اللواحق: X = تردد أعلى ومفتوح لكسر السرعة، G = يحتوي معالج رسوميات مدمج (APU)، وبدون حرف = قياسي.',
    visibleMarks: ['الجيل: 5', 'السلسلة: 800', 'X = كسر سرعة وتردد أعلى', 'G = مع كرت شاشة مدمج'],
    maintenanceTip:
      'معظم معالجات Ryzen المكتبية القديمة (1000–5000) لا تضم كرت شاشة مدمج إلا إذا انتهت بحرف G مثل 5600G و 5700G.',
  },

  // ======================== 6. الذاكرة العشوائية RAM (9 صور) ========================
  {
    id: 'gal-p28',
    pageNumber: 28,
    image: './images/gallery/p28.jpg',
    category: 'ram',
    categoryLabel: 'الذاكرة RAM',
    titleAr: 'مقارنة موضع الفجوة (Notch) وعدد السنون بين DDR و DDR2 و DDR3',
    modelEn: 'DDR (184 Pin) vs DDR2 (240 Pin) vs DDR3 (240 Pin) Notch Shift',
    whatItIs:
      'صورة تعليمية تضع شرائح DDR و DDR2 و DDR3 فوق بعضها وتُبرز كيف يتغير موقع الفجوة السفلية (Notches) من جيل لآخر لمنع التركيب الخاطئ، مع ذكر عدد سنون DDR4 (288) و DDR5.',
    visibleMarks: ['DDR: 184 pins', 'DDR2: 240 pins', 'DDR3: 240 pins', 'Notches Shift'],
    maintenanceTip:
      'الاختلاف في موضع الفجوة هو صمام أمان ميكانيكي؛ لا تحاول أبداً إجبار شريحة RAM على الدخول في شق غير جيلها لأن فولتيتها مختلفة.',
  },
  {
    id: 'gal-p29',
    pageNumber: 29,
    image: './images/gallery/p29.jpg',
    category: 'ram',
    categoryLabel: 'الذاكرة RAM',
    titleAr: 'مخطط المسطرة الهندسي لإزاحة فجوة الرام في DDR1–DDR4',
    modelEn: 'Precision Notch Displacement Diagram (DDR / DDR2 / DDR3 / DDR4)',
    whatItIs:
      'مقياس بالسنتيمتر يوضح بدقة المسافات الهندسية لموضع الفتحة (Key Notch) في DDR1 و DDR2 و DDR3 و DDR4 من حافة الشريحة، مما يجعل التمييز البصري بينها فورياً.',
    visibleMarks: ['مقياس cm', 'DDR', 'DDR 2', 'DDR 3', 'DDR 4'],
    maintenanceTip:
      'عند شراء أو فرز رامات منزوعة الملصق، قارن مكان الفجوة بهذه اللوحة لمعرفة جيلها خلال ثانيتين.',
  },
  {
    id: 'gal-p30',
    pageNumber: 30,
    image: './images/gallery/p30.jpg',
    category: 'ram',
    categoryLabel: 'الذاكرة RAM',
    titleAr: 'ذاكرة قديمة SDRAM 256MB (168-Pin بفجوتين)',
    modelEn: 'SDRAM 256MB SYNCH 133MHz CL3 (168-Pin Double-Notch DIMM)',
    whatItIs:
      'شريحة ذاكرة SDRAM قديمة بسعة 256MB وتردد 133MHz، يسهل التعرف عليها فوراً من وجود فجوتين (2 Notches) في مشطها السفلي ذي الـ 168 سنّاً (وليس فجوة واحدة مثل عائلة DDR).',
    visibleMarks: ['256MB SYNCH 133MHz CL3', '168-Pin DIMM', 'فجوتان (2 Notches)'],
    maintenanceTip:
      'وجود فجوتين في الرام المكتبية الطويلة هو العلامة الفاصلة لكونها SDRAM (أقدم من DDR1).',
  },
  {
    id: 'gal-p31',
    pageNumber: 31,
    image: './images/gallery/p31.jpg',
    category: 'ram',
    categoryLabel: 'الذاكرة RAM',
    titleAr: 'ملصق ذاكرة احترافية G.SKILL DDR4-3866 بدعم Intel XMP 2.0',
    modelEn: 'G.SKILL DDR4-3866 CL18-19-19-39 1.35V PC4-30900 (8Gx2)',
    whatItIs:
      'لقطة مقربة لملصق ذاكرة ألعاب عالية السرعة G.SKILL DDR4 توضح السعة 8GB×2، والتردد الفائق 3866MT/s، والتواقيت CL18-19-19-39، والجهد 1.35V عند تفعيل ملف XMP 2.0.',
    visibleMarks: ['DDR4-3866', 'CL18-19-19-39', '1.35V XMP 2.0', 'PC4-30900 8Gx2'],
    maintenanceTip:
      'الرامات السريعة مثل 3866MHz تعمل افتراضياً على تردد منخفض (2133 أو 2400) حتى تدخل إلى BIOS وتفعل ملف XMP أو DOCP.',
  },
  {
    id: 'gal-p32',
    pageNumber: 32,
    image: './images/gallery/p32.jpg',
    category: 'ram',
    categoryLabel: 'الذاكرة RAM',
    titleAr: 'ذاكرة خوادم ECC Registered (Samsung / Cisco 16GB DDR4 RDIMM)',
    modelEn: '16GB 2Rx4 PC4-17000P-R DDR4 ECC Registered Server Memory',
    whatItIs:
      'شريحة ذاكرة خوادم بسعة 16GB وتصنيف PC4-17000P-R؛ وجود الحرف R في النهاية وعدد الرقائق الإضافي مع رقاقة Register في المنتصف يثبت أنها ذاكرة ECC Registered للسيرفرات.',
    visibleMarks: ['16GB 2RX4', 'PC4-17000P-R (Registered)', 'ECC Chip', 'DDR4 Server'],
    maintenanceTip:
      'تحذير مهم: ذواكر الخوادم RDIMM (التي تنتهي بـ R) لا تعمل مطلقاً على اللوحات المكتبية العادية حتى لو كانت كلها DDR4.',
  },
  {
    id: 'gal-p33',
    pageNumber: 33,
    image: './images/gallery/p33.jpg',
    category: 'ram',
    categoryLabel: 'الذاكرة RAM',
    titleAr: 'ذاكرة الجيل الأول DDR1 (ProMOS 256MB DDR-400MHz PC3200U)',
    modelEn: 'ProMOS 256MB DDR-400MHz CL3 PC3200U (184-Pin)',
    whatItIs:
      'شريحة ذاكرة من الجيل الأول DDR1 بسعة 256MB وتردد 400MHz (تسمى PC3200U)، وهي تعمل بفولت 2.5V وتتميز بـ 184 سنّاً وفجوة واحدة قريبة نسبياً من المنتصف.',
    visibleMarks: ['256MB DDR-400MHz-CL3', 'PC3200U', '184-Pin DDR1'],
    maintenanceTip:
      'الرقم 3200 في PC3200 هو معدل النقل Transfer Rate بوحدة MB/s (400 × 8 = 3200 MB/s).',
  },
  {
    id: 'gal-p34',
    pageNumber: 34,
    image: './images/gallery/p34.jpg',
    category: 'ram',
    categoryLabel: 'الذاكرة RAM',
    titleAr: 'ذاكرة أجهزة اللابتوب منخفضة الجهد Crucial 8GB DDR3L SO-DIMM',
    modelEn: 'Crucial 8GB DDR3L-1600 SODIMM 1.35V CL11',
    whatItIs:
      'شريحة ذاكرة قصيرة لأجهزة الحاسب المحمول (SO-DIMM) بسعة 8GB من نوع DDR3L (الحرف L يعني Low Voltage أي تعمل بجهد منخفض 1.35V مقارنة بـ 1.5V في DDR3 العادية).',
    visibleMarks: ['8GB DDR3L-1600', 'SODIMM (Laptop)', '1.35V Low Voltage', 'CL11'],
    maintenanceTip:
      'بعض أجهزة اللابتوب من الجيل الرابع والخامس لإنتل تشترط DDR3L 1.35V ولا تقلع بتركيب شريحة DDR3 1.5V.',
  },
  {
    id: 'gal-p35',
    pageNumber: 35,
    image: './images/gallery/p35.jpg',
    category: 'ram',
    categoryLabel: 'الذاكرة RAM',
    titleAr: 'دليل قراءة رموز ملصق الذاكرة (SK Hynix 4GB 2Rx8 PC3-10600U)',
    modelEn: 'RAM Label Decoder: 4GB • 2Rx8 • PC3 • 10600 • U (DDR3-1333)',
    whatItIs:
      'صورة تعليمية تشرح تفكيك كل رمز على ملصق الرام: 4GB السعة، 2Rx8 ثنائية الصف (Dual Rank × 8)، PC3 تعني جيل DDR3، والرقم 10600 هو عرض النطاق MB/s (وبقسمته على 8 نحصل على تردد 1333MHz)، و U تعني Unbuffered للأجهزة المكتبية.',
    visibleMarks: ['4GB (السعة)', '2Rx8 (Dual Rank)', 'PC3 (DDR3)', '10600 ÷ 8 = 1333MHz', 'U = Unbuffered'],
    maintenanceTip:
      'احفظ قاعدة القسمة على 8: لتحويل PC3-10600 أو PC4-19200 إلى سرعة MHz اقسم الرقم دائماً على 8.',
  },
  {
    id: 'gal-p65',
    pageNumber: 65,
    image: './images/gallery/p65.jpg',
    category: 'ram',
    categoryLabel: 'الذاكرة RAM',
    titleAr: 'ذاكرة مكتبية حديثة KingSpec 4GB DDR4 2400MHz',
    modelEn: 'KingSpec 4GB DDR4 2400MHz (KS2400D4P12004G)',
    whatItIs:
      'شريحة DDR4 مكتبية سوداء (288-Pin DIMM) بسعة 4GB وتردد 2400MHz وجهد قياسي 1.2V، وتظهر الحافة السفلية المنحنية قليلاً في الوسط لتسهيل التركيب وتقليل الضغط على الشق.',
    visibleMarks: ['KingSpec 4GB', 'DDR4 2400MHz', '288-Pin', 'حافة متدرجة مقوسة'],
    maintenanceTip:
      'انحناء حافة الأسنان الذهبية من الوسط في ذواكر DDR4 و DDR5 مقصود هندسياً لتوزيع قوة الإدخال ومنع تلف الشق.',
  },

  // ======================== 7. وحدات التخزين والكابلات (11 صورة) ========================
  {
    id: 'gal-p36',
    pageNumber: 36,
    image: './images/gallery/p36.jpg',
    category: 'storage',
    categoryLabel: 'التخزين والكابلات',
    titleAr: 'مقبسا IDE الأزرق والأبيض على اللوحة الأم (40-Pin)',
    modelEn: 'Motherboard Primary/Secondary IDE 40-Pin Connectors (Missing Pin Key)',
    whatItIs:
      'لقطة مقربة لمقبسي IDE على اللوحة الأم تُظهر الدائرة الخضراء عند موقع الدبوس المفقود (الدبوس 20) وفجوة التوجيه في الإطار البلاستيكي لمنع تركيب الكابل مقلوباً.',
    visibleMarks: ['مقبس IDE أزرق (Primary)', 'مقبس IDE أبيض (Secondary)', 'مفتاح الدبوس المفقود'],
    maintenanceTip:
      'يدعم كل مقبس IDE توصيل جهازين (Master و Slave) على نفس الكابل الشريطي بشرط ضبط الـ Jumper صحيحاً.',
  },
  {
    id: 'gal-p37',
    pageNumber: 37,
    image: './images/gallery/p37.jpg',
    category: 'storage',
    categoryLabel: 'التخزين والكابلات',
    titleAr: 'منفذ بيانات IDE ذو الـ 40 دبوساً على القرص الصلب WD',
    modelEn: '3.5" HDD 40-Pin IDE/PATA Data Interface + Jumper Pins',
    whatItIs:
      'صورة لخلفية قرص صلب ميكانيكي قديم من Western Digital يشير السهم فيها إلى مشط الدبابيس الـ 40 لواجهة IDE، وبجانبه إبر إعدادات Master/Slave ثم مقبس طاقة Molex.',
    visibleMarks: ['40-Pin IDE Header', 'دبابيس Jumper', 'Molex Power'],
    maintenanceTip:
      'الخط الأحمر على جانب كابل IDE الشريطي يجب أن يتجه دائماً نحو الدبوس رقم 1 (المجاور غالباً لمقبس الطاقة Molex).',
  },
  {
    id: 'gal-p38',
    pageNumber: 38,
    image: './images/gallery/p38.jpg',
    category: 'storage',
    categoryLabel: 'التخزين والكابلات',
    titleAr: 'طرف كابل البيانات الشريطي IDE / PATA ذو الـ 40 ثقباً',
    modelEn: '40-Pin / 80-Conductor IDE Ribbon Cable Connector',
    whatItIs:
      'تصوير مقرب لرأس كابل IDE الشريطي العريض يظهر فيه البروز البلاستيكي العلوي والفتحة المسدودة في الصف الأوسط لمطابقة الدبوس المفقود في القرص واللوحة.',
    visibleMarks: ['IDE Ribbon Cable', '40 فتحة توصيل', 'نتوء التوجيه الأوسط'],
    maintenanceTip:
      'استخدم كابلات IDE ذات الـ 80 سلكاً الرفيع (Ultra ATA/100/133) بدلاً من كابلات الـ 40 سلكاً العريض لتقليل التشويش وضمان السرعة القصوى.',
  },
  {
    id: 'gal-p39',
    pageNumber: 39,
    image: './images/gallery/p39.jpg',
    category: 'storage',
    categoryLabel: 'التخزين والكابلات',
    titleAr: 'منافذ SATA الصفراء على اللوحة الأم مع كابل البيانات',
    modelEn: 'Motherboard Yellow SATA Ports with Connected Data Cable',
    whatItIs:
      'لقطة حقيقية لمنافذ SATA التسلسلية على اللوحة الأم بلون أصفر وحرف L مميز، مع توضيح شكل تركيب كابل SATA الرفيع الذي يخصص منفذاً مستقلاً لكل قرص.',
    visibleMarks: ['منافذ SATA L-Shape', 'كابل SATA متصل', 'SATA0 / SATA1'],
    maintenanceTip:
      'على عكس IDE، يتصل قرص واحد فقط بكل منفذ SATA دون الحاجة لأي إعدادات Master/Slave.',
  },
  {
    id: 'gal-p40',
    pageNumber: 40,
    image: './images/gallery/p40.jpg',
    category: 'storage',
    categoryLabel: 'التخزين والكابلات',
    titleAr: 'منفذ بيانات SATA (7-Pin) على القرص الصلب',
    modelEn: 'HDD SATA 7-Pin Data Connector (Narrow L-Shape)',
    whatItIs:
      'تصوير مقرب لخلفية قرص صلب SATA يشير السهم الأخضر فيه إلى المنفذ الأصغر الضيق ذي الـ 7 نقاط نحاسية والمخصص لنقل البيانات فقط.',
    visibleMarks: ['SATA Data 7-Pin', 'شكل حرف L الصغير', 'مسار البيانات فقط'],
    maintenanceTip:
      'كسر اللسان البلاستيكي لمنفذ SATA Data شائع عند سحب الكابل بقوة جانبية؛ اسحب الكابل دائماً بشكل مستقيم.',
  },
  {
    id: 'gal-p41',
    pageNumber: 41,
    image: './images/gallery/p41.jpg',
    category: 'storage',
    categoryLabel: 'التخزين والكابلات',
    titleAr: 'منفذ طاقة SATA (15-Pin) على القرص الصلب',
    modelEn: 'HDD SATA 15-Pin Power Connector (Wide L-Shape)',
    whatItIs:
      'نفس الواجهة الخلفية للقرص الصلب مع سهم أخضر يشير هذه المرة إلى المنفذ الأعراض ذي الـ 15 نقطة نحاسية المخصص لاستقبال الكهرباء من مزود الطاقة.',
    visibleMarks: ['SATA Power 15-Pin', 'شكل حرف L العريض', 'الجهود +12V / +5V / +3.3V'],
    maintenanceTip:
      'يحتاج كل قرص SATA (HDD أو 2.5" SSD) إلى توصيل كلا الكابلين معاً: كابل البيانات الرفيع للوحة الأم وكابل الطاقة العريض لمزود الطاقة.',
  },
  {
    id: 'gal-p42',
    pageNumber: 42,
    image: './images/gallery/p42.jpg',
    category: 'storage',
    categoryLabel: 'التخزين والكابلات',
    titleAr: 'كابل طاقة SATA Power 15-Pin الخارج من مزود الطاقة',
    modelEn: 'PSU 15-Pin SATA Power Cable (Yellow +12V / Black GND / Red +5V)',
    whatItIs:
      'لقطة مقربة لقابس كابل طاقة SATA القادم من الباور سبلاي، يظهر فيها ترتيب الأسلاك القياسي: الأصفر (+12V)، الأسود (أرضي GND)، والأحمر (+5V).',
    visibleMarks: ['أصفر +12V', 'أسود GND', 'أحمر +5V', 'قابس 15-Pin'],
    maintenanceTip:
      'تجنّب محولات Molex-to-SATA المصبوبة رديئة الصنع قدر الإمكان لأنها قد تسبب تماساً وحرارة؛ استخدم كابلات مزود الطاقة الأصلية.',
  },
  {
    id: 'gal-p43',
    pageNumber: 43,
    image: './images/gallery/p43.jpg',
    category: 'storage',
    categoryLabel: 'التخزين والكابلات',
    titleAr: 'كابل بيانات SATA الأحمر بطرفين متماثلين 7-Pin',
    modelEn: 'SATA 7-Pin Data Cable (L-Shaped Red Ribbon)',
    whatItIs:
      'صورة كاملة لكابل بيانات SATA باللون الأحمر ذي الـ 7 أسلاك والمستخدم في ربط الأقراص الصلبة ومحركات الأقراص الضوئية باللوحة الأم بسرعة تصل إلى 600MB/s.',
    visibleMarks: ['SATA 7-Pin Data Cable', 'مشابك حرف L', 'سرعة SATA I / II / III'],
    maintenanceTip:
      'انحناء كابل SATA بزاوية حادة جداً قد يتلف التغطية الداخلية ويسبب أخطاء CRC في نقل البيانات وتجمّد النظام.',
  },
  {
    id: 'gal-p44',
    pageNumber: 44,
    image: './images/gallery/p44.jpg',
    category: 'storage',
    categoryLabel: 'التخزين والكابلات',
    titleAr: 'مقبس الطاقة رباعي الدبابيس Molex على القرص الصلب القديم',
    modelEn: '4-Pin Molex Power Port on IDE/PATA Hard Drive',
    whatItIs:
      'لقطة مقربة تشير إلى مقبس الطاقة الأبيض ذي الإبر المعدنية الأربع السميكة (Molex) في أقصى يمين القرص الصلب القديم لتغذية المحرك (+12V) والمنطق (+5V).',
    visibleMarks: ['Molex 4-Pin Port', 'IDE Drive Power', 'حواف مشطوفة لمنع العكس'],
    maintenanceTip:
      'في الأقراص القديمة تأكد من عدم ارتخاء إبر Molex قبل إدخال الفيشة حتى لا ينقطع التيار عن محرك القرص فجأة.',
  },
  {
    id: 'gal-p45',
    pageNumber: 45,
    image: './images/gallery/p45.jpg',
    category: 'storage',
    categoryLabel: 'التخزين والكابلات',
    titleAr: 'فيشة طاقة Molex 4-Pin من مزود الطاقة (أصفر + أسود + أحمر)',
    modelEn: 'PSU 4-Pin Molex Power Connector (+12V / GND / +5V)',
    whatItIs:
      'صورة واضحة لموصل Molex 4-Pin القياسي القادم من مزود الطاقة بأربعة أسلاك: الأصفر (+12V)، سلكين باللون الأسود (GND)، والأحمر (+5V).',
    visibleMarks: ['سلك أصفر +12V', 'سلكان أسود GND', 'سلك أحمر +5V', '4-Pin Molex'],
    maintenanceTip:
      'رغم قدم معيار Molex في الأقراص، ما زال يُستخدم بكثرة لتشغيل مراوح الصندوق المباشرة ومتحكمات الإضاءة وبعض المضخات.',
  },
  {
    id: 'gal-p46',
    pageNumber: 46,
    image: './images/gallery/p46.jpg',
    category: 'storage',
    categoryLabel: 'التخزين والكابلات',
    titleAr: 'قرص صلب مخصص للمراقبة WD Purple بسعة 1TB',
    modelEn: 'Western Digital 1TB WD Purple Surveillance HDD (WD10PURZ)',
    whatItIs:
      'صورة حقيقية لقرص صلب 3.5 بوصة من فئة WD Purple المصممة للعمل المتواصل 24/7 في أنظمة كاميرات المراقبة NVR/DVR، ويظهر على ملصقه السعة 1TB واحتياج جهدي 5VDC و 12VDC.',
    visibleMarks: ['WD Purple 1TB', 'WD10PURZ', 'Surveillance 24/7', '5VDC / 12VDC'],
    maintenanceTip:
      'يميز Western Digital أقراصه بالألوان: الأزرق للاستخدام اليومي، الأسود للأداء العالي، الأحمر للشبكات NAS، والبنفسجي لأنظمة المراقبة.',
  },
];
