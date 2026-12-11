import React, { useState } from 'react';
import {
  MemoryStick,
  Zap,
  Calculator,
  Cable,
  HelpCircle,
  CheckCircle2,
  XCircle,
  RotateCcw,
  AlertTriangle,
  ArrowLeftRight,
  Layers,
  BookOpen,
  X,
} from 'lucide-react';
import {
  RAM_FORM_FACTORS,
  PIN_COUNT_ROWS,
  DDR_GENERATIONS,
  BUS_TYPES_DATA,
  RAM_LECTURE_QUIZ,
  type RamFormFactor,
  type BusSpecItem,
} from '../data/ramGuideData';

type RamTabId = 'basics' | 'types-ddr' | 'calc-buses' | 'ram-quiz';

const RAM_TABS: {
  id: RamTabId;
  code: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: 'basics', code: '01', label: 'الأساسيات و SRAM / DRAM والسنون', icon: MemoryStick },
  { id: 'types-ddr', code: '02', label: 'أجيال DDR و Dual Channel', icon: Layers },
  { id: 'calc-buses', code: '03', label: 'حاسبة السرعة والنواقل (FSB/BSB)', icon: Calculator },
  { id: 'ram-quiz', code: '04', label: 'اختبار الذاكرة التفاعلي (10 أسئلة)', icon: HelpCircle },
];

const CLOCK_PRESETS = [
  { label: 'مثال المحاضرة (DDR1)', clock: 100 },
  { label: 'DDR2-800', clock: 400 },
  { label: 'DDR3-1600', clock: 800 },
  { label: 'DDR4-3200', clock: 1600 },
  { label: 'DDR5-4800', clock: 2400 },
];

