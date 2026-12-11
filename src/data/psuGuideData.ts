export interface VoltageRailSpec {
  id: '12v' | '5v' | '3v3' | '5vsb' | 'neg12v' | 'control';
  rail: string;
  titleAr: string;
  wireColorAr: string;
  wireHex: string;
  tolerance: string;
  roleSummary: string;
  componentsFed: {
    component: string;
    connector: string;
    detail: string;
  }[];
}

export const VOLTAGE_RAILS: VoltageRailSpec[] = [
  {
    id: '12v',
    rail: '+12V',
    titleAr: 'المسار الرئيسي عالي القدرة (الأهم حديثاً)',
    wireColorAr: 'أصفر (Yellow)',
    wireHex: '#EAB308',
    tolerance: '11.40V – 12.60V (±5%)',
    roleSummary:
      'يستهلكه الحاسب الحديث بنسبة تصل إلى 85%–95% من إجمالي الطاقة، وهو المسؤول عن تشغيل المعالج وكرت الشاشة والمحركات الميكانيكية.',
    componentsFed: [
      {
        component: 'المعالج المركزي (CPU)',
        connector: 'كابل 4+4 Pin (EPS / ATX 12V)',
        detail:
          'يدخل جهد +12V من المزود إلى دائرة VRM على اللوحة الأم لتقوم بتخفيضه بدقة إلى ~0.9V–1.4V لتشغيل أنوية المعالج.',
      },
      {
        component: 'بطاقة الرسوميات (GPU)',
        connector: 'شق PCIe x16 (حتى 75W) + كابلات 6+2 Pin / 12V-2x6',
        detail:
          'تتغذى بالكامل تقريباً من خط +12V؛ ثم تخفّضه دوائر VRM داخل البطاقة إلى ~0.8V–1.1V لمعالج الرسوميات والـ VRAM.',
      },
      {
        component: 'الأقراص الميكانيكية (3.5" HDD)',
        connector: 'كابل SATA Power (15-Pin)',
        detail:
          'يستخدم خط +12V لتشغيل المحرك الميكانيكي (Spindle Motor) وتدوير الأسطوانات، بجانب 5V للوحة التحكم.',
      },
      {
        component: 'مراوح التبريد ومضخات AIO',
        connector: 'موصلات اللوحة (4-Pin PWM) أو SATA/Molex',
        detail:
          'تدور المراوح ومضخة التبريد المائي على جهد +12V (ويتحكم PWM في سرعتها).',
      },
    ],
  },
  {
    id: '5v',
    rail: '+5V',
    titleAr: 'مسار المنطق الرقمي والمنافذ والـ SSD',
    wireColorAr: 'أحمر (Red)',
    wireHex: '#EF4444',
    tolerance: '4.75V – 5.25V (±5%)',
    roleSummary:
      'مسؤول عن تغذية الدوائر المنطقية ومنافذ التوصيل الخارجية واللوحات الإلكترونية لوحدات التخزين.',
    componentsFed: [
      {
        component: 'منافذ USB القياسية (2.0 / 3.x)',
        connector: 'اللوحة الأم (24-Pin ATX)',
        detail:
          'المعيار الأساسي لمنافذ USB يعمل بجهد +5V (بقوة 0.5A لـ USB 2.0 و0.9A لـ USB 3.0 أو أعلى في الشحن).',
      },
      {
        component: 'أقراص 2.5" SATA SSD ولوحة HDD',
        connector: 'كابل SATA Power (15-Pin)',
        detail:
          'أقراص SSD مقاس 2.5 بوصة تعتمد كلياً على +5V، والقرص الميكانيكي يستخدمه لتغذية رقائق التحكم (PCB).',
      },
      {
        component: 'إضاءة ARGB القابلة للعنونة',
        connector: 'رأس 3-Pin ARGB على اللوحة أو المتحكم',
        detail:
          'تعمل شرائط الإضاءة القابلة للعنونة ARGB على جهد +5V حصراً (عكس RGB القديم ذي الـ 12V).',
      },
    ],
  },
  {
    id: '3v3',
    rail: '+3.3V',
    titleAr: 'مسار الرقاقات و M.2 والذاكرة',
    wireColorAr: 'برتقالي (Orange)',
    wireHex: '#F97316',
    tolerance: '3.135V – 3.465V (±5%)',
    roleSummary:
      'يغذي رقاقات اللوحة الأم، أقراص M.2 NVMe مباشرة، والمنطق الكهربائي لشقوق التوسعة والذاكرة.',
    componentsFed: [
      {
        component: 'أقراص M.2 NVMe و M.2 SATA',
        connector: 'مقبس M.2 على اللوحة الأم (من 24-Pin)',
        detail:
          'تعمل شرائح أقراص M.2 مباشرة على جهد +3.3V القادم من اللوحة الأم بدون كابلات إضافية.',
      },
      {
        component: 'الذاكرة العشوائية (RAM)',
        connector: 'شقوق DIMM (من اللوحة الأم)',
        detail:
          'تستمد اللوحة الأم الطاقة لـ DDR3/DDR4 (تُخفض إلى 1.5V/1.2V)، بينما تستمد DDR5 تغذية 5V وتُخفضها بشريحة PMIC إلى 1.1V.',
      },
      {
        component: 'الشيبست (Chipset) ومنطق PCIe',
        connector: 'موصل 24-Pin ATX الرئيسي',
        detail:
          'تستخدمه رقاقة اللوحة الأم ودوائر الإدخال/الإخراج (Super I/O) وجزء من طاقة شقوق PCIe.',
      },
    ],
  },
  {
    id: '5vsb',
    rail: '+5VSB',
    titleAr: 'مسار الاستعداد الدائم (Standby)',
    wireColorAr: 'بنفسجي (Purple)',
    wireHex: '#A855F7',
    tolerance: '4.75V – 5.25V',
    roleSummary:
      'يعمل بشكل مستمر طالما سلك الكهرباء موصول بالمقبس حتى لو كان الحاسب مغلقاً (Shutdown).',
    componentsFed: [
      {
        component: 'زر التشغيل وإشارة PS_ON#',
        connector: 'كابل 24-Pin ← رأس F_PANEL',
        detail:
          'يمكّن اللوحة الأم من استشعار ضغطة زر التشغيل لإيقاظ المزود وإصدار باقي الجهود.',
      },
      {
        component: 'ميزة Wake-on-LAN وشحن USB المغلق',
        connector: 'اللوحة الأم ومنافذ الشبكة/USB',
        detail:
          'يغذي كرت الشبكة لاستقبال إشارة التشغيل عن بُعد أو شحن الهاتف والجهاز مطفأ.',
      },
    ],
  },
  {
    id: 'neg12v',
    rail: '-12V',
    titleAr: 'المسار السالب القديم (Legacy)',
    wireColorAr: 'أزرق (Blue)',
    wireHex: '#3B82F6',
    tolerance: '-10.8V – -13.2V',
    roleSummary:
      'مسار ضعيف التيار (أقل من 1A) أُبقي عليه للتوافق الخلفي مع المنافذ التسلسلية القديمة وبعض دوائر الصوت/PCI.',
    componentsFed: [
      {
        component: 'المنافذ التسلسلية RS-232 / PCI',
        connector: 'كابل 24-Pin ATX',
        detail:
          'مخصص للإشارات التناظرية أو التسلسلية القديمة؛ وفي معيار ATX 3.0 الحديث أصبح اختيارياً في بعض المزودات.',
      },
    ],
  },
  {
    id: 'control',
    rail: 'PG / PS_ON#',
    titleAr: 'إشارات التحكم والأرضي (0V)',
    wireColorAr: 'رمادي (PG) • أخضر (PS_ON) • أسود (GND)',
    wireHex: '#94A3B8',
    tolerance: 'Logic Signal + 0V Ground',
    roleSummary:
      'خطوط لا تغذي قطعاً بالواط، بل تتحكم في أمان التشغيل وإغلاق الدائرة الكهربائية.',
    componentsFed: [
      {
        component: 'إشارة PS_ON# (السلك الأخضر)',
        connector: 'Pin 16 في كابل 24-Pin ATX',
        detail:
          'عند الضغط على زر الباور، تصل اللوحة هذا السلك بالأرضي الأسود (GND) فيعمل المزود فوراً.',
      },
      {
        component: 'إشارة Power Good / PWR_OK (السلك الرمادي)',
        connector: 'Pin 8 في كابل 24-Pin ATX',
        detail:
          'يرسلها المزود للمعالج بعد 100–500 مللي ثانية ليؤكد استقرار الفولتيات قبل بدء إقلاع BIOS/POST.',
      },
    ],
  },
];

