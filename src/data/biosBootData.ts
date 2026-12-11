export interface SoftwareLayer {
  id: 'ui' | 'os' | 'bios' | 'hardware';
  titleEn: string;
  titleAr: string;
  role: string;
  interactionNote: string;
  accent: string;
}

export const SOFTWARE_LAYERS: SoftwareLayer[] = [
  {
    id: 'ui',
    titleEn: 'User Interface (Graphical or Text)',
    titleAr: 'واجهة المستخدم (الرسومية أو النصية)',
    role: 'الطبقة الظاهرة التي يتعامل معها المستخدم لتشغيل البرامج وإصدار الأوامر.',
    interactionNote: 'تتواصل مع نظام التشغيل لتنفيذ طلبات المستخدم دون التعامل المباشر مع الدوائر الكهربائية.',
    accent: '#22D395',
  },
  {
    id: 'os',
    titleEn: 'The Operating System',
    titleAr: 'نظام التشغيل',
    role: 'يدير موارد الجهاز والتطبيقات والملفات والذاكرة، ويستدعي وظائف BIOS القياسية عند الحاجة.',
    interactionNote: 'يستخدم استدعاءات BIOS المكتبية (BIOS Calls / Functions) ومشغلات الأجهزة للتخاطب مع العتاد.',
    accent: '#38BDF8',
  },
  {
    id: 'bios',
    titleEn: 'Basic Input Output (BIOS)',
    titleAr: 'نظام الإدخال والإخراج الأساسي (ROM)',
    role: 'مجموعة برامج (Routines) محفوظة على ذاكرة ROM تعمل كبيئة وسيطة (Interface) بين العتاد ونظام التشغيل.',
    interactionNote: 'صُمم خصيصاً للعتاد وهو امتداد له؛ لذا لا يعمل BIOS نظام مادي على نظام آخر ما لم يتطابقا بنيوياً.',
    accent: '#E2B35B',
  },
  {
    id: 'hardware',
    titleEn: 'PC Hardware (Devices)',
    titleAr: 'المكونات المادية (الأجهزة والعتاد)',
    role: 'المعالج والذاكرة والأقراص وبطاقات التوسعة والمنافذ المادية التي تنفذ الأوامر فعلياً.',
    interactionNote: 'يتعامل معها نظام BIOS مباشرة عبر إشارات المنفذ والمقاطعات لتشغيلها وتهيئتها.',
    accent: '#A78BFA',
  },
];

export const BIOS_FOUR_FUNCTIONS = [
  {
    num: 1,
    titleAr: 'الفحص الذاتي عند التشغيل (POST)',
    termEn: 'Power On Self Test',
    detail:
      'فحص أجزاء الحاسب ومكوناته واختبار صلاحيتها للعمل قبل تحميل نظام التشغيل عبر برنامج الفحص الذاتي POST.',
  },
  {
    num: 2,
    titleAr: 'توصيف العتاد عبر برنامج Setup',
    termEn: 'BIOS / CMOS Setup Program',
    detail:
      'توصيف المكونات المادية وإعدادها، وضبط الوقت والتاريخ وكلمات المرور وحفظها داخل شريحة CMOS.',
  },
  {
    num: 3,
    titleAr: 'بدء تشغيل المكونات المادية',
    termEn: 'Hardware Initialization & Drivers',
    detail:
      'تشغيل الوحدات الأساسية بواسطة مجموعة برامج أساسيات الإدخال والإخراج وتوفير الدوال المكتبية القياسية (BIOS Calls).',
  },
  {
    num: 4,
    titleAr: 'الاستنهاض وتحميل نظام التشغيل',
    termEn: 'Booting via Bootstrap Loader',
    detail:
      'بدء عملية الإقلاع وتحميل ملفات نظام التشغيل من القرص إلى الذاكرة العشوائية RAM بواسطة برنامج Bootstrap Loader.',
  },
];

export interface CmosStoredItem {
  id: string;
  labelAr: string;
  termEn: string;
  healthyVal: string;
  deadBatteryVal: string;
  description: string;
}

