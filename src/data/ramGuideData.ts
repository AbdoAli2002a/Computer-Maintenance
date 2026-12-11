export interface RamFormFactor {
  id: 'simm' | 'dimm' | 'rimm';
  name: string;
  fullName: string;
  pinsInfo: string;
  description: string;
  accent: string;
}

export const RAM_FORM_FACTORS: RamFormFactor[] = [
  {
    id: 'simm',
    name: 'SIMM',
    fullName: 'Single Inline Memory Module',
    pinsInfo: '30 Pin أو 72 Pin',
    description: 'شكل قديم من وحدات الذاكرة، ظهر بعدد 30 سن أو 72 سن (مثل ذاكرة EDO RAM).',
    accent: '#4B739B',
  },
  {
    id: 'dimm',
    name: 'DIMM',
    fullName: 'Dual Inline Memory Module',
    pinsInfo: '168 / 184 / 240 / 288 Pin',
    description:
      'تصميم أحدث بمساري تلامس مستقلين على الوجهين، ويُستخدم في SDRAM وجميع أجيال DDR.',
    accent: '#107C56',
  },
  {
    id: 'rimm',
    name: 'RIMM',
    fullName: 'Rambus Inline Memory Module',
    pinsInfo: '184 Pin',
    description:
      'مرتبط بتقنية Rambus RDRAM، شكله قريب من DIMM ومذكور بعدد 184 سن مع استخدام C-RIMM.',
    accent: '#7C3AED',
  },
];

export const PIN_COUNT_ROWS: { pins: string; type: string; era: string }[] = [
  { pins: '30 / 72 Pin', type: 'EDO RAM (SIMM)', era: 'الجيل الأقدم غير المتزامن' },
  { pins: '168 Pin', type: 'SDRAM القديمة (DIMM)', era: 'الذاكرة المتزامنة الأولى' },
  { pins: '184 Pin', type: 'DDR1 • وكذلك RIMM (Rambus)', era: 'بداية النقل المزدوج / Rambus' },
  { pins: '240 Pin', type: 'DDR2 و DDR3', era: 'موضع الشق والفولت مختلفان تماماً' },
  { pins: '288 Pin', type: 'DDR4 و DDR5', era: 'الأجيال الحديثة عالية الكفاءة' },
];

export interface DdrGenSpec {
  gen: string;
  pins: number;
  voltage: string;
  clockExample: string;
  note: string;
  accent: string;
}

export const DDR_GENERATIONS: DdrGenSpec[] = [
  {
    gen: 'DDR1',
    pins: 184,
    voltage: '2.5V',
    clockExample: '100 – 200 MHz',
    note: 'أول جيل نقل مزدوج للبيانات (مرتين في الدورة).',
    accent: '#64748B',
  },
  {
    gen: 'DDR2',
    pins: 240,
    voltage: '1.8V',
    clockExample: '200 – 533 MHz',
    note: '240 سن؛ لكنه لا يركب مكان DDR3 لاختلاف الشق والجهد.',
    accent: '#2563EB',
  },
  {
    gen: 'DDR3',
    pins: 240,
    voltage: '1.5V',
    clockExample: '400 – 1066 MHz',
    note: 'استهلاك طاقة أقل وسرعات أعلى مع بقاء 240 سن.',
    accent: '#0D9488',
  },
  {
    gen: 'DDR4',
    pins: 288,
    voltage: '1.2V',
    clockExample: '800 – 1600+ MHz',
    note: 'انتقال إلى 288 سن وتقليل الفولت إلى 1.2V.',
    accent: '#107C56',
  },
  {
    gen: 'DDR5',
    pins: 288,
    voltage: '~1.1V',
    clockExample: '2400 – 3600+ MHz',
    note: '288 سن لكن بشق ومواصفات مختلفة تماماً عن DDR4.',
    accent: '#C6923A',
  },
];

export interface BusSpecItem {
  id: 'fsb' | 'bsb' | 'external';
  nameEn: string;
  nameAr: string;
  connects: string;
  description: string;
  eraNote: string;
}

