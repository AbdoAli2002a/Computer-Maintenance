import { SimStep } from '../types/hardware';

export const BOOT_SEQUENCE_STEPS: SimStep[] = [
  {
    id: 1,
    title: 'ضغط زر التشغيل واستيقاظ مزود الطاقة',
    subtitle: 'Power Button → PS_ON# → PWR_OK',
    code: 'STAGE 01 • POWER',
    duration: '0 – 300 ms',
    activeNodes: ['psu', 'mobo'],
    activeEdges: ['psu-mobo'],
    description:
      'عند الضغط على زر التشغيل في صندوق الحاسب، تُغلَق دائرة دبابيس PWR_SW على رأس F_PANEL، فترسل اللوحة الأم إشارة PS_ON# عبر كابل 24-Pin إلى مزود الطاقة (PSU) ليبدأ بتوليد جهود +12V و+5V و+3.3V بدلاً من خط الاستعداد (+5VSB).',
    technicalNote:
      'ينتظر المعالج إشارة الأمان Power Good (PWR_OK) التي تؤكد استقرار الجهود قبل البدء؛ لمنع إقلاع الجهاز بتيار متذبذب.',
  },
  {
    id: 2,
    title: 'تنظيم الجهد عبر VRM وإعادة ضبط المعالج',
    subtitle: '12V EPS → VRM Buck Converter → CPU',
    code: 'STAGE 02 • VRM',
    duration: '300 – 450 ms',
    activeNodes: ['psu', 'mobo', 'cpu'],
    activeEdges: ['psu-mobo', 'mobo-cpu'],
    description:
      'تستلم دائرة VRM تيار 12 فولت من منفذ EPS 8-Pin وتخفضه بدقة إلى نحو 1.1–1.3 فولت لتغذية أنوية المعالج (CPU). فور استقرار الجهد، تُرفع إشارة Reset ليبدأ المعالج العمل عند أول عنوان ذاكرة محدد مسبقاً (Reset Vector).',
    technicalNote:
      'إذا كانت مراحل الطاقة تالفة أو كابل 8-Pin مفصولاً، يتوقف التسلسل هنا وتضيء لمبة فحص CPU على اللوحة الأم.',
  },
  {
    id: 3,
    title: 'قراءة شريحة UEFI/BIOS وفحص POST',
    subtitle: 'SPI Flash Firmware → Hardware Check',
    code: 'STAGE 03 • POST',
    duration: '0.5 – 2.5 s',
    activeNodes: ['cpu', 'bios', 'mobo'],
    activeEdges: ['mobo-cpu', 'cpu-bios'],
    description:
      'يقرأ المعالج أولى تعليماته من شريحة UEFI/BIOS غير المتطايرة، فيبدأ اختبار الفحص الذاتي للتشغيل (POST — Power-On Self-Test) للتحقق من وجود وسلامة المعالج والذاكرة والبطاقة الرسومية ولوحة المفاتيح والأقراص، مع قراءة إعدادات الساعة وXMP من ذاكرة CMOS.',
    technicalNote:
      'مصابيح EZ Debug LEDs الأربعة على اللوحة تضيء تباعاً: CPU ← DRAM ← VGA ← BOOT لتحديد مكان أي عطل فوراً.',
  },
  {
    id: 4,
    title: 'تهيئة الذاكرة العشوائية وبطاقة الرسوميات',
    subtitle: 'Memory Training (RAM) + GPU Init',
    code: 'STAGE 04 • INIT',
    duration: '2.5 – 5.0 s',
    activeNodes: ['cpu', 'ram', 'gpu', 'monitor'],
    activeEdges: ['cpu-ram', 'cpu-gpu', 'gpu-monitor'],
    description:
      'يُجري متحكم الذاكرة داخل المعالج معايرة إلكترونية (Memory Training) لشرائح RAM (تأخذ وقتاً أطول قليلاً في DDR5 عند أول تشغيل)، ثم يهيّئ بطاقة الرسوميات عبر شق PCIe x16 فتُرسل أول صورة إلى الشاشة (شعار الشركة المصنعة للوحة الأم).',
    technicalNote:
      'عند ظهور شعار اللوحة الأم يمكنك الضغط على Del أو F2 للدخول إلى واجهة إعدادات UEFI/BIOS.',
  },
  {
    id: 5,
    title: 'البحث عن مُقلع النظام على التخزين',
    subtitle: 'NVMe SSD → EFI Partition → Bootloader',
    code: 'STAGE 05 • BOOT',
    duration: '5.0 – 6.5 s',
    activeNodes: ['cpu', 'storage', 'ram'],
    activeEdges: ['cpu-storage', 'cpu-ram'],
    description:
      'يراجع UEFI قائمة ترتيب الإقلاع (Boot Order)، ويبحث عن قسم EFI System Partition على قرص NVMe SSD، ثم يحمّل برنامج الإقلاع (مثل Windows Boot Manager أو GRUB) إلى الذاكرة العشوائية RAM.',
    technicalNote:
      'تتحقق ميزة Secure Boot هنا من التوقيع الرقمي لمُقلع النظام لحماية الجهاز من البرمجيات الخبيثة قبل تشغيل الويندوز.',
  },
  {
    id: 6,
    title: 'تحميل نواة نظام التشغيل والتشغيل الكامل',
    subtitle: 'OS Kernel → Drivers → Desktop Ready',
    code: 'STAGE 06 • OS',
    duration: '6.5 – 12.0 s',
    activeNodes: ['cpu', 'ram', 'storage', 'gpu', 'monitor'],
    activeEdges: ['cpu-storage', 'cpu-ram', 'cpu-gpu', 'gpu-monitor'],
    description:
      'يتسلم نظام التشغيل القيادة الكاملة؛ فيحمّل النواة (Kernel) وتعريفات العتاد (الشريحة، كرت الشاشة، الصوت، الشبكة) من قرص التخزين إلى الـ RAM، ويشغّل الخدمات الخلفية، وترسم بطاقة الرسوميات سطح المكتب جاهزاً لأوامرك.',
    technicalNote:
      'بفضل أقراص NVMe Gen4 وواجهة UEFI Fast Boot، انخفض زمن الإقلاع من أكثر من دقيقة (مع HDD قديماً) إلى ~10 ثوانٍ فقط!',
  },
];

