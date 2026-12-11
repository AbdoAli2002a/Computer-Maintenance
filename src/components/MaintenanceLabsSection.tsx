import React, { useState } from 'react';
import {
  Cpu,
  MemoryStick,
  CircuitBoard,
  HardDrive,
  Network,
  ShieldAlert,
  Wrench,
  ChevronRight,
  ChevronLeft,
  Eye,
  EyeOff,
  CheckCircle2,
  Wind,
  Droplets,
  Cable,
  AlertTriangle,
  Info,
  RotateCcw,
} from 'lucide-react';
import {
  ARCHITECTURE_NODES,
  CPU_Q6600_SPECS,
  CPU_INSTALL_STEPS,
  CPU_SAFETY_NOTES,
  RAM_STICKER_SPECS,
  RAM_INSTALL_STEPS,
  RAM_CRITICAL_RULES,
  EXPANSION_STEPS,
  EXPANSION_NOTES,
  HDD_ANATOMY_PARTS,
  HDD_MOUNT_STEPS,
  PATA_JUMPER_MODES,
  type ArchitectureNode,
} from '../data/maintenanceLabsData';

type LabTabId = 'lab1-arch' | 'lab2-cpu' | 'lab3-ram' | 'lab4-cards' | 'lab5-hdd';

const LAB_TABS: {
  id: LabTabId;
  num: string;
  title: string;
  subtitle: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  {
    id: 'lab1-arch',
    num: '01',
    title: 'الجسر الشمالي والجنوبي',
    subtitle: 'معمارية اللوحة الأم',
    icon: Network,
  },
  {
    id: 'lab2-cpu',
    num: '02',
    title: 'المعالج والتبريد',
    subtitle: 'قراءة المواصفات والتركيب',
    icon: Cpu,
  },
  {
    id: 'lab3-ram',
    num: '03',
    title: 'الذاكرة العشوائية RAM',
    subtitle: 'فك الملصق والتركيب 90°',
    icon: MemoryStick,
  },
  {
    id: 'lab4-cards',
    num: '04',
    title: 'بطاقات التوسعة',
    subtitle: 'الشقوق والتركيب الآمن',
    icon: CircuitBoard,
  },
  {
    id: 'lab5-hdd',
    num: '05',
    title: 'القرص الصلب وتوصيله',
    subtitle: 'التشريح و PATA / SATA',
    icon: HardDrive,
  },
];

