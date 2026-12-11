import React, { useState } from 'react';
import {
  HardDrive,
  Cpu,
  CheckCircle2,
  XCircle,
  Ruler,
  Disc,
  ArrowLeftRight,
  Layers,
  Cable,
  BookOpen,
  X,
  RotateCcw,
  HelpCircle,
  Play,
  Pause,
} from 'lucide-react';
import {
  STORAGE_BUSES,
  SSD_FORMS,
  M2_SIZES,
  HDD_TRACKS,
  STORAGE_KEY_FACTS,
  STORAGE_QUIZ_ITEMS,
  type SSDFormItem,
  type StorageBusInfo,
} from '../data/storageGuideData';

type StorageTabId = 'hdd-mechanics' | 'bus-interfaces' | 'ssd-m2' | 'facts-quiz';

const STORAGE_TABS: {
  id: StorageTabId;
  code: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: 'hdd-mechanics', code: '01', label: 'القرص الصلب ودوران Platter', icon: Disc },
  { id: 'bus-interfaces', code: '02', label: 'واجهات الربط (IDE / SATA / SCSI)', icon: Cable },
  { id: 'ssd-m2', code: '03', label: 'أشكال SSD وفجوات ومقاسات M.2', icon: Ruler },
  { id: 'facts-quiz', code: '04', label: 'خلاصة المنهج والاختبار السريع', icon: HelpCircle },
];