export const CMOS_STORED_ITEMS: CmosStoredItem[] = [
  {
    id: 'hdd',
    labelAr: 'مشغلات الأقراص الصلبة',
    termEn: 'Hard Disks',
    healthyVal: 'SATA0: 512GB NVMe / SATA1: 1TB HDD',
    deadBatteryVal: 'Auto-Detect Needed (عدم التعرف التلقائي)',
    description: 'أنواع ومعرفات مشغلات الأقراص الصلبة الموصولة بالنظام.',
  },
  {
    id: 'cpu',
    labelAr: 'إعدادات وإدارة المعالج',
    termEn: 'CPU Mode & Features',
    healthyVal: '64-Bit Enabled • Virtualization ON',
    deadBatteryVal: 'Factory Default Safe Mode',
    description: 'نمط وإمكانيات وإدارة تشغيل وحدة المعالجة المركزية CPU.',
  },
  {
    id: 'ram',
    labelAr: 'حجم ذاكرة القراءة والكتابة',
    termEn: 'RAM Capacity & Timing',
    healthyVal: '16384 MB (Dual Channel)',
    deadBatteryVal: 'Base Frequency Defaults',
    description: 'حجم الذاكرة العشوائية المكتشفة وتوقيتاتها.',
  },
  {
    id: 'datetime',
    labelAr: 'التاريخ والوقت للنظام',
    termEn: 'System Date & Time',
    healthyVal: '2026-12-11 | 10:30:00',
    deadBatteryVal: '2008-01-01 | 00:00:00 (تاريخ غير صحيح)',
    description: 'يستمر في العمل بفضل تيار بطارية CMOS المستمر حتى عند فصل الكهرباء.',
  },
  {
    id: 'bootseq',
    labelAr: 'تسلسل الإقلاع والتحميل',
    termEn: 'Boot Sequence',
    healthyVal: '1st: Primary Disk • 2nd: USB • 3rd: DVD',
    deadBatteryVal: '1st: Floppy/DVD • 2nd: Default HDD',
    description: 'ترتيب تتابع إنهاض النظام والأجهزة التي يبحث فيها BIOS عن نظام التشغيل.',
  },
  {
    id: 'passwords',
    labelAr: 'كلمات المرور والحماية',
    termEn: 'BIOS / System Passwords',
    healthyVal: 'Supervisor Password: Set',
    deadBatteryVal: 'Cleared / Reset to None',
    description: 'كلمات مرور الدخول لبرنامج الإعداد Setup أو تشغيل الجهاز.',
  },
];

export interface BiosFaultScenario {
  id: string;
  stage: 'before-display' | 'after-display' | 'boot-sector';
  titleAr: string;
  triggerLabel: string;
  indicatorType: 'beep' | 'text' | 'boot-error';
  beepPattern?: number[]; // durations in ms
  beepPatternLabel?: string;
  screenLines: string[];
  causeAr: string;
  remedyAr: string;
}