export const MaintenanceLabsSection: React.FC = () => {
  const [activeLab, setActiveLab] = useState<LabTabId>('lab1-arch');

  // Lab 1 state
  const [selectedArchId, setSelectedArchId] = useState<string>('northbridge');
  const [showFullArchAnswer, setShowFullArchAnswer] = useState<boolean>(false);

  // Lab 2 state
  const [revealedCpuSpecs, setRevealedCpuSpecs] = useState<Record<string, boolean>>({
    name: true,
    tech: true,
    cache: true,
    fsb: true,
    freq: true,
  });
  const [cpuStepIdx, setCpuStepIdx] = useState<number>(0);

  // Lab 3 state
  const [revealedRamSpecs, setRevealedRamSpecs] = useState<Record<string, boolean>>({
    form: true,
    type: true,
    speed: true,
    voltage: true,
    slot: true,
  });
  const [ramStepIdx, setRamStepIdx] = useState<number>(0);

  // Lab 4 state
  const [expStepIdx, setExpStepIdx] = useState<number>(0);

  // Lab 5 state
  const [selectedHddPart, setSelectedHddPart] = useState<number>(1);
  const [revealAllHddTable, setRevealAllHddTable] = useState<boolean>(true);
  const [selectedJumper, setSelectedJumper] = useState<'MA' | 'SL' | 'CS'>('MA');

  const activeArchNode: ArchitectureNode =
    ARCHITECTURE_NODES.find((n) => n.id === selectedArchId) || ARCHITECTURE_NODES[1];

  const activeCpuStep = CPU_INSTALL_STEPS[cpuStepIdx];
  const activeRamStep = RAM_INSTALL_STEPS[ramStepIdx];
  const activeExpStep = EXPANSION_STEPS[expStepIdx];
  const activeHddPart =
    HDD_ANATOMY_PARTS.find((p) => p.num === selectedHddPart) || HDD_ANATOMY_PARTS[0];
  const activeJumperObj =
    PATA_JUMPER_MODES.find((j) => j.id === selectedJumper) || PATA_JUMPER_MODES[0];

  const allCpuRevealed = CPU_Q6600_SPECS.every((s) => revealedCpuSpecs[s.id]);
  const allRamRevealed = RAM_STICKER_SPECS.every((s) => revealedRamSpecs[s.id]);

  const toggleAllCpuSpecs = () => {
    const next = !allCpuRevealed;
    const map: Record<string, boolean> = {};
    CPU_Q6600_SPECS.forEach((s) => {
      map[s.id] = next;
    });
    setRevealedCpuSpecs(map);
  };

  const toggleAllRamSpecs = () => {
    const next = !allRamRevealed;
    const map: Record<string, boolean> = {};
    RAM_STICKER_SPECS.forEach((s) => {
      map[s.id] = next;
    });
    setRevealedRamSpecs(map);
  };

  return (
    <section
      id="maintenance-labs"
      className="py-16 sm:py-20 bg-[#F8F9FA] border-b border-[#E2E6EC]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Section Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2 text-[12px] font-mono text-[#8C5E14] font-semibold mb-2">
              <span className="inline-block w-5 h-px bg-[#C6923A]" />
              <span dir="ltr">MAINTENANCE LABS // HANDS-ON ASSEMBLY &amp; TROUBLESHOOTING</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0F172A]">
              التدريبات العملية لصيانة الحاسب وتجميع العتاد
            </h2>
            <p className="text-[15px] text-[#475569] mt-2 leading-relaxed">
              دليل معملي تفاعلي يغطي معمارية اللوحة الأم (<span className="tech-token font-semibold text-[#0F172A]">Northbridge / Southbridge</span>)، قراءة ملصقات المعالجات والذاكرة، وخطوات التركيب والفك الآمن للمعالج والذاكرة وبطاقات التوسعة والأقراص الصلبة.
            </p>
          </div>

          <div className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-white border border-[#E2E6EC] text-[12.5px] text-[#334155] shrink-0 shadow-2xs">
            <Wrench className="w-4 h-4 text-[#C6923A]" />
            <span>5 تدريبات عملية متكاملة • نماذج تفاعلية واختبارات ذاتية</span>
          </div>
        </div>

        {/* 5-Lab Selector Bar */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {LAB_TABS.map((tab) => {
            const Icon = tab.icon;
            const active = activeLab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveLab(tab.id)}
                className={`text-right rounded-xl p-3.5 border transition-all flex items-start gap-3 ${
                  active
                    ? 'bg-[#0D1814] border-[#C6923A] text-white shadow-md'
                    : 'bg-white border-[#E2E6EC] text-[#1E293B] hover:border-[#CBD5E1] hover:bg-[#FCFDFE]'
                }`}
              >
                <div
                  className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${
                    active
                      ? 'bg-[#172B23] text-[#E2B35B] border border-[#2D4F41]'
                      : 'bg-[#F1F5F9] text-[#475569]'
                  }`}
                >
                  <Icon className="w-4.5 h-4.5" />
                </div>
                <div className="min-w-0">
                  <div
                    className={`text-[10.5px] font-mono font-bold ${
                      active ? 'text-[#22D395]' : 'text-[#8C5E14]'
                    }`}
                    dir="ltr"
                  >
                    LAB {tab.num}
                  </div>
                  <div className="text-[13.5px] font-bold truncate mt-0.5">{tab.title}</div>
                  <div
                    className={`text-[11.5px] truncate ${
                      active ? 'text-[#9CB0A7]' : 'text-[#64748B]'
                    }`}
                  >
                    {tab.subtitle}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* ===================================================================== */}
        {/* LAB 1: NORTHBRIDGE / SOUTHBRIDGE ARCHITECTURE                         */}
        {/* ===================================================================== */}
        {activeLab === 'lab1-arch' && (
          <div className="space-y-6 animate-fade-slide">
            <div className="rounded-2xl bg-white border border-[#E2E6EC] p-5 sm:p-7 space-y-6">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#E2E6EC] pb-4">
                <div>
                  <span className="inline-block px-2.5 py-0.5 rounded-md bg-[#FEF3C7] text-[#92400E] text-[11.5px] font-bold mb-1.5">
                    التدريب الأول — المخطط التخطيطي للوحة الأم
                  </span>
                  <h3 className="text-xl font-bold text-[#0F172A]">
                    معمارية الجسر الشمالي (<span className="tech-token">Northbridge</span>) والجسر الجنوبي (<span className="tech-token">Southbridge</span>)
                  </h3>
                  <p className="text-[13.5px] text-[#475569] mt-1">
                    انقر على أي مكوّن في المخطط الهندسي لاستعراض طبيعة اتصاله ومهامه داخل المنظومة الكلاسيكية.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setShowFullArchAnswer((prev) => !prev)}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#0D1814] text-white text-[13px] font-semibold hover:bg-[#172B23] transition-colors shrink-0"
                >
                  {showFullArchAnswer ? (
                    <EyeOff className="w-4 h-4 text-[#E2B35B]" />
                  ) : (
                    <Eye className="w-4 h-4 text-[#22D395]" />
                  )}
                  <span>
                    {showFullArchAnswer
                      ? 'إخفاء الشرح الكامل للمخطط'
                      : 'عرض الإجابة النموذجية للتدريب'}
                  </span>
                </button>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                {/* Interactive Block Diagram SVG */}
                <div className="lg:col-span-7 rounded-2xl bg-[#0D1814] border border-[#243E34] p-4 sm:p-5 overflow-x-auto">
                  <div className="flex items-center justify-between text-[11px] font-mono text-[#9CB0A7] mb-3" dir="ltr">
                    <span>SCHEMATIC // CORE 2 DUAL-BRIDGE ARCHITECTURE</span>
                    <span className="text-[#E2B35B]">CLICK ANY BLOCK</span>
                  </div>

                  <svg
                    viewBox="0 0 640 430"
                    className="w-full min-w-[480px] h-auto select-none"
                    role="img"
                    aria-label="المخطط التخطيطي لمعمارية الجسر الشمالي والجسر الجنوبي"
                  >
                    {/* Connection Lines & Bus Labels */}
                    {/* CPU to Northbridge (FSB) */}
                    <line x1="250" y1="68" x2="250" y2="112" stroke="#22D395" strokeWidth="4" />
                    <rect x="260" y="79" width="106" height="20" rx="4" fill="#12271F" stroke="#22D395" strokeWidth="0.8" />
                    <text x="313" y="92" textAnchor="middle" fill="#A7F3D0" fontSize="9.5" fontFamily="JetBrains Mono" fontWeight="700">
                      Front Side Bus (FSB)
                    </text>

                    {/* Northbridge to RAM (Right) */}
                    <line x1="340" y1="145" x2="430" y2="145" stroke="#E2B35B" strokeWidth="3.5" />
                    <line x1="430" y1="120" x2="430" y2="178" stroke="#E2B35B" strokeWidth="2.5" />
                    <line x1="430" y1="120" x2="455" y2="120" stroke="#E2B35B" strokeWidth="2.5" />
                    <line x1="430" y1="178" x2="455" y2="178" stroke="#E2B35B" strokeWidth="2.5" />
                    <text x="385" y="138" textAnchor="middle" fill="#E2B35B" fontSize="8.5" fontFamily="JetBrains Mono">
                      Memory Bus
                    </text>

                    {/* Northbridge to PCIe x16 Graphics (Left) */}
                    <line x1="160" y1="145" x2="115" y2="145" stroke="#60A5FA" strokeWidth="3.5" />
                    <text x="138" y="136" textAnchor="middle" fill="#93C5FD" fontSize="8.5" fontFamily="JetBrains Mono">
                      x16
                    </text>

                    {/* Northbridge to Southbridge (DMI Interface) */}
                    <line x1="250" y1="184" x2="250" y2="236" stroke="#C6923A" strokeWidth="4.5" />
                    <rect x="260" y="198" width="94" height="20" rx="4" fill="#1C1912" stroke="#C6923A" strokeWidth="0.8" />
                    <text x="307" y="211" textAnchor="middle" fill="#FDE68A" fontSize="9.5" fontFamily="JetBrains Mono" fontWeight="700">
                      DMI Interface
                    </text>

                    {/* Southbridge to BIOS (Left) */}
                    <line x1="160" y1="268" x2="118" y2="268" stroke="#94A3B8" strokeWidth="2.5" />

                    {/* Southbridge to SATA / USB (Right) */}
                    <line x1="340" y1="256" x2="455" y2="256" stroke="#34D399" strokeWidth="2.5" />
                    <line x1="340" y1="286" x2="455" y2="286" stroke="#34D399" strokeWidth="2.5" />

                    {/* Southbridge bottom fan-out to Power Mgmt, Clock Gen, PCI Bus */}
                    <line x1="250" y1="306" x2="250" y2="334" stroke="#94A3B8" strokeWidth="2.5" />
                    <line x1="95" y1="334" x2="405" y2="334" stroke="#94A3B8" strokeWidth="2.5" />
                    <line x1="95" y1="334" x2="95" y2="354" stroke="#94A3B8" strokeWidth="2.5" />
                    <line x1="250" y1="334" x2="250" y2="354" stroke="#94A3B8" strokeWidth="2.5" />
                    <line x1="405" y1="334" x2="405" y2="354" stroke="#94A3B8" strokeWidth="2.5" />

                    {/* Interactive Nodes */}
                    {/* 1. CPU */}
                    <g
                      className="cursor-pointer"
                      onClick={() => setSelectedArchId('cpu')}
                    >
                      <rect
                        x="160"
                        y="16"
                        width="180"
                        height="52"
                        rx="8"
                        fill={selectedArchId === 'cpu' ? '#144432' : '#13241E'}
                        stroke={selectedArchId === 'cpu' ? '#22D395' : '#2E5445'}
                        strokeWidth={selectedArchId === 'cpu' ? 2.5 : 1.5}
                      />
                      <text x="250" y="38" textAnchor="middle" fill="#FFFFFF" fontSize="11.5" fontFamily="JetBrains Mono" fontWeight="700">
                        Intel Core 2 Processor
                      </text>
                      <text x="250" y="55" textAnchor="middle" fill="#A7F3D0" fontSize="10" fontFamily="IBM Plex Sans Arabic">
                        المعالج المركزي (CPU)
                      </text>
                    </g>

                    {/* 2. PCIe x16 Graphics */}
                    <g
                      className="cursor-pointer"
                      onClick={() => setSelectedArchId('pcie-gfx')}
                    >
                      <rect
                        x="14"
                        y="114"
                        width="102"
                        height="62"
                        rx="8"
                        fill={selectedArchId === 'pcie-gfx' ? '#172E4E' : '#111E30'}
                        stroke={selectedArchId === 'pcie-gfx' ? '#60A5FA' : '#2D4B73'}
                        strokeWidth={selectedArchId === 'pcie-gfx' ? 2.5 : 1.5}
                      />
                      <text x="65" y="138" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontFamily="JetBrains Mono" fontWeight="700">
                        PCIe x16
                      </text>
                      <text x="65" y="153" textAnchor="middle" fill="#93C5FD" fontSize="9.5" fontFamily="JetBrains Mono">
                        Graphics
                      </text>
                      <text x="65" y="168" textAnchor="middle" fill="#CBD5E1" fontSize="8.5" fontFamily="IBM Plex Sans Arabic">
                        بطاقة العرض
                      </text>
                    </g>

                    {/* 3. Northbridge */}
                    <g
                      className="cursor-pointer"
                      onClick={() => setSelectedArchId('northbridge')}
                    >
                      <rect
                        x="160"
                        y="112"
                        width="180"
                        height="72"
                        rx="10"
                        fill={selectedArchId === 'northbridge' ? '#2A2212' : '#1B1A14'}
                        stroke={selectedArchId === 'northbridge' ? '#E2B35B' : '#735828'}
                        strokeWidth={selectedArchId === 'northbridge' ? 2.8 : 1.6}
                      />
                      <text x="250" y="140" textAnchor="middle" fill="#FDE68A" fontSize="12.5" fontFamily="JetBrains Mono" fontWeight="700">
                        Northbridge Chip
                      </text>
                      <text x="250" y="158" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontFamily="IBM Plex Sans Arabic" fontWeight="700">
                        شريحة الجسر الشمالي
                      </text>
                      <text x="250" y="174" textAnchor="middle" fill="#D4A048" fontSize="8.5" fontFamily="JetBrains Mono">
                        HIGH-SPEED CONTROLLER
                      </text>
                    </g>

                    {/* 4. RAM Channels A & B */}
                    <g
                      className="cursor-pointer"
                      onClick={() => setSelectedArchId('ram')}
                    >
                      <rect
                        x="455"
                        y="98"
                        width="170"
                        height="44"
                        rx="6"
                        fill={selectedArchId === 'ram' ? '#292212' : '#14231D'}
                        stroke={selectedArchId === 'ram' ? '#E2B35B' : '#355A4B'}
                        strokeWidth={selectedArchId === 'ram' ? 2.4 : 1.5}
                      />
                      <text x="540" y="117" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontFamily="JetBrains Mono" fontWeight="700">
                        DDR2 Channel A
                      </text>
                      <text x="540" y="132" textAnchor="middle" fill="#E2B35B" fontSize="9" fontFamily="IBM Plex Sans Arabic">
                        وحدات الذاكرة RAM (فتحتان)
                      </text>

                      <rect
                        x="455"
                        y="156"
                        width="170"
                        height="44"
                        rx="6"
                        fill={selectedArchId === 'ram' ? '#292212' : '#14231D'}
                        stroke={selectedArchId === 'ram' ? '#E2B35B' : '#355A4B'}
                        strokeWidth={selectedArchId === 'ram' ? 2.4 : 1.5}
                      />
                      <text x="540" y="175" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontFamily="JetBrains Mono" fontWeight="700">
                        DDR2 Channel B
                      </text>
                      <text x="540" y="190" textAnchor="middle" fill="#E2B35B" fontSize="9" fontFamily="IBM Plex Sans Arabic">
                        وحدات الذاكرة RAM (فتحتان)
                      </text>
                    </g>

                    {/* 5. BIOS Flash */}
                    <g
                      className="cursor-pointer"
                      onClick={() => setSelectedArchId('bios')}
                    >
                      <rect
                        x="14"
                        y="242"
                        width="104"
                        height="52"
                        rx="7"
                        fill={selectedArchId === 'bios' ? '#1E293B' : '#121A24'}
                        stroke={selectedArchId === 'bios' ? '#94A3B8' : '#334155'}
                        strokeWidth={selectedArchId === 'bios' ? 2.4 : 1.4}
                      />
                      <text x="66" y="264" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontFamily="JetBrains Mono" fontWeight="700">
                        BIOS
                      </text>
                      <text x="66" y="281" textAnchor="middle" fill="#94A3B8" fontSize="8.5" fontFamily="JetBrains Mono">
                        Flash Memory
                      </text>
                    </g>

                    {/* 6. Southbridge */}
                    <g
                      className="cursor-pointer"
                      onClick={() => setSelectedArchId('southbridge')}
                    >
                      <rect
                        x="160"
                        y="236"
                        width="180"
                        height="70"
                        rx="10"
                        fill={selectedArchId === 'southbridge' ? '#113A2C' : '#11221B'}
                        stroke={selectedArchId === 'southbridge' ? '#22D395' : '#2C5947'}
                        strokeWidth={selectedArchId === 'southbridge' ? 2.8 : 1.6}
                      />
                      <text x="250" y="263" textAnchor="middle" fill="#22D395" fontSize="12.5" fontFamily="JetBrains Mono" fontWeight="700">
                        Southbridge Chip
                      </text>
                      <text x="250" y="281" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontFamily="IBM Plex Sans Arabic" fontWeight="700">
                        شريحة الجسر الجنوبي
                      </text>
                      <text x="250" y="297" textAnchor="middle" fill="#86EFAC" fontSize="8.5" fontFamily="JetBrains Mono">
                        I/O &amp; PERIPHERAL HUB
                      </text>
                    </g>

                    {/* 7. SATA & USB */}
                    <g
                      className="cursor-pointer"
                      onClick={() => setSelectedArchId('sata-usb')}
                    >
                      <rect
                        x="455"
                        y="239"
                        width="170"
                        height="30"
                        rx="6"
                        fill={selectedArchId === 'sata-usb' ? '#12382B' : '#11211B'}
                        stroke={selectedArchId === 'sata-usb' ? '#22D395' : '#2C5947'}
                        strokeWidth={selectedArchId === 'sata-usb' ? 2.2 : 1.4}
                      />
                      <text x="540" y="258" textAnchor="middle" fill="#A7F3D0" fontSize="10" fontFamily="JetBrains Mono" fontWeight="700">
                        Serial ATA (SATA) Ports
                      </text>

                      <rect
                        x="455"
                        y="274"
                        width="170"
                        height="30"
                        rx="6"
                        fill={selectedArchId === 'sata-usb' ? '#12382B' : '#11211B'}
                        stroke={selectedArchId === 'sata-usb' ? '#22D395' : '#2C5947'}
                        strokeWidth={selectedArchId === 'sata-usb' ? 2.2 : 1.4}
                      />
                      <text x="540" y="293" textAnchor="middle" fill="#A7F3D0" fontSize="10" fontFamily="JetBrains Mono" fontWeight="700">
                        USB Ports
                      </text>
                    </g>

                    {/* 8. Bottom 3 Blocks: Power Management, Clock Generation, PCI Bus */}
                    <g
                      className="cursor-pointer"
                      onClick={() => setSelectedArchId('power-clock-pci')}
                    >
                      <rect
                        x="28"
                        y="354"
                        width="134"
                        height="48"
                        rx="7"
                        fill={selectedArchId === 'power-clock-pci' ? '#272013' : '#121E19'}
                        stroke={selectedArchId === 'power-clock-pci' ? '#E2B35B' : '#334B41'}
                        strokeWidth={selectedArchId === 'power-clock-pci' ? 2.2 : 1.4}
                      />
                      <text x="95" y="376" textAnchor="middle" fill="#FFFFFF" fontSize="9.5" fontFamily="JetBrains Mono" fontWeight="700">
                        Power Management
                      </text>
                      <text x="95" y="392" textAnchor="middle" fill="#94A3B8" fontSize="8.5" fontFamily="IBM Plex Sans Arabic">
                        إدارة الطاقة
                      </text>

                      <rect
                        x="183"
                        y="354"
                        width="134"
                        height="48"
                        rx="7"
                        fill={selectedArchId === 'power-clock-pci' ? '#272013' : '#121E19'}
                        stroke={selectedArchId === 'power-clock-pci' ? '#E2B35B' : '#334B41'}
                        strokeWidth={selectedArchId === 'power-clock-pci' ? 2.2 : 1.4}
                      />
                      <text x="250" y="376" textAnchor="middle" fill="#FFFFFF" fontSize="9.5" fontFamily="JetBrains Mono" fontWeight="700">
                        Clock Generation
                      </text>
                      <text x="250" y="392" textAnchor="middle" fill="#94A3B8" fontSize="8.5" fontFamily="IBM Plex Sans Arabic">
                        توليد نبضات التوقيت
                      </text>

                      <rect
                        x="338"
                        y="354"
                        width="134"
                        height="48"
                        rx="7"
                        fill={selectedArchId === 'power-clock-pci' ? '#272013' : '#121E19'}
                        stroke={selectedArchId === 'power-clock-pci' ? '#E2B35B' : '#334B41'}
                        strokeWidth={selectedArchId === 'power-clock-pci' ? 2.2 : 1.4}
                      />
                      <text x="405" y="376" textAnchor="middle" fill="#FFFFFF" fontSize="9.5" fontFamily="JetBrains Mono" fontWeight="700">
                        PCI Bus
                      </text>
                      <text x="405" y="392" textAnchor="middle" fill="#94A3B8" fontSize="8.5" fontFamily="IBM Plex Sans Arabic">
                        ناقل التوسعة القياسي
                      </text>
                    </g>
                  </svg>
                </div>

                {/* Live Node Inspector + Full Explanation */}
                <div className="lg:col-span-5 space-y-4">
                  <div className="rounded-2xl bg-[#F8F9FA] border border-[#E2E6EC] p-5 space-y-3.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="px-2.5 py-1 rounded-md bg-[#0D1814] text-[#E2B35B] font-mono text-[11px]" dir="ltr">
                        {activeArchNode.titleEn}
                      </span>
                      <span className="text-[11.5px] font-mono text-[#107C56] font-semibold" dir="ltr">
                        {activeArchNode.busName}
                      </span>
                    </div>

                    <h4 className="text-[18px] font-bold text-[#0F172A]">
                      {activeArchNode.titleAr}
                    </h4>

                    <p className="text-[13.5px] text-[#334155] leading-relaxed">
                      {activeArchNode.roleAr}
                    </p>

                    <div className="p-3.5 rounded-xl bg-white border border-[#E2E6EC] text-[13px] text-[#1E293B] leading-relaxed">
                      <div className="text-[11px] font-bold text-[#8C5E14] mb-1">
                        طبيعة الارتباط في المخطط:
                      </div>
                      {activeArchNode.connectionDetail}
                    </div>
                  </div>

                  {/* Quick Node Chips */}
                  <div className="flex flex-wrap gap-1.5">
                    {ARCHITECTURE_NODES.map((node) => (
                      <button
                        key={node.id}
                        type="button"
                        onClick={() => setSelectedArchId(node.id)}
                        className={`px-2.5 py-1.5 rounded-lg text-[12px] font-medium border transition-colors ${
                          selectedArchId === node.id
                            ? 'bg-[#0D1814] text-[#E2B35B] border-[#0D1814]'
                            : 'bg-white text-[#475569] border-[#E2E6EC] hover:border-[#CBD5E1]'
                        }`}
                      >
                        {node.titleAr}
                      </button>
                    ))}
                  </div>

                  {/* Modern Evolution Note */}
                  <div className="rounded-xl bg-[#ECFDF5]/70 border border-[#A7E3CA] p-4 text-[12.5px] text-[#064E3B] leading-relaxed flex items-start gap-2.5">
                    <Info className="w-4.5 h-4.5 text-[#107C56] shrink-0 mt-0.5" />
                    <div>
                      <strong>التطور في اللوحات الحديثة:</strong>{' '}
                      اندمجت وظائف الجسر الشمالي (متحكم الذاكرة وخطوط <span className="tech-token">PCIe</span>) داخل المعالج الحديث نفسه لرفع السرعة، بينما تحوّل الجسر الجنوبي إلى شريحة الطقم الواحدة (<span className="tech-token">PCH / Chipset</span>).
                    </div>
                  </div>
                </div>
              </div>

              {/* Full Model Answer Expandable Block */}
              {showFullArchAnswer && (
                <div className="rounded-2xl bg-[#0D1814] text-white border border-[#28463B] p-5 sm:p-6 space-y-3 animate-fade-slide">
                  <div className="text-[12px] font-mono text-[#22D395]" dir="ltr">
                    LAB 01 SOLUTION // COMPLETE DIAGRAM EXPLANATION
                  </div>
                  <h4 className="text-[16px] font-bold text-[#E2B35B]">
                    الشرح التفصيلي لعلاقات المخطط التخطيطي للوحة الأم:
                  </h4>
                  <ol className="space-y-2 text-[13.5px] text-[#E2E8F0] leading-relaxed list-decimal list-inside">
                    <li>
                      يرتبط <strong>المعالج المركزي</strong> (<span className="tech-token">Intel Core 2 Processor</span>) مباشرة مع <strong>شريحة الجسر الشمالي</strong> (<span className="tech-token">Northbridge</span>) عبر الناقل الأمامي فائق السرعة (<span className="tech-token">FSB</span>).
                    </li>
                    <li>
                      يتولى <strong>الجسر الشمالي</strong> إدارة المكونات الأسرع في الحاسب: يربط قناتي الذاكرة العشوائية (<span className="tech-token">DDR2 Channel A &amp; B</span> — فتحتين لكل قناة) ومنفذ بطاقة الرسوميات (<span className="tech-token">PCI Express x16</span>).
                    </li>
                    <li>
                      يتصل الجسر الشمالي بـ <strong>الجسر الجنوبي</strong> (<span className="tech-token">Southbridge</span>) عبر واجهة <span className="tech-token">DMI Interface</span> عالية الاعتمادية.
                    </li>
                    <li>
                      يتولى <strong>الجسر الجنوبي</strong> إدارة وحدات الإدخال والإخراج والتخزين ومكونات التحكم: ذاكرة <span className="tech-token">BIOS Flash</span>، منافذ <span className="tech-token">Serial ATA</span> و<span className="tech-token">USB</span>، إدارة الطاقة (<span className="tech-token">Power Management</span>)، مولد التوقيت (<span className="tech-token">Clock Generation</span>)، وناقل التوسعة <span className="tech-token">PCI Bus</span>.
                    </li>
                  </ol>
                </div>
              )}
            </div>
          </div>
        )}

        {/* ===================================================================== */}
        {/* LAB 2: CPU MARKINGS, PRELIMINARY PREP, PGA vs LGA, 8 STEPS, COOLING   */}
        {/* ===================================================================== */}
        {activeLab === 'lab2-cpu' && (
          <div className="space-y-6 animate-fade-slide">
            {/* Part A: Q6600 Surface Marking Decoder Exercise */}
            <div className="rounded-2xl bg-white border border-[#E2E6EC] p-5 sm:p-7 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#E2E6EC] pb-4">
                <div>
                  <span className="inline-block px-2.5 py-0.5 rounded-md bg-[#FEF3C7] text-[#92400E] text-[11.5px] font-bold mb-1.5">
                    التدريب الثاني — قراءة مواصفات المعالج
                  </span>
                  <h3 className="text-xl font-bold text-[#0F172A]">
                    استخراج البيانات التقنية من سطح المعالج (<span className="tech-token">Intel Q6600</span>)
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={toggleAllCpuSpecs}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#0D1814] text-white text-[12.5px] font-semibold hover:bg-[#172B23] transition-colors shrink-0"
                >
                  {allCpuRevealed ? (
                    <EyeOff className="w-4 h-4 text-[#E2B35B]" />
                  ) : (
                    <Eye className="w-4 h-4 text-[#22D395]" />
                  )}
                  <span>
                    {allCpuRevealed ? 'إخفاء الحلول للاختبار الذاتي' : 'كشف جميع الحلول'}
                  </span>
                </button>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                {/* Realistic Vector IHS of Intel Core 2 Quad Q6600 */}
                <div className="lg:col-span-5 flex flex-col items-center">
                  <div className="w-full max-w-[300px] rounded-2xl bg-[#101D18] p-5 border border-[#294A3D] shadow-md flex flex-col items-center">
                    <div className="w-56 h-56 rounded-xl bg-gradient-to-br from-[#2B6E4B] to-[#17462E] border-2 border-[#39895F] p-3 flex items-center justify-center relative shadow-inner">
                      {/* Green PCB notches */}
                      <div className="absolute -left-0.5 top-14 w-2 h-4 bg-[#101D18] rounded-r" />
                      <div className="absolute -right-0.5 top-14 w-2 h-4 bg-[#101D18] rounded-l" />
                      {/* Gold alignment triangle bottom-left */}
                      <svg viewBox="0 0 12 12" className="w-3.5 h-3.5 absolute bottom-2 left-2">
                        <polygon points="0,12 12,12 0,0" fill="#E2B35B" />
                      </svg>
                      {/* Metallic IHS */}
                      <div className="w-44 h-44 rounded-lg bg-gradient-to-br from-[#CBD5E1] via-[#E2E8F0] to-[#94A3B8] border border-[#64748B] shadow-md flex flex-col items-center justify-center px-3 text-center font-mono text-[#1E293B] select-text">
                        <div className="text-[11px] font-bold tracking-wide" dir="ltr">
                          INTEL ®© &apos;05 Q6600
                        </div>
                        <div className="text-[11px] font-bold mt-1" dir="ltr">
                          INTEL® CORE™2 QUAD
                        </div>
                        <div className="text-[10.5px] font-semibold mt-1 text-[#334155]" dir="ltr">
                          SLACR MALAY
                        </div>
                        <div className="text-[10px] font-bold mt-1.5 px-1.5 py-0.5 rounded bg-[#0F172A]/10 text-[#0F172A]" dir="ltr">
                          2.40GHZ/8M/1066/05A
                        </div>
                        <div className="text-[8.5px] text-[#475569] mt-2" dir="ltr">
                          L723A982 • e4
                        </div>
                      </div>
                    </div>
                    <div className="mt-3 text-[11.5px] font-mono text-[#9CB0A7]" dir="ltr">
                      LGA775 IHS LASER MARKING
                    </div>
                  </div>
                </div>

                {/* 5-Row Interactive Table */}
                <div className="lg:col-span-7 overflow-hidden rounded-xl border border-[#E2E6EC]">
                  <table className="w-full text-right border-collapse">
                    <thead>
                      <tr className="bg-[#0D1814] text-white text-[12.5px]">
                        <th className="py-3 px-4 font-bold w-1/3">المطلوب</th>
                        <th className="py-3 px-4 font-bold">المواصفة المستخلصة (انقر للكشف/الإخفاء)</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E2E6EC] text-[13.5px]">
                      {CPU_Q6600_SPECS.map((row) => {
                        const shown = Boolean(revealedCpuSpecs[row.id]);
                        return (
                          <tr
                            key={row.id}
                            onClick={() =>
                              setRevealedCpuSpecs((prev) => ({
                                ...prev,
                                [row.id]: !prev[row.id],
                              }))
                            }
                            className="cursor-pointer hover:bg-[#F8FAFC] transition-colors"
                          >
                            <td className="py-3.5 px-4 font-bold text-[#0F172A] bg-[#F8F9FA]">
                              <div>{row.labelAr}</div>
                              <div className="text-[11px] font-mono text-[#8C5E14] mt-0.5" dir="ltr">
                                {row.highlightToken}
                              </div>
                            </td>
                            <td className="py-3.5 px-4">
                              {shown ? (
                                <div>
                                  <div className="font-bold text-[#107C56]">{row.answer}</div>
                                  <div className="text-[11.5px] text-[#64748B] mt-0.5">{row.hint}</div>
                                </div>
                              ) : (
                                <span className="inline-flex items-center gap-1.5 text-[12.5px] text-[#64748B] bg-[#F1F5F9] px-3 py-1 rounded-lg">
                                  <Eye className="w-3.5 h-3.5" />
                                  انقر لإظهار الإجابة
                                </span>
                              )}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            {/* Part B: Preliminary Steps & PGA vs LGA Alignment Guides */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Preliminary 3 Steps */}
              <div className="lg:col-span-4 rounded-2xl bg-white border border-[#E2E6EC] p-5 space-y-4">
                <div className="text-[14px] font-bold text-[#0F172A] flex items-center gap-2">
                  <Wrench className="w-4 h-4 text-[#C6923A]" />
                  <span>الخطوات التمهيدية قبل تركيب المعالج</span>
                </div>
                <ol className="space-y-3 text-[13px] text-[#334155]">
                  <li className="p-3 rounded-xl bg-[#F8F9FA] border border-[#E2E6EC]">
                    <strong className="text-[#0F172A] block mb-0.5">1. تجهيز الأدوات والكتيبات:</strong>
                    إعداد كتيب اللوحة الأم والمعالج وفرش/سوار الحماية من الكهرباء الساكنة (<span className="tech-token">Anti-Static</span>).
                  </li>
                  <li className="p-3 rounded-xl bg-[#F8F9FA] border border-[#E2E6EC]">
                    <strong className="text-[#0F172A] block mb-0.5">2. تحديد التوافقية:</strong>
                    التأكد من توافق المعالج مع مقبس اللوحة الأم (<span className="tech-token">Socket</span>) عبر دليل الشركة المصنّعة.
                  </li>
                  <li className="p-3 rounded-xl bg-[#F8F9FA] border border-[#E2E6EC]">
                    <strong className="text-[#0F172A] block mb-0.5">3. تحديد دليل التركيب (Alignment):</strong>
                    فحص علامات التوجيه (المثلث الذهبي، الفجوات، أو السن المفقود)؛ وتنفيذ التركيب على مرحلتين: <strong>المعالج أولاً ثم التبريد</strong>.
                  </li>
                </ol>
              </div>

              {/* PGA vs LGA Visual Comparison */}
              <div className="lg:col-span-8 rounded-2xl bg-[#0D1814] border border-[#243E34] p-5 text-white space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#1E352C] pb-3">
                  <h4 className="text-[16px] font-bold">
                    دليل التركيب والاتجاه: <span className="text-[#E2B35B]">PGA الكلاسيكية</span> مقابل{' '}
                    <span className="text-[#22D395]">LGA الحديثة</span>
                  </h4>
                  <span className="text-[11px] font-mono text-[#9CB0A7]" dir="ltr">
                    PIN-1 RULE // ALIGNMENT GUIDE
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* PGA Card */}
                  <div className="rounded-xl bg-[#13241E] border border-[#244035] p-4 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-[#E2B35B] text-[14px]">معالجات PGA (إبر سفلية)</span>
                      <span className="text-[10.5px] font-mono px-2 py-0.5 rounded bg-[#0D1814] text-[#E2B35B]" dir="ltr">
                        Pin-1 Rule
                      </span>
                    </div>
                    <svg viewBox="0 0 220 96" className="w-full h-24 bg-[#0B1410] rounded-lg border border-[#1E352C]">
                      {/* CPU body */}
                      <rect x="20" y="14" width="68" height="68" rx="4" fill="#1E3A2F" stroke="#4D7C6A" strokeWidth="1.5" />
                      {/* Chamfer corner + gold arrow */}
                      <polygon points="20,14 32,14 20,26" fill="#E2B35B" />
                      <circle cx="54" cy="48" r="14" fill="#94A3B8" stroke="#64748B" />
                      <text x="54" y="51" textAnchor="middle" fill="#0F172A" fontSize="7" fontFamily="JetBrains Mono" fontWeight="700">PGA</text>
                      {/* Pin grid right side with missing Pin-1 */}
                      <rect x="120" y="14" width="72" height="68" rx="4" fill="#0D1814" stroke="#E2B35B" strokeWidth="1.2" />
                      {[0, 1, 2, 3, 4].map((r) =>
                        [0, 1, 2, 3, 4].map((c) => {
                          if (r === 0 && c === 0) return null; // Missing Pin-1
                          return (
                            <circle
                              key={`${r}-${c}`}
                              cx={132 + c * 12}
                              cy={26 + r * 11}
                              r="2.2"
                              fill="#E2B35B"
                            />
                          );
                        })
                      )}
                      <circle cx="132" cy="26" r="4" fill="none" stroke="#EF4444" strokeWidth="1.2" />
                      <text x="196" y="24" fill="#FCA5A5" fontSize="7.5" fontFamily="JetBrains Mono">Pin-1</text>
                    </svg>
                    <p className="text-[12.5px] text-[#CBD5E1] leading-relaxed">
                      تعتمد على <strong>شطف/ثقب</strong> في ركن الغطاء العلوي، و<strong>سهم ذهبي</strong>، و<strong>سن مفقود (Pin-1)</strong> في ركن الإبر السفلية يطابق علامة القاعدة (قاعدة السن رقم 1).
                    </p>
                  </div>

                  {/* LGA Card */}
                  <div className="rounded-xl bg-[#13241E] border border-[#244035] p-4 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-[#22D395] text-[14px]">معالجات LGA (نقاط تلامس)</span>
                      <span className="text-[10.5px] font-mono px-2 py-0.5 rounded bg-[#0D1814] text-[#22D395]" dir="ltr">
                        2 Notches + Triangle
                      </span>
                    </div>
                    <svg viewBox="0 0 220 96" className="w-full h-24 bg-[#0B1410] rounded-lg border border-[#1E352C]">
                      {/* LGA CPU with 2 notches */}
                      <rect x="24" y="14" width="68" height="68" rx="4" fill="#1E3A2F" stroke="#22D395" strokeWidth="1.5" />
                      {/* Notches on sides */}
                      <circle cx="24" cy="36" r="4" fill="#0B1410" />
                      <circle cx="92" cy="36" r="4" fill="#0B1410" />
                      {/* Gold triangle */}
                      <polygon points="24,82 36,82 24,70" fill="#E2B35B" />
                      <rect x="38" y="26" width="40" height="44" rx="3" fill="#CBD5E1" />
                      <text x="58" y="51" textAnchor="middle" fill="#0F172A" fontSize="7" fontFamily="JetBrains Mono" fontWeight="700">LGA</text>

                      {/* Socket Keys */}
                      <rect x="122" y="14" width="72" height="68" rx="4" fill="#17202A" stroke="#64748B" strokeWidth="1.5" />
                      <rect x="122" y="33" width="6" height="6" rx="1" fill="#22D395" />
                      <rect x="188" y="33" width="6" height="6" rx="1" fill="#22D395" />
                      <rect x="134" y="24" width="48" height="48" rx="2" fill="#0F172A" stroke="#334155" />
                      <polygon points="122,82 132,82 122,72" fill="#E2B35B" />
                      <text x="158" y="51" textAnchor="middle" fill="#94A3B8" fontSize="6.5" fontFamily="JetBrains Mono">SOCKET KEYS</text>
                    </svg>
                    <p className="text-[12.5px] text-[#CBD5E1] leading-relaxed">
                      تستخدم <strong>فجوتين جانبيتين (Notches)</strong> تقابلان بروزين في القاعدة مع <strong>المثلث الذهبي</strong> (ملاحظة: بعض معالجات AMD الحديثة تعتمد دليلاً قديماً أو فجوتين لكل جانب).
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Part C: Interactive 8-Step Physical CPU Installation Stepper */}
            <div className="rounded-2xl bg-white border border-[#E2E6EC] p-5 sm:p-7 space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#E2E6EC] pb-4">
                <div>
                  <h4 className="text-lg font-bold text-[#0F172A]">
                    خطوات التركيب الفعلي لمعالج <span className="tech-token">Intel LGA</span> (8 خطوات مرقمة)
                  </h4>
                  <p className="text-[13px] text-[#64748B] mt-0.5">
                    تنقّل بين الخطوات التفاعلية لمشاهدة آلية التعامل مع الذراع المعدني والغطاء الواقي والمعالج. (وللفك تُعكس الخطوات).
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={cpuStepIdx === 0}
                    onClick={() => setCpuStepIdx((i) => Math.max(0, i - 1))}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-[#E2E6EC] text-[12.5px] font-semibold text-[#334155] disabled:opacity-40 hover:bg-[#F8F9FA]"
                  >
                    <ChevronRight className="w-4 h-4" />
                    <span>السابق</span>
                  </button>
                  <span className="px-3 py-1 rounded-lg bg-[#0D1814] text-[#E2B35B] font-mono text-[12px] font-bold" dir="ltr">
                    {cpuStepIdx + 1} / {CPU_INSTALL_STEPS.length}
                  </span>
                  <button
                    type="button"
                    disabled={cpuStepIdx === CPU_INSTALL_STEPS.length - 1}
                    onClick={() =>
                      setCpuStepIdx((i) => Math.min(CPU_INSTALL_STEPS.length - 1, i + 1))
                    }
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#107C56] text-white text-[12.5px] font-semibold disabled:opacity-40 hover:bg-[#0D6748]"
                  >
                    <span>التالي</span>
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* 8 Step Number Pills */}
              <div className="grid grid-cols-4 sm:grid-cols-8 gap-2">
                {CPU_INSTALL_STEPS.map((st, idx) => (
                  <button
                    key={st.step}
                    type="button"
                    onClick={() => setCpuStepIdx(idx)}
                    className={`py-2 px-2 rounded-lg font-mono text-[12px] font-bold border transition-all ${
                      idx === cpuStepIdx
                        ? 'bg-[#0D1814] text-[#E2B35B] border-[#C6923A]'
                        : idx < cpuStepIdx
                          ? 'bg-[#ECFDF5] text-[#065F46] border-[#A7E3CA]'
                          : 'bg-[#F8F9FA] text-[#64748B] border-[#E2E6EC] hover:border-[#CBD5E1]'
                    }`}
                  >
                    خطوة {st.step}
                  </button>
                ))}
              </div>

              {/* Active Step Card + Dynamic SVG Illustration */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
                <div className="lg:col-span-5 rounded-xl bg-[#0D1814] border border-[#243E34] p-5 flex flex-col items-center justify-center min-h-[210px]">
                  <CpuStepVisual step={activeCpuStep.step} />
                </div>

                <div className="lg:col-span-7 space-y-3">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FEF3C7] text-[#92400E] text-[12px] font-bold">
                    <span>الخطوة {activeCpuStep.step} من 8</span>
                  </div>
                  <h5 className="text-xl font-bold text-[#0F172A]">{activeCpuStep.title}</h5>
                  <p className="text-[14.5px] text-[#334155] leading-[1.85]">
                    {activeCpuStep.detail}
                  </p>
                  {activeCpuStep.caution && (
                    <div className="p-3.5 rounded-xl bg-[#FEF2F2] border border-[#FECACA] flex items-start gap-2.5 text-[13px] text-[#991B1B]">
                      <AlertTriangle className="w-4.5 h-4.5 text-[#DC2626] shrink-0 mt-0.5" />
                      <span>
                        <strong>تنبيه هندسي:</strong> {activeCpuStep.caution}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Part D: 5 Safety Notes + Cooling System Comparison */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* 5 Safety Rules */}
              <div className="lg:col-span-5 rounded-2xl bg-[#FFFBEB] border border-[#FDE68A] p-5 space-y-3.5">
                <div className="flex items-center gap-2 text-[15px] font-bold text-[#92400E]">
                  <ShieldAlert className="w-5 h-5 text-[#D97706]" />
                  <span>5 ملاحظات أمان حرجة عند تركيب المعالج</span>
                </div>
                <ul className="space-y-2.5 text-[13px] text-[#78350F]">
                  {CPU_SAFETY_NOTES.map((note, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="w-5 h-5 rounded-full bg-[#F59E0B] text-white text-[11px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                        {idx + 1}
                      </span>
                      <span className="leading-relaxed">{note}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Cooling Comparison */}
              <div className="lg:col-span-7 rounded-2xl bg-white border border-[#E2E6EC] p-5 space-y-4">
                <div>
                  <h4 className="text-[16px] font-bold text-[#0F172A]">
                    المرحلة الثانية: نظام تبريد المعالج (<span className="tech-token">Cooling System</span>)
                  </h4>
                  <p className="text-[13px] text-[#475569] mt-1 leading-relaxed">
                    يعالج نظام التبريد الحرارة العالية الناتجة عن المعالج لمنع ارتفاع حرارته أو تلفه أو إعادة تشغيل الجهاز تلقائياً.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="rounded-xl bg-[#F8F9FA] border border-[#E2E6EC] p-4 space-y-2">
                    <div className="flex items-center gap-2 text-[#0F172A] font-bold text-[14px]">
                      <Wind className="w-4.5 h-4.5 text-[#107C56]" />
                      <span>1. التبريد الهوائي (العادي)</span>
                    </div>
                    <p className="text-[12.5px] text-[#475569] leading-relaxed">
                      يتكون من <strong>مشتت معدني (<span className="tech-token">Heatsink</span>)</strong> مع <strong>مروحة (<span className="tech-token">Fan</span>)</strong>، وتُوضع بينه وبين سطح المعالج مادة موصلة للحرارة مثل وسادة حرارية (<span className="tech-token">Thermal Pad</span>) أو معجون حراري (<span className="tech-token">Thermal Grease</span>)، ويُثبت بمسامير أو مشابك بلاستيكية.
                    </p>
                  </div>

                  <div className="rounded-xl bg-[#0D1814] border border-[#243E34] p-4 text-white space-y-2">
                    <div className="flex items-center gap-2 text-[#22D395] font-bold text-[14px]">
                      <Droplets className="w-4.5 h-4.5 text-[#22D395]" />
                      <span>2. التبريد السائل (Liquid Cooling)</span>
                    </div>
                    <p className="text-[12.5px] text-[#CBD5E1] leading-relaxed">
                      يستخدم <strong>وحدة تبريد معدنية (Water Block)</strong> مثبتة فوق المعالج يمر بها سائل تبريد يُضخ عبر أنابيب إلى وحدة تبريد/مبادل حراري (<span className="tech-token">Radiator</span>) داخل أو خارج صندوق الحاسب لتبديد الحرارة بكفاءة أعلى.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ===================================================================== */}
        {/* LAB 3: RAM SPEC DECODER, PRELIMINARY CHECKS, 90° INSTALL & RULES      */}
        {/* ===================================================================== */}
        {activeLab === 'lab3-ram' && (
          <div className="space-y-6 animate-fade-slide">
            {/* Part A: G.SKILL Ripjaws RAM Sticker Decoder */}
            <div className="rounded-2xl bg-white border border-[#E2E6EC] p-5 sm:p-7 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#E2E6EC] pb-4">
                <div>
                  <span className="inline-block px-2.5 py-0.5 rounded-md bg-[#ECFDF5] text-[#065F46] text-[11.5px] font-bold mb-1.5">
                    التدريب الثالث — استخراج مواصفات ملصق الذاكرة
                  </span>
                  <h3 className="text-xl font-bold text-[#0F172A]">
                    فك شيفرة ملصق الذاكرة العشوائية (<span className="tech-token">DDR3-1600 CL9</span>)
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={toggleAllRamSpecs}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#0D1814] text-white text-[12.5px] font-semibold hover:bg-[#172B23] transition-colors shrink-0"
                >
                  {allRamRevealed ? (
                    <EyeOff className="w-4 h-4 text-[#E2B35B]" />
                  ) : (
                    <Eye className="w-4 h-4 text-[#22D395]" />
                  )}
                  <span>
                    {allRamRevealed ? 'إخفاء الحلول للاختبار الذاتي' : 'كشف جميع الحلول'}
                  </span>
                </button>
              </div>

              {/* Realistic Vector RAM Module with Sticker */}
              <div className="rounded-2xl bg-[#0D1814] border border-[#243E34] p-5 flex flex-col items-center space-y-4">
                <div className="w-full max-w-2xl rounded-xl bg-[#7F1D1D] border-2 border-[#B91C1C] p-3 shadow-lg relative">
                  {/* Heatsink fins silhouette top */}
                  <div className="flex items-center justify-between gap-1 mb-2 px-2">
                    <span className="text-[10px] font-mono text-[#FCA5A5] font-bold" dir="ltr">
                      RIPJAWS HEATSPREADER
                    </span>
                    <span className="text-[10px] font-mono text-[#E2B35B]" dir="ltr">
                      240-PIN DIMM
                    </span>
                  </div>
                  {/* White Specification Sticker */}
                  <div className="bg-white text-[#0F172A] rounded-lg border border-[#CBD5E1] p-3.5 sm:p-4 font-mono text-center shadow-inner">
                    <div className="text-[13px] sm:text-[15px] font-bold tracking-wide" dir="ltr">
                      F3-12800CL9D-8GBRL
                    </div>
                    <div className="text-[12px] sm:text-[13.5px] font-bold text-[#B91C1C] mt-1" dir="ltr">
                      DDR3-1600 PC3-12800 4GBx2
                    </div>
                    <div className="text-[11px] sm:text-[12px] font-semibold text-[#334155] mt-1" dir="ltr">
                      Intel XMP Ready • CL9-9-9-24 • 1.5v
                    </div>
                  </div>
                  {/* Bottom gold pins & single notch */}
                  <div className="mt-3 flex items-center gap-1.5 px-2">
                    <div className="h-2.5 flex-1 bg-[#E2B35B] rounded-b-xs" />
                    <div className="h-2.5 w-3 bg-[#0D1814] rounded-xs" title="فجوة التوافق (Notch)" />
                    <div className="h-2.5 flex-1 bg-[#E2B35B] rounded-b-xs" />
                  </div>
                </div>
                <div className="text-[12px] text-[#9CB0A7]">
                  لاحظ وجود فجوة التوافق الواحدة في شريط الموصلات الذهبية السفلي (مؤشر شقوق DIMM).
                </div>
              </div>

              {/* 5-Row RAM Spec Table */}
              <div className="overflow-hidden rounded-xl border border-[#E2E6EC]">
                <table className="w-full text-right border-collapse">
                  <thead>
                    <tr className="bg-[#0D1814] text-white text-[12.5px]">
                      <th className="py-3 px-4 font-bold w-1/3">الصفة المطلوبة</th>
                      <th className="py-3 px-4 font-bold">التحليل الصحيح (انقر للكشف/الإخفاء)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E2E6EC] text-[13.5px]">
                    {RAM_STICKER_SPECS.map((row) => {
                      const shown = Boolean(revealedRamSpecs[row.id]);
                      return (
                        <tr
                          key={row.id}
                          onClick={() =>
                            setRevealedRamSpecs((prev) => ({
                              ...prev,
                              [row.id]: !prev[row.id],
                            }))
                          }
                          className="cursor-pointer hover:bg-[#F8FAFC] transition-colors"
                        >
                          <td className="py-3.5 px-4 font-bold text-[#0F172A] bg-[#F8F9FA]">
                            <div>{row.labelAr}</div>
                            <div className="text-[11px] font-mono text-[#107C56] mt-0.5" dir="ltr">
                              {row.highlightToken}
                            </div>
                          </td>
                          <td className="py-3.5 px-4">
                            {shown ? (
                              <div>
                                <div className="font-bold text-[#0F172A]">{row.answer}</div>
                                <div className="text-[11.5px] text-[#64748B] mt-0.5">{row.hint}</div>
                              </div>
                            ) : (
                              <span className="inline-flex items-center gap-1.5 text-[12.5px] text-[#64748B] bg-[#F1F5F9] px-3 py-1 rounded-lg">
                                <Eye className="w-3.5 h-3.5" />
                                انقر لإظهار الإجابة
                              </span>
                            )}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Part B: Preliminary Checks & Slot Naming + 6-Step 90° Installation */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Preliminary & Slot Naming */}
              <div className="lg:col-span-5 rounded-2xl bg-white border border-[#E2E6EC] p-5 space-y-4">
                <h4 className="text-[16px] font-bold text-[#0F172A]">
                  الخطوات التمهيدية وتسمية فتحات الذاكرة
                </h4>
                <ul className="space-y-2.5 text-[13px] text-[#334155]">
                  <li className="p-3 rounded-xl bg-[#F8F9FA] border border-[#E2E6EC]">
                    <strong>تدوين المواصفات:</strong> سجّل <span className="tech-token">Model / Serial Number</span> والسعة والجهد (مثال قديم: <span className="tech-token font-mono">SD-168PIN PC133 128MB</span>).
                  </li>
                  <li className="p-3 rounded-xl bg-[#F8F9FA] border border-[#E2E6EC]">
                    <strong>عزل الكهرباء والتأريض:</strong> ارتدِ سوار التأريض وافصل سلك الكهرباء كلياً قبل فتح الصندوق.
                  </li>
                  <li className="p-3 rounded-xl bg-[#F8F9FA] border border-[#E2E6EC]">
                    <strong>فحص النوع والسرعة والجهد:</strong> تأكد من تطابق النوع (<span className="tech-token">SDRAM / DDR / RDRAM</span>)، وتوافق <span className="tech-token">Clock Speed</span> مع <span className="tech-token">Bus Speed</span>، ومطابقة الجهد (<span className="tech-token">3.3V / 5V</span> قديماً أو جهد الجيل الحديث).
                  </li>
                </ul>

                <div className="rounded-xl bg-[#0D1814] text-white p-4 space-y-2">
                  <div className="text-[11.5px] font-mono text-[#E2B35B]" dir="ltr">
                    SILKSCREEN SLOT LABELS ON MOTHERBOARD
                  </div>
                  <div className="flex flex-wrap gap-2 font-mono text-[12px]" dir="ltr">
                    {['DIMM0', 'DIMM1', 'DIMM2', 'DDR1', 'DDR2', 'DDR3', 'DDRI / DDRII'].map((lbl) => (
                      <span
                        key={lbl}
                        className="px-2.5 py-1 rounded bg-[#162C24] border border-[#2C5244] text-[#22D395]"
                      >
                        {lbl}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* 6-Step RAM 90° Installation Stepper */}
              <div className="lg:col-span-7 rounded-2xl bg-white border border-[#E2E6EC] p-5 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E2E6EC] pb-3">
                  <h4 className="text-[16px] font-bold text-[#0F172A]">
                    خطوات التركيب الفعلي للذاكرة بزاوية 90° (6 خطوات)
                  </h4>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      disabled={ramStepIdx === 0}
                      onClick={() => setRamStepIdx((i) => Math.max(0, i - 1))}
                      className="p-1.5 rounded-lg border border-[#E2E6EC] disabled:opacity-40 hover:bg-[#F8F9FA]"
                      aria-label="الخطوة السابقة"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                    <span className="px-2.5 py-1 rounded-md bg-[#0D1814] text-[#E2B35B] font-mono text-[11.5px] font-bold" dir="ltr">
                      {ramStepIdx + 1} / {RAM_INSTALL_STEPS.length}
                    </span>
                    <button
                      type="button"
                      disabled={ramStepIdx === RAM_INSTALL_STEPS.length - 1}
                      onClick={() =>
                        setRamStepIdx((i) => Math.min(RAM_INSTALL_STEPS.length - 1, i + 1))
                      }
                      className="p-1.5 rounded-lg bg-[#107C56] text-white disabled:opacity-40 hover:bg-[#0D6748]"
                      aria-label="الخطوة التالية"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                  {RAM_INSTALL_STEPS.map((st, idx) => (
                    <button
                      key={st.step}
                      type="button"
                      onClick={() => setRamStepIdx(idx)}
                      className={`py-1.5 rounded-lg font-mono text-[11.5px] font-bold border transition-colors ${
                        idx === ramStepIdx
                          ? 'bg-[#0D1814] text-[#E2B35B] border-[#C6923A]'
                          : 'bg-[#F8F9FA] text-[#64748B] border-[#E2E6EC]'
                      }`}
                    >
                      خطوة {st.step}
                    </button>
                  ))}
                </div>

                {/* Visual Diagram for 90° DIMM vs 45° SIMM */}
                <div className="rounded-xl bg-[#0D1814] border border-[#243E34] p-4 flex flex-col sm:flex-row items-center gap-4 text-white">
                  <svg viewBox="0 0 180 120" className="w-44 h-28 shrink-0" aria-hidden="true">
                    {/* Motherboard base */}
                    <rect x="10" y="94" width="160" height="14" rx="2" fill="#17382B" stroke="#2C5E49" />
                    {/* DIMM Slot */}
                    <rect x="38" y="82" width="104" height="12" rx="2" fill="#0F172A" stroke="#64748B" />
                    {/* Slot notch key */}
                    <rect x="96" y="84" width="4" height="8" fill="#E2B35B" />
                    {/* Side Latches */}
                    <path
                      d={ramStepIdx >= 4 ? 'M38 82 L30 70 L36 70 L40 82 Z' : 'M38 82 L22 86 L24 91 L38 88 Z'}
                      fill="#E2B35B"
                    />
                    <path
                      d={ramStepIdx >= 4 ? 'M142 82 L150 70 L144 70 L140 82 Z' : 'M142 82 L158 86 L156 91 L142 88 Z'}
                      fill="#E2B35B"
                    />
                    {/* RAM Stick descending vertically */}
                    <g transform={`translate(0, ${ramStepIdx >= 4 ? 14 : ramStepIdx >= 3 ? 6 : 0})`}>
                      <rect x="42" y="20" width="96" height="52" rx="3" fill="#107C56" stroke="#22D395" strokeWidth="1.5" />
                      <rect x="52" y="28" width="16" height="24" rx="1" fill="#0D1814" />
                      <rect x="74" y="28" width="16" height="24" rx="1" fill="#0D1814" />
                      <rect x="96" y="28" width="16" height="24" rx="1" fill="#0D1814" />
                      <rect x="118" y="28" width="14" height="24" rx="1" fill="#0D1814" />
                      {/* Notch at bottom */}
                      <rect x="44" y="70" width="50" height="4" fill="#E2B35B" />
                      <rect x="102" y="70" width="34" height="4" fill="#E2B35B" />
                    </g>
                    {/* 90 degree guide */}
                    <text x="16" y="42" fill="#22D395" fontSize="10" fontFamily="JetBrains Mono" fontWeight="700">
                      90°
                    </text>
                    <line x1="25" y1="48" x2="25" y2="76" stroke="#22D395" strokeWidth="1.2" strokeDasharray="3 2" />
                  </svg>

                  <div className="space-y-1.5 text-right">
                    <div className="text-[11.5px] font-mono text-[#22D395]" dir="ltr">
                      STEP 0{activeRamStep.step} // DIMM INSTALLATION
                    </div>
                    <h5 className="text-[16px] font-bold text-white">{activeRamStep.title}</h5>
                    <p className="text-[13.5px] text-[#CBD5E1] leading-relaxed">
                      {activeRamStep.detail}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Part C: 6 Critical Memory Rules (including SIMM 45-60° & RDRAM C-RIMM) */}
            <div className="rounded-2xl bg-white border border-[#E2E6EC] p-5 sm:p-6 space-y-4">
              <div className="flex items-center gap-2 text-[15px] font-bold text-[#0F172A]">
                <ShieldAlert className="w-5 h-5 text-[#C6923A]" />
                <span>قواعد وملاحظات هامة أثناء تركيب الذاكرة (DIMM • SIMM • RDRAM)</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {RAM_CRITICAL_RULES.map((rule, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl bg-[#F8F9FA] border border-[#E2E6EC] p-4 space-y-1.5"
                  >
                    <span className="inline-block px-2 py-0.5 rounded text-[10.5px] font-bold bg-[#0D1814] text-[#E2B35B]">
                      {rule.tag}
                    </span>
                    <h5 className="text-[14px] font-bold text-[#0F172A]">{rule.title}</h5>
                    <p className="text-[12.5px] text-[#475569] leading-relaxed">{rule.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ===================================================================== */}
        {/* LAB 4: EXPANSION CARDS INSTALLATION & REPLACEMENT                     */}
        {/* ===================================================================== */}
        {activeLab === 'lab4-cards' && (
          <div className="space-y-6 animate-fade-slide">
            <div className="rounded-2xl bg-white border border-[#E2E6EC] p-5 sm:p-7 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#E2E6EC] pb-4">
                <div>
                  <span className="inline-block px-2.5 py-0.5 rounded-md bg-[#EEF2FF] text-[#3730A3] text-[11.5px] font-bold mb-1.5">
                    التدريب الرابع — تركيب واستبدال بطاقات التوسعة
                  </span>
                  <h3 className="text-xl font-bold text-[#0F172A]">
                    خطوات تركيب بطاقات التوسعة (بطاقة العرض <span className="tech-token">Video Card</span> نموذجاً)
                  </h3>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={expStepIdx === 0}
                    onClick={() => setExpStepIdx((i) => Math.max(0, i - 1))}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-[#E2E6EC] text-[12.5px] font-semibold disabled:opacity-40"
                  >
                    <ChevronRight className="w-4 h-4" />
                    <span>السابق</span>
                  </button>
                  <span className="px-3 py-1 rounded-lg bg-[#0D1814] text-[#E2B35B] font-mono text-[12px] font-bold" dir="ltr">
                    {expStepIdx + 1} / {EXPANSION_STEPS.length}
                  </span>
                  <button
                    type="button"
                    disabled={expStepIdx === EXPANSION_STEPS.length - 1}
                    onClick={() =>
                      setExpStepIdx((i) => Math.min(EXPANSION_STEPS.length - 1, i + 1))
                    }
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#107C56] text-white text-[12.5px] font-semibold disabled:opacity-40"
                  >
                    <span>التالي</span>
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                {/* 6 Steps Interactive List */}
                <div className="lg:col-span-7 space-y-2.5">
                  {EXPANSION_STEPS.map((st, idx) => {
                    const active = idx === expStepIdx;
                    return (
                      <button
                        key={st.step}
                        type="button"
                        onClick={() => setExpStepIdx(idx)}
                        className={`w-full text-right rounded-xl p-4 border transition-all flex items-start gap-3.5 ${
                          active
                            ? 'bg-[#0D1814] border-[#C6923A] text-white shadow-sm'
                            : 'bg-[#F8F9FA] border-[#E2E6EC] text-[#1E293B] hover:border-[#CBD5E1]'
                        }`}
                      >
                        <span
                          className={`w-7 h-7 rounded-lg font-mono text-[12px] font-bold flex items-center justify-center shrink-0 mt-0.5 ${
                            active
                              ? 'bg-[#C6923A] text-[#0D1814]'
                              : 'bg-white border border-[#E2E6EC] text-[#475569]'
                          }`}
                        >
                          {st.step}
                        </span>
                        <div>
                          <div className="text-[14.5px] font-bold">{st.title}</div>
                          <p
                            className={`text-[13px] mt-1 leading-relaxed ${
                              active ? 'text-[#CBD5E1]' : 'text-[#475569]'
                            }`}
                          >
                            {st.detail}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Visual Diagram + 6 Important Safety Notes */}
                <div className="lg:col-span-5 space-y-5">
                  <div className="rounded-2xl bg-[#0D1814] border border-[#243E34] p-5 text-white space-y-3">
                    <div className="flex items-center justify-between text-[11px] font-mono text-[#9CB0A7]" dir="ltr">
                      <span>EXPANSION SLOT ANATOMY</span>
                      <span className="text-[#E2B35B]">STEP 0{activeExpStep.step}</span>
                    </div>
                    <svg viewBox="0 0 280 150" className="w-full h-auto" aria-hidden="true">
                      {/* Chassis Back Wall */}
                      <rect x="20" y="16" width="16" height="118" rx="2" fill="#334155" stroke="#64748B" />
                      {/* Expansion Slot Cover */}
                      <rect
                        x="22"
                        y="26"
                        width="12"
                        height="38"
                        fill={expStepIdx >= 1 ? '#0F172A' : '#94A3B8'}
                        stroke="#E2B35B"
                        strokeDasharray={expStepIdx >= 1 ? '3 2' : 'none'}
                      />
                      {/* Screw Bracket */}
                      <circle cx="28" cy="22" r="4" fill={expStepIdx === 5 ? '#22D395' : '#E2B35B'} />
                      {/* Motherboard Horizontal */}
                      <rect x="36" y="114" width="224" height="18" rx="2" fill="#17382B" stroke="#2D6A54" />
                      {/* Expansion Slot (PCIe / AGP / PCI) */}
                      <rect x="74" y="102" width="150" height="12" rx="2" fill="#0F172A" stroke="#64748B" />
                      {/* Expansion Card */}
                      <g transform={`translate(0, ${expStepIdx >= 4 ? 14 : 0})`}>
                        <path
                          d="M32 22 L46 22 L46 92 L222 92 L222 36 L46 36"
                          fill="#1E293B"
                          stroke="#22D395"
                          strokeWidth="1.8"
                        />
                        {/* Heatsink / Fan on Card */}
                        <circle cx="136" cy="64" r="18" fill="#0F172A" stroke="#475569" />
                        <text x="136" y="67" textAnchor="middle" fill="#E2B35B" fontSize="7" fontFamily="JetBrains Mono">
                          GPU / CARD
                        </text>
                        {/* Gold Edge Fingers */}
                        <rect x="82" y="92" width="110" height="6" rx="1" fill="#D4A048" />
                      </g>
                    </svg>
                    <div className="text-[12.5px] text-[#E2E8F0] leading-relaxed">
                      <strong className="text-[#E2B35B]">{activeExpStep.title}:</strong>{' '}
                      حافظ دائماً على إدخال البطاقة عمودياً وتجنب لمس المشط الذهبي السفلي.
                    </div>
                  </div>

                  {/* 6 Safety Precautions */}
                  <div className="rounded-2xl bg-[#FFFBEB] border border-[#FDE68A] p-5 space-y-3">
                    <div className="flex items-center gap-2 text-[14.5px] font-bold text-[#92400E]">
                      <ShieldAlert className="w-4.5 h-4.5 text-[#D97706]" />
                      <span>6 ملاحظات هامة عند التعامل مع البطاقات</span>
                    </div>
                    <ul className="space-y-2 text-[12.5px] text-[#78350F]">
                      {EXPANSION_NOTES.map((n, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-[#D97706] shrink-0 mt-0.5" />
                          <span className="leading-relaxed">{n}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ===================================================================== */}
        {/* LAB 5: HDD ANATOMY (1-5), BAYS, 24x SCREWS, JUMPERS, PATA vs SATA     */}
        {/* ===================================================================== */}
        {activeLab === 'lab5-hdd' && (
          <div className="space-y-6 animate-fade-slide">
            {/* Part A: Interactive Numbered HDD Anatomy (1 to 5) */}
            <div className="rounded-2xl bg-white border border-[#E2E6EC] p-5 sm:p-7 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#E2E6EC] pb-4">
                <div>
                  <span className="inline-block px-2.5 py-0.5 rounded-md bg-[#FEF3C7] text-[#92400E] text-[11.5px] font-bold mb-1.5">
                    التدريب الخامس — تشريح القرص الصلب وتركيبه
                  </span>
                  <h3 className="text-xl font-bold text-[#0F172A]">
                    أولاً: المكونات الداخلية للقرص الصلب (<span className="tech-token">HDD Anatomy 1–5</span>)
                  </h3>
                  <p className="text-[13.5px] text-[#475569] mt-1">
                    انقر على أي رقم (1 إلى 5) داخل الرسم الهندسي للقرص الصلب لمعرفة اسمه ووظيفته، أو استخدم وضع الاختبار الذاتي.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setRevealAllHddTable((prev) => !prev)}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#0D1814] text-white text-[12.5px] font-semibold hover:bg-[#172B23] transition-colors shrink-0"
                >
                  {revealAllHddTable ? (
                    <EyeOff className="w-4 h-4 text-[#E2B35B]" />
                  ) : (
                    <Eye className="w-4 h-4 text-[#22D395]" />
                  )}
                  <span>
                    {revealAllHddTable ? 'وضع الاختبار (إخفاء الجدول)' : 'كشف جميع المسميات'}
                  </span>
                </button>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                {/* HDD Anatomy SVG */}
                <div className="lg:col-span-5 rounded-2xl bg-[#0D1814] border border-[#243E34] p-4 flex flex-col items-center">
                  <svg viewBox="0 0 300 320" className="w-full max-w-[290px] h-auto" role="img" aria-label="المكونات الداخلية للقرص الصلب">
                    {/* Outer aluminum housing */}
                    <rect x="28" y="16" width="244" height="288" rx="16" fill="#1E293B" stroke="#475569" strokeWidth="2.5" />
                    <rect x="40" y="28" width="220" height="240" rx="12" fill="#0F172A" stroke="#334155" strokeWidth="1.5" />

                    {/* 1. Platter */}
                    <circle
                      cx="150"
                      cy="146"
                      r="94"
                      fill="#94A3B8"
                      stroke={selectedHddPart === 1 ? '#E2B35B' : '#CBD5E1'}
                      strokeWidth={selectedHddPart === 1 ? 3 : 1.5}
                      className="cursor-pointer"
                      onClick={() => setSelectedHddPart(1)}
                    />
                    <circle cx="150" cy="146" r="76" fill="none" stroke="#64748B" strokeWidth="0.8" strokeDasharray="4 4" pointerEvents="none" />
                    <circle cx="150" cy="146" r="56" fill="none" stroke="#64748B" strokeWidth="0.8" pointerEvents="none" />

                    {/* 2. Spindle & Hub Motor */}
                    <circle
                      cx="150"
                      cy="146"
                      r="26"
                      fill="#334155"
                      stroke={selectedHddPart === 2 ? '#22D395' : '#E2E8F0'}
                      strokeWidth={selectedHddPart === 2 ? 3 : 2}
                      className="cursor-pointer"
                      onClick={() => setSelectedHddPart(2)}
                    />
                    <circle cx="150" cy="146" r="10" fill="#0F172A" pointerEvents="none" />

                    {/* 5. Voice Coil Actuator */}
                    <path
                      d="M196 218 L244 218 L244 260 L182 260 Z"
                      fill="#334155"
                      stroke={selectedHddPart === 5 ? '#E2B35B' : '#64748B'}
                      strokeWidth={selectedHddPart === 5 ? 2.5 : 1.5}
                      className="cursor-pointer"
                      onClick={() => setSelectedHddPart(5)}
                    />

                    {/* 4. Actuator Arm & Read/Write Head */}
                    <polygon
                      points="222,232 232,226 196,172 190,176"
                      fill="#E2E8F0"
                      stroke={selectedHddPart === 4 ? '#22D395' : '#475569'}
                      strokeWidth={selectedHddPart === 4 ? 2.2 : 1}
                      className="cursor-pointer"
                      onClick={() => setSelectedHddPart(4)}
                    />

                    {/* 3. Interface Connectors */}
                    <rect
                      x="46"
                      y="272"
                      width="112"
                      height="22"
                      rx="3"
                      fill="#0A0F14"
                      stroke={selectedHddPart === 3 ? '#22D395' : '#D4A048'}
                      strokeWidth={selectedHddPart === 3 ? 2.5 : 1.5}
                      className="cursor-pointer"
                      onClick={() => setSelectedHddPart(3)}
                    />
                    <rect x="54" y="278" width="42" height="10" rx="1" fill="#D4A048" pointerEvents="none" />
                    <rect x="108" y="278" width="40" height="10" rx="1" fill="#22D395" pointerEvents="none" />

                    {/* Clickable Number Pins 1..5 */}
                    {HDD_ANATOMY_PARTS.map((p) => {
                      const active = selectedHddPart === p.num;
                      return (
                        <g
                          key={p.num}
                          className="cursor-pointer"
                          onClick={() => setSelectedHddPart(p.num)}
                        >
                          <circle
                            cx={p.x}
                            cy={p.y}
                            r="13"
                            fill={active ? '#C6923A' : '#0D1814'}
                            stroke={active ? '#FFFFFF' : '#E2B35B'}
                            strokeWidth="2"
                          />
                          <text
                            x={p.x}
                            y={p.y + 4.5}
                            textAnchor="middle"
                            fill={active ? '#0D1814' : '#FFFFFF'}
                            fontSize="12"
                            fontFamily="JetBrains Mono"
                            fontWeight="700"
                          >
                            {p.num}
                          </text>
                        </g>
                      );
                    })}
                  </svg>

                  <div className="mt-3 w-full rounded-xl bg-[#13241E] border border-[#244035] p-3 text-right">
                    <div className="flex items-center justify-between text-[11.5px] font-mono text-[#E2B35B]" dir="ltr">
                      <span>PART #{activeHddPart.num}</span>
                      <span>{activeHddPart.nameEn}</span>
                    </div>
                    <div className="text-[14px] font-bold text-white mt-1">
                      {activeHddPart.nameAr}
                    </div>
                    <p className="text-[12px] text-[#CBD5E1] mt-1 leading-relaxed">
                      {activeHddPart.desc}
                    </p>
                  </div>
                </div>

                {/* 5-Row Identification Table */}
                <div className="lg:col-span-7 overflow-hidden rounded-xl border border-[#E2E6EC]">
                  <table className="w-full text-right border-collapse">
                    <thead>
                      <tr className="bg-[#0D1814] text-white text-[12.5px]">
                        <th className="py-3 px-4 w-16 text-center">الرقم</th>
                        <th className="py-3 px-4">اسم الجزء التشريحي ووظيفته</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E2E6EC] text-[13.5px]">
                      {HDD_ANATOMY_PARTS.map((part) => {
                        const active = selectedHddPart === part.num;
                        return (
                          <tr
                            key={part.num}
                            onClick={() => setSelectedHddPart(part.num)}
                            className={`cursor-pointer transition-colors ${
                              active ? 'bg-[#FEF3C7]/45' : 'hover:bg-[#F8FAFC]'
                            }`}
                          >
                            <td className="py-3.5 px-4 text-center font-mono font-bold">
                              <span
                                className={`inline-flex w-7 h-7 rounded-full items-center justify-center text-[12px] ${
                                  active
                                    ? 'bg-[#0D1814] text-[#E2B35B]'
                                    : 'bg-[#F1F5F9] text-[#334155]'
                                }`}
                              >
                                {part.num}
                              </span>
                            </td>
                            <td className="py-3.5 px-4">
                              {revealAllHddTable || active ? (
                                <div>
                                  <div className="flex flex-wrap items-center justify-between gap-2">
                                    <span className="font-bold text-[#0F172A]">{part.nameAr}</span>
                                    <span className="text-[11px] font-mono text-[#107C56]" dir="ltr">
                                      {part.nameEn}
                                    </span>
                                  </div>
                                  <p className="text-[12px] text-[#475569] mt-0.5">{part.desc}</p>
                                </div>
                              ) : (
                                <span className="text-[12.5px] text-[#64748B]">
                                  انقر على الصف أو الرقم ({part.num}) في الرسم للكشف
                                </span>
                              )}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            {/* Part B: Drive Bays (3.5" vs 5.25"), Tools, 24x Screw Warning & 5 Mounting Steps + Jumper Tool */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Mounting Steps */}
              <div className="lg:col-span-7 rounded-2xl bg-white border border-[#E2E6EC] p-5 sm:p-6 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h4 className="text-[16px] font-bold text-[#0F172A]">
                    ثانياً: تثبيت القرص الصلب داخل حجيرة 3.5&quot; (5 خطوات)
                  </h4>
                  <span className="text-[11.5px] font-mono px-2.5 py-1 rounded bg-[#F1F5F9] text-[#334155]" dir="ltr">
                    3.5&quot; Internal Bay
                  </span>
                </div>

                <div className="space-y-2.5">
                  {HDD_MOUNT_STEPS.map((st) => (
                    <div
                      key={st.step}
                      className="rounded-xl bg-[#F8F9FA] border border-[#E2E6EC] p-3.5 flex items-start gap-3"
                    >
                      <span className="w-6 h-6 rounded-full bg-[#0D1814] text-[#E2B35B] font-mono text-[11.5px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                        {st.step}
                      </span>
                      <div>
                        <div className="text-[14px] font-bold text-[#0F172A]">{st.title}</div>
                        <p className="text-[12.5px] text-[#475569] mt-0.5 leading-relaxed">
                          {st.detail}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bays & Screw Warning + Interactive PATA Jumpers */}
              <div className="lg:col-span-5 space-y-5">
                {/* 24x Short Screw Warning + Bays Info */}
                <div className="rounded-2xl bg-[#FEF2F2] border border-[#FECACA] p-5 space-y-2.5">
                  <div className="flex items-center gap-2 text-[14.5px] font-bold text-[#991B1B]">
                    <AlertTriangle className="w-5 h-5 text-[#DC2626]" />
                    <span>تحذير هام: مقاس المسامير والحجيرات</span>
                  </div>
                  <p className="text-[13px] text-[#7F1D1D] leading-relaxed">
                    تُثبّت الأقراص داخل حجيرات <span className="tech-token font-bold">3.5&quot;</span> (أسفل حجيرات <span className="tech-token font-bold">5.25&quot;</span> للأقراص الليزرية) باستخدام <strong>مسامير قصيرة مقاس <span className="tech-token">24x</span></strong> فقط؛ استخدام مسامير أطول قد يخترق الغلاف ويتلف اللوحة الإلكترونية للقرص!
                  </p>
                  <div className="pt-1 text-[12px] text-[#991B1B]">
                    الأدوات اللازمة: كتيبات التشغيل، سوار <span className="tech-token">Anti-Static</span>، ملقط ووصلات <span className="tech-token">Jumpers</span> لـ PATA، مفك فيليبس، وعاء للمسامير.
                  </div>
                </div>

                {/* Interactive PATA Jumper Simulator */}
                <div className="rounded-2xl bg-[#0D1814] border border-[#243E34] p-5 text-white space-y-4">
                  <div>
                    <div className="text-[11px] font-mono text-[#E2B35B]" dir="ltr">
                      PATA / IDE ONLY // JUMPER CONFIGURATION
                    </div>
                    <h4 className="text-[15.5px] font-bold mt-1">
                      محاكي ضبط وصلات القفز (<span className="tech-token">Jumpers</span>) في أقراص PATA
                    </h4>
                  </div>

                  <div className="grid grid-cols-3 gap-2">
                    {PATA_JUMPER_MODES.map((mode) => (
                      <button
                        key={mode.id}
                        type="button"
                        onClick={() => setSelectedJumper(mode.id)}
                        className={`py-2 px-2 rounded-lg font-mono text-[12px] font-bold border transition-all ${
                          selectedJumper === mode.id
                            ? 'bg-[#C6923A] text-[#0D1814] border-[#E2B35B]'
                            : 'bg-[#13241E] text-[#CBD5E1] border-[#294A3D] hover:border-[#3E6E5B]'
                        }`}
                      >
                        {mode.id}
                      </button>
                    ))}
                  </div>

                  {/* Pin Header Visual */}
                  <div className="rounded-xl bg-[#08100D] border border-[#1E352C] p-3.5 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3" dir="ltr">
                      {activeJumperObj.pinsDiagram.map((hasJumper, colIdx) => (
                        <div key={colIdx} className="flex flex-col items-center gap-1.5 relative">
                          <div className="w-2.5 h-2.5 rounded-full bg-[#E2B35B]" />
                          <div className="w-2.5 h-2.5 rounded-full bg-[#E2B35B]" />
                          {hasJumper && (
                            <div className="absolute -inset-x-1 -inset-y-1 rounded border-2 border-[#22D395] bg-[#22D395]/25" />
                          )}
                        </div>
                      ))}
                    </div>
                    <div className="text-right">
                      <div className="font-mono text-[12px] font-bold text-[#22D395]" dir="ltr">
                        {activeJumperObj.code}
                      </div>
                      <div className="text-[12px] text-[#CBD5E1]">{activeJumperObj.nameAr}</div>
                    </div>
                  </div>

                  <p className="text-[12.5px] text-[#CBD5E1] leading-relaxed">
                    {activeJumperObj.description}{' '}
                    <span className="text-[#E2B35B]">({activeJumperObj.cablePos})</span>.
                  </p>
                </div>
              </div>
            </div>

            {/* Part C: PATA vs SATA Data & Power Cables Comparison */}
            <div className="rounded-2xl bg-[#0D1814] border border-[#243E34] p-5 sm:p-7 text-white space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#1E352C] pb-4">
                <div>
                  <div className="flex items-center gap-2 text-[11.5px] font-mono text-[#22D395]" dir="ltr">
                    <Cable className="w-4 h-4" />
                    <span>THIRD STAGE // DATA &amp; POWER CABLING (PATA vs SATA)</span>
                  </div>
                  <h4 className="text-xl font-bold mt-1">
                    ثالثاً: توصيل كابلات البيانات والطاقة للقرص الصلب
                  </h4>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* PATA Card (IDE 40-Pin + Molex P3) */}
                <div className="rounded-xl bg-[#13241E] border border-[#28473B] p-5 space-y-4">
                  <div className="flex items-center justify-between">
                    <h5 className="text-[16px] font-bold text-[#E2B35B]">
                      أقراص PATA / IDE التقليدية
                    </h5>
                    <span className="text-[11px] font-mono px-2.5 py-0.5 rounded bg-[#0D1814] text-[#E2B35B]" dir="ltr">
                      40-Pin Ribbon + Molex P3
                    </span>
                  </div>

                  {/* SVG Diagram of 40-Pin Ribbon & Molex 4-wire P3 */}
                  <svg viewBox="0 0 320 110" className="w-full h-28 bg-[#09120E] rounded-lg border border-[#1E352C]" aria-hidden="true">
                    {/* PATA 40-pin ribbon cable */}
                    <rect x="18" y="18" width="128" height="30" rx="2" fill="#64748B" />
                    <rect x="18" y="18" width="128" height="5" fill="#EF4444" />
                    <rect x="146" y="15" width="18" height="36" rx="2" fill="#1E293B" stroke="#E2B35B" />
                    <text x="82" y="38" textAnchor="middle" fill="#0F172A" fontSize="8.5" fontFamily="JetBrains Mono" fontWeight="700">
                      40-Pin PATA Ribbon
                    </text>

                    {/* Molex P3 4-wire power connector */}
                    <rect x="186" y="20" width="46" height="46" rx="4" fill="#F8FAFC" stroke="#94A3B8" strokeWidth="1.5" />
                    <circle cx="197" cy="30" r="3" fill="#0F172A" />
                    <circle cx="197" cy="40" r="3" fill="#0F172A" />
                    <circle cx="197" cy="50" r="3" fill="#0F172A" />
                    <circle cx="197" cy="60" r="3" fill="#0F172A" />
                    {/* 4 colored wires */}
                    <line x1="232" y1="27" x2="302" y2="27" stroke="#EF4444" strokeWidth="4" />
                    <line x1="232" y1="38" x2="302" y2="38" stroke="#1E293B" strokeWidth="4" />
                    <line x1="232" y1="49" x2="302" y2="49" stroke="#1E293B" strokeWidth="4" />
                    <line x1="232" y1="60" x2="302" y2="60" stroke="#FACC15" strokeWidth="4" />

                    <text x="160" y="92" textAnchor="middle" fill="#FCA5A5" fontSize="9" fontFamily="IBM Plex Sans Arabic">
                      قاعدة التوصيل: السلك الأحمر في Molex يكون للداخل بجوار كابل البيانات
                    </text>
                  </svg>

                  <ul className="space-y-2 text-[13px] text-[#CBD5E1]">
                    <li className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#E2B35B] mt-2 shrink-0" />
                      <span>
                        <strong>كابل البيانات:</strong> كابل شريطي عريض (<span className="tech-token">40-Pin Ribbon</span>) يتصل بمنفذ IDE باللوحة؛ الخط الأحمر يشير للسن رقم 1.
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#E2B35B] mt-2 shrink-0" />
                      <span>
                        <strong>كابل الطاقة (Molex P3):</strong> رباعي الأسلاك (<strong>أحمر</strong> +5V، اثنان <strong>أسود</strong> أرضي، و<strong>أصفر</strong> +12V)؛ عند التركيب يكون <strong>السلك الأحمر جهة الداخل بجوار كابل البيانات</strong>.
                      </span>
                    </li>
                  </ul>
                </div>

                {/* SATA Card (7-Pin Data + 15-Pin Power L-Shape) */}
                <div className="rounded-xl bg-[#13241E] border border-[#28473B] p-5 space-y-4">
                  <div className="flex items-center justify-between">
                    <h5 className="text-[16px] font-bold text-[#22D395]">
                      أقراص SATA الحديثة
                    </h5>
                    <span className="text-[11px] font-mono px-2.5 py-0.5 rounded bg-[#0D1814] text-[#22D395]" dir="ltr">
                      7-Pin Data + 15-Pin Power
                    </span>
                  </div>

                  {/* SVG Diagram of SATA L-shape connectors */}
                  <svg viewBox="0 0 320 110" className="w-full h-28 bg-[#09120E] rounded-lg border border-[#1E352C]" aria-hidden="true">
                    {/* 7-pin SATA Data */}
                    <rect x="26" y="22" width="110" height="44" rx="4" fill="#1E293B" stroke="#22D395" strokeWidth="1.5" />
                    <path d="M40 36 H112 V48 H100 V42 H40 Z" fill="#0F172A" stroke="#E2B35B" strokeWidth="1.2" />
                    <text x="81" y="59" textAnchor="middle" fill="#A7F3D0" fontSize="8" fontFamily="JetBrains Mono" fontWeight="700">
                      7 Pins for Data (L)
                    </text>

                    {/* 15-pin SATA Power */}
                    <rect x="156" y="22" width="138" height="44" rx="4" fill="#1E293B" stroke="#E2B35B" strokeWidth="1.5" />
                    <path d="M168 36 H276 V48 H264 V42 H168 Z" fill="#0F172A" stroke="#22D395" strokeWidth="1.2" />
                    <text x="225" y="59" textAnchor="middle" fill="#FDE68A" fontSize="8" fontFamily="JetBrains Mono" fontWeight="700">
                      15 Pins for Power (L)
                    </text>

                    <text x="160" y="92" textAnchor="middle" fill="#86EFAC" fontSize="9" fontFamily="IBM Plex Sans Arabic">
                      موصلات مسطحة على شكل حرف L كحافة البطاقات بدون إبر قابلة للانثناء
                    </text>
                  </svg>

                  <ul className="space-y-2 text-[13px] text-[#CBD5E1]">
                    <li className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#22D395] mt-2 shrink-0" />
                      <span>
                        <strong>كابل البيانات النحيف:</strong> يتكوّن من <span className="tech-token">7 Pins</span> فقط مما يحسن تدفق الهواء داخل الصندوق مقارنة بكابلات PATA العريضة.
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#22D395] mt-2 shrink-0" />
                      <span>
                        <strong>كابل الطاقة وتصميم الحماية:</strong> يتكوّن من <span className="tech-token">15 Pins</span>؛ وكلا الموصلين مصممان بتقوس <strong className="tech-token">L-Shape</strong> مسطح كحافة البطاقات بدون سنون/إبر لمنع التركيب المعكوس تماماً.
                      </span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

/* Helper SVG Illustration for CPU 8-Step Walkthrough */
const CpuStepVisual: React.FC<{ step: number }> = ({ step }) => {
  return (
    <div className="w-full flex flex-col items-center gap-2">
      <svg viewBox="0 0 220 150" className="w-56 h-38" aria-hidden="true">
        {/* Anti-static mat */}
        <rect x="14" y="16" width="192" height="118" rx="10" fill="#172C24" stroke="#2D5747" strokeWidth="1.5" />
        {/* Motherboard PCB */}
        <rect x="34" y="26" width="152" height="98" rx="6" fill="#0F3A2B" stroke="#228B5B" strokeWidth="1.5" />
        {/* CPU Socket Base */}
        <rect x="74" y="42" width="72" height="66" rx="4" fill="#1E293B" stroke="#64748B" strokeWidth="1.5" />
        {/* Pins dot pattern when cover removed (step >= 3 && step < 6) */}
        {step >= 3 && step < 6 && (
          <rect x="82" y="50" width="56" height="50" rx="2" fill="#0F172A" stroke="#E2B35B" strokeDasharray="2 2" />
        )}
        {/* Protective plastic cover (steps 1..2) */}
        {step <= 2 && (
          <g>
            <rect x="78" y="46" width="64" height="58" rx="3" fill="#334155" stroke="#94A3B8" />
            <text x="110" y="78" textAnchor="middle" fill="#E2E8F0" fontSize="8" fontFamily="JetBrains Mono">
              PROTECT COVER
            </text>
          </g>
        )}
        {/* Metal Lever */}
        <path
          d={
            step === 1 || step === 8
              ? 'M152 44 L152 108 L142 108'
              : 'M152 44 L176 22'
          }
          fill="none"
          stroke="#CBD5E1"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        {/* CPU Chip shown on steps 4, 5, 6, 7, 8 */}
        {step >= 4 && (
          <g transform={`translate(0, ${step === 4 ? -18 : step === 5 ? -10 : 0})`}>
            <rect x="82" y="50" width="56" height="50" rx="3" fill="#166534" stroke="#22D395" strokeWidth="1.5" />
            <rect x="90" y="56" width="40" height="38" rx="2" fill="#CBD5E1" />
            <polygon points="82,100 90,100 82,92" fill="#E2B35B" />
            <text x="110" y="78" textAnchor="middle" fill="#0F172A" fontSize="8" fontFamily="JetBrains Mono" fontWeight="700">
              CPU
            </text>
          </g>
        )}
        {/* Load Frame Closed on steps 7 & 8 */}
        {step >= 7 && (
          <rect
            x="76"
            y="44"
            width="68"
            height="62"
            rx="3"
            fill="none"
            stroke="#E2B35B"
            strokeWidth="3"
          />
        )}
      </svg>
      <div className="inline-flex items-center gap-1.5 text-[11px] font-mono text-[#9CB0A7]" dir="ltr">
        <RotateCcw className="w-3 h-3 text-[#E2B35B]" />
        <span>STEP 0{step} VISUALIZATION (REVERSE FOR REMOVAL)</span>
      </div>
    </div>
  );
};