export interface PsuConnectorGuide {
  id: '24pin' | 'eps-cpu' | 'pcie-8pin' | '12vhpwr' | 'sata-molex';
  name: string;
  pins: string;
  voltage: string;
  target: string;
  keyRule: string;
  dangerNote?: string;
}

export const PSU_CONNECTOR_GUIDES: PsuConnectorGuide[] = [
  {
    id: '24pin',
    name: 'كابل اللوحة الأم الرئيسي (ATX 24-Pin)',
    pins: '20+4 Pin',
    voltage: '+12V, +5V, +3.3V, +5VSB, -12V',
    target: 'المقبس العريض على الحافة اليمنى من اللوحة الأم',
    keyRule: 'اضغط بثبات مع سند اللوحة من الأسفل حتى يغلق المشبك الجانبي بصوت تكة واضحة.',
  },
  {
    id: 'eps-cpu',
    name: 'كابل تغذية المعالج (EPS / CPU 12V)',
    pins: '4+4 Pin (8-Pin) وأحياناً منفذان',
    voltage: '+12V فقط (بقدرة 150W–330W+)',
    target: 'أعلى يسار اللوحة الأم بجوار مشتتات VRM',
    keyRule: 'ينقسم إلى نصفين (4+4) ليناسب اللوحات ذات 4 سنون أو 8 سنون.',
    dangerNote:
      'تحذير خطير: لا تحاول أبداً إجبار كابل PCIe (6+2) على الدخول في مقبس CPU (4+4)! ترتيب الأقطاب الموجبة والأرضي معكوس بينهما وقد يتسبب في تماس وحرق اللوحة.',
  },
  {
    id: 'pcie-8pin',
    name: 'كابل بطاقة الرسوميات التقليدي (PCIe VGA)',
    pins: '6+2 Pin (8-Pin)',
    voltage: '+12V (حتى 150W لكل كابل)',
    target: 'الحافة العلوية/الجانبية لكرت الشاشة المنفصل',
    keyRule:
      'إذا كان للكرت منفذان 8-Pin، يفضل استخدام كابلين منفصلين من المزود بدلاً من وصلة متفرعة واحدة (Daisy Chain) لتقليل الحرارة وهبوط الجهد.',
  },
  {
    id: '12vhpwr',
    name: 'كابل كروت الشاشة الحديث (12VHPWR / 12V-2x6)',
    pins: '16-Pin (12 طاقة + 4 إشارات Sense)',
    voltage: '+12V (حتى 450W–600W عبر كابل واحد)',
    target: 'كروت NVIDIA RTX 40/50 الحديثة المتوافقة مع ATX 3.0 / 3.1',
    keyRule:
      'تأكد من دفع الفيشة بالكامل حتى اختفاء أي فراغ بينها وبين المقبس وتجنب ثني الكابل بشكل حاد لمسافة 3.5 سم بعد الموصل.',
  },
  {
    id: 'sata-molex',
    name: 'كابل طاقة الأقراص والملحقات (SATA / Molex)',
    pins: '15-Pin SATA (شكل L) / 4-Pin Molex',
    voltage: '+12V و +5V (و+3.3V في بعض SATA)',
    target: 'أقراص 3.5" HDD و 2.5" SSD ومحاور المراوح والإضاءة',
    keyRule:
      'موصل SATA مصمم بشكل حرف L لمنع التركيب العكسي؛ لا تضغط بعنف إذا لم يتطابق الاتجاه.',
  },
];