export const RamGuideSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<RamTabId>('basics');
  const [selectedFormId, setSelectedFormId] = useState<RamFormFactor['id']>('dimm');
  const [selectedDdrGen, setSelectedDdrGen] = useState<string>('DDR4');
  const [channelMode, setChannelMode] = useState<'single' | 'dual'>('dual');

  // Speed Calculator state
  const [calcDirection, setCalcDirection] = useState<'from-clock' | 'from-transfer'>('from-clock');
  const [clockInput, setClockInput] = useState<number>(100);
  const [transferInput, setTransferInput] = useState<number>(1600);

  // Bus inspector state
  const [selectedBusId, setSelectedBusId] = useState<BusSpecItem['id']>('fsb');

  // Interactive 10-question Quiz state
  const [answers, setAnswers] = useState<Record<number, number>>({});

  // Original HTML notebook modal
  const [notebookOpen, setNotebookOpen] = useState<boolean>(false);

  const selectedForm =
    RAM_FORM_FACTORS.find((f) => f.id === selectedFormId) || RAM_FORM_FACTORS[1];
  const activeDdr =
    DDR_GENERATIONS.find((d) => d.gen === selectedDdrGen) || DDR_GENERATIONS[3];
  const activeBus =
    BUS_TYPES_DATA.find((b) => b.id === selectedBusId) || BUS_TYPES_DATA[0];

  // Computed speeds
  const safeClock = Math.max(1, Math.min(10000, Number.isFinite(clockInput) ? clockInput : 100));
  const safeTransfer = Math.max(16, Math.min(200000, Number.isFinite(transferInput) ? transferInput : 1600));

  const computedClock =
    calcDirection === 'from-clock' ? safeClock : Math.round((safeTransfer / 16) * 100) / 100;
  const computedDataRate =
    calcDirection === 'from-clock' ? safeClock * 2 : Math.round((safeTransfer / 8) * 100) / 100;
  const computedTransferRate =
    calcDirection === 'from-clock' ? safeClock * 2 * 8 : safeTransfer;

  // Quiz scoring
  const answeredCount = Object.keys(answers).length;
  const correctCount = RAM_LECTURE_QUIZ.reduce(
    (sum, q) => sum + (answers[q.id] === q.correctIndex ? 1 : 0),
    0
  );

  const handleSelectOption = (questionId: number, optionIndex: number) => {
    setAnswers((prev) => ({
      ...prev,
      [questionId]: optionIndex,
    }));
  };

  const handleResetQuiz = () => {
    setAnswers({});
  };

  return (
    <section
      id="ram-guide"
      className="py-16 lg:py-22 bg-white border-t border-[#E2E6EC]"
      aria-labelledby="ram-guide-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
          <div className="space-y-2.5 max-w-3xl">
            <div className="inline-flex items-center gap-2 text-[12px] font-semibold text-[#107C56]">
              <MemoryStick className="w-4 h-4" />
              <span>الوحدة التفاعلية للذاكرة العشوائية • شرح المحاضرة والحسابات</span>
            </div>
            <h2
              id="ram-guide-heading"
              className="text-2xl sm:text-3xl font-bold text-[#0F172A]"
            >
              دليل الذاكرة العشوائية (<span className="tech-token">RAM</span>) والنواقل والحسابات
            </h2>
            <p className="text-[14.5px] sm:text-[15.5px] text-[#475569] leading-relaxed">
              شرح متكامل لعمل <span className="tech-token">RAM</span> والفرق بين{' '}
              <span className="tech-token">SRAM</span> و <span className="tech-token">DRAM</span>، أشكال الوحدات وعدد السنون، أجيال{' '}
              <span className="tech-token">DDR1–DDR5</span> ومحاكي <span className="tech-token">Dual Channel</span>، حاسبة{' '}
              <span className="tech-token">Data Rate</span> و <span className="tech-token">Transfer Rate</span>، النواقل، واختبار عملي من 10 أسئلة.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setNotebookOpen(true)}
            className="self-start lg:self-auto inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#F8F9FA] border border-[#E2E6EC] text-[13px] font-semibold text-[#0F172A] hover:border-[#C6923A] hover:bg-white transition-colors shrink-0"
          >
            <BookOpen className="w-4 h-4 text-[#B4721C]" />
            <span>عرض صور المحاضرة الأصلية</span>
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
          {RAM_TABS.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-3 px-4 py-3.5 rounded-xl border text-right transition-all ${
                  active
                    ? 'bg-[#0D1814] border-[#1E3B2F] text-white shadow-sm'
                    : 'bg-[#F8F9FA] border-[#E2E6EC] text-[#334155] hover:bg-white hover:border-[#CBD5E1]'
                }`}
              >
                <span
                  className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                    active
                      ? 'bg-[#107C56]/25 border border-[#22D395]/40 text-[#22D395]'
                      : 'bg-white border border-[#E2E6EC] text-[#64748B]'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                </span>
                <div className="min-w-0">
                  <div
                    className={`text-[10.5px] font-mono ${
                      active ? 'text-[#E2B35B]' : 'text-[#64748B]'
                    }`}
                    dir="ltr"
                  >
                    MODULE {tab.code}
                  </div>
                  <div className="text-[13px] font-bold truncate">{tab.label}</div>
                </div>
              </button>
            );
          })}
        </div>

        {/* ============================================================
            TAB 1: BASICS, SRAM vs DRAM, FORM FACTORS & PINS
           ============================================================ */}
        {activeTab === 'basics' && (
          <div className="space-y-6 animate-fade-slide">
            {/* Top Grid: RAM Definition + CPU<->RAM Diagram */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
              <div className="lg:col-span-6 p-6 rounded-2xl bg-[#F8F9FA] border border-[#E2E6EC] flex flex-col justify-between space-y-4">
                <div className="space-y-3">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#107C56]/10 text-[#107C56] text-[12px] font-bold">
                    <span>ما هي ذاكرة الوصول العشوائي؟</span>
                    <span className="tech-token">RAM</span>
                  </div>
                  <h3 className="text-xl font-bold text-[#0F172A]">
                    مساحة العمل المؤقتة للمعالج أثناء تشغيل البرامج
                  </h3>
                  <p className="text-[14px] text-[#334155] leading-relaxed">
                    <span className="tech-token font-semibold">RAM</span> (اختصار{' '}
                    <span className="tech-token">Random Access Memory</span>) هي ذاكرة تخزين مؤقت تضع فيها التطبيقات وملفات النظام بياناتها النشطة ليتعامل معها المعالج بسرعة فائقة؛ ولأنها ذاكرة متطايرة (<span className="tech-token">Volatile</span>)، تُفقد بياناتها بمجرد انقطاع التيار الكهربائي.
                  </p>
                </div>

                <div className="p-3.5 rounded-xl bg-amber-50/90 border border-amber-200 text-[13px] text-[#78350F] flex items-start gap-2.5">
                  <AlertTriangle className="w-4 h-4 text-[#B4721C] shrink-0 mt-0.5" />
                  <span>
                    البيانات غير المحفوظة على القرص الصلب أو <span className="tech-token">SSD</span> تضيع فور إطفاء الجهاز لأن وجودها كان داخل <span className="tech-token">RAM</span> فقط.
                  </span>
                </div>
              </div>

              {/* CPU <-> RAM Live Connection Diagram */}
              <div className="lg:col-span-6 p-5 rounded-2xl bg-[#0D1814] border border-[#223E33] text-white space-y-3">
                <div className="flex items-center justify-between text-[12px]">
                  <span className="font-semibold text-[#E2B35B]">
                    مخطط تدفق البيانات بين المعالج والذاكرة
                  </span>
                  <span className="font-mono text-[#22D395]" dir="ltr">
                    CPU ⇄ RAM
                  </span>
                </div>

                <svg
                  viewBox="0 0 640 205"
                  className="w-full h-auto rounded-xl bg-[#09120F] border border-[#1E362C]"
                  role="img"
                  aria-label="رسم توضيحي لاتصال المعالج بذاكرة RAM"
                >
                  {/* Grid subtle */}
                  <defs>
                    <pattern id="ramSubGrid" width="24" height="24" patternUnits="userSpaceOnUse">
                      <path
                        d="M 24 0 L 0 0 0 24"
                        fill="none"
                        stroke="rgba(34,211,149,0.06)"
                        strokeWidth="1"
                      />
                    </pattern>
                  </defs>
                  <rect width="640" height="205" fill="url(#ramSubGrid)" />

                  {/* CPU Box */}
                  <rect
                    x="36"
                    y="42"
                    width="180"
                    height="120"
                    rx="14"
                    fill="#13251E"
                    stroke="#E2B35B"
                    strokeWidth="2"
                  />
                  <rect x="52" y="58" width="148" height="32" rx="6" fill="#0D1814" stroke="#28463B" />
                  <text
                    x="126"
                    y="79"
                    textAnchor="middle"
                    fill="#E2B35B"
                    fontSize="15"
                    fontWeight="bold"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    CPU المعالج
                  </text>
                  <text
                    x="126"
                    y="115"
                    textAnchor="middle"
                    fill="#CBD5E1"
                    fontSize="12"
                    fontFamily="IBM Plex Sans Arabic, sans-serif"
                  >
                    يطلب ويعالج البيانات
                  </text>
                  <rect x="64" y="128" width="124" height="22" rx="5" fill="#1C352B" />
                  <text
                    x="126"
                    y="143"
                    textAnchor="middle"
                    fill="#22D395"
                    fontSize="11"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    Cache (SRAM)
                  </text>

                  {/* Bidirectional Animated Buses */}
                  <path
                    d="M 222 86 L 418 86"
                    stroke="#22D395"
                    strokeWidth="3.5"
                    className="animate-bus-flow"
                  />
                  <path
                    d="M 418 118 L 222 118"
                    stroke="#E2B35B"
                    strokeWidth="3.5"
                    className="animate-bus-flow-reverse"
                  />

                  <rect x="262" y="54" width="116" height="22" rx="6" fill="#0F201A" stroke="#28463B" />
                  <text
                    x="320"
                    y="69"
                    textAnchor="middle"
                    fill="#22D395"
                    fontSize="11"
                    fontFamily="IBM Plex Sans Arabic, sans-serif"
                  >
                    قراءة / كتابة لحظية
                  </text>
                  <rect x="256" y="128" width="128" height="22" rx="6" fill="#0F201A" stroke="#28463B" />
                  <text
                    x="320"
                    y="143"
                    textAnchor="middle"
                    fill="#E2B35B"
                    fontSize="10.5"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    Address / Data Bus
                  </text>

                  {/* RAM Box */}
                  <rect
                    x="424"
                    y="42"
                    width="180"
                    height="120"
                    rx="14"
                    fill="#13251E"
                    stroke="#22D395"
                    strokeWidth="2"
                  />
                  <text
                    x="514"
                    y="78"
                    textAnchor="middle"
                    fill="#22D395"
                    fontSize="15"
                    fontWeight="bold"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    RAM (DRAM)
                  </text>
                  <text
                    x="514"
                    y="106"
                    textAnchor="middle"
                    fill="#CBD5E1"
                    fontSize="12"
                    fontFamily="IBM Plex Sans Arabic, sans-serif"
                  >
                    ذاكرة مؤقتة للبرامج
                  </text>
                  <rect x="444" y="122" width="140" height="26" rx="5" fill="#0D1814" stroke="#28463B" />
                  <text
                    x="514"
                    y="139"
                    textAnchor="middle"
                    fill="#94A3B8"
                    fontSize="10.5"
                    fontFamily="IBM Plex Sans Arabic, sans-serif"
                  >
                    تضيع عند انقطاع الكهرباء
                  </text>
                </svg>
              </div>
            </div>

            {/* SRAM vs DRAM Comparison */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-5 rounded-2xl bg-[#F8F9FA] border-2 border-[#107C56]/35 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="px-2.5 py-1 rounded-lg bg-[#107C56] text-white text-[12px] font-bold font-mono" dir="ltr">
                    SRAM — Static RAM
                  </span>
                  <span className="text-[12px] font-semibold text-[#107C56]">
                    الذاكرة الساكنة السريعة
                  </span>
                </div>
                <ul className="space-y-2 text-[13.5px] text-[#1E293B]">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#107C56] shrink-0 mt-1" />
                    <span>سريعة جداً ولا تحتاج إلى <span className="tech-token font-semibold">Refresh</span> (إنعاش مستمر) للحفاظ على البيانات ما دامت الطاقة متصلة.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#107C56] shrink-0 mt-1" />
                    <span>تكلفتها أعلى ومساحتها أكبر لكل بت، لذلك تُستخدم غالباً في ذاكرة <span className="tech-token font-semibold">Cache</span> داخل المعالج.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#107C56] shrink-0 mt-1" />
                    <span>تُخزِّن البيانات الأكثر طلباً من المعالج لتجنب انتظار الذاكرة الأبطأ.</span>
                  </li>
                </ul>
              </div>

              <div className="p-5 rounded-2xl bg-[#F8F9FA] border-2 border-[#C6923A]/40 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="px-2.5 py-1 rounded-lg bg-[#B4721C] text-white text-[12px] font-bold font-mono" dir="ltr">
                    DRAM — Dynamic RAM
                  </span>
                  <span className="text-[12px] font-semibold text-[#B4721C]">
                    الذاكرة الديناميكية الرئيسية
                  </span>
                </div>
                <ul className="space-y-2 text-[13.5px] text-[#1E293B]">
                  <li className="flex items-start gap-2">
                    <Zap className="w-4 h-4 text-[#B4721C] shrink-0 mt-1" />
                    <span>أبطأ من <span className="tech-token font-semibold">SRAM</span> وتعتمد على مكثفات تفقد شحنتها سريعاً، لذا تحتاج إلى <span className="tech-token font-semibold">Refresh</span> دوري مستمر.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#B4721C] shrink-0 mt-1" />
                    <span>تكلفتها الاقتصادية وكثافتها العالية تجعلها أساس شرائح <span className="tech-token font-semibold">RAM</span> الرئيسية التي تركب على اللوحة الأم.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#B4721C] shrink-0 mt-1" />
                    <span>تشمل عائلاتها المتزامنة أجيال <span className="tech-token">SDRAM</span> و <span className="tech-token">DDR1–DDR5</span>.</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Form Factors + Pin Count Table */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
              {/* Interactive Form Factor Visualizer */}
              <div className="lg:col-span-7 p-5 rounded-2xl bg-[#F8F9FA] border border-[#E2E6EC] space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h3 className="text-[16px] font-bold text-[#0F172A]">
                      أشكال وحدات الذاكرة ومفهوم السنون (<span className="tech-token">Pins</span>)
                    </h3>
                    <p className="text-[12.5px] text-[#64748B]">
                      <span className="tech-token">Pin</span> هو السن النحاسي أسفل الشريحة الذي يلامس شق اللوحة الأم. اختر الشكل للمعاينة:
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5">
                    {RAM_FORM_FACTORS.map((ff) => (
                      <button
                        key={ff.id}
                        type="button"
                        onClick={() => setSelectedFormId(ff.id)}
                        className={`px-3 py-1.5 rounded-lg text-[12.5px] font-mono font-bold transition-colors ${
                          selectedFormId === ff.id
                            ? 'bg-[#0D1814] text-[#E2B35B]'
                            : 'bg-white border border-[#E2E6EC] text-[#334155] hover:border-[#94A3B8]'
                        }`}
                        dir="ltr"
                      >
                        {ff.name}
                      </button>
                    ))}
                  </div>
                </div>

                {/* SVG Representation of SIMM / DIMM / RIMM */}
                <div className="p-4 rounded-xl bg-[#0D1814] border border-[#223E33] space-y-3">
                  <svg viewBox="0 0 600 130" className="w-full h-auto" role="img" aria-label={`مخطط ${selectedForm.name}`}>
                    {/* PCB body */}
                    <rect
                      x="30"
                      y="18"
                      width="540"
                      height="68"
                      rx="6"
                      fill={
                        selectedForm.id === 'simm'
                          ? '#1E293B'
                          : selectedForm.id === 'dimm'
                          ? '#103426'
                          : '#261B3A'
                      }
                      stroke={selectedForm.accent}
                      strokeWidth="2"
                    />
                    {/* Memory ICs */}
                    {[0, 1, 2, 3, 4, 5].map((idx) => (
                      <rect
                        key={idx}
                        x={65 + idx * 82}
                        y="30"
                        width="56"
                        height="38"
                        rx="3"
                        fill="#09110E"
                        stroke="#475569"
                        strokeWidth="1.2"
                      />
                    ))}

                    {/* Gold Pins Bottom Strip with Notch */}
                    {selectedForm.id === 'simm' && (
                      <>
                        <rect x="48" y="86" width="504" height="14" fill="#D4A048" rx="2" />
                        <rect x="292" y="86" width="16" height="14" fill="#0D1814" />
                      </>
                    )}
                    {selectedForm.id === 'dimm' && (
                      <>
                        <rect x="44" y="86" width="232" height="14" fill="#E2B35B" rx="2" />
                        <rect x="276" y="84" width="16" height="16" fill="#0D1814" />
                        <rect x="292" y="86" width="264" height="14" fill="#E2B35B" rx="2" />
                      </>
                    )}
                    {selectedForm.id === 'rimm' && (
                      <>
                        <rect x="44" y="86" width="208" height="14" fill="#C4B5FD" rx="2" />
                        <rect x="252" y="84" width="14" height="16" fill="#0D1814" />
                        <rect x="266" y="86" width="60" height="14" fill="#C4B5FD" rx="2" />
                        <rect x="326" y="84" width="14" height="16" fill="#0D1814" />
                        <rect x="340" y="86" width="216" height="14" fill="#C4B5FD" rx="2" />
                      </>
                    )}

                    <text
                      x="300"
                      y="119"
                      textAnchor="middle"
                      fill="#E2E8F0"
                      fontSize="11.5"
                      fontFamily="JetBrains Mono, monospace"
                    >
                      {selectedForm.fullName} — {selectedForm.pinsInfo}
                    </text>
                  </svg>

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[13px] text-[#CBD5E1] pt-1">
                    <span>{selectedForm.description}</span>
                    <span className="px-2.5 py-1 rounded-md bg-white/10 text-[#E2B35B] font-mono text-[12px] shrink-0" dir="ltr">
                      {selectedForm.pinsInfo}
                    </span>
                  </div>
                </div>
              </div>

              {/* Pin Count Reference Table */}
              <div className="lg:col-span-5 p-5 rounded-2xl bg-[#F8F9FA] border border-[#E2E6EC] space-y-3">
                <h3 className="text-[15.5px] font-bold text-[#0F172A]">
                  جدول عدد السنون (<span className="tech-token">Pins</span>) وأشهر الأنواع
                </h3>
                <div className="overflow-hidden rounded-xl border border-[#E2E6EC] bg-white">
                  <table className="w-full text-right text-[13px]">
                    <thead className="bg-[#0D1814] text-white">
                      <tr>
                        <th className="py-2.5 px-3 font-semibold">عدد السنون</th>
                        <th className="py-2.5 px-3 font-semibold">الأنواع المرتبطة</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E2E6EC]">
                      {PIN_COUNT_ROWS.map((row) => (
                        <tr key={row.pins} className="hover:bg-[#F8F9FA]">
                          <td className="py-2.5 px-3 font-mono font-bold text-[#107C56]" dir="ltr">
                            {row.pins}
                          </td>
                          <td className="py-2.5 px-3">
                            <div className="font-semibold text-[#0F172A]">{row.type}</div>
                            <div className="text-[11.5px] text-[#64748B]">{row.era}</div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ============================================================
            TAB 2: RAM TYPES, C-RIMM, DUAL CHANNEL SIMULATOR & DDR1-DDR5
           ============================================================ */}
        {activeTab === 'types-ddr' && (
          <div className="space-y-6 animate-fade-slide">
            {/* Classic RAM Types + C-RIMM */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-5 rounded-2xl bg-[#F8F9FA] border border-[#E2E6EC] space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-mono font-bold text-[14px] text-[#0F172A]" dir="ltr">
                    EDO RAM
                  </span>
                  <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-slate-200 text-slate-700" dir="ltr">
                    SIMM • 72 Pin
                  </span>
                </div>
                <p className="text-[13px] text-[#475569] leading-relaxed">
                  (<span className="tech-token">Extended Data Out RAM</span>) جيل قديم يركب على وحدات <span className="tech-token">SIMM</span>، وتعمل بشكل غير متزامن مع ساعة النظام.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-[#F8F9FA] border border-[#E2E6EC] space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-mono font-bold text-[14px] text-[#107C56]" dir="ltr">
                    SDRAM
                  </span>
                  <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-emerald-100 text-[#107C56]" dir="ltr">
                    DIMM • 168 Pin
                  </span>
                </div>
                <p className="text-[13px] text-[#475569] leading-relaxed">
                  (<span className="tech-token">Synchronous DRAM</span>) ذاكرة متزامنة مباشرة مع نبض ساعة النظام، وتأتي على شكل <span className="tech-token">DIMM</span>.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-[#F8F9FA] border border-[#E2E6EC] space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-mono font-bold text-[14px] text-[#7C3AED]" dir="ltr">
                    RDRAM & C-RIMM
                  </span>
                  <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-purple-100 text-[#7C3AED]" dir="ltr">
                    RIMM • 184 Pin
                  </span>
                </div>
                <p className="text-[13px] text-[#475569] leading-relaxed">
                  تعتمد على <span className="tech-token">RIMM</span>، وتحتاج إلى تركيب شريحة <span className="tech-token font-bold">C-RIMM</span> في الفتحات الفارغة لإكمال الدائرة الكهربائية (لا تحتوي على ذاكرة فعلية).
                </p>
              </div>
            </div>

            {/* Interactive Dual Channel Simulator */}
            <div className="p-5 sm:p-6 rounded-2xl bg-[#0D1814] border border-[#223E33] text-white space-y-5">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="inline-flex items-center gap-2 text-[12px] font-bold text-[#E2B35B]">
                    <ArrowLeftRight className="w-4 h-4" />
                    <span>محاكي تقنية القناة المزدوجة (Dual Channel)</span>
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-white">
                    مثال عملي: إجمالي السعة <span className="tech-token text-[#22D395]">8 GB</span> — الفرق في عرض النطاق الترددي (<span className="tech-token">Bandwidth</span>)
                  </h3>
                </div>

                <div className="inline-flex p-1 rounded-xl bg-[#13241E] border border-[#28463B]">
                  <button
                    type="button"
                    onClick={() => setChannelMode('single')}
                    className={`px-3.5 py-2 rounded-lg text-[12.5px] font-semibold transition-colors ${
                      channelMode === 'single'
                        ? 'bg-[#B4721C] text-white'
                        : 'text-[#CBD5E1] hover:text-white'
                    }`}
                  >
                    Single Channel (1×8GB)
                  </button>
                  <button
                    type="button"
                    onClick={() => setChannelMode('dual')}
                    className={`px-3.5 py-2 rounded-lg text-[12.5px] font-semibold transition-colors ${
                      channelMode === 'dual'
                        ? 'bg-[#107C56] text-white'
                        : 'text-[#CBD5E1] hover:text-white'
                    }`}
                  >
                    Dual Channel (2×4GB)
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
                {/* Visual Channel Lanes */}
                <div className="lg:col-span-7 p-4 rounded-xl bg-[#09120F] border border-[#1E362C]">
                  <svg viewBox="0 0 600 175" className="w-full h-auto" role="img" aria-label="محاكي Dual Channel">
                    {/* CPU */}
                    <rect x="20" y="34" width="135" height="106" rx="12" fill="#13251E" stroke="#E2B35B" strokeWidth="2" />
                    <text x="87" y="80" textAnchor="middle" fill="#E2B35B" fontSize="14" fontWeight="bold" fontFamily="JetBrains Mono, monospace">
                      CPU / IMC
                    </text>
                    <text x="87" y="102" textAnchor="middle" fill="#CBD5E1" fontSize="11" fontFamily="IBM Plex Sans Arabic, sans-serif">
                      متحكم الذاكرة
                    </text>

                    {/* Lane A */}
                    <path
                      d="M 160 62 L 390 62"
                      stroke="#22D395"
                      strokeWidth={channelMode === 'dual' ? '4' : '5'}
                      className="animate-bus-flow"
                    />
                    <text x="275" y="51" textAnchor="middle" fill="#22D395" fontSize="11" fontFamily="JetBrains Mono, monospace">
                      Channel A — 64-bit
                    </text>

                    {/* Lane B */}
                    {channelMode === 'dual' ? (
                      <>
                        <path
                          d="M 160 116 L 390 116"
                          stroke="#22D395"
                          strokeWidth="4"
                          className="animate-bus-flow"
                        />
                        <text x="275" y="138" textAnchor="middle" fill="#22D395" fontSize="11" fontFamily="JetBrains Mono, monospace">
                          Channel B — 64-bit (نشطة بالتوازي)
                        </text>
                      </>
                    ) : (
                      <>
                        <path
                          d="M 160 116 L 390 116"
                          stroke="#334155"
                          strokeWidth="2"
                          strokeDasharray="6 6"
                        />
                        <text x="275" y="138" textAnchor="middle" fill="#64748B" fontSize="11" fontFamily="IBM Plex Sans Arabic, sans-serif">
                          القناة الثانية غير مستغلة
                        </text>
                      </>
                    )}

                    {/* DIMM Slots */}
                    <rect
                      x="395"
                      y="38"
                      width="180"
                      height="44"
                      rx="8"
                      fill="#12271F"
                      stroke="#22D395"
                      strokeWidth="1.8"
                    />
                    <text x="485" y="65" textAnchor="middle" fill="#FFFFFF" fontSize="12.5" fontFamily="JetBrains Mono, monospace">
                      {channelMode === 'dual' ? 'Slot A2: 4 GB' : 'Slot A2: 8 GB'}
                    </text>

                    <rect
                      x="395"
                      y="96"
                      width="180"
                      height="44"
                      rx="8"
                      fill={channelMode === 'dual' ? '#12271F' : '#0E1714'}
                      stroke={channelMode === 'dual' ? '#22D395' : '#334155'}
                      strokeWidth="1.8"
                    />
                    <text
                      x="485"
                      y="123"
                      textAnchor="middle"
                      fill={channelMode === 'dual' ? '#FFFFFF' : '#64748B'}
                      fontSize="12.5"
                      fontFamily="JetBrains Mono, monospace"
                    >
                      {channelMode === 'dual' ? 'Slot B2: 4 GB' : 'Slot B2: فارغ'}
                    </text>
                  </svg>
                </div>

                {/* Live Dual Channel Stats */}
                <div className="lg:col-span-5 space-y-3">
                  <div className="grid grid-cols-2 gap-3">
                    <div className="p-3.5 rounded-xl bg-[#13241E] border border-[#28463B]">
                      <div className="text-[11.5px] text-[#9CB0A7]">إجمالي السعة الكلية</div>
                      <div className="text-xl font-bold font-mono text-white mt-0.5" dir="ltr">
                        8 GB
                      </div>
                      <div className="text-[11px] text-[#9CB0A7]">
                        {channelMode === 'dual' ? '4GB + 4GB = 8GB' : '1 × 8GB = 8GB'}
                      </div>
                    </div>
                    <div className="p-3.5 rounded-xl bg-[#13241E] border border-[#28463B]">
                      <div className="text-[11.5px] text-[#9CB0A7]">عرض الناقل / التدفق</div>
                      <div
                        className={`text-xl font-bold font-mono mt-0.5 ${
                          channelMode === 'dual' ? 'text-[#22D395]' : 'text-[#E2B35B]'
                        }`}
                        dir="ltr"
                      >
                        {channelMode === 'dual' ? '128-bit (2×)' : '64-bit (1×)'}
                      </div>
                      <div className="text-[11px] text-[#9CB0A7]">
                        {channelMode === 'dual' ? 'زيادة ملحوظة في Bandwidth' : 'مسار واحد للبيانات'}
                      </div>
                    </div>
                  </div>
                  <p className="text-[13px] text-[#CBD5E1] leading-relaxed">
                    ملاحظة جوهرية: عند تركيب رامتين (<span className="tech-token">4GB + 4GB</span>) في الشقوق المخصصة لـ <span className="tech-token">Dual Channel</span> (غالباً متطابقة اللون أو A2+B2)، تبقى السعة مجموعهما (<span className="tech-token">8GB</span>) لكن يتضاعف عرض مسار النقل لرفع <span className="tech-token">Bandwidth</span>.
                  </p>
                </div>
              </div>
            </div>

            {/* DDR1-DDR5 Interactive Table & Compatibility Warning */}
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-[17px] font-bold text-[#0F172A]">
                  مقارنة أجيال <span className="tech-token">DDR</span> (<span className="tech-token">Double Data Rate</span> — نقل البيانات مرتين في الدورة)
                </h3>
                <span className="text-[12px] text-[#64748B]">اختر الجيل لعرض ملاحظات التوافق والجهد</span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
                {DDR_GENERATIONS.map((item) => {
                  const isActive = item.gen === selectedDdrGen;
                  return (
                    <button
                      key={item.gen}
                      type="button"
                      onClick={() => setSelectedDdrGen(item.gen)}
                      className={`p-4 rounded-xl border text-right transition-all ${
                        isActive
                          ? 'bg-[#0D1814] border-[#107C56] text-white shadow-sm'
                          : 'bg-[#F8F9FA] border-[#E2E6EC] text-[#0F172A] hover:bg-white hover:border-[#CBD5E1]'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="font-mono font-bold text-[15px]" dir="ltr">
                          {item.gen}
                        </span>
                        <span
                          className={`text-[11px] font-mono px-1.5 py-0.5 rounded ${
                            isActive ? 'bg-[#107C56]/30 text-[#22D395]' : 'bg-white text-[#475569] border border-[#E2E6EC]'
                          }`}
                          dir="ltr"
                        >
                          {item.voltage}
                        </span>
                      </div>
                      <div className={`text-[12.5px] font-mono font-semibold ${isActive ? 'text-[#E2B35B]' : 'text-[#107C56]'}`} dir="ltr">
                        {item.pins} Pins
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Active DDR Details + Important Incompatibility Warning */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
                <div className="lg:col-span-6 p-5 rounded-2xl bg-[#F8F9FA] border border-[#E2E6EC] space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[16px] font-bold font-mono text-[#0F172A]" dir="ltr">
                      {activeDdr.gen}
                    </span>
                    <span className="text-[12px] font-mono text-[#107C56] font-semibold" dir="ltr">
                      {activeDdr.pins} Pins • {activeDdr.voltage} • Clock {activeDdr.clockExample}
                    </span>
                  </div>
                  <p className="text-[13.5px] text-[#334155] leading-relaxed">{activeDdr.note}</p>
                </div>

                <div className="lg:col-span-6 p-5 rounded-2xl bg-amber-50/90 border border-amber-200 flex items-start gap-3">
                  <AlertTriangle className="w-5 h-5 text-[#B4721C] shrink-0 mt-0.5" />
                  <div className="space-y-1 text-[13px] text-[#78350F]">
                    <div className="font-bold">تنبيه مهم في التوافق الفيزيائي والكهربائي:</div>
                    <p className="leading-relaxed">
                      تشترك <span className="tech-token font-semibold">DDR2</span> و <span className="tech-token font-semibold">DDR3</span> في 240 سنّاً، وتشترك{' '}
                      <span className="tech-token font-semibold">DDR4</span> و <span className="tech-token font-semibold">DDR5</span> في 288 سنّاً،{' '}
                      <strong>لكن لا يمكن تركيب جيل مكان الآخر أبداً</strong> لاختلاف موضع الشق السفلي (<span className="tech-token">Notch</span>) وجهد التشغيل وبنية التحكم.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ============================================================
            TAB 3: SPEED CALCULATOR (DATA RATE & TRANSFER RATE) + BUSES
           ============================================================ */}
        {activeTab === 'calc-buses' && (
          <div className="space-y-6 animate-fade-slide">
            {/* Calculator Card */}
            <div className="p-5 sm:p-6 rounded-2xl bg-[#F8F9FA] border border-[#E2E6EC] space-y-5">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <h3 className="text-[17px] font-bold text-[#0F172A]">
                    حاسبة ومحاكي حساب <span className="tech-token">Data Rate</span> و <span className="tech-token">Transfer Rate</span>
                  </h3>
                  <p className="text-[13px] text-[#475569]">
                    القوانين المعتمدة: <span className="tech-token font-semibold">Data Rate = Clock × 2</span> ثم{' '}
                    <span className="tech-token font-semibold">Transfer Rate = Data Rate × 8</span> (لناقل بعرض 64 بت = 8 بايت).
                  </p>
                </div>

                {/* Direction Toggle */}
                <div className="inline-flex p-1 rounded-xl bg-white border border-[#E2E6EC] shrink-0">
                  <button
                    type="button"
                    onClick={() => setCalcDirection('from-clock')}
                    className={`px-3 py-1.5 rounded-lg text-[12.5px] font-semibold transition-colors ${
                      calcDirection === 'from-clock'
                        ? 'bg-[#0D1814] text-white'
                        : 'text-[#475569] hover:text-[#0F172A]'
                    }`}
                  >
                    من Clock ⟵ السرعة
                  </button>
                  <button
                    type="button"
                    onClick={() => setCalcDirection('from-transfer')}
                    className={`px-3 py-1.5 rounded-lg text-[12.5px] font-semibold transition-colors ${
                      calcDirection === 'from-transfer'
                        ? 'bg-[#0D1814] text-white'
                        : 'text-[#475569] hover:text-[#0F172A]'
                    }`}
                  >
                    عكسياً من Transfer Rate
                  </button>
                </div>
              </div>

              {/* Quick Presets */}
              {calcDirection === 'from-clock' && (
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[12px] font-semibold text-[#64748B]">أمثلة جاهزة:</span>
                  {CLOCK_PRESETS.map((preset) => (
                    <button
                      key={preset.label}
                      type="button"
                      onClick={() => setClockInput(preset.clock)}
                      className={`px-3 py-1.5 rounded-lg text-[12px] font-medium border transition-colors ${
                        clockInput === preset.clock
                          ? 'bg-[#107C56] border-[#107C56] text-white'
                          : 'bg-white border-[#E2E6EC] text-[#334155] hover:border-[#107C56]/50'
                      }`}
                    >
                      {preset.label}
                    </button>
                  ))}
                </div>
              )}

              {/* Input + Live Step-by-Step Output */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
                <div className="lg:col-span-4 p-4 rounded-xl bg-white border border-[#E2E6EC] space-y-3">
                  {calcDirection === 'from-clock' ? (
                    <>
                      <label className="block text-[13px] font-bold text-[#0F172A]">
                        أدخل تردد الساعة الأساسي (<span className="tech-token">Clock MHz</span>)
                      </label>
                      <input
                        type="number"
                        min={50}
                        max={6000}
                        value={clockInput}
                        onChange={(e) => setClockInput(Number(e.target.value) || 0)}
                        className="w-full px-3.5 py-2.5 rounded-lg border border-[#CBD5E1] font-mono text-[16px] font-bold text-[#0F172A] focus:outline-none focus:border-[#107C56]"
                        dir="ltr"
                      />
                      <input
                        type="range"
                        min={100}
                        max={3200}
                        step={50}
                        value={Math.min(3200, Math.max(100, clockInput))}
                        onChange={(e) => setClockInput(Number(e.target.value))}
                        className="w-full accent-[#107C56]"
                      />
                    </>
                  ) : (
                    <>
                      <label className="block text-[13px] font-bold text-[#0F172A]">
                        أدخل معدل النقل (<span className="tech-token">Transfer Rate MB/s</span>)
                      </label>
                      <input
                        type="number"
                        min={160}
                        max={100000}
                        step={100}
                        value={transferInput}
                        onChange={(e) => setTransferInput(Number(e.target.value) || 0)}
                        className="w-full px-3.5 py-2.5 rounded-lg border border-[#CBD5E1] font-mono text-[16px] font-bold text-[#0F172A] focus:outline-none focus:border-[#107C56]"
                        dir="ltr"
                      />
                      <p className="text-[11.5px] text-[#64748B]">
                        نقسم على <span className="tech-token">8</span> لاستخراج <span className="tech-token">Data Rate</span> ثم على <span className="tech-token">2</span> لاستخراج <span className="tech-token">Clock</span>.
                      </p>
                    </>
                  )}
                </div>

                {/* Live Step Outputs */}
                <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="p-4 rounded-xl bg-[#0D1814] text-white border border-[#223E33] flex flex-col justify-between">
                    <div className="text-[11.5px] text-[#9CB0A7]">1) تردد الساعة (Clock)</div>
                    <div className="text-2xl font-bold font-mono text-[#E2B35B] my-2" dir="ltr">
                      {computedClock} <span className="text-[13px]">MHz</span>
                    </div>
                    <div className="text-[11.5px] font-mono text-[#CBD5E1]" dir="ltr">
                      {calcDirection === 'from-clock' ? 'Input Base Clock' : `${computedDataRate} ÷ 2`}
                    </div>
                  </div>

                  <div className="p-4 rounded-xl bg-[#0D1814] text-white border border-[#223E33] flex flex-col justify-between">
                    <div className="text-[11.5px] text-[#9CB0A7]">2) معدل البيانات (Data Rate)</div>
                    <div className="text-2xl font-bold font-mono text-[#22D395] my-2" dir="ltr">
                      {computedDataRate.toLocaleString('en-US')} <span className="text-[13px]">MT/s</span>
                    </div>
                    <div className="text-[11.5px] font-mono text-[#CBD5E1]" dir="ltr">
                      {calcDirection === 'from-clock'
                        ? `${computedClock} × 2`
                        : `${computedTransferRate} ÷ 8`}
                    </div>
                  </div>

                  <div className="p-4 rounded-xl bg-[#107C56] text-white border border-[#22D395]/40 flex flex-col justify-between">
                    <div className="text-[11.5px] text-emerald-100">3) معدل النقل (Transfer Rate)</div>
                    <div className="text-2xl font-bold font-mono text-white my-2" dir="ltr">
                      {computedTransferRate.toLocaleString('en-US')} <span className="text-[13px]">MB/s</span>
                    </div>
                    <div className="text-[11.5px] font-mono text-emerald-100" dir="ltr">
                      {computedDataRate} × 8 (64-bit)
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Buses Interactive Architecture Diagram */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
              <div className="lg:col-span-7 p-5 rounded-2xl bg-[#0D1814] border border-[#223E33] text-white space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-[14px] font-bold text-white">
                    <Cable className="w-4 h-4 text-[#E2B35B]" />
                    <span>مخطط النواقل: <span className="tech-token">FSB</span> و <span className="tech-token">BSB</span> و <span className="tech-token">External Bus</span></span>
                  </div>
                  <span className="text-[11px] text-[#9CB0A7]">اضغط على أي ناقل للتفاصيل</span>
                </div>

                <svg viewBox="0 0 640 230" className="w-full h-auto rounded-xl bg-[#09120F] border border-[#1E362C]">
                  {/* Cache (Top) */}
                  <rect x="235" y="16" width="170" height="44" rx="10" fill="#13251E" stroke="#E2B35B" strokeWidth="1.6" />
                  <text x="320" y="43" textAnchor="middle" fill="#E2B35B" fontSize="13" fontWeight="bold" fontFamily="JetBrains Mono, monospace">
                    L2 Cache
                  </text>

                  {/* BSB link */}
                  <g onClick={() => setSelectedBusId('bsb')} className="cursor-pointer">
                    <path
                      d="M 320 60 L 320 100"
                      stroke={selectedBusId === 'bsb' ? '#E2B35B' : '#475569'}
                      strokeWidth="4"
                      className="animate-bus-flow"
                    />
                    <rect
                      x="332"
                      y="68"
                      width="138"
                      height="24"
                      rx="6"
                      fill={selectedBusId === 'bsb' ? '#3B2B10' : '#13241E'}
                      stroke={selectedBusId === 'bsb' ? '#E2B35B' : '#28463B'}
                    />
                    <text x="401" y="84" textAnchor="middle" fill="#E2B35B" fontSize="11" fontWeight="bold" fontFamily="JetBrains Mono, monospace">
                      Back Side Bus (BSB)
                    </text>
                  </g>

                  {/* CPU Center */}
                  <rect x="235" y="102" width="170" height="58" rx="12" fill="#173026" stroke="#22D395" strokeWidth="2.2" />
                  <text x="320" y="135" textAnchor="middle" fill="#FFFFFF" fontSize="16" fontWeight="bold" fontFamily="JetBrains Mono, monospace">
                    CPU المعالج
                  </text>

                  {/* FSB Link (Right in SVG coords -> RAM) */}
                  <g onClick={() => setSelectedBusId('fsb')} className="cursor-pointer">
                    <path
                      d="M 405 131 L 485 131"
                      stroke={selectedBusId === 'fsb' ? '#22D395' : '#475569'}
                      strokeWidth="4"
                      className="animate-bus-flow"
                    />
                    <rect
                      x="412"
                      y="102"
                      width="68"
                      height="22"
                      rx="5"
                      fill={selectedBusId === 'fsb' ? '#0F3B2B' : '#13241E'}
                      stroke={selectedBusId === 'fsb' ? '#22D395' : '#28463B'}
                    />
                    <text x="446" y="117" textAnchor="middle" fill="#22D395" fontSize="11" fontWeight="bold" fontFamily="JetBrains Mono, monospace">
                      FSB
                    </text>
                  </g>
                  <rect x="488" y="102" width="128" height="58" rx="10" fill="#13251E" stroke="#22D395" strokeWidth="1.6" />
                  <text x="552" y="135" textAnchor="middle" fill="#22D395" fontSize="14" fontWeight="bold" fontFamily="JetBrains Mono, monospace">
                    RAM
                  </text>

                  {/* External Bus Link (Left in SVG coords) */}
                  <g onClick={() => setSelectedBusId('external')} className="cursor-pointer">
                    <path
                      d="M 155 131 L 235 131"
                      stroke={selectedBusId === 'external' ? '#60A5FA' : '#475569'}
                      strokeWidth="4"
                      className="animate-bus-flow-reverse"
                    />
                    <rect
                      x="158"
                      y="102"
                      width="72"
                      height="22"
                      rx="5"
                      fill={selectedBusId === 'external' ? '#172554' : '#13241E'}
                      stroke={selectedBusId === 'external' ? '#60A5FA' : '#28463B'}
                    />
                    <text x="194" y="117" textAnchor="middle" fill="#93C5FD" fontSize="10" fontWeight="bold" fontFamily="JetBrains Mono, monospace">
                      External
                    </text>
                  </g>
                  <rect x="24" y="102" width="128" height="58" rx="10" fill="#13251E" stroke="#60A5FA" strokeWidth="1.6" />
                  <text x="88" y="128" textAnchor="middle" fill="#93C5FD" fontSize="12" fontWeight="bold" fontFamily="IBM Plex Sans Arabic, sans-serif">
                    المكونات الخارجية
                  </text>
                  <text x="88" y="146" textAnchor="middle" fill="#94A3B8" fontSize="10.5" fontFamily="JetBrains Mono, monospace">
                    I/O & Expansion
                  </text>

                  {/* Footer caption inside SVG */}
                  <text x="320" y="205" textAnchor="middle" fill="#9CB0A7" fontSize="11.5" fontFamily="IBM Plex Sans Arabic, sans-serif">
                    الناقل (Bus) هو المسار الإلكتروني المسؤول عن نقل البيانات والإشارات بين وحدات النظام
                  </text>
                </svg>
              </div>

              {/* Bus Selector + Explanation */}
              <div className="lg:col-span-5 p-5 rounded-2xl bg-[#F8F9FA] border border-[#E2E6EC] flex flex-col justify-between space-y-4">
                <div className="space-y-3">
                  <div className="flex flex-wrap gap-2">
                    {BUS_TYPES_DATA.map((bus) => (
                      <button
                        key={bus.id}
                        type="button"
                        onClick={() => setSelectedBusId(bus.id)}
                        className={`px-3 py-1.5 rounded-lg text-[12px] font-bold transition-colors ${
                          selectedBusId === bus.id
                            ? 'bg-[#0D1814] text-[#E2B35B]'
                            : 'bg-white border border-[#E2E6EC] text-[#334155] hover:border-[#94A3B8]'
                        }`}
                      >
                        {bus.nameAr}
                      </button>
                    ))}
                  </div>

                  <div className="p-4 rounded-xl bg-white border border-[#E2E6EC] space-y-2.5">
                    <div className="flex items-center justify-between">
                      <span className="text-[15px] font-bold text-[#0F172A]">{activeBus.nameAr}</span>
                      <span className="text-[11.5px] font-mono text-[#107C56] font-semibold" dir="ltr">
                        {activeBus.nameEn}
                      </span>
                    </div>
                    <div className="text-[12.5px] font-semibold text-[#B4721C] bg-amber-50 border border-amber-200/70 px-3 py-1.5 rounded-lg">
                      يربط: {activeBus.connects}
                    </div>
                    <p className="text-[13.5px] text-[#334155] leading-relaxed">{activeBus.description}</p>
                    <p className="text-[12px] text-[#64748B]">{activeBus.eraNote}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ============================================================
            TAB 4: INTERACTIVE 10-QUESTION RAM LECTURE QUIZ
           ============================================================ */}
        {activeTab === 'ram-quiz' && (
          <div className="space-y-5 animate-fade-slide">
            {/* Quiz Header / Score Bar */}
            <div className="p-5 rounded-2xl bg-[#0D1814] border border-[#223E33] text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <h3 className="text-[17px] font-bold text-white">
                  الاختبار التفاعلي السريع على الذاكرة العشوائية (10 أسئلة)
                </h3>
                <p className="text-[13px] text-[#9CB0A7]">
                  تظهر الإجابة الصحيحة والتعليل الهندسي فوراً بمجرد اختيارك لكل سؤال.
                </p>
              </div>
              <div className="flex items-center gap-3">
                <div className="px-4 py-2 rounded-xl bg-[#13241E] border border-[#28463B] text-center">
                  <div className="text-[11px] text-[#9CB0A7]">النتيجة الحالية</div>
                  <div className="font-mono font-bold text-[16px] text-[#22D395]" dir="ltr">
                    {correctCount} / {RAM_LECTURE_QUIZ.length}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleResetQuiz}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-[12.5px] font-semibold text-white transition-colors"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>إعادة الاختبار</span>
                </button>
              </div>
            </div>

            {/* Completion Score Feedback */}
            {answeredCount === RAM_LECTURE_QUIZ.length && (
              <div
                className={`p-4 rounded-xl border text-[14px] font-semibold flex items-center justify-between gap-3 ${
                  correctCount >= 8
                    ? 'bg-emerald-50 border-emerald-300 text-[#065F46]'
                    : correctCount >= 5
                    ? 'bg-amber-50 border-amber-300 text-[#78350F]'
                    : 'bg-rose-50 border-rose-300 text-[#881337]'
                }`}
              >
                <span>
                  {correctCount >= 8
                    ? `ممتاز جداً! درجتك ${correctCount} من ${RAM_LECTURE_QUIZ.length} — إتقان كامل لقوانين الذاكرة والنواقل.`
                    : correctCount >= 5
                    ? `جيد جداً! درجتك ${correctCount} من ${RAM_LECTURE_QUIZ.length} — راجع الملاحظات أسفل الأسئلة للوصول للعلامة الكاملة.`
                    : `درجتك ${correctCount} من ${RAM_LECTURE_QUIZ.length} — يُنصح بمراجعة تبويبات الشرح وإعادة المحاولة.`}
                </span>
              </div>
            )}

            {/* 10 Questions Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {RAM_LECTURE_QUIZ.map((item) => {
                const chosen = answers[item.id];
                const isAnswered = chosen !== undefined;
                return (
                  <div
                    key={item.id}
                    className="p-5 rounded-2xl bg-[#F8F9FA] border border-[#E2E6EC] flex flex-col justify-between space-y-3"
                  >
                    <div className="space-y-3">
                      <div className="flex items-start justify-between gap-2">
                        <h4 className="text-[14.5px] font-bold text-[#0F172A] leading-snug">
                          <span className="text-[#107C56] font-mono ml-1.5" dir="ltr">
                            {item.id})
                          </span>
                          {item.q}
                        </h4>
                      </div>

                      <div className="space-y-2">
                        {item.options.map((opt, idx) => {
                          const isSelected = chosen === idx;
                          const isCorrectOption = idx === item.correctIndex;
                          let style =
                            'bg-white border-[#E2E6EC] text-[#1E293B] hover:border-[#94A3B8]';
                          if (isAnswered) {
                            if (isCorrectOption) {
                              style = 'bg-emerald-50 border-emerald-500 text-[#065F46] font-semibold';
                            } else if (isSelected) {
                              style = 'bg-rose-50 border-rose-400 text-[#881337]';
                            } else {
                              style = 'bg-white/60 border-[#E2E6EC] text-[#94A3B8]';
                            }
                          }

                          return (
                            <button
                              key={opt}
                              type="button"
                              onClick={() => handleSelectOption(item.id, idx)}
                              className={`w-full px-3.5 py-2.5 rounded-xl border text-right text-[13.5px] flex items-center justify-between gap-2 transition-colors ${style}`}
                            >
                              <span>{opt}</span>
                              {isAnswered && isCorrectOption && (
                                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                              )}
                              {isAnswered && isSelected && !isCorrectOption && (
                                <XCircle className="w-4 h-4 text-rose-600 shrink-0" />
                              )}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {isAnswered && (
                      <div className="p-3 rounded-xl bg-white border border-[#E2E6EC] text-[12.5px] text-[#334155]">
                        <span className="font-bold text-[#107C56]">التفسير: </span>
                        {item.explanation}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Original Lecture Photos Modal (Embeds original HTML safely in-app without window.open) */}
      {notebookOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/65 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="المذكرة الأصلية المصورة للذاكرة العشوائية"
          onClick={() => setNotebookOpen(false)}
        >
          <div
            className="w-full max-w-5xl h-[85vh] bg-white rounded-2xl border border-[#E2E6EC] shadow-2xl overflow-hidden flex flex-col animate-modal-enter"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-3.5 bg-[#0D1814] text-white flex items-center justify-between">
              <div className="flex items-center gap-2 text-[14px] font-bold">
                <BookOpen className="w-4 h-4 text-[#E2B35B]" />
                <span>المذكرة الأصلية المصورة — شرح الذاكرة العشوائية RAM</span>
              </div>
              <button
                type="button"
                onClick={() => setNotebookOpen(false)}
                className="p-1.5 rounded-lg text-[#CBD5E1] hover:text-white hover:bg-white/10 transition-colors"
                aria-label="إغلاق النافذة"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <iframe
              src="/assets/aistudio/____RAM__________________________-1_e8162981.html"
              title="ملف شرح الذاكرة العشوائية الأصلي"
              className="w-full flex-1 border-0 bg-[#F8F9FA]"
            />
          </div>
        </div>
      )}
    </section>
  );
};