export const BUS_TYPES_DATA: BusSpecItem[] = [
  {
    id: 'fsb',
    nameEn: 'Front Side Bus (FSB)',
    nameAr: 'الناقل الأمامي',
    connects: 'المعالج (CPU) ⇄ متحكم الذاكرة / الجسر الشمالي (RAM)',
    description:
      'في التصميمات القديمة يربط وحدة المعالجة المركزية بمتحكم الذاكرة أو مجموعة الشرائح الرئيسية لنقل البيانات مع RAM.',
    eraNote: 'مرتبط ببنية اللوحات الكلاسيكية قبل دمج متحكم الذاكرة داخل المعالج.',
  },
  {
    id: 'bsb',
    nameEn: 'Back Side Bus (BSB)',
    nameAr: 'الناقل الخلفي',
    connects: 'المعالج (CPU) ⇄ ذاكرة الكاش (L2 Cache)',
    description:
      'في بعض التصميمات القديمة يربط المعالج مباشرة بذاكرة Cache، وخصوصاً المستوى الثاني L2 لتسريع الوصول.',
    eraNote: 'سريع جداً لقربه من نواة المعالج.',
  },
  {
    id: 'external',
    nameEn: 'External Bus',
    nameAr: 'الناقل الخارجي',
    connects: 'المعالج ⇄ المكونات والواجهات الخارجية',
    description:
      'وسيلة اتصال المعالج بالمكونات الطرفية أو واجهات التوصيل الخارجية على اللوحة الأم.',
    eraNote: 'يمتد نحو شقوق التوسعة ومنافذ الإدخال والإخراج.',
  },
];

export interface RamQuizQuestion {
  id: number;
  q: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export const RAM_LECTURE_QUIZ: RamQuizQuestion[] = [
  {
    id: 1,
    q: 'أي نوع من الرامات لا يحتاج إلى إنعاش (Refresh) مستمر؟',
    options: ['DRAM', 'SRAM', 'EDO'],
    correctIndex: 1,
    explanation: 'SRAM (Static RAM) لا تحتاج إلى Refresh مستمر وتُستخدم في Cache.',
  },
  {
    id: 2,
    q: 'أي نوع يُستخدم غالباً في ذاكرة Cache السريعة؟',
    options: ['SRAM', 'DRAM', 'SIMM'],
    correctIndex: 0,
    explanation: 'SRAM سريعة جداً وتحتفظ بالبيانات التي يحتاجها المعالج بكثرة في Cache.',
  },
  {
    id: 3,
    q: 'كم عدد سنون (Pins) ذاكرة DDR1؟',
    options: ['168', '184', '240'],
    correctIndex: 1,
    explanation: 'DDR1 تأتي بعدد 184 Pin وفولت تشغيل قياسي 2.5V.',
  },
  {
    id: 4,
    q: 'ما الفولت المذكور لعمل ذاكرة DDR2؟',
    options: ['2.5V', '1.8V', '1.2V'],
    correctIndex: 1,
    explanation: 'DDR2 تعمل بجهد 1.8V (أقل من 2.5V لـ DDR1 وأعلى من 1.5V لـ DDR3).',
  },
  {
    id: 5,
    q: 'ما شكل وحدة الذاكرة التي تركب عليها EDO RAM؟',
    options: ['SIMM', 'DIMM', 'RIMM'],
    correctIndex: 0,
    explanation: 'EDO RAM تركب على شكل SIMM بعدد 72 سن، وهي غير متزامنة مع ساعة النظام.',
  },
  {
    id: 6,
    q: 'ما الفائدة الحقيقية لتقنية Dual Channel؟',
    options: [
      'يضاعف سعة الرام تلقائياً',
      'يزود عرض النطاق الترددي (Bandwidth)',
      'يلغي الحاجة للرام',
    ],
    correctIndex: 1,
    explanation:
      'Dual Channel لا يضاعف السعة (رامتان 4GB = 8GB)، بل يزيد عرض النطاق الترددي عند التركيب في الشقوق الصحيحة.',
  },
  {
    id: 7,
    q: 'إذا كان تردد الساعة Clock = 100، فكم يكون Data Rate حسب القانون؟',
    options: ['100', '200', '800'],
    correctIndex: 1,
    explanation: 'Data Rate = Clock × 2 = 100 × 2 = 200 MT/s.',
  },
  {
    id: 8,
    q: 'إذا كان Data Rate = 200 MT/s، فكم يكون Transfer Rate لناقل عرضه 64 بت؟',
    options: ['400', '800', '1600'],
    correctIndex: 2,
    explanation: 'Transfer Rate = Data Rate × 8 = 200 × 8 = 1600 MB/s.',
  },
  {
    id: 9,
    q: 'بماذا يربط الناقل الخلفي BSB المعالج في بعض التصميمات القديمة؟',
    options: ['Cache', 'الشاشة', 'الهارد'],
    correctIndex: 0,
    explanation: 'Back Side Bus (BSB) كان يربط المعالج بذاكرة Cache (خاصة المستوى الثاني L2).',
  },
  {
    id: 10,
    q: 'أي جيلين يمتلكان 288 سناً (Pins)؟',
    options: ['DDR1 و DDR2', 'DDR2 و DDR3', 'DDR4 و DDR5'],
    correctIndex: 2,
    explanation: 'DDR4 و DDR5 يمتلكان 288 Pin، مع اختلاف موضع الشق والجهد والتصميم.',
  },
];