export const PSU_PROTECTION_CIRCUITS: { code: string; nameAr: string; desc: string }[] = [
  { code: 'OVP', nameAr: 'حماية الجهد الزائد', desc: 'تفصل المزود فوراً إذا ارتفع الجهد (+12V مثلاً) عن الحد الآمن.' },
  { code: 'UVP', nameAr: 'حماية الجهد المنخفض', desc: 'تحمي الأقراص والرقاقات من الهبوط الحاد في الفولتية.' },
  { code: 'OCP', nameAr: 'حماية التيار الزائد', desc: 'تقطع الطاقة إذا سحب مسار معين أمبيراً أعلى من طاقته التصميمية.' },
  { code: 'OPP', nameAr: 'حماية الحمل الزائد', desc: 'تفصل المزود عند سحب قدرة واط إجمالية تتجاوز السعة القصوى للمزود.' },
  { code: 'SCP', nameAr: 'حماية القصر الكهربائي', desc: 'إغلاق فوري خلال أجزاء من الثانية عند تلامس أي خط جهد مع الأرضي.' },
  { code: 'OTP', nameAr: 'حماية الحرارة الزائدة', desc: 'تفصل عند ارتفاع حرارة المكونات الداخلية لمستوى خطر (أو تعطل المروحة).' },
];