export const DATA_FLOW_STEPS: SimStep[] = [
  {
    id: 1,
    title: 'أمر المستخدم (فتح برنامج أو لعبة)',
    subtitle: 'Input Device → USB Interrupt → CPU',
    code: 'FLOW 01 • INPUT',
    duration: '~1 ms',
    activeNodes: ['mobo', 'cpu'],
    activeEdges: ['mobo-cpu'],
    description:
      'عندما تنقر نقراً مزدوجاً بالفأرة على أيقونة برنامج أو لعبة، يرسل منفذ USB إشارة مقاطعة (Interrupt) عبر الشريحة الرئيسية (PCH) إلى المعالج، ليترجم نظام التشغيل النقرة إلى أمر: "شغّل الملف التنفيذي".',
    technicalNote:
      'تتحقق الفأرة الحديثة بمعدل 1000Hz من موقعها كل 1 مللي ثانية (1ms) بدقة فائقة.',
  },
  {
    id: 2,
    title: 'قراءة الملفات من التخزين الدائم',
    subtitle: 'NVMe SSD → Direct PCIe x4 Lanes',
    code: 'FLOW 02 • LOAD',
    duration: '~20 – 50 µs',
    activeNodes: ['storage', 'cpu'],
    activeEdges: ['cpu-storage'],
    description:
      'بما أن الملفات محفوظة بشكل دائم على قرص NVMe M.2، يطلب المعالج من القرص قراءة الكود التنفيذي والمكتبات والملفات الرسومية، فتنتقل عبر 4 مسارات PCIe بسرعة تصل إلى 7,000–14,000 MB/s.',
    technicalNote:
      'زمن وصول NVMe يقارب 50 ميكروثانية (أسرع بنحو 200 مرة من القرص الميكانيكي HDD).',
  },
  {
    id: 3,
    title: 'نسخ البيانات النشطة إلى الذاكرة العشوائية',
    subtitle: 'Storage → Dual-Channel DDR5 RAM',
    code: 'FLOW 03 • STAGE',
    duration: '~60 ns',
    activeNodes: ['storage', 'cpu', 'ram'],
    activeEdges: ['cpu-storage', 'cpu-ram'],
    description:
      'تُوضع التعليمات والبيانات قيد التشغيل داخل ذاكرة RAM لأن المعالج لا يستطيع تشغيل البرامج بكفاءة مباشرة من التخزين الأبطأ منه بآلاف المرات. وبفضل القناة المزدوجة (Dual-Channel) يتضاعف عرض النطاق بين المعالج والرام.',
    technicalNote:
      'إذا امتلأت RAM بالكامل، يضطر النظام لتفريغ بعض البيانات مؤقتاً للقرص (Swap/Pagefile) مما يسبب تقطيعاً واضحاً.',
  },
  {
    id: 4,
    title: 'دورة المعالجة داخل المعالج (Cache & ALU)',
    subtitle: 'RAM → L3 → L2 → L1 → Registers / ALU',
    code: 'FLOW 04 • EXEC',
    duration: '~0.5 – 12 ns',
    activeNodes: ['ram', 'cpu'],
    activeEdges: ['cpu-ram'],
    description:
      'يجلب المعالج التعليمات من RAM إلى الذاكرة المخبئية فائقة السرعة (L3 ثم L2 ثم L1)، فتفك وحدة التحكم (CU) تشفيرها، وتنفذ وحدة الحساب والمنطق (ALU) العمليات (فيزياء اللعبة، الذكاء الاصطناعي، منطق البرنامج) مليارات المرات كل ثانية.',
    technicalNote:
      'كل دورة ساعة عند 5.0 GHz تستغرق 0.2 نانوثانية فقط — الوقت الذي يقطعه الضوء في 6 سنتيمترات!',
  },
  {
    id: 5,
    title: 'إرسال أوامر الرسم إلى بطاقة الرسوميات',
    subtitle: 'CPU → PCIe 5.0 x16 → GPU + VRAM',
    code: 'FLOW 05 • RENDER',
    duration: '~4 – 8 ms / frame',
    activeNodes: ['cpu', 'gpu'],
    activeEdges: ['cpu-gpu'],
    description:
      'يرسل المعالج أوامر الرسم (Draw Calls) والمجسمات عبر شق PCIe x16 إلى بطاقة الرسوميات. تحفظ البطاقة الخامات في ذاكرة VRAM وتُشغّل آلاف الأنوية بالتوازي لحساب الإضاءة والظلال والانعكاسات ولون كل بكسل.',
    technicalNote:
      'للوصول إلى 120 إطاراً/ثانية، يجب على CPU وGPU إنهاء رسم كل إطار كامل في 8.3 مللي ثانية فقط!',
  },
  {
    id: 6,
    title: 'إخراج الصورة النهائية والصوت للمستخدم',
    subtitle: 'GPU Framebuffer → DisplayPort → Monitor',
    code: 'FLOW 06 • OUTPUT',
    duration: '60 – 240+ FPS',
    activeNodes: ['gpu', 'monitor', 'mobo'],
    activeEdges: ['gpu-monitor'],
    description:
      'يُرسَل الإطار المكتمل من ذاكرة VRAM عبر كابل DisplayPort أو HDMI إلى الشاشة ليُضاء ملايين البكسلات فوراً، بالتزامن مع معالجة شريحة الصوت المعزولة للمؤثرات الصوتية وإرسالها للسماعات.',
    technicalNote:
      'تعمل تقنية FreeSync / G-Sync على مزامنة لحظة عرض الإطار مع انتهاء GPU من رسمه لمنع تمزق الصورة.',
  },
];