export const StorageGuideSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<StorageTabId>('bus-interfaces');

  // Tab 1: HDD Platter Simulator
  const [rpmMode, setRpmMode] = useState<'stop' | '5400' | '7200'>('7200');
  const [selectedTrackIdx, setSelectedTrackIdx] = useState<number>(0);

  // Tab 2: Bus Interfaces & Channel Wiring Simulator
  const [selectedBusId, setSelectedBusId] = useState<StorageBusInfo['id']>('ide');
  const [sataGenIdx, setSataGenIdx] = useState<0 | 1 | 2>(2);

  // Tab 3: SSD Forms & M.2 Sizes
  const [selectedForm, setSelectedForm] = useState<SSDFormItem['id']>('m2nvme');
  const [compatScenario, setCompatScenario] = useState<'sata-in-nvme' | 'nvme-in-sata'>(
    'sata-in-nvme'
  );
  const [selectedM2Size, setSelectedM2Size] = useState<string>('2280');

  // Tab 4: Mini Quiz
  const [quizAnswers, setQuizAnswers] = useState<Record<number, number>>({});

  // Original PDF Modal
  const [pdfOpen, setPdfOpen] = useState<boolean>(false);

  const activeTrack = HDD_TRACKS[selectedTrackIdx] || HDD_TRACKS[0];
  const activeBus = STORAGE_BUSES.find((b) => b.id === selectedBusId) || STORAGE_BUSES[0];
  const activeFormObj = SSD_FORMS.find((f) => f.id === selectedForm) || SSD_FORMS[1];
  const activeSizeObj = M2_SIZES.find((s) => s.code === selectedM2Size) || M2_SIZES[1];

  const answeredCount = Object.keys(quizAnswers).length;
  const correctCount = STORAGE_QUIZ_ITEMS.reduce(
    (acc, q) => acc + (quizAnswers[q.id] === q.correctIndex ? 1 : 0),
    0
  );

  const sataSpeeds = [
    { gen: 'SATA I', speed: '150 MB/s', note: 'الجيل الأول التسلسلي' },
    { gen: 'SATA II', speed: '300 MB/s', note: 'مضاعفة السرعة إلى 300 ميجابايت/ث' },
    { gen: 'SATA III', speed: '600 MB/s', note: 'المعيار القياسي الحديث لأقراص SATA' },
  ] as const;

  return (
    <section
      id="storage-guide"
      className="py-16 sm:py-20 bg-white border-b border-[#E2E6EC]"
      aria-labelledby="storage-guide-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Section Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
          <div className="max-w-3xl space-y-2.5">
            <div className="inline-flex items-center gap-2 text-[12px] font-semibold text-[#0D9488]">
              <HardDrive className="w-4 h-4" />
              <span>دليل وحدات التخزين الداخلية وواجهات التوصيل</span>
            </div>
            <h2
              id="storage-guide-heading"
              className="text-2xl sm:text-3xl font-bold text-[#0F172A] text-balance"
            >
              توصيل الأقراص الصلبة وموصلات وأحجام <span className="tech-token text-[#0D9488]">M.2 SSD</span>
            </h2>
            <p className="text-[15px] text-[#475569] leading-relaxed">
              شرح تفصيلي وتفاعلي لبنية القرص الصلب الداخلي، واجهات الربط{' '}
              <span className="tech-token font-semibold text-[#0F172A]">IDE</span> و{' '}
              <span className="tech-token font-semibold text-[#0F172A]">SATA</span> و{' '}
              <span className="tech-token font-semibold text-[#0F172A]">SCSI</span>، التمييز البصري بين{' '}
              <span className="tech-token font-semibold text-[#0F172A]">M.2 SATA</span> و{' '}
              <span className="tech-token font-semibold text-[#0F172A]">M.2 NVMe</span> من عدد الفجوات (<span className="tech-token">Notches</span>)، والمقاسات القياسية.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setPdfOpen(true)}
            className="self-start lg:self-auto inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#F8F9FA] border border-[#E2E6EC] text-[13px] font-semibold text-[#0F172A] hover:border-[#C6923A] hover:bg-white transition-colors shrink-0 whitespace-nowrap"
          >
            <BookOpen className="w-4 h-4 text-[#B4721C]" />
            <span>عرض ملف الشرح الأصلي (PDF)</span>
          </button>
        </div>

        {/* Interactive Module Selector */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
          {STORAGE_TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-3 px-4 py-3.5 rounded-xl border text-right transition-all ${
                  isActive
                    ? 'bg-[#0D1814] border-[#1E3B2F] text-white shadow-sm'
                    : 'bg-[#F8F9FA] border-[#E2E6EC] text-[#334155] hover:bg-white hover:border-[#CBD5E1]'
                }`}
              >
                <span
                  className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                    isActive
                      ? 'bg-[#107C56]/25 border border-[#22D395]/40 text-[#22D395]'
                      : 'bg-white border border-[#E2E6EC] text-[#64748B]'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                </span>
                <div className="min-w-0">
                  <div
                    className={`text-[11px] font-mono tabular-nums ${
                      isActive ? 'text-[#E2B35B]' : 'text-[#64748B]'
                    }`}
                    dir="ltr"
                  >
                    {tab.code}.
                  </div>
                  <div className="text-[13px] font-bold truncate">{tab.label}</div>
                </div>
              </button>
            );
          })}
        </div>

        {/* ============================================================
            TAB 1: HDD PLATTER & READ/WRITE HEAD SIMULATOR
           ============================================================ */}
        {activeTab === 'hdd-mechanics' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch animate-fade-slide">
            {/* Interactive Stage */}
            <div className="lg:col-span-7 rounded-2xl bg-[#0D1814] border border-[#223E33] p-5 sm:p-6 text-white flex flex-col justify-between space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="text-[16px] font-bold text-white">
                    محاكي دوران الأسطوانة (<span className="tech-token text-[#22D395]">Platter</span>) ورأس القراءة والكتابة
                  </h3>
                  <p className="text-[12.5px] text-[#9CB0A7]">
                    جرّب تغيير سرعة الدوران وموضع المسار لملاحظة آلية مسح القرص كاملة
                  </p>
                </div>
                <span
                  className={`px-3 py-1 rounded-lg font-mono text-[12px] font-bold tabular-nums ${
                    rpmMode === 'stop'
                      ? 'bg-rose-950/70 border border-rose-400/40 text-rose-200'
                      : 'bg-[#13241E] border border-[#22D395]/40 text-[#22D395]'
                  }`}
                  dir="ltr"
                >
                  {rpmMode === 'stop' ? 'IDLE (0 RPM)' : `${rpmMode} RPM`}
                </span>
              </div>

              <div className="rounded-xl bg-[#09120F] border border-[#1E362C] p-4 flex items-center justify-center">
                <svg
                  viewBox="0 0 440 240"
                  className="w-full max-w-[500px] h-auto"
                  role="img"
                  aria-label="محاكي دوران أسطوانة القرص الصلب وحركة رأس القراءة"
                >
                  {/* HDD Metallic Chassis */}
                  <rect
                    x="70"
                    y="12"
                    width="300"
                    height="216"
                    rx="18"
                    fill="#13221C"
                    stroke="#2E4F41"
                    strokeWidth="2"
                  />
                  {/* Corner Screws */}
                  <circle cx="86" cy="28" r="4" fill="#475569" />
                  <circle cx="354" cy="28" r="4" fill="#475569" />
                  <circle cx="86" cy="212" r="4" fill="#475569" />
                  <circle cx="354" cy="212" r="4" fill="#475569" />

                  {/* Rotating Platter Group */}
                  <g
                    className={
                      rpmMode === '7200'
                        ? 'animate-platter-fast'
                        : rpmMode === '5400'
                        ? 'animate-platter-slow'
                        : ''
                    }
                  >
                    <circle
                      cx="195"
                      cy="120"
                      r="86"
                      fill="#1E293B"
                      stroke="#94A3B8"
                      strokeWidth="2"
                    />
                    {/* Concentric Tracks */}
                    {HDD_TRACKS.map((trk) => {
                      const isSel = trk.trackIndex === activeTrack.trackIndex;
                      return (
                        <circle
                          key={trk.trackIndex}
                          cx="195"
                          cy="120"
                          r={trk.radiusPx}
                          fill="none"
                          stroke={isSel ? '#22D395' : '#475569'}
                          strokeWidth={isSel ? '2.4' : '1'}
                          strokeDasharray={isSel ? '8 5' : 'none'}
                        />
                      );
                    })}
                    {/* Sector reference spokes so user clearly sees rotation */}
                    <line x1="195" y1="34" x2="195" y2="206" stroke="#334155" strokeWidth="1" strokeDasharray="3 5" />
                    <line x1="109" y1="120" x2="281" y2="120" stroke="#334155" strokeWidth="1" strokeDasharray="3 5" />
                    {/* Highlighted sector marker on selected track */}
                    <circle
                      cx={195 + activeTrack.radiusPx}
                      cy="120"
                      r="4"
                      fill="#E2B35B"
                    />
                  </g>

                  {/* Center Spindle Motor */}
                  <circle cx="195" cy="120" r="14" fill="#0D1814" stroke="#E2B35B" strokeWidth="2" />
                  <circle cx="195" cy="120" r="5" fill="#E2B35B" />

                  {/* Actuator Pivot & Arm */}
                  <g
                    transform={`rotate(${activeTrack.armAngleDeg} 330 185)`}
                    className="transition-transform duration-300"
                  >
                    {/* Arm Body */}
                    <polygon
                      points="324,185 336,185 266,95 259,101"
                      fill="#CBD5E1"
                      stroke="#475569"
                      strokeWidth="1.2"
                    />
                    {/* Read/Write Head Tip */}
                    <rect
                      x="252"
                      y="90"
                      width="14"
                      height="9"
                      rx="2"
                      fill={rpmMode === 'stop' ? '#94A3B8' : '#22D395'}
                    />
                  </g>
                  {/* Pivot Hub */}
                  <circle cx="330" cy="185" r="16" fill="#0F172A" stroke="#C6923A" strokeWidth="2" />
                  <circle cx="330" cy="185" r="6" fill="#C6923A" />

                  {/* Labels */}
                  <text x="195" y="220" textAnchor="middle" fill="#9CB0A7" fontSize="10.5" fontFamily="IBM Plex Sans Arabic, sans-serif">
                    الأسطوانة المغناطيسية (Platter)
                  </text>
                  <text x="330" y="213" textAnchor="middle" fill="#E2B35B" fontSize="10" fontFamily="IBM Plex Sans Arabic, sans-serif">
                    ذراع الرأس
                  </text>
                </svg>
              </div>
            </div>

            {/* Control & Concept Deck */}
            <div className="lg:col-span-5 rounded-2xl bg-[#F8F9FA] border border-[#E2E6EC] p-5 sm:p-6 flex flex-col justify-between space-y-5">
              <div className="space-y-4">
                <div className="space-y-2">
                  <h4 className="text-[16px] font-bold text-[#0F172A]">
                    مفهوم القرص الصلب (<span className="tech-token">HDD</span>) في بنية الحاسب
                  </h4>
                  <p className="text-[13.5px] text-[#334155] leading-relaxed">
                    يُعد القرص الصلب من <strong>وحدات التخزين الداخلية الثانوية</strong> غير المتطايرة. يعتمد على أسطوانة دائرية مطلية بمادة مغناطيسية تُسمى (<span className="tech-token font-semibold">Platter</span>)، ويؤدي <strong>دوران هذه الأسطوانة</strong> تحت رأس القراءة والكتابة إلى تمكين الرأس من مسح وقراءة <strong>مسارات القرص كاملة</strong> (<span className="tech-token">Tracks</span>) بدقة عالية.
                  </p>
                </div>

                {/* Spin Controls */}
                <div className="space-y-2">
                  <div className="text-[12.5px] font-bold text-[#0F172A]">
                    التحكم في سرعة دوران الأسطوانة (<span className="tech-token">Platter Speed</span>):
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    <button
                      type="button"
                      onClick={() => setRpmMode('stop')}
                      className={`py-2 px-3 rounded-lg text-[12px] font-semibold border flex items-center justify-center gap-1.5 transition-colors ${
                        rpmMode === 'stop'
                          ? 'bg-[#0D1814] border-[#0D1814] text-white'
                          : 'bg-white border-[#E2E6EC] text-[#334155] hover:border-[#94A3B8]'
                      }`}
                    >
                      <Pause className="w-3.5 h-3.5" />
                      <span>إيقاف</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setRpmMode('5400')}
                      className={`py-2 px-3 rounded-lg text-[12px] font-mono font-bold border flex items-center justify-center gap-1.5 transition-colors tabular-nums ${
                        rpmMode === '5400'
                          ? 'bg-[#107C56] border-[#107C56] text-white'
                          : 'bg-white border-[#E2E6EC] text-[#334155] hover:border-[#107C56]/50'
                      }`}
                      dir="ltr"
                    >
                      <Play className="w-3.5 h-3.5" />
                      <span>5400 RPM</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setRpmMode('7200')}
                      className={`py-2 px-3 rounded-lg text-[12px] font-mono font-bold border flex items-center justify-center gap-1.5 transition-colors tabular-nums ${
                        rpmMode === '7200'
                          ? 'bg-[#107C56] border-[#107C56] text-white'
                          : 'bg-white border-[#E2E6EC] text-[#334155] hover:border-[#107C56]/50'
                      }`}
                      dir="ltr"
                    >
                      <Play className="w-3.5 h-3.5" />
                      <span>7200 RPM</span>
                    </button>
                  </div>
                </div>

                {/* Track Selector */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-[12.5px]">
                    <span className="font-bold text-[#0F172A]">موضع رأس القراءة على المسار:</span>
                    <span className="font-mono font-semibold text-[#107C56]" dir="ltr">
                      Track {activeTrack.trackIndex}
                    </span>
                  </div>
                  <div className="grid grid-cols-4 gap-1.5">
                    {HDD_TRACKS.map((trk) => (
                      <button
                        key={trk.trackIndex}
                        type="button"
                        onClick={() => setSelectedTrackIdx(trk.trackIndex)}
                        className={`py-2 rounded-lg text-[12px] font-mono font-semibold border transition-colors ${
                          selectedTrackIdx === trk.trackIndex
                            ? 'bg-[#0D1814] border-[#C6923A] text-[#E2B35B]'
                            : 'bg-white border-[#E2E6EC] text-[#475569] hover:border-[#94A3B8]'
                        }`}
                        dir="ltr"
                      >
                        T-{trk.trackIndex}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-white border border-[#E2E6EC] space-y-1.5">
                <div className="text-[13px] font-bold text-[#0F172A]">{activeTrack.label}</div>
                <p className="text-[12.5px] text-[#475569] leading-relaxed">{activeTrack.note}</p>
              </div>
            </div>
          </div>
        )}

        {/* ============================================================
            TAB 2: STORAGE BUS INTERFACES (IDE / SATA / SCSI) + SIMULATOR
           ============================================================ */}
        {activeTab === 'bus-interfaces' && (
          <div className="space-y-6 animate-fade-slide">
            {/* Three Interface Comparison Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {STORAGE_BUSES.map((bus) => {
                const isSelected = selectedBusId === bus.id;
                return (
                  <button
                    key={bus.id}
                    type="button"
                    onClick={() => setSelectedBusId(bus.id)}
                    className={`rounded-2xl border p-5 text-right transition-all flex flex-col justify-between ${
                      isSelected
                        ? 'bg-white border-[#0D1814] shadow-sm'
                        : 'bg-[#F8F9FA] border-[#E2E6EC] hover:border-[#CBD5E1] hover:bg-white'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-3 text-[11.5px]">
                        <span className="font-bold" style={{ color: bus.accent }}>
                          {bus.eraBadge}
                        </span>
                        <span className="font-mono text-[#64748B]" dir="ltr">
                          {bus.nameEn}
                        </span>
                      </div>

                      <h3 className="text-[17px] font-bold text-[#0F172A] mb-2">{bus.nameAr}</h3>
                      <p className="text-[13.5px] text-[#334155] leading-[1.8]">{bus.summary}</p>
                      <p className="text-[12.5px] text-[#64748B] leading-relaxed mt-2">
                        {bus.details}
                      </p>
                    </div>

                    <div className="w-full mt-4 pt-3.5 border-t border-[#E2E6EC] space-y-2">
                      <div className="flex items-center justify-between text-[12px]">
                        <span className="text-[#64748B]">سعة الربط بالقناة:</span>
                        <span className="font-bold text-[#0F172A]">{bus.capacityRule}</span>
                      </div>
                      <div className="flex items-center justify-between text-[12px]">
                        <span className="text-[#64748B]">معدل النقل:</span>
                        <span
                          className="font-mono font-bold text-[#0F172A] tabular-nums"
                          dir="ltr"
                        >
                          {bus.speedText}
                        </span>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Interactive Motherboard Bus Wiring Diagram */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
              <div className="lg:col-span-7 rounded-2xl bg-[#0D1814] border border-[#223E33] p-5 text-white space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="text-[14px] font-bold text-white">
                    مخطط التوصيل الفعلي على اللوحة الأم: <span className="text-[#E2B35B]">{activeBus.nameAr}</span>
                  </div>
                  <span className="text-[11.5px] font-mono text-[#22D395]" dir="ltr">
                    {activeBus.capacityRule}
                  </span>
                </div>

                <svg
                  viewBox="0 0 620 210"
                  className="w-full h-auto rounded-xl bg-[#09120F] border border-[#1E362C]"
                  role="img"
                  aria-label={`مخطط توصيل ${activeBus.nameAr}`}
                >
                  {/* Motherboard Zone */}
                  <rect x="20" y="20" width="195" height="170" rx="12" fill="#13251E" stroke="#2B4B3F" strokeWidth="1.8" />
                  <text x="117" y="46" textAnchor="middle" fill="#E2B35B" fontSize="13" fontWeight="bold" fontFamily="IBM Plex Sans Arabic, sans-serif">
                    اللوحة الأم (Motherboard)
                  </text>

                  {selectedBusId === 'ide' && (
                    <>
                      {/* 2 IDE Headers */}
                      <rect x="42" y="68" width="150" height="36" rx="5" fill="#0D1814" stroke="#E2B35B" strokeWidth="1.6" />
                      <text x="117" y="90" textAnchor="middle" fill="#FFFFFF" fontSize="11.5" fontFamily="JetBrains Mono">
                        IDE Channel 1 (40-Pin)
                      </text>
                      <rect x="42" y="124" width="150" height="36" rx="5" fill="#0D1814" stroke="#94A3B8" strokeWidth="1.4" />
                      <text x="117" y="146" textAnchor="middle" fill="#CBD5E1" fontSize="11.5" fontFamily="JetBrains Mono">
                        IDE Channel 2 (40-Pin)
                      </text>

                      {/* Ribbon cable to 2 drives on Channel 1 */}
                      <path d="M 192 86 L 285 86 L 340 56 L 420 56" stroke="#E2B35B" strokeWidth="4" fill="none" className="animate-bus-flow" />
                      <path d="M 285 86 L 340 116 L 420 116" stroke="#E2B35B" strokeWidth="4" fill="none" className="animate-bus-flow" />

                      {/* Drive 1 Master */}
                      <rect x="422" y="34" width="174" height="44" rx="8" fill="#173026" stroke="#22D395" strokeWidth="1.8" />
                      <text x="509" y="54" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="bold" fontFamily="IBM Plex Sans Arabic, sans-serif">
                        قرص صلب 1 (Master)
                      </text>
                      <text x="509" y="70" textAnchor="middle" fill="#22D395" fontSize="10" fontFamily="JetBrains Mono">
                        IDE Channel 1 — Drive A
                      </text>

                      {/* Drive 2 Slave */}
                      <rect x="422" y="94" width="174" height="44" rx="8" fill="#173026" stroke="#22D395" strokeWidth="1.8" />
                      <text x="509" y="114" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="bold" fontFamily="IBM Plex Sans Arabic, sans-serif">
                        قرص صلب 2 (Slave)
                      </text>
                      <text x="509" y="130" textAnchor="middle" fill="#22D395" fontSize="10" fontFamily="JetBrains Mono">
                        IDE Channel 1 — Drive B
                      </text>

                      {/* Channel 2 Note */}
                      <path d="M 192 142 L 290 142 L 340 172 L 420 172" stroke="#64748B" strokeWidth="3" strokeDasharray="5 5" fill="none" />
                      <rect x="422" y="152" width="174" height="36" rx="8" fill="#0F1D17" stroke="#475569" strokeDasharray="4 4" />
                      <text x="509" y="174" textAnchor="middle" fill="#9CB0A7" fontSize="11" fontFamily="IBM Plex Sans Arabic, sans-serif">
                        قناة IDE 2 تدعم محركين أيضاً
                      </text>
                    </>
                  )}

                  {selectedBusId === 'sata' && (
                    <>
                      {/* Dedicated SATA Ports */}
                      {[0, 1, 2].map((idx) => (
                        <g key={idx}>
                          <rect
                            x="48"
                            y={62 + idx * 42}
                            width="138"
                            height="30"
                            rx="5"
                            fill="#0D1814"
                            stroke={idx === 0 ? '#22D395' : '#28463B'}
                            strokeWidth="1.6"
                          />
                          <text
                            x="117"
                            y={81 + idx * 42}
                            textAnchor="middle"
                            fill={idx === 0 ? '#22D395' : '#CBD5E1'}
                            fontSize="11.5"
                            fontFamily="JetBrains Mono"
                          >
                            SATA Port {idx + 1}
                          </text>
                        </g>
                      ))}

                      {/* 1-to-1 Direct Serial Lines */}
                      <path d="M 186 77 L 420 62" stroke="#22D395" strokeWidth="3.5" fill="none" className="animate-bus-flow" />
                      <path d="M 186 119 L 420 119" stroke="#22D395" strokeWidth="3.5" fill="none" className="animate-bus-flow" />
                      <path d="M 186 161 L 420 172" stroke="#475569" strokeWidth="2.5" strokeDasharray="5 5" fill="none" />

                      <rect x="422" y="38" width="174" height="46" rx="8" fill="#173026" stroke="#22D395" strokeWidth="1.8" />
                      <text x="509" y="59" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="bold" fontFamily="IBM Plex Sans Arabic, sans-serif">
                        قرص واحد فقط على القناة 1
                      </text>
                      <text x="509" y="75" textAnchor="middle" fill="#E2B35B" fontSize="10" fontFamily="JetBrains Mono">
                        {sataSpeeds[sataGenIdx].gen}: {sataSpeeds[sataGenIdx].speed}
                      </text>

                      <rect x="422" y="96" width="174" height="46" rx="8" fill="#173026" stroke="#22D395" strokeWidth="1.5" />
                      <text x="509" y="117" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="bold" fontFamily="IBM Plex Sans Arabic, sans-serif">
                        قرص واحد فقط على القناة 2
                      </text>
                      <text x="509" y="133" textAnchor="middle" fill="#22D395" fontSize="10" fontFamily="JetBrains Mono">
                        Direct Serial Channel
                      </text>

                      <rect x="422" y="154" width="174" height="34" rx="8" fill="#0F1D17" stroke="#475569" strokeDasharray="4 4" />
                      <text x="509" y="175" textAnchor="middle" fill="#9CB0A7" fontSize="11" fontFamily="IBM Plex Sans Arabic, sans-serif">
                        عدد الأقراص = عدد منافذ SATA
                      </text>
                    </>
                  )}

                  {selectedBusId === 'scsi' && (
                    <>
                      {/* Expansion Slot on Motherboard */}
                      <rect x="42" y="78" width="150" height="42" rx="5" fill="#0D1814" stroke="#818CF8" strokeWidth="1.8" />
                      <text x="117" y="96" textAnchor="middle" fill="#A5B4FC" fontSize="11" fontFamily="JetBrains Mono">
                        Expansion Slot
                      </text>
                      <text x="117" y="111" textAnchor="middle" fill="#CBD5E1" fontSize="10" fontFamily="IBM Plex Sans Arabic, sans-serif">
                        شق بطاقة التوسعة
                      </text>

                      {/* SCSI Controller Card */}
                      <rect x="242" y="56" width="136" height="88" rx="8" fill="#1E1B4B" stroke="#818CF8" strokeWidth="2" />
                      <text x="310" y="92" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="bold" fontFamily="JetBrains Mono">
                        SCSI Controller
                      </text>
                      <text x="310" y="112" textAnchor="middle" fill="#C7D2FE" fontSize="10.5" fontFamily="IBM Plex Sans Arabic, sans-serif">
                        بطاقة توسعة للتحكم
                      </text>

                      <path d="M 192 99 L 242 99" stroke="#818CF8" strokeWidth="4" className="animate-bus-flow" />
                      <path d="M 378 82 L 430 66" stroke="#22D395" strokeWidth="3.5" className="animate-bus-flow" />
                      <path d="M 378 118 L 430 134" stroke="#22D395" strokeWidth="3.5" className="animate-bus-flow" />

                      <rect x="432" y="42" width="164" height="48" rx="8" fill="#173026" stroke="#22D395" strokeWidth="1.6" />
                      <text x="514" y="71" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="bold" fontFamily="IBM Plex Sans Arabic, sans-serif">
                        محرك SCSI #1
                      </text>

                      <rect x="432" y="110" width="164" height="48" rx="8" fill="#173026" stroke="#22D395" strokeWidth="1.6" />
                      <text x="514" y="139" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="bold" fontFamily="IBM Plex Sans Arabic, sans-serif">
                        محرك SCSI #2
                      </text>
                    </>
                  )}
                </svg>
              </div>

              {/* SATA 150 -> 300 -> 600 Interactive Breakdown + Summary */}
              <div className="lg:col-span-5 rounded-2xl bg-[#F8F9FA] border border-[#E2E6EC] p-5 flex flex-col justify-between space-y-4">
                <div className="space-y-3">
                  <h4 className="text-[16px] font-bold text-[#0F172A]">
                    تدرّج سرعات واجهة <span className="tech-token">SATA</span> التسلسلية
                  </h4>
                  <p className="text-[13px] text-[#475569] leading-relaxed">
                    تنقل واجهة <span className="tech-token font-semibold">SATA (Serial ATA)</span> البيانات تسلسلياً بثلاث سرعات متدرجة؛ وتحدد اللوحة الأم عدد منافذ SATA بحيث يرتبط <strong>قرص صلب واحد فقط</strong> بكل قناة:
                  </p>

                  <div className="grid grid-cols-3 gap-2">
                    {sataSpeeds.map((item, idx) => (
                      <button
                        key={item.gen}
                        type="button"
                        onClick={() => {
                          setSelectedBusId('sata');
                          setSataGenIdx(idx as 0 | 1 | 2);
                        }}
                        className={`p-3 rounded-xl border text-center transition-all ${
                          sataGenIdx === idx
                            ? 'bg-[#0D1814] border-[#107C56] text-white'
                            : 'bg-white border-[#E2E6EC] text-[#0F172A] hover:border-[#107C56]/50'
                        }`}
                      >
                        <div className="font-mono text-[11px] text-[#E2B35B] font-bold" dir="ltr">
                          {item.gen}
                        </div>
                        <div className="font-mono text-[14px] font-bold mt-1 tabular-nums" dir="ltr">
                          {item.speed}
                        </div>
                      </button>
                    ))}
                  </div>

                  <div className="p-3.5 rounded-xl bg-white border border-[#E2E6EC] text-[13px] text-[#334155]">
                    <span className="font-bold text-[#107C56]">{sataSpeeds[sataGenIdx].gen}: </span>
                    {sataSpeeds[sataGenIdx].note} — بمعدل نقل حتى{' '}
                    <span className="tech-token font-bold">{sataSpeeds[sataGenIdx].speed}</span>.
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-amber-50/90 border border-amber-200 text-[12.5px] text-[#78350F] leading-relaxed">
                  <strong>قاعدة مقارنة IDE مع SATA:</strong> إذا كانت اللوحة الأم تحتوي على <strong>قناتي IDE</strong>، يمكنك ربط <strong>محركين في كل قناة</strong> (4 أقراص إجمالاً)، بينما في <strong>SATA</strong> يُوصل <strong>قرص واحد فقط بكل قناة</strong>.
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ============================================================
            TAB 3: SSD FORM FACTORS, NOTCHES & M.2 SIZES (22110..2230)
           ============================================================ */}
        {activeTab === 'ssd-m2' && (
          <div className="space-y-8 animate-fade-slide">
            {/* Dark Showcase: 4 SSD Form Silhouettes + M.2 Notches & Compatibility */}
            <div className="rounded-2xl bg-[#0D1814] border border-[#243E34] p-5 sm:p-8 text-white space-y-8">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-[#1E352C] pb-5">
                <div>
                  <div className="text-[12px] font-mono text-[#E2B35B]" dir="ltr">
                    2.5&quot; SATA • M.2 NVMe • M.2 SATA • mSATA
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold mt-1">
                    الفرق البصري والهندسي بين أشكال أقراص <span className="tech-token text-[#22D395]">SSD</span>
                  </h3>
                </div>
                <div className="text-[12.5px] text-[#9CB0A7]">
                  انقر على أي شكل لمعاينة عدد الفجوات (<span className="tech-token text-[#E2B35B]">Notches</span>) وقواعد التوافق
                </div>
              </div>

              {/* 4 Interactive SSD Silhouettes */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {SSD_FORMS.map((item) => {
                  const active = selectedForm === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSelectedForm(item.id)}
                      className={`text-right rounded-xl p-4 border transition-all flex flex-col items-center gap-3 ${
                        active
                          ? 'bg-[#152922] border-[#E2B35B] shadow-[0_0_0_1px_rgba(226,179,91,0.4)]'
                          : 'bg-[#101F19] border-[#223C32] hover:border-[#3A6353]'
                      }`}
                    >
                      <div className="h-28 flex items-center justify-center w-full">
                        {item.id === 'sata25' && (
                          <svg viewBox="0 0 90 112" className="h-24 w-auto" aria-hidden="true">
                            <rect x="10" y="6" width="70" height="100" rx="6" fill="#1E293B" stroke={active ? '#E2B35B' : '#475569'} strokeWidth="2" />
                            <rect x="18" y="14" width="54" height="22" rx="2" fill="#0F172A" />
                            <text x="45" y="28" textAnchor="middle" fill="#E2B35B" fontSize="8" fontFamily="JetBrains Mono" fontWeight="700">SSD 2.5&quot;</text>
                            <rect x="20" y="44" width="50" height="3" rx="1" fill="#334155" />
                            <rect x="20" y="52" width="38" height="3" rx="1" fill="#334155" />
                            <rect x="20" y="98" width="22" height="6" fill="#C6923A" />
                            <rect x="46" y="98" width="24" height="6" fill="#C6923A" />
                          </svg>
                        )}

                        {item.id === 'm2nvme' && (
                          <svg viewBox="0 0 60 118" className="h-26 w-auto" aria-hidden="true">
                            <rect x="12" y="6" width="36" height="96" rx="3" fill="#111827" stroke={active ? '#22D395' : '#475569'} strokeWidth="2" />
                            <circle cx="30" cy="6" r="4" fill="#0D1814" />
                            <rect x="17" y="16" width="26" height="22" rx="2" fill="#1F2937" stroke="#374151" />
                            <rect x="17" y="44" width="26" height="32" rx="2" fill="#1F2937" stroke="#374151" />
                            <text x="30" y="62" textAnchor="middle" fill="#E2B35B" fontSize="7" fontFamily="JetBrains Mono" fontWeight="700">NVMe</text>
                            {/* 1 Notch (M-Key) gold pins */}
                            <rect x="15" y="102" width="20" height="8" rx="1" fill="#D4A048" />
                            <rect x="35" y="102" width="4" height="8" fill="#0D1814" />
                            <rect x="39" y="102" width="6" height="8" rx="1" fill="#D4A048" />
                          </svg>
                        )}

                        {item.id === 'm2sata' && (
                          <svg viewBox="0 0 60 118" className="h-26 w-auto" aria-hidden="true">
                            <rect x="12" y="6" width="36" height="96" rx="3" fill="#0F3A2B" stroke={active ? '#E2B35B' : '#2D6A54'} strokeWidth="2" />
                            <circle cx="30" cy="6" r="4" fill="#0D1814" />
                            <rect x="17" y="16" width="26" height="26" rx="2" fill="#0A291E" stroke="#1E5C45" />
                            <rect x="17" y="48" width="26" height="28" rx="2" fill="#0A291E" stroke="#1E5C45" />
                            <text x="30" y="64" textAnchor="middle" fill="#22D395" fontSize="6.5" fontFamily="JetBrains Mono" fontWeight="700">M.2 SATA</text>
                            {/* 2 Notches (B+M Key) */}
                            <rect x="15" y="102" width="5" height="8" rx="1" fill="#D4A048" />
                            <rect x="20" y="102" width="4" height="8" fill="#0D1814" />
                            <rect x="24" y="102" width="11" height="8" rx="1" fill="#D4A048" />
                            <rect x="35" y="102" width="4" height="8" fill="#0D1814" />
                            <rect x="39" y="102" width="6" height="8" rx="1" fill="#D4A048" />
                          </svg>
                        )}

                        {item.id === 'msata' && (
                          <svg viewBox="0 0 80 108" className="h-24 w-auto" aria-hidden="true">
                            <rect x="12" y="8" width="56" height="86" rx="3" fill="#14532D" stroke={active ? '#E2B35B' : '#228B4E'} strokeWidth="2" />
                            <rect x="18" y="16" width="44" height="28" rx="2" fill="#0F3D21" stroke="#228B4E" />
                            <text x="40" y="33" textAnchor="middle" fill="#A7F3D0" fontSize="8" fontFamily="JetBrains Mono" fontWeight="700">mSATA</text>
                            <rect x="18" y="50" width="20" height="22" rx="2" fill="#0F3D21" />
                            <rect x="42" y="50" width="20" height="22" rx="2" fill="#0F3D21" />
                            <rect x="16" y="94" width="14" height="7" rx="1" fill="#D4A048" />
                            <rect x="30" y="94" width="4" height="7" fill="#0D1814" />
                            <rect x="34" y="94" width="30" height="7" rx="1" fill="#D4A048" />
                          </svg>
                        )}
                      </div>

                      <div className="w-full text-center">
                        <div className="font-mono font-bold text-[14px] text-white" dir="ltr">
                          {item.label}
                        </div>
                        <div className="text-[11.5px] text-[#9CB0A7] mt-0.5">{item.subLabel}</div>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Selected SSD Form Detail + M.2 Notches & Compatibility Rule */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
                <div className="lg:col-span-6 rounded-xl bg-[#13241E] border border-[#244035] p-5 flex flex-col justify-between space-y-4">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <span className="font-mono text-[16px] font-bold text-[#E2B35B]" dir="ltr">
                        {activeFormObj.label}
                      </span>
                      <span className="text-[12px] font-mono text-[#22D395] font-semibold" dir="ltr">
                        {activeFormObj.speedNote}
                      </span>
                    </div>
                    <p className="text-[14px] text-[#E2E8F0] leading-[1.85]">{activeFormObj.desc}</p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-3 border-t border-[#223C32] text-[12.5px]">
                    <div className="p-3 rounded-lg bg-[#0D1814] border border-[#1E352C]">
                      <div className="text-[#94A89F] text-[11px] mb-1">ناقل الاتصال المستخدم</div>
                      <div className="font-semibold text-white">{activeFormObj.bus}</div>
                    </div>
                    <div className="p-3 rounded-lg bg-[#0D1814] border border-[#1E352C]">
                      <div className="text-[#94A89F] text-[11px] mb-1">شكل الموصل والفجوات</div>
                      <div className="font-semibold text-[#E2B35B]">{activeFormObj.notches}</div>
                    </div>
                  </div>
                </div>

                {/* M.2 Notches & Golden Compatibility Rule Interactive Card */}
                <div className="lg:col-span-6 rounded-xl bg-[#13241E] border border-[#244035] p-5 space-y-4">
                  <div className="flex items-center gap-2 text-[14.5px] font-bold text-white">
                    <ArrowLeftRight className="w-4 h-4 text-[#22D395]" />
                    <span>قاعدة التوافق والفجوات (M.2 SATA مقابل M.2 NVMe)</span>
                  </div>

                  <ul className="space-y-2 text-[13px] text-[#CBD5E1]">
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#E2B35B] shrink-0 mt-0.5" />
                      <span>
                        واجهة <strong className="text-white tech-token">M.2 SATA</strong> عند الموصلات بها{' '}
                        <strong className="text-[#E2B35B]">فجوتان (2 Notches)</strong>، وهي أعلى سرعة وتكلفة من سرعة SATA العادية.
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#22D395] shrink-0 mt-0.5" />
                      <span>
                        واجهة <strong className="text-white tech-token">M.2 NVMe</strong> تستخدم ناقل{' '}
                        <strong className="text-[#22D395] tech-token">PCIe</strong> وبها عند الموصلات{' '}
                        <strong className="text-[#22D395]">فجوة واحدة فقط (1 Notch)</strong>.
                      </span>
                    </li>
                  </ul>

                  <div className="pt-2 space-y-2.5">
                    <div className="text-[11.5px] font-semibold text-[#94A89F]">
                      اختبر قاعدة التركيب التبادلي:
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => setCompatScenario('sata-in-nvme')}
                        className={`px-3 py-2 rounded-lg text-[12px] font-semibold border text-right transition-all ${
                          compatScenario === 'sata-in-nvme'
                            ? 'bg-[#0F2F23] border-[#22D395] text-white'
                            : 'bg-[#0D1814] border-[#223C32] text-[#9CB0A7] hover:border-[#3A6353]'
                        }`}
                      >
                        تركيب M.2 SATA مكان M.2 NVMe
                      </button>
                      <button
                        type="button"
                        onClick={() => setCompatScenario('nvme-in-sata')}
                        className={`px-3 py-2 rounded-lg text-[12px] font-semibold border text-right transition-all ${
                          compatScenario === 'nvme-in-sata'
                            ? 'bg-[#3A1618] border-[#F87171] text-white'
                            : 'bg-[#0D1814] border-[#223C32] text-[#9CB0A7] hover:border-[#3A6353]'
                        }`}
                      >
                        تركيب M.2 NVMe مكان M.2 SATA
                      </button>
                    </div>

                    {compatScenario === 'sata-in-nvme' ? (
                      <div className="p-3 rounded-lg bg-[#0F2F23] border border-[#1EC48A]/45 flex items-start gap-2.5 text-[12.5px] text-[#A7F3D0]">
                        <CheckCircle2 className="w-4.5 h-4.5 text-[#22D395] shrink-0 mt-0.5" />
                        <div>
                          <strong className="text-white">ممكن ويعمل:</strong>{' '}
                          واجهة <strong>M.2 SATA</strong> (ذات الـ 2 Notches) يمكن توصيلها مكان <strong>M.2 NVMe</strong> (في المنافذ الداعمة للناقلين).
                        </div>
                      </div>
                    ) : (
                      <div className="p-3 rounded-lg bg-[#3A1618]/80 border border-[#F87171]/45 flex items-start gap-2.5 text-[12.5px] text-[#FECACA]">
                        <XCircle className="w-4.5 h-4.5 text-[#F87171] shrink-0 mt-0.5" />
                        <div>
                          <strong className="text-white">غير ممكن (العكس لا يصح):</strong>{' '}
                          واجهة <strong>M.2 NVMe</strong> (ذات Notch واحدة فقط) لا يمكن توصيلها أو تشغيلها مكان M.2 SATA.
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* M.2 SSD Standard Form Factors (22110, 2280, 2260, 2242, 2230) */}
            <div className="rounded-2xl bg-[#F8F9FA] border border-[#E2E6EC] p-5 sm:p-8 space-y-6">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2 text-[12px] font-mono text-[#8C5E14] font-semibold mb-1">
                    <Ruler className="w-4 h-4 text-[#C6923A]" />
                    <span dir="ltr">22110 · 2280 · 2260 · 2242 · 2230</span>
                  </div>
                  <h3 className="text-xl font-bold text-[#0F172A]">
                    المقاسات القياسية لأقراص <span className="tech-token">M.2 SSD</span> وكيفية قراءة أرقامها
                  </h3>
                  <p className="text-[13.5px] text-[#475569] mt-1">
                    أول رقمين (<span className="tech-token font-bold text-[#0F172A]">22</span>) يمثلان <strong>العرض 22mm</strong> دائماً، والأرقام التالية تمثل <strong>الطول بالمليمتر</strong> (30، 42، 60، 80، أو 110mm). انقر على أي مقاس للمقارنة:
                  </p>
                </div>

                <div className="inline-flex items-center gap-2 text-[13px] font-semibold text-[#334155] shrink-0">
                  <Layers className="w-4 h-4 text-[#107C56]" />
                  <span>
                    المقاس الأشهر: <strong className="font-mono text-[#107C56]" dir="ltr">2280</strong>
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                {/* To-Scale Visual Lineup of all 5 M.2 sizes */}
                <div className="lg:col-span-7 rounded-2xl bg-white border border-[#E2E6EC] p-5 overflow-x-auto">
                  <div className="min-w-[460px]">
                    <div className="flex items-start justify-around gap-3 pt-2 pb-1">
                      {M2_SIZES.map((sz) => {
                        const active = selectedM2Size === sz.code;
                        return (
                          <button
                            key={sz.code}
                            type="button"
                            onClick={() => setSelectedM2Size(sz.code)}
                            className="group flex flex-col items-center focus:outline-none"
                          >
                            <span
                              className={`text-[10.5px] font-mono mb-1.5 tabular-nums ${
                                active ? 'text-[#0D1814] font-bold' : 'text-[#64748B]'
                              }`}
                              dir="ltr"
                            >
                              {sz.widthMm}mm
                            </span>

                            <div className="flex items-start gap-1.5">
                              <div
                                className={`relative w-[54px] rounded-t-md rounded-b-sm border-2 transition-all flex flex-col justify-between items-center py-2 ${
                                  active
                                    ? 'bg-[#0D1814] border-[#C6923A] shadow-md -translate-y-0.5'
                                    : 'bg-[#14532D]/90 border-[#1E7A44] opacity-80 group-hover:opacity-100'
                                }`}
                                style={{ height: `${sz.scalePx}px` }}
                              >
                                <div className="w-2.5 h-1.5 rounded-b-full bg-white/90 -mt-2" />
                                <div className="w-8 flex-1 my-1.5 flex flex-col gap-1.5 justify-center">
                                  <div className="h-5 rounded-[2px] bg-black/45 border border-white/15" />
                                  {sz.lengthMm >= 60 && (
                                    <div className="h-7 rounded-[2px] bg-black/45 border border-white/15" />
                                  )}
                                  {sz.lengthMm >= 110 && (
                                    <div className="h-7 rounded-[2px] bg-black/45 border border-white/15" />
                                  )}
                                </div>
                                <div className="w-full px-1 flex items-center justify-between gap-0.5 -mb-2">
                                  <span className="h-2 flex-1 bg-[#E2B35B] rounded-b-[1px]" />
                                  <span className="h-2 w-1 bg-white rounded-b-[1px]" />
                                  <span className="h-2 w-2.5 bg-[#E2B35B] rounded-b-[1px]" />
                                </div>
                              </div>

                              <span
                                className={`text-[10px] font-mono [writing-mode:vertical-rl] tabular-nums ${
                                  active ? 'text-[#8C5E14] font-bold' : 'text-[#94A3B8]'
                                }`}
                                dir="ltr"
                              >
                                {sz.lengthMm}mm
                              </span>
                            </div>

                            <span
                              className={`mt-3 px-2.5 py-1 rounded-lg font-mono text-[12px] font-bold transition-colors tabular-nums ${
                                active
                                  ? 'bg-[#0D1814] text-[#E2B35B]'
                                  : 'bg-[#F1F5F9] text-[#334155] group-hover:bg-[#E2E8F0]'
                              }`}
                              dir="ltr"
                            >
                              {sz.code}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Active M.2 Size Card + Horizontal NVMe Anatomy */}
                <div className="lg:col-span-5 space-y-4">
                  <div className="rounded-2xl bg-white border border-[#E2E6EC] p-5 space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className="px-3 py-1 rounded-lg bg-[#0D1814] text-[#E2B35B] font-mono text-[16px] font-bold tabular-nums"
                        dir="ltr"
                      >
                        M.2 {activeSizeObj.code}
                      </span>
                      <span className="text-[12.5px] font-mono font-semibold text-[#107C56] tabular-nums" dir="ltr">
                        {activeSizeObj.widthMm}mm × {activeSizeObj.lengthMm}mm
                      </span>
                    </div>
                    <h4 className="text-[16px] font-bold text-[#0F172A]">{activeSizeObj.label}</h4>
                    <p className="text-[13.5px] text-[#475569] leading-relaxed">
                      {activeSizeObj.usage}
                    </p>
                    <div className="pt-2 border-t border-[#F1F5F9] flex items-center gap-2 text-[12px] text-[#64748B]">
                      <Cpu className="w-4 h-4 text-[#C6923A] shrink-0" />
                      <span>
                        تحقق دائماً من ثقوب مسامير التثبيت (<span className="tech-token">Standoffs</span>) على اللوحة الأم لدعم هذا الطول.
                      </span>
                    </div>
                  </div>

                  <div className="rounded-2xl bg-[#0D1814] border border-[#243E34] p-4 text-white space-y-2.5">
                    <div className="flex items-center justify-between text-[11px] font-mono text-[#94A89F]" dir="ltr">
                      <span>M.2 NVMe PCIe 4.0</span>
                      <span className="text-[#E2B35B]">M-KEY (1 NOTCH)</span>
                    </div>
                    <svg viewBox="0 0 360 76" className="w-full h-auto" role="img" aria-label="تشريح قرص M.2 NVMe القياسي">
                      <rect x="8" y="10" width="332" height="56" rx="4" fill="#121820" stroke="#334155" strokeWidth="1.5" />
                      <circle cx="8" cy="38" r="5" fill="#0D1814" />
                      <circle cx="8" cy="38" r="6" fill="none" stroke="#E2B35B" strokeWidth="1.2" strokeDasharray="8 6" />
                      <rect x="24" y="16" width="210" height="44" rx="2" fill="#0A0F14" stroke="#1E293B" />
                      <text x="36" y="33" fill="#FFFFFF" fontSize="10" fontFamily="JetBrains Mono" fontWeight="700">V-NAND NVMe M.2 SSD</text>
                      <text x="36" y="49" fill="#EF4444" fontSize="9.5" fontFamily="JetBrains Mono" fontWeight="700">PCIe 4.0 x4</text>
                      <text x="115" y="49" fill="#E2B35B" fontSize="9" fontFamily="JetBrains Mono">2280 · 1TB</text>
                      <rect x="246" y="18" width="44" height="40" rx="2" fill="#1E293B" stroke="#475569" />
                      <text x="268" y="41" textAnchor="middle" fill="#94A3B8" fontSize="7" fontFamily="JetBrains Mono">CTRL</text>
                      <rect x="340" y="14" width="14" height="28" rx="1" fill="#D4A048" />
                      <rect x="340" y="42" width="14" height="6" fill="#0D1814" />
                      <rect x="340" y="48" width="14" height="14" rx="1" fill="#D4A048" />
                    </svg>
                    <div className="flex items-center justify-between text-[11.5px] text-[#9CB0A7]">
                      <span>اليسار: نصف دائرة التثبيت بالمسمار</span>
                      <span className="text-[#E2B35B]">اليمين: موصل M-Key (فجوة واحدة)</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ============================================================
            TAB 4: KEY FACTS SUMMARY & 6-QUESTION STORAGE QUIZ
           ============================================================ */}
        {activeTab === 'facts-quiz' && (
          <div className="space-y-8 animate-fade-slide">
            {/* 6 Key Engineering Facts Grid */}
            <div className="space-y-4">
              <h3 className="text-[17px] font-bold text-[#0F172A]">
                النقاط الهندسية الأساسية لوحدات التخزين والأقراص
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {STORAGE_KEY_FACTS.map((fact, idx) => (
                  <div
                    key={fact.title}
                    className="p-5 rounded-2xl bg-[#F8F9FA] border border-[#E2E6EC] space-y-2"
                  >
                    <div className="text-[12px] font-mono font-bold text-[#107C56] tabular-nums" dir="ltr">
                      0{idx + 1}.
                    </div>
                    <h4 className="text-[15px] font-bold text-[#0F172A]">{fact.title}</h4>
                    <p className="text-[13.5px] text-[#475569] leading-relaxed">{fact.detail}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* 6-Question Quick Check */}
            <div className="space-y-4">
              <div className="p-5 rounded-2xl bg-[#0D1814] border border-[#223E33] text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h3 className="text-[16.5px] font-bold text-white">
                    اختبار الفهم السريع لوحدات التخزين وموصلات M.2 (6 أسئلة)
                  </h3>
                  <p className="text-[13px] text-[#9CB0A7]">
                    اختر الإجابة الصحيحة لكل سؤال للتحقق من استيعاب الفروق بين IDE و SATA و SCSI و M.2.
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <div className="px-4 py-2 rounded-xl bg-[#13241E] border border-[#28463B] text-center">
                    <div className="text-[11px] text-[#9CB0A7]">النتيجة</div>
                    <div className="font-mono font-bold text-[15px] text-[#22D395] tabular-nums" dir="ltr">
                      {correctCount} / {STORAGE_QUIZ_ITEMS.length}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setQuizAnswers({})}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-[12.5px] font-semibold text-white transition-colors"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>إعادة</span>
                  </button>
                </div>
              </div>

              {answeredCount === STORAGE_QUIZ_ITEMS.length && (
                <div
                  className={`p-4 rounded-xl border text-[14px] font-semibold ${
                    correctCount >= 5
                      ? 'bg-emerald-50 border-emerald-300 text-[#065F46]'
                      : 'bg-amber-50 border-amber-300 text-[#78350F]'
                  }`}
                >
                  {correctCount >= 5
                    ? `أحسنت! نتيجتك ${correctCount} من ${STORAGE_QUIZ_ITEMS.length} — استيعاب ممتاز لمفاهيم التخزين.`
                    : `نتيجتك ${correctCount} من ${STORAGE_QUIZ_ITEMS.length} — راجع الشرح المرفق تحت كل سؤال وحاول مجدداً.`}
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {STORAGE_QUIZ_ITEMS.map((item) => {
                  const chosen = quizAnswers[item.id];
                  const isAnswered = chosen !== undefined;
                  return (
                    <div
                      key={item.id}
                      className="p-5 rounded-2xl bg-[#F8F9FA] border border-[#E2E6EC] flex flex-col justify-between space-y-3"
                    >
                      <div className="space-y-3">
                        <h4 className="text-[14.5px] font-bold text-[#0F172A] leading-snug">
                          <span className="font-mono text-[#107C56] ml-1.5 tabular-nums" dir="ltr">
                            {item.id})
                          </span>
                          {item.question}
                        </h4>

                        <div className="space-y-2">
                          {item.options.map((opt, idx) => {
                            const isSelected = chosen === idx;
                            const isCorrect = idx === item.correctIndex;
                            let cls =
                              'bg-white border-[#E2E6EC] text-[#1E293B] hover:border-[#94A3B8]';
                            if (isAnswered) {
                              if (isCorrect) {
                                cls = 'bg-emerald-50 border-emerald-500 text-[#065F46] font-semibold';
                              } else if (isSelected) {
                                cls = 'bg-rose-50 border-rose-400 text-[#881337]';
                              } else {
                                cls = 'bg-white/60 border-[#E2E6EC] text-[#94A3B8]';
                              }
                            }

                            return (
                              <button
                                key={opt}
                                type="button"
                                onClick={() =>
                                  setQuizAnswers((prev) => ({ ...prev, [item.id]: idx }))
                                }
                                className={`w-full px-3.5 py-2.5 rounded-xl border text-right text-[13.5px] flex items-center justify-between gap-2 transition-colors ${cls}`}
                              >
                                <span>{opt}</span>
                                {isAnswered && isCorrect && (
                                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                                )}
                                {isAnswered && isSelected && !isCorrect && (
                                  <XCircle className="w-4 h-4 text-rose-600 shrink-0" />
                                )}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {isAnswered && (
                        <div className="p-3 rounded-xl bg-white border border-[#E2E6EC] text-[12.5px] text-[#334155]">
                          <span className="font-bold text-[#107C56]">التوضيح: </span>
                          {item.explanation}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Original PDF Reference Modal */}
      {pdfOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/65 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="ملف القرص الصلب وواجهات التخزين الأصلي"
          onClick={() => setPdfOpen(false)}
        >
          <div
            className="w-full max-w-5xl h-[85vh] bg-white rounded-2xl border border-[#E2E6EC] shadow-2xl overflow-hidden flex flex-col animate-modal-enter"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-3.5 bg-[#0D1814] text-white flex items-center justify-between">
              <div className="flex items-center gap-2 text-[14px] font-bold">
                <BookOpen className="w-4 h-4 text-[#E2B35B]" />
                <span>المرجع الأصلي المصوّر — القرص الصلب وواجهات التخزين</span>
              </div>
              <button
                type="button"
                onClick={() => setPdfOpen(false)}
                className="p-1.5 rounded-lg text-[#CBD5E1] hover:text-white hover:bg-white/10 transition-colors"
                aria-label="إغلاق النافذة"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <iframe
              src="/assets/aistudio/____________4d2a72b7.pdf"
              title="ملف شرح القرص الصلب وواجهات التخزين"
              className="w-full flex-1 border-0 bg-[#F8F9FA]"
            />
          </div>
        </div>
      )}
    </section>
  );
};