export const PSU_EFFICIENCY_TIERS: {
  tier: string;
  load50: string;
  color: string;
  note: string;
}[] = [
  { tier: '80 PLUS White', load50: '80%', color: '#94A3B8', note: 'الحد الأدنى الأساسي؛ مناسب للتجميعات المكتبية الخفيفة.' },
  { tier: '80 PLUS Bronze', load50: '85%', color: '#B4721C', note: 'توازن اقتصادي جيد للتجميعات المتوسطة.' },
  { tier: '80 PLUS Gold', load50: '90%', color: '#C6923A', note: 'المعيار الذهبي الموصى به لتجميعات الألعاب ومحطات العمل.' },
  { tier: '80 PLUS Platinum / Titanium', load50: '92%–94%', color: '#107C56', note: 'أعلى كفاءة وأقل حرارة وفقد كهربائي للتشغيل المكثف.' },
];

export const PSU_INSTALL_STEPS: { step: string; title: string; detail: string }[] = [
  {
    step: '01',
    title: 'تحديد اتجاه المروحة وتثبيت المزود بالصندوق',
    detail:
      'إذا كان صندوق الحاسب يحتوي على فتحة تهوية سفلية مزودة بفلتر غبار، وجّه مروحة المزود للأسفل لسحب هواء بارد معزول؛ أما إذا كان الصندوق مغلقاً من الأسفل فوجهها للأعلى.',
  },
  {
    step: '02',
    title: 'تركيب الكابلات المطلوبة أولاً (في المزود المعياري Modular)',
    detail:
      'وصل كابلات 24-Pin و CPU 8-Pin و PCIe و SATA بالمزود قبل تثبيته بمسامير الصندوق الأربعة، فالمساحة خلف غطاء الـ PSU تصبح ضيقة لاحقاً.',
  },
  {
    step: '03',
    title: 'توصيل CPU (4+4) و ATX 24-Pin على اللوحة الأم',
    detail:
      'مرر كابل المعالج عبر الفتحة العلوية الخلفية للصندوق قبل تركيب المبرد المائي/الهوائي الكبير، وتأكد من إدخال 24-Pin كاملاً دون فجوة.',
  },
  {
    step: '04',
    title: 'توصيل كرت الشاشة وأقراص التخزين والاختبار الآمن',
    detail:
      'تأكد من تطابق مفتاح الطاقة الخلفي على وضع الإيقاف (O) أثناء التركيب، ثم شغّل المفتاح إلى (I) بعد فحص إحكام جميع الفيش.',
  },
];