export const BIOS_FAULT_SCENARIOS: BiosFaultScenario[] = [
  {
    id: 'ram-beep',
    stage: 'before-display',
    titleAr: 'عطل أو عدم تثبيت الذاكرة العشوائية (RAM)',
    triggerLabel: 'محاكاة خطأ RAM',
    indicatorType: 'beep',
    beepPattern: [550, 550, 550],
    beepPatternLabel: '3 صافرات طويلة متقطعة (قبل عمل الشاشة)',
    screenLines: [
      '[NO VIDEO SIGNAL — DISPLAY ADAPTER NOT INITIALIZED]',
      'POST HALTED AT MEMORY DETECTION (0x04)',
      'AUDIO ALERT: BEEP — BEEP — BEEP (RAM ERROR)',
    ],
    causeAr:
      'تصدر BIOS الشفرات الصوتية (Beep Codes) قبل تهيئة محول العرض لأن البطاقة الرسومية لم تعمل بعد، وغالباً ما تشير لمشكلة في الذاكرة RAM.',
    remedyAr:
      'افصل الكهرباء وأعد تثبيت شرائح RAM بزاوية 90° حتى تغلق العتلات، ونظف نقاط التلامس أو جرب شريحة واحدة في المنفذ الأول.',
  },
  {
    id: 'gpu-beep',
    stage: 'before-display',
    titleAr: 'فشل بطاقة العرض (Display Card)',
    triggerLabel: 'محاكاة خطأ بطاقة العرض',
    indicatorType: 'beep',
    beepPattern: [650, 220, 220],
    beepPatternLabel: 'صافرة طويلة ثم صافرتان قصيرتان',
    screenLines: [
      '[MONITOR IN STANDBY — NO DISPLAY OUTPUT]',
      'POST HALTED AT VGA / DISPLAY ADAPTER CHECK',
      'AUDIO ALERT: BEEP(LONG) — beep — beep',
    ],
    causeAr:
      'تعذّر تعرف BIOS على بطاقة العرض أو عدم إحكام جلوسها في منفذ PCIe/AGP، فتتوقف عملية POST وتطلق صافرة التشخيص الخاصة بمُصنّع اللوحة.',
    remedyAr:
      'راجع كتيب اللوحة لتحديد شفرة الصافرة، تأكد من تثبيت البطاقة ومسمار الصندوق وكابلات الطاقة الإضافية.',
  },
  {
    id: 'cmos-battery',
    stage: 'after-display',
    titleAr: 'انخفاض بطارية CMOS أو فقدان الإعدادات',
    triggerLabel: 'خطأ CMOS Battery',
    indicatorType: 'text',
    screenLines: [
      'Phoenix / AwardBIOS v6.00PG',
      'Main Processor : Intel Core 2 Quad 2.40GHz',
      'Memory Testing : 8388608K OK',
      '',
      'CMOS battery failed.',
      'CMOS checksum error - Defaults loaded.',
      '',
      'Press F1 to continue, DEL to enter SETUP',
    ],
    causeAr:
      'انتهت شحنة بطارية CMOS ففقدت الذاكرة بياناتها وعادت للإعدادات المصنعية، وتظهر رسالة النص بعد نجاح فحص الشاشة.',
    remedyAr:
      'استبدل بطارية اللوحة الأم (CR2032 3V)، ثم اضغط DEL للدخول لبرنامج Setup وضبط التاريخ والوقت وتسلسل الإقلاع وحفظها.',
  },
  {
    id: 'no-boot-device',
    stage: 'after-display',
    titleAr: 'تعذر العثور على قرص أو نظام تشغيل',
    triggerLabel: 'خطأ No Boot Device',
    indicatorType: 'text',
    screenLines: [
      'BIOS POST Check Completed Successfully.',
      'Scanning IDE / SATA Drives...',
      '',
      'No boot device was found.',
      'Operating system not found.',
      '',
      'Insert bootable media and press any key...',
    ],
    causeAr:
      'نجح فحص العتاد والشاشة، لكن BIOS لم يجد قرصاً قابلاً للإقلاع أو ترتيباً صحيحاً في Boot Sequence أو كابل البيانات/الطاقة مفصول.',
    remedyAr:
      'تحقق من توصيل كابل البيانات والطاقة بالقرص الصلب، وراجع قائمة Boot Sequence داخل برنامج BIOS Setup.',
  },
  {
    id: 'mbr-error',
    stage: 'boot-sector',
    titleAr: 'تلف سجل الإقلاع MBR أو فقدان القسم النشط',
    triggerLabel: 'خطأ قطاع التمهيد',
    indicatorType: 'boot-error',
    screenLines: [
      'Invalid partition table',
      'Missing operating system',
      'Error loading operating system',
    ],
    causeAr:
      'فشل الانتقال من BIOS/MBR إلى القسم النشط (Active Partition) إما لعدم وجود قسم نشط أو لفقدان/تلف معلومات قطاع التمهيد Boot Sector.',
    remedyAr:
      'استخدم خيار Repair Your Computer من شاشة F8 (Advanced Boot Options) لإصلاح MBR وقطاع التمهيد BCD.',
  },
];

export interface WindowsBootPhase {
  step: number;
  phaseAr: string;
  phaseEn: string;
  component: string;
  activeBlock: 'bios' | 'mbr' | 'partition' | 'bootloader' | 'kernel' | 'logon';
  summaryAr: string;
  detailAr: string;
  screenPreviewTitle: string;
  screenPreviewLines: string[];
  supportsF8?: boolean;
  supportsHibernation?: boolean;
}