export const MEMORY_HIERARCHY = [
  {
    level: 'السجلات (CPU Registers)',
    size: '~1 – 8 KB',
    latency: '~0.2 ns',
    bandwidth: 'الأسرع مطلقاً',
    barPercent: 100,
    color: '#D97706',
    analogy: 'ما تمسكه بيديك الآن مباشرة',
  },
  {
    level: 'الكاش L1 / L2 داخل النواة',
    size: '64 KB – 2 MB / نواة',
    latency: '0.5 – 4 ns',
    bandwidth: '1,000+ GB/s',
    barPercent: 86,
    color: '#B4721C',
    analogy: 'ورقة الملاحظات أمام عينيك',
  },
  {
    level: 'الكاش L3 المشترك',
    size: '16 – 96 MB (X3D)',
    latency: '10 – 18 ns',
    bandwidth: '400 – 800 GB/s',
    barPercent: 70,
    color: '#107C56',
    analogy: 'الملفات المفتوحة في درج مكتبك',
  },
  {
    level: 'الذاكرة العشوائية (DDR5 RAM)',
    size: '16 – 128 GB',
    latency: '55 – 80 ns',
    bandwidth: '65 – 100 GB/s',
    barPercent: 52,
    color: '#0D9488',
    analogy: 'طاولة العمل الكاملة في غرفتك',
  },
  {
    level: 'قرص الحالة الصلبة NVMe SSD',
    size: '500 GB – 8 TB',
    latency: '20,000 – 50,000 ns',
    bandwidth: '5 – 14 GB/s',
    barPercent: 30,
    color: '#2563EB',
    analogy: 'رفوف المكتبة في الغرفة المجاورة',
  },
  {
    level: 'القرص الميكانيكي (HDD)',
    size: '1 – 20+ TB',
    latency: '~10,000,000 ns (10ms)',
    bandwidth: '0.15 – 0.22 GB/s',
    barPercent: 10,
    color: '#64748B',
    analogy: 'مستودع أرشيف في حي آخر بالمدينة',
  },
];