export const SYSTEM_STARTUP_PHASES: WindowsBootPhase[] = [
  {
    step: 1,
    phaseAr: '1. مرحلة الفحص الذاتي للحاسب',
    phaseEn: 'Power-on self test (POST) phase',
    component: 'BIOS ROM + Hardware',
    activeBlock: 'bios',
    summaryAr: 'تشغيل الكهرباء، فحص المكونات المادية عبر POST، وتهيئة وحدة العرض والذاكرة.',
    detailAr:
      'عند الضغط على زر التشغيل يبدأ نظام BIOS بفحص المعالج والذاكرة وبطاقة العرض والمنافذ. إذا نجحت جميعها ينتقل لقراءة إعدادات CMOS والبحث عن جهاز الإقلاع الأول.',
    screenPreviewTitle: 'BIOS POST SCREEN',
    screenPreviewLines: [
      'BIOS Version 2.14 — Copyright (C) Hardware Atlas',
      'CPU: Intel Core Processor — OK',
      'Memory Test: 16384 MB OK',
      'Detecting SATA / NVMe Drives... Drive 0 Ready',
      'Press DEL to enter SETUP',
    ],
  },
  {
    step: 2,
    phaseAr: '2. مرحلة بدء التشغيل الأولي (MBR والقسم النشط)',
    phaseEn: 'Initial startup phase',
    component: 'MBR (Disk 0) → Active Partition Boot Code',
    activeBlock: 'mbr',
    summaryAr:
      'تحميل سجل الإقلاع الرئيسي MBR وتفعيل Master Boot Code لقراءة قطاع التمهيد في القسم النشط.',
    detailAr:
      'يقرأ BIOS الشيفرة المخزنة في سجل الإقلاع الرئيسي MBR ببداية القرص الصلب (Disk 0)، والتي تحدد القسم النشط (Active Partition) وتحمل Boot Code من قطاع التمهيد الخاص به.',
    screenPreviewTitle: 'DISK 0 // MBR HANDOFF',
    screenPreviewLines: [
      'BIOS calling MBR at start of Disk 0...',
      'Reading Partition Table -> Found Active Partition (System Reserved)',
      'Loading Volume Boot Code from Active Partition...',
      'Parsing File System (NTFS) for root Boot Manager...',
    ],
  },
  {
    step: 3,
    phaseAr: '3. مرحلة مدير إقلاع النوافذ (Bootmgr)',
    phaseEn: 'Windows Boot Manager phase',
    component: 'Bootmgr + BCD / WINRESUME.EXE',
    activeBlock: 'partition',
    summaryAr:
      'تحميل Bootmgr من الدليل الجذري؛ وفحص حالة الإسبات Hibernation أو قراءة ملفات BCD وعرض Boot Menu.',
    detailAr:
      'يبحث Boot Sector عن ملف Bootmgr ويحمله. يفحص Bootmgr وجود حالة إسبات (Hibernation)؛ فإن وُجدت يحمّل WINRESUME.EXE لاستعادة جلسة العمل فوراً، وإلا يقرأ بيانات BCD ويعرض قائمة الأنظمة Boot Menu (ويمكن هنا ضغط F8).',
    screenPreviewTitle: 'WINDOWS BOOT MANAGER (BOOTMGR)',
    screenPreviewLines: [
      'Bootmgr loaded from Active Partition.',
      'Checking Hibernation state (hiberfil.sys)...',
      'Reading Boot Configuration Data (\\Boot\\BCD)...',
      'Press F8 for Advanced Boot Options',
    ],
    supportsF8: true,
    supportsHibernation: true,
  },
  {
    step: 4,
    phaseAr: '4. مرحلة مُحمّل إقلاع النوافذ (Winload.exe)',
    phaseEn: 'Windows Boot Loader phase',
    component: 'Winload.exe (64-bit Switch)',
    activeBlock: 'bootloader',
    summaryAr:
      'تحويل المعالج لوضع 64 بت، وتشغيل Winload.exe لتحميل ملفات الإقلاع الأساسية وتعريفات التشغيل.',
    detailAr:
      'بعد اختيار نظام التشغيل من القائمة، يحوّل Bootmgr المعالج للعمل في وضع 64-bit ثم ينقل التحكم إلى مُحمّل إقلاع النوافذ (Winload.exe). في حال تلف قطاع التمهيد أو غياب القسم النشط تظهر رسائل الخطأ هنا.',
    screenPreviewTitle: 'WINDOWS BOOT LOADER // WINLOAD.EXE',
    screenPreviewLines: [
      'Switching CPU to 64-bit protected mode...',
      'Executing \\Windows\\System32\\winload.exe',
      'Loading Registry SYSTEM hive & Boot-Start Drivers...',
      'Starting Windows...',
    ],
  },
  {
    step: 5,
    phaseAr: '5. مرحلة تحميل نواة النظام',
    phaseEn: 'Kernel Loading phase',
    component: 'ntoskrnl.exe + HAL + System Services',
    activeBlock: 'kernel',
    summaryAr: 'تحميل نواة نظام التشغيل (Kernel) وطبقة العتاد (HAL) وتهيئة خدمات النظام الأساسية.',
    detailAr:
      'يتسلم ملف نواة النظام التحكم الكامل من Winload.exe، ويبدأ بتشغيل إدارة الذاكرة، وجدولة العمليات، وتحميل جميع مشغلات الأجهزة والخدمات في الخلفية.',
    screenPreviewTitle: 'KERNEL INITIALIZATION',
    screenPreviewLines: [
      'Initializing ntoskrnl.exe & hal.dll...',
      'Mounting local volumes & starting Session Manager (smss.exe)...',
      'Loading plug-and-play device drivers...',
      'Starting Win32k & System Services...',
    ],
  },
  {
    step: 6,
    phaseAr: '6. مرحلة الدخول للنظام',
    phaseEn: 'Logon phase',
    component: 'winlogon.exe + User Desktop',
    activeBlock: 'logon',
    summaryAr: 'ظهور شاشة الترحيب وتسجيل الدخول، ثم تحميل واجهة المستخدم الرسومية وبرامج بدء التشغيل.',
    detailAr:
      'تكتمل عملية الإقلاع بتشغيل بيئة تسجيل الدخول الآمنة، وبمجرد إدخال كلمة المرور تُحمّل واجهة المستخدم الرسومية (User Interface) ليصبح النظام جاهزاً للعمل.',
    screenPreviewTitle: 'WINDOWS LOGON & DESKTOP READY',
    screenPreviewLines: [
      'winlogon.exe initialized.',
      'User Interface (Graphical Shell) ready.',
      'Welcome — System Startup Complete.',
    ],
  },
];

export const F8_ADVANCED_OPTIONS: {
  id: string;
  labelEn: string;
  labelAr: string;
  desc: string;
}[] = [
  {
    id: 'repair',
    labelEn: 'Repair Your Computer',
    labelAr: 'إصلاح جهاز الحاسب',
    desc: 'إقلاع أدوات الاسترداد لإصلاح مشاكل الإقلاع وMBR أو استعادة النظام.',
  },
  {
    id: 'safe-mode',
    labelEn: 'Safe Mode',
    labelAr: 'الوضع الآمن',
    desc: 'تشغيل النظام بالحد الأدنى من الملفات والمشغلات الأساسية فقط لتشخيص الأعطال.',
  },
  {
    id: 'safe-net',
    labelEn: 'Safe Mode with Networking',
    labelAr: 'الوضع الآمن مع الشبكة',
    desc: 'نفس الوضع الآمن مع إضافة تعريفات الشبكة والإنترنت لتحميل التحديثات أو التعريفات.',
  },
  {
    id: 'safe-cmd',
    labelEn: 'Safe Mode with Command Prompt',
    labelAr: 'الوضع الآمن مع موجه الأوامر',
    desc: 'إقلاع الوضع الآمن بواجهة سطر الأوامر CMD لإدارة النظام وإصلاحه يدوياً.',
  },
  {
    id: 'boot-log',
    labelEn: 'Enable Boot Logging',
    labelAr: 'تفعيل سجل الإقلاع',
    desc: 'إنشاء ملف ntbtlog.txt يسجل كل التعريفات التي تم تحميلها أو فشل تحميلها.',
  },
  {
    id: 'low-res',
    labelEn: 'Enable low-resolution video (640x480)',
    labelAr: 'تشغيل العرض بدقة منخفضة',
    desc: 'يُستخدم عند ضبط دقة أو معدل تحديث شاشة غير مدعوم يمنع ظهور الصورة.',
  },
  {
    id: 'lkgc',
    labelEn: 'Last Known Good Configuration (advanced)',
    labelAr: 'آخر تكوين سليم معروف',
    desc: 'الرجوع لآخر إعدادات سجل وتعاريف نجح معها النظام بالإقلاع قبل العطل.',
  },
  {
    id: 'normal',
    labelEn: 'Start Windows Normally',
    labelAr: 'بدء التشغيل بشكل طبيعي',
    desc: 'متابعة الإقلاع الاعتيادي إلى النظام دون تغييرات.',
  },
];
