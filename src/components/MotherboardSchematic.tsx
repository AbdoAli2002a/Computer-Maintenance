import React from 'react';
import {
  MOTHERBOARD_PARTS,
  REAR_IO_PORTS,
  SIGNAL_BUSES,
  getSubsystemMeta,
} from '../data/motherboardData';
import { MotherboardPart, RearIOPort, SubsystemId } from '../types/hardware';

interface MotherboardSchematicProps {
  viewMode: 'blueprint' | 'rear-io' | 'photo';
  activeFilter: SubsystemId;
  selectedPartId: string;
  hoveredPartId: string | null;
  showBuses: boolean;
  studiedIds: string[];
  onSelectPart: (id: string) => void;
  onHoverPart: (id: string | null) => void;
  selectedRearPortId: string;
  onSelectRearPort: (id: string) => void;
}

export const MotherboardSchematic: React.FC<MotherboardSchematicProps> = ({
  viewMode,
  activeFilter,
  selectedPartId,
  hoveredPartId,
  showBuses,
  studiedIds,
  onSelectPart,
  onHoverPart,
  selectedRearPortId,
  onSelectRearPort,
}) => {
  const isPartVisible = (part: MotherboardPart) =>
    activeFilter === 'all' || part.subsystem === activeFilter;

  const isHighlighted = (id: string) => selectedPartId === id || hoveredPartId === id;

  const getPartOpacity = (id: string) => {
    const part = MOTHERBOARD_PARTS.find((p) => p.id === id);
    if (!part) return 1;
    if (!isPartVisible(part)) return 0.22;
    if (hoveredPartId && hoveredPartId !== id && selectedPartId !== id) return 0.72;
    return 1;
  };

  const getStroke = (id: string, fallback = '#2E4F42') => {
    const part = MOTHERBOARD_PARTS.find((p) => p.id === id);
    if (!part) return fallback;
    const meta = getSubsystemMeta(part.subsystem);
    if (selectedPartId === id) return meta.darkColor;
    if (hoveredPartId === id) return '#FFFFFF';
    if (activeFilter !== 'all' && part.subsystem === activeFilter) return meta.darkColor;
    return fallback;
  };

  const hoveredPart = hoveredPartId
    ? MOTHERBOARD_PARTS.find((p) => p.id === hoveredPartId)
    : null;

  // ATX 9 standard mounting screw hole positions
  const mountingHoles = [
    [64, 52],
    [454, 52],
    [762, 52],
    [64, 344],
    [454, 344],
    [762, 344],
    [64, 608],
    [454, 608],
    [762, 608],
  ];

  const photoHotspots: Record<string, { left: string; top: string }> = {
    'cpu-socket': { left: '50%', top: '34.5%' },
    'vrm-system': { left: '34.5%', top: '32%' },
    'eps-power': { left: '29.7%', top: '8%' },
    'atx-24pin': { left: '77.7%', top: '38.5%' },
    'dimm-slots': { left: '67.2%', top: '34.5%' },
    'm2-nvme': { left: '41.3%', top: '60%' },
    'pcie-x16': { left: '47%', top: '69.8%' },
    'pcie-secondary': { left: '41%', top: '88.5%' },
    'sata-ports': { left: '78.6%', top: '71.5%' },
    'chipset-pch': { left: '52%', top: '80.5%' },
    'bios-cmos': { left: '73.7%', top: '82.8%' },
    'rear-io': { left: '23%', top: '34%' },
    'audio-section': { left: '24.6%', top: '86%' },
    'headers-io': { left: '56%', top: '94%' },
  };

  if (viewMode === 'photo') {
    return (
      <div className="relative rounded-2xl overflow-hidden bg-[#0B1511] border border-[#243E34]">
        <div
          className="flex items-center justify-between px-4 py-2.5 bg-[#0F1D18] border-b border-[#1F372E] text-[11px] font-mono text-[#9AB0A6]"
          dir="ltr"
        >
          <span>STUDIO PHOTOGRAPH // INTERACTIVE HOTSPOTS</span>
          <span className="text-[#E2B35B]">14 MAPPED ZONES</span>
        </div>
        <div className="relative aspect-[3/2] bg-[#0B1110]">
          <img
            src="./images/hero-motherboard.jpg"
            alt="صورة مرجعية واقعية تفاعلية للوحة الأم ATX"
            className="w-full h-full object-cover"
          />
          {/* Accurate clickable numbered hotspots matching the real motherboard image */}
          {MOTHERBOARD_PARTS.map((part) => {
            const pos = photoHotspots[part.id];
            if (!pos) return null;
            const visible = isPartVisible(part);
            const selected = selectedPartId === part.id;
            const meta = getSubsystemMeta(part.subsystem);
            return (
              <button
                key={`ph-${part.id}`}
                type="button"
                onClick={() => onSelectPart(part.id)}
                onMouseEnter={() => onHoverPart(part.id)}
                onMouseLeave={() => onHoverPart(null)}
                style={{
                  left: pos.left,
                  top: pos.top,
                  backgroundColor: selected ? meta.darkColor : 'rgba(10,20,16,0.9)',
                  borderColor: selected ? '#FFFFFF' : meta.darkColor,
                  color: selected ? '#0A1410' : '#FFFFFF',
                  opacity: visible ? 1 : 0.2,
                }}
                title={`${part.number} — ${part.nameAr}`}
                aria-label={`${part.number} - ${part.nameAr}`}
                className={`absolute -translate-x-1/2 -translate-y-1/2 w-6 h-6 sm:w-7 sm:h-7 rounded-full border-2 font-mono text-[9.5px] sm:text-[10.5px] font-bold flex items-center justify-center shadow-lg transition-transform hover:scale-125 ${
                  selected ? 'scale-125 z-20 ring-4 ring-white/25' : 'z-10'
                }`}
              >
                {part.number}
              </button>
            );
          })}

          {hoveredPart && (
            <div className="pointer-events-none hidden sm:flex items-center gap-2 absolute top-3 right-3 px-3 py-1.5 rounded-xl bg-[#0B1511]/95 border border-[#2C4E41] shadow-lg backdrop-blur-xs">
              <span
                className="w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-mono font-bold text-[#0A1410]"
                style={{ backgroundColor: getSubsystemMeta(hoveredPart.subsystem).darkColor }}
              >
                {hoveredPart.number}
              </span>
              <span className="text-[12px] font-semibold text-white">{hoveredPart.nameAr}</span>
            </div>
          )}
        </div>
        <div className="px-4 py-2.5 bg-[#0F1D18] border-t border-[#1F372E] text-[12px] text-[#9CB0A7]">
          انقر على أي رقم فوق الصورة الحقيقية للوحة الأم لتشريح المكوّن مباشرة، أو انتقل إلى تبويب{' '}
          <strong className="text-[#E2B35B]">المخطط الهندسي PCB</strong> لعرض مسارات البيانات الحيّة.
        </div>
      </div>
    );
  }

  if (viewMode === 'rear-io') {
    return (
      <div className="relative rounded-2xl overflow-hidden bg-pcb-grid border border-[#243E34] p-4 sm:p-6">
        <div
          className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-5 border-b border-[#1F372E] text-[11px] font-mono text-[#9AB0A6]"
          dir="ltr"
        >
          <span className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#818CF8]" />
            REAR I/O SHIELD // EXTERNAL PORTS MAP
          </span>
          <span className="text-[#E2B35B]">158.75 × 44.45 mm</span>
        </div>

        <p className="text-[13px] text-[#CBD5E1] mb-5">
          هذا هو الشريط المعدني الظاهر في ظهر صندوق الحاسب. انقر على أي منفذ لمعرفة سرعته، ترميزه اللوني، واستخدامه الصحيح:
        </p>

        {/* Precision Rear I/O SVG Shield */}
        <div className="overflow-x-auto pb-2">
          <svg
            viewBox="0 0 880 250"
            className="w-full min-w-[640px] h-auto select-none"
            role="img"
            aria-label="مخطط منافذ اللوحة الخلفية Rear I/O"
          >
            {/* Outer brushed steel I/O shield frame */}
            <rect
              x="16"
              y="22"
              width="848"
              height="182"
              rx="12"
              fill="#152024"
              stroke="#475569"
              strokeWidth="2.5"
            />
            <rect
              x="26"
              y="32"
              width="828"
              height="162"
              rx="8"
              fill="#0E1518"
              stroke="#2C3E45"
              strokeWidth="1"
            />

            {/* 1. BIOS Flashback & Clear CMOS buttons */}
            <g
              onClick={() => onSelectRearPort('bios-flash')}
              className="cursor-pointer transition-opacity"
            >
              <rect
                x="44"
                y="46"
                width="68"
                height="134"
                rx="6"
                fill={selectedRearPortId === 'bios-flash' ? '#2A2212' : '#182226'}
                stroke={selectedRearPortId === 'bios-flash' ? '#E2B35B' : '#334155'}
                strokeWidth={selectedRearPortId === 'bios-flash' ? 2.5 : 1.2}
              />
              <circle cx="78" cy="86" r="14" fill="#0B1114" stroke="#E2B35B" strokeWidth="2" />
              <circle cx="78" cy="86" r="6" fill="#E2B35B" />
              <text x="78" y="114" textAnchor="middle" fill="#E2B35B" fontSize="8.5" fontFamily="JetBrains Mono">
                BIOS FLBK
              </text>
              <circle cx="78" cy="142" r="11" fill="#0B1114" stroke="#94A3B8" strokeWidth="1.5" />
              <circle cx="78" cy="142" r="4" fill="#94A3B8" />
              <text x="78" y="167" textAnchor="middle" fill="#94A3B8" fontSize="7.5" fontFamily="JetBrains Mono">
                CLR CMOS
              </text>
            </g>

            {/* 2. USB 2.0 Stack (Black) */}
            <g onClick={() => onSelectRearPort('ps2-usb2')} className="cursor-pointer">
              <rect
                x="126"
                y="46"
                width="68"
                height="134"
                rx="6"
                fill={selectedRearPortId === 'ps2-usb2' ? '#1E293B' : '#182226'}
                stroke={selectedRearPortId === 'ps2-usb2' ? '#CBD5E1' : '#334155'}
                strokeWidth={selectedRearPortId === 'ps2-usb2' ? 2.5 : 1.2}
              />
              {[66, 108].map((y) => (
                <g key={y}>
                  <rect x="140" y={y} width="40" height="24" rx="2" fill="#0A0E10" stroke="#64748B" strokeWidth="1.4" />
                  <rect x="144" y={y + 6} width="32" height="6" fill="#1E293B" stroke="#475569" strokeWidth="0.6" />
                </g>
              ))}
              <text x="160" y="156" textAnchor="middle" fill="#CBD5E1" fontSize="9" fontFamily="JetBrains Mono">
                USB 2.0
              </text>
              <text x="160" y="169" textAnchor="middle" fill="#64748B" fontSize="7.5" fontFamily="JetBrains Mono">
                480 Mbps
              </text>
            </g>

            {/* 3. DisplayPort + HDMI */}
            <g onClick={() => onSelectRearPort('display-out')} className="cursor-pointer">
              <rect
                x="208"
                y="46"
                width="82"
                height="134"
                rx="6"
                fill={selectedRearPortId === 'display-out' ? '#1B2538' : '#182226'}
                stroke={selectedRearPortId === 'display-out' ? '#E2B35B' : '#334155'}
                strokeWidth={selectedRearPortId === 'display-out' ? 2.5 : 1.2}
              />
              {/* DisplayPort beveled */}
              <polygon
                points="226,64 274,64 274,84 268,90 226,90"
                fill="#070A0C"
                stroke="#94A3B8"
                strokeWidth="1.6"
              />
              <rect x="232" y="75" width="36" height="4" fill="#475569" />
              <text x="249" y="103" textAnchor="middle" fill="#94A3B8" fontSize="8" fontFamily="JetBrains Mono">
                DP 1.4
              </text>
              {/* HDMI */}
              <polygon
                points="226,115 272,115 272,128 266,136 232,136 226,128"
                fill="#070A0C"
                stroke="#94A3B8"
                strokeWidth="1.6"
              />
              <rect x="233" y="123" width="32" height="3.5" fill="#C6923A" />
              <text x="249" y="152" textAnchor="middle" fill="#94A3B8" fontSize="8" fontFamily="JetBrains Mono">
                HDMI 2.1
              </text>
              <text x="249" y="169" textAnchor="middle" fill="#64748B" fontSize="7" fontFamily="JetBrains Mono">
                iGPU ONLY
              </text>
            </g>

            {/* 4. USB 3.2 Gen 1 (Blue ×4) */}
            <g onClick={() => onSelectRearPort('usb3-gen1')} className="cursor-pointer">
              <rect
                x="304"
                y="46"
                width="106"
                height="134"
                rx="6"
                fill={selectedRearPortId === 'usb3-gen1' ? '#132444' : '#182226'}
                stroke={selectedRearPortId === 'usb3-gen1' ? '#60A5FA' : '#334155'}
                strokeWidth={selectedRearPortId === 'usb3-gen1' ? 2.5 : 1.2}
              />
              {[318, 362].map((x) =>
                [64, 106].map((y) => (
                  <g key={`${x}-${y}`}>
                    <rect x={x} y={y} width="34" height="22" rx="2" fill="#070B10" stroke="#64748B" strokeWidth="1.3" />
                    <rect x={x + 4} y={y + 6} width="26" height="6" fill="#2563EB" />
                  </g>
                ))
              )}
              <text x="357" y="152" textAnchor="middle" fill="#60A5FA" fontSize="9" fontFamily="JetBrains Mono">
                USB 3.2 G1
              </text>
              <text x="357" y="167" textAnchor="middle" fill="#94A3B8" fontSize="7.5" fontFamily="JetBrains Mono">
                5 Gbps (Blue)
              </text>
            </g>

            {/* 5. USB 3.2 Gen 2 (Red ×2) */}
            <g onClick={() => onSelectRearPort('usb3-gen2')} className="cursor-pointer">
              <rect
                x="424"
                y="46"
                width="74"
                height="134"
                rx="6"
                fill={selectedRearPortId === 'usb3-gen2' ? '#33151A' : '#182226'}
                stroke={selectedRearPortId === 'usb3-gen2' ? '#F87171' : '#334155'}
                strokeWidth={selectedRearPortId === 'usb3-gen2' ? 2.5 : 1.2}
              />
              {[64, 106].map((y) => (
                <g key={y}>
                  <rect x="441" y={y} width="40" height="22" rx="2" fill="#090B0E" stroke="#94A3B8" strokeWidth="1.3" />
                  <rect x="445" y={y + 6} width="32" height="6" fill="#DC2626" />
                </g>
              ))}
              <text x="461" y="152" textAnchor="middle" fill="#FCA5A5" fontSize="8.5" fontFamily="JetBrains Mono">
                USB 3.2 G2
              </text>
              <text x="461" y="167" textAnchor="middle" fill="#94A3B8" fontSize="7.5" fontFamily="JetBrains Mono">
                10 Gbps
              </text>
            </g>

            {/* 6. USB Type-C 20/40 Gbps */}
            <g onClick={() => onSelectRearPort('usb-c')} className="cursor-pointer">
              <rect
                x="512"
                y="46"
                width="64"
                height="134"
                rx="6"
                fill={selectedRearPortId === 'usb-c' ? '#102C2B' : '#182226'}
                stroke={selectedRearPortId === 'usb-c' ? '#2DD4BF' : '#334155'}
                strokeWidth={selectedRearPortId === 'usb-c' ? 2.5 : 1.2}
              />
              <rect x="528" y="88" width="32" height="14" rx="7" fill="#060A0B" stroke="#2DD4BF" strokeWidth="1.8" />
              <rect x="534" y="93.5" width="20" height="3" rx="1" fill="#94A3B8" />
              <text x="544" y="130" textAnchor="middle" fill="#2DD4BF" fontSize="8.5" fontFamily="JetBrains Mono">
                TYPE-C
              </text>
              <text x="544" y="152" textAnchor="middle" fill="#94A3B8" fontSize="7.5" fontFamily="JetBrains Mono">
                20-40G
              </text>
            </g>

            {/* 7. RJ-45 2.5G LAN */}
            <g onClick={() => onSelectRearPort('rj45-lan')} className="cursor-pointer">
              <rect
                x="590"
                y="46"
                width="74"
                height="134"
                rx="6"
                fill={selectedRearPortId === 'rj45-lan' ? '#0F2A20' : '#182226'}
                stroke={selectedRearPortId === 'rj45-lan' ? '#22D395' : '#334155'}
                strokeWidth={selectedRearPortId === 'rj45-lan' ? 2.5 : 1.2}
              />
              {/* Link/Act LEDs */}
              <rect x="606" y="64" width="8" height="6" rx="1" fill="#22D395" />
              <rect x="640" y="64" width="8" height="6" rx="1" fill="#F59E0B" />
              {/* RJ45 port body */}
              <path
                d="M605 74 H649 V114 H639 V122 H615 V114 H605 Z"
                fill="#070B0D"
                stroke="#94A3B8"
                strokeWidth="1.6"
              />
              {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
                <line
                  key={i}
                  x1={611 + i * 4.5}
                  y1="78"
                  x2={611 + i * 4.5}
                  y2="88"
                  stroke="#E2B35B"
                  strokeWidth="1.2"
                />
              ))}
              <text x="627" y="152" textAnchor="middle" fill="#22D395" fontSize="8.5" fontFamily="JetBrains Mono">
                2.5G LAN
              </text>
              <text x="627" y="167" textAnchor="middle" fill="#94A3B8" fontSize="7.5" fontFamily="JetBrains Mono">
                RJ-45
              </text>
            </g>

            {/* 8. Wi-Fi RP-SMA Antenna */}
            <g onClick={() => onSelectRearPort('wifi-sma')} className="cursor-pointer">
              <rect
                x="678"
                y="46"
                width="54"
                height="134"
                rx="6"
                fill={selectedRearPortId === 'wifi-sma' ? '#292112' : '#182226'}
                stroke={selectedRearPortId === 'wifi-sma' ? '#E2B35B' : '#334155'}
                strokeWidth={selectedRearPortId === 'wifi-sma' ? 2.5 : 1.2}
              />
              {[80, 118].map((y) => (
                <g key={y}>
                  <circle cx="705" cy={y} r="13" fill="#B47B2B" stroke="#F6D3A0" strokeWidth="1.5" />
                  <circle cx="705" cy={y} r="8" fill="#0F171A" />
                  <circle cx="705" cy={y} r="2.5" fill="#E2B35B" />
                </g>
              ))}
              <text x="705" y="152" textAnchor="middle" fill="#E2B35B" fontSize="8" fontFamily="JetBrains Mono">
                WI-FI 7
              </text>
              <text x="705" y="167" textAnchor="middle" fill="#94A3B8" fontSize="7" fontFamily="JetBrains Mono">
                SMA
              </text>
            </g>

            {/* 9. HD Audio Jacks + Optical S/PDIF */}
            <g onClick={() => onSelectRearPort('audio-jacks')} className="cursor-pointer">
              <rect
                x="746"
                y="46"
                width="96"
                height="134"
                rx="6"
                fill={selectedRearPortId === 'audio-jacks' ? '#1E1B3A' : '#182226'}
                stroke={selectedRearPortId === 'audio-jacks' ? '#818CF8' : '#334155'}
                strokeWidth={selectedRearPortId === 'audio-jacks' ? 2.5 : 1.2}
              />
              {[
                { cx: 772, cy: 76, color: '#3B82F6', lbl: 'IN' },
                { cx: 816, cy: 76, color: '#22C55E', lbl: 'OUT' },
                { cx: 772, cy: 112, color: '#EC4899', lbl: 'MIC' },
                { cx: 816, cy: 112, color: '#F97316', lbl: 'SUB' },
              ].map((j) => (
                <g key={j.lbl}>
                  <circle cx={j.cx} cy={j.cy} r="11" fill="#0A0E12" stroke={j.color} strokeWidth="3" />
                  <circle cx={j.cx} cy={j.cy} r="4.5" fill="#030608" />
                </g>
              ))}
              {/* Optical S/PDIF */}
              <rect x="782" y="135" width="24" height="16" rx="2" fill="#07090C" stroke="#94A3B8" strokeWidth="1.2" />
              <circle cx="794" cy="143" r="3" fill="#EF4444" opacity="0.85" />
              <text x="794" y="169" textAnchor="middle" fill="#A5B4FC" fontSize="7.5" fontFamily="JetBrains Mono">
                AUDIO + SPDIF
              </text>
            </g>

            {/* Bottom callout label strip */}
            <text x="440" y="228" textAnchor="middle" fill="#94A89F" fontSize="12" fontFamily="IBM Plex Sans Arabic">
              انقر على أي منفذ في الشريط المعدني أعلاه لعرض شرحه التفصيلي وسرعته
            </text>
          </svg>
        </div>

        {/* Selected Rear Port Pills */}
        <div className="mt-4 flex flex-wrap gap-2">
          {REAR_IO_PORTS.map((port: RearIOPort) => {
            const active = port.id === selectedRearPortId;
            return (
              <button
                key={port.id}
                type="button"
                onClick={() => onSelectRearPort(port.id)}
                className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-[12px] font-medium border transition-all ${
                  active
                    ? 'bg-white text-[#0F172A] border-white shadow-xs'
                    : 'bg-[#12221C] text-[#CBD5E1] border-[#264237] hover:border-[#4B7564]'
                }`}
              >
                <span
                  className="w-2.5 h-2.5 rounded-full shrink-0"
                  style={{ backgroundColor: port.colorHex }}
                />
                <span>{port.nameAr}</span>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div className="relative rounded-2xl overflow-hidden bg-[#0A1410] border border-[#243E34] shadow-[0_18px_45px_-25px_rgba(10,20,16,0.65)]">
      {/* Blueprint top telemetry strip */}
      <div
        className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 bg-[#0E1C17] border-b border-[#1E362D] text-[11px] font-mono text-[#8CA399]"
        dir="ltr"
      >
        <div className="flex items-center gap-2.5">
          <span className="w-2 h-2 rounded-full bg-[#1EC48A]" />
          <span className="text-[#D1DDD7]">ATX-Z790 // REV 2.4</span>
          <span className="hidden sm:inline text-[#4D6B5E]">|</span>
          <span className="hidden sm:inline">8-LAYER FR-4 PCB</span>
        </div>
        <div className="flex items-center gap-3">
          {showBuses && (
            <span className="text-[#22D395] flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#22D395] animate-pulse" />
              SIGNAL BUSES: LIVE
            </span>
          )}
          <span className="text-[#E2B35B]">305 × 244 mm</span>
        </div>
      </div>

      {/* Main ATX Motherboard Interactive SVG */}
      <div className="relative p-2 sm:p-4 bg-pcb-grid">
        <svg
          viewBox="0 0 820 660"
          className="w-full h-auto block select-none"
          role="img"
          aria-label="مخطط هندسي تفاعلي للوحة الأم ATX يحتوي على 14 مكوّناً قابلاً للنقر"
        >
          <defs>
            {/* Subtle solder-mask sheen */}
            <linearGradient id="pcbBase" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#12261E" />
              <stop offset="50%" stopColor="#0E1E18" />
              <stop offset="100%" stopColor="#0A1612" />
            </linearGradient>

            {/* Brushed metal heatsink */}
            <linearGradient id="metalHeatsink" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#3B4852" />
              <stop offset="50%" stopColor="#263138" />
              <stop offset="100%" stopColor="#1B2328" />
            </linearGradient>

            {/* Silver steel armor */}
            <linearGradient id="steelArmor" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#CBD5E1" />
              <stop offset="50%" stopColor="#94A3B8" />
              <stop offset="100%" stopColor="#64748B" />
            </linearGradient>

            {/* CMOS coin cell silver */}
            <radialGradient id="cmosSilver" cx="38%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#F8FAFC" />
              <stop offset="55%" stopColor="#CBD5E1" />
              <stop offset="100%" stopColor="#64748B" />
            </radialGradient>

            {/* LGA pin matrix pattern */}
            <pattern id="lgaPins" width="6" height="6" patternUnits="userSpaceOnUse">
              <rect width="6" height="6" fill="#171E1B" />
              <circle cx="3" cy="3" r="1.1" fill="#C6923A" opacity="0.65" />
            </pattern>

            {/* Active glow filter */}
            <filter id="busGlow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="2.5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Outer PCB Board Substrate */}
          <rect
            x="38"
            y="28"
            width="748"
            height="604"
            rx="14"
            fill="url(#pcbBase)"
            stroke="#2D5244"
            strokeWidth="2.5"
          />
          {/* Inner copper keep-out silkscreen border */}
          <rect
            x="48"
            y="38"
            width="728"
            height="584"
            rx="10"
            fill="none"
            stroke="#244337"
            strokeWidth="1"
            strokeDasharray="6 4"
          />

          {/* Subtle Decorative Authentic Background Copper Traces */}
          <g stroke="#1C3D30" strokeWidth="1.2" fill="none" opacity="0.9">
            {/* Serpentine length-matching traces: CPU -> RAM */}
            {[146, 158, 170, 182, 194, 206, 218, 230, 242, 254, 266].map((y, idx) => (
              <path
                key={`ram-trace-${y}`}
                d={`M 432 ${y} L ${452 + (idx % 3) * 4} ${y} L ${458 + (idx % 3) * 4} ${
                  y - 4
                } L ${464 + (idx % 3) * 4} ${y + 4} L ${472 + (idx % 3) * 4} ${y} L 520 ${y}`}
              />
            ))}
            {/* CPU -> PCIe x16 parallel traces */}
            {[296, 304, 312, 320, 328, 336, 344, 352, 360, 368].map((x) => (
              <path key={`gpu-trace-${x}`} d={`M ${x} 286 L ${x} 312 L ${x - 22} 334 L ${x - 22} 392`} />
            ))}
            {/* CPU -> PCH DMI diagonal traces */}
            {[392, 400, 408, 416, 424].map((x, i) => (
              <path
                key={`dmi-${x}`}
                d={`M ${x} 286 L ${x + 62} ${348 - i * 4} L ${556 + i * 7} ${348 - i * 4} L ${
                  556 + i * 7
                } 432`}
              />
            ))}
            {/* Audio isolation wavy trace */}
            <path
              d="M 48 424 L 154 424 L 178 448 L 178 622"
              stroke="#C6923A"
              strokeWidth="1.4"
              strokeDasharray="4 2"
              opacity="0.65"
            />
            {/* PCH -> SATA traces */}
            {[462, 472, 482, 492, 502, 512].map((y) => (
              <path key={`sata-t-${y}`} d={`M 656 ${y} L 704 ${y}`} />
            ))}
            {/* Power plane etch lines */}
            <path d="M 664 150 L 712 150 M 664 190 L 712 190 M 664 260 L 712 260" />
            <path d="M 190 578 L 690 578" strokeDasharray="3 5" />
          </g>

          {/* Silkscreen board branding text */}
          <text
            x="520"
            y="62"
            fill="#3B6353"
            fontSize="10"
            fontFamily="JetBrains Mono"
            letterSpacing="2"
          >
            ATLAS-PRO Z790 // ATX
          </text>
          <text
            x="220"
            y="598"
            fill="#3A6051"
            fontSize="7.5"
            fontFamily="JetBrains Mono"
          >
            PCIe 5.0 READY • DUAL-CHANNEL DDR5 • DEBUG LED
          </text>

          {/* 9 ATX Mounting Holes (Gold Standoff Pads) */}
          {mountingHoles.map(([cx, cy], idx) => (
            <g key={`hole-${idx}`}>
              <circle cx={cx} cy={cy} r="9" fill="#13261E" stroke="#C6923A" strokeWidth="1.5" strokeDasharray="2 1.5" />
              <circle cx={cx} cy={cy} r="5.2" fill="#060B09" stroke="#9E7227" strokeWidth="1" />
            </g>
          ))}

          {/* ===================================================== */}
          {/* 12. REAR I/O SHIELD BLOCK                             */}
          {/* ===================================================== */}
          <g
            onClick={() => onSelectPart('rear-io')}
            onMouseEnter={() => onHoverPart('rear-io')}
            onMouseLeave={() => onHoverPart(null)}
            opacity={getPartOpacity('rear-io')}
            className="cursor-pointer transition-opacity duration-200"
          >
            <rect
              x="54"
              y="78"
              width="124"
              height="294"
              rx="6"
              fill="url(#metalHeatsink)"
              stroke={getStroke('rear-io', '#4E606B')}
              strokeWidth={isHighlighted('rear-io') ? 3 : 1.5}
            />
            {/* Individual metal port enclosures inside I/O armor */}
            {[94, 146, 198, 252, 306].map((y, idx) => (
              <rect
                key={`io-box-${y}`}
                x="62"
                y={y}
                width="108"
                height={idx === 4 ? 52 : 42}
                rx="3"
                fill="#182227"
                stroke="#3A4C55"
                strokeWidth="1"
              />
            ))}
            <text x="116" y="119" textAnchor="middle" fill="#94A3B8" fontSize="8" fontFamily="JetBrains Mono">
              USB 2.0 / FLASH
            </text>
            <text x="116" y="171" textAnchor="middle" fill="#94A3B8" fontSize="8" fontFamily="JetBrains Mono">
              HDMI / DP 1.4
            </text>
            <text x="116" y="223" textAnchor="middle" fill="#60A5FA" fontSize="8" fontFamily="JetBrains Mono">
              USB 3.2 G1/G2
            </text>
            <text x="116" y="277" textAnchor="middle" fill="#22D395" fontSize="8" fontFamily="JetBrains Mono">
              2.5GbE + USB-C
            </text>
            <text x="116" y="335" textAnchor="middle" fill="#E2B35B" fontSize="8" fontFamily="JetBrains Mono">
              WIFI 7 + AUDIO
            </text>
            <text
              x="116"
              y="386"
              textAnchor="middle"
              fill="#7A948A"
              fontSize="8.5"
              fontFamily="JetBrains Mono"
            >
              REAR I/O ARMOR
            </text>
          </g>

          {/* ===================================================== */}
          {/* 03. EPS 8+4 PIN CPU POWER                             */}
          {/* ===================================================== */}
          <g
            onClick={() => onSelectPart('eps-power')}
            onMouseEnter={() => onHoverPart('eps-power')}
            onMouseLeave={() => onHoverPart(null)}
            opacity={getPartOpacity('eps-power')}
            className="cursor-pointer transition-opacity duration-200"
          >
            <rect
              x="198"
              y="46"
              width="98"
              height="34"
              rx="4"
              fill="#14181A"
              stroke={getStroke('eps-power', '#64748B')}
              strokeWidth={isHighlighted('eps-power') ? 3 : 1.5}
            />
            {/* 8-pin + 4-pin cavities */}
            {[0, 1, 2, 3, 4, 5].map((col) =>
              [0, 1].map((row) => (
                <rect
                  key={`eps-${col}-${row}`}
                  x={206 + col * 14 + (col >= 4 ? 4 : 0)}
                  y={52 + row * 12}
                  width="9"
                  height="9"
                  rx="1.5"
                  fill="#070A0B"
                  stroke="#E8A849"
                  strokeWidth="0.9"
                />
              ))
            )}
            <text
              x="312"
              y="66"
              fill="#94A89F"
              fontSize="8"
              fontFamily="JetBrains Mono"
            >
              CPU_PWR 8+4P
            </text>
          </g>

          {/* ===================================================== */}
          {/* 02. VRM SYSTEM & HEATSINKS                            */}
          {/* ===================================================== */}
          <g
            onClick={() => onSelectPart('vrm-system')}
            onMouseEnter={() => onHoverPart('vrm-system')}
            onMouseLeave={() => onHoverPart(null)}
            opacity={getPartOpacity('vrm-system')}
            className="cursor-pointer transition-opacity duration-200"
          >
            {/* Left VRM Heatsink */}
            <rect
              x="192"
              y="108"
              width="48"
              height="182"
              rx="5"
              fill="url(#metalHeatsink)"
              stroke={getStroke('vrm-system', '#5A6D77')}
              strokeWidth={isHighlighted('vrm-system') ? 3 : 1.5}
            />
            {[124, 140, 156, 172, 188, 204, 220, 236, 252, 268].map((y) => (
              <line key={`lvrm-${y}`} x1="198" y1={y} x2="234" y2={y} stroke="#141C20" strokeWidth="2.5" />
            ))}

            {/* Top VRM Heatsink */}
            <rect
              x="252"
              y="88"
              width="192"
              height="32"
              rx="5"
              fill="url(#metalHeatsink)"
              stroke={getStroke('vrm-system', '#5A6D77')}
              strokeWidth={isHighlighted('vrm-system') ? 3 : 1.5}
            />
            {[268, 286, 304, 322, 340, 358, 376, 394, 412, 430].map((x) => (
              <line key={`tvrm-${x}`} x1={x} y1="92" x2={x} y2="116" stroke="#141C20" strokeWidth="2.5" />
            ))}

            {/* Vertical VRM Chokes (Square R68 Inductors) */}
            {[126, 146, 166, 186, 206, 226, 246, 266].map((y) => (
              <g key={`choke-v-${y}`}>
                <rect x="246" y={y} width="16" height="15" rx="2" fill="#2A3237" stroke="#64748B" strokeWidth="0.9" />
                <text x="254" y={y + 10} textAnchor="middle" fill="#CBD5E1" fontSize="5" fontFamily="JetBrains Mono">
                  R68
                </text>
              </g>
            ))}
            {/* Vertical Solid Capacitors */}
            {[134, 158, 182, 206, 230, 254, 274].map((y) => (
              <circle
                key={`cap-v-${y}`}
                cx="270"
                cy={y}
                r="5.2"
                fill="#475569"
                stroke="#E2B35B"
                strokeWidth="1"
              />
            ))}
            {/* Top VRM Chokes */}
            {[286, 308, 330, 352, 374, 396, 418].map((x) => (
              <rect
                key={`choke-h-${x}`}
                x={x}
                y="124"
                width="16"
                height="13"
                rx="2"
                fill="#2A3237"
                stroke="#64748B"
                strokeWidth="0.9"
              />
            ))}
            <text
              x="216"
              y="304"
              textAnchor="middle"
              fill="#E8A849"
              fontSize="7.5"
              fontFamily="JetBrains Mono"
            >
              VRM 16+2
            </text>
          </g>

          {/* ===================================================== */}
          {/* 01. CPU SOCKET (LGA 1700 / AM5)                       */}
          {/* ===================================================== */}
          <g
            onClick={() => onSelectPart('cpu-socket')}
            onMouseEnter={() => onHoverPart('cpu-socket')}
            onMouseLeave={() => onHoverPart(null)}
            opacity={getPartOpacity('cpu-socket')}
            className="cursor-pointer transition-opacity duration-200"
          >
            {/* Cooler mounting backplate holes */}
            {[
              [286, 146],
              [426, 146],
              [286, 280],
              [426, 280],
            ].map(([cx, cy], idx) => (
              <circle key={`cm-${idx}`} cx={cx} cy={cy} r="5" fill="#0A120E" stroke="#94A3B8" strokeWidth="1.2" />
            ))}
            {/* Socket outer steel ILM bracket */}
            <rect
              x="294"
              y="152"
              width="124"
              height="122"
              rx="8"
              fill="#273138"
              stroke={getStroke('cpu-socket', '#94A3B8')}
              strokeWidth={isHighlighted('cpu-socket') ? 3.5 : 2}
            />
            {/* Inner recessed steel load plate */}
            <rect
              x="306"
              y="164"
              width="100"
              height="98"
              rx="5"
              fill="url(#lgaPins)"
              stroke="#C6923A"
              strokeWidth="1.4"
            />
            {/* Center SMD capacitor cavity */}
            <rect x="338" y="196" width="36" height="34" rx="2" fill="#0F1F18" stroke="#365A4B" strokeWidth="1" />
            <text x="356" y="210" textAnchor="middle" fill="#E2B35B" fontSize="8" fontWeight="600" fontFamily="JetBrains Mono">
              CPU
            </text>
            <text x="356" y="221" textAnchor="middle" fill="#94A89F" fontSize="6.5" fontFamily="JetBrains Mono">
              LGA/AM5
            </text>
            {/* Pin-1 Gold Alignment Triangle */}
            <polygon points="309,259 321,259 309,247" fill="#E2B35B" />
            {/* Retention arm lever */}
            <path
              d="M 423 160 L 423 272 L 414 278"
              fill="none"
              stroke="#CBD5E1"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
            <circle cx="423" cy="160" r="4" fill="#94A3B8" />
          </g>

          {/* ===================================================== */}
          {/* 05. 4× DDR5 DIMM RAM SLOTS                            */}
          {/* ===================================================== */}
          <g
            onClick={() => onSelectPart('dimm-slots')}
            onMouseEnter={() => onHoverPart('dimm-slots')}
            onMouseLeave={() => onHoverPart(null)}
            opacity={getPartOpacity('dimm-slots')}
            className="cursor-pointer transition-opacity duration-200"
          >
            {/* Outer highlight hitbox */}
            <rect
              x="512"
              y="84"
              width="150"
              height="252"
              rx="8"
              fill={isHighlighted('dimm-slots') ? 'rgba(34,211,149,0.08)' : 'transparent'}
              stroke={getStroke('dimm-slots', 'transparent')}
              strokeWidth={isHighlighted('dimm-slots') ? 2.5 : 1}
              strokeDasharray={isHighlighted('dimm-slots') ? 'none' : '4 3'}
            />
            {[
              { x: 526, label: 'A1', primary: false },
              { x: 560, label: 'A2*', primary: true },
              { x: 594, label: 'B1', primary: false },
              { x: 628, label: 'B2*', primary: true },
            ].map((slot) => (
              <g key={slot.label}>
                {/* Top latch */}
                <rect x={slot.x + 2} y="92" width="18" height="12" rx="2" fill={slot.primary ? '#CBD5E1' : '#475569'} />
                {/* Slot body */}
                <rect
                  x={slot.x}
                  y="104"
                  width="22"
                  height="208"
                  rx="2.5"
                  fill="#0B1113"
                  stroke={slot.primary ? '#22D395' : '#475569'}
                  strokeWidth={slot.primary ? 1.7 : 1.2}
                />
                {/* Gold pin channel */}
                <line x1={slot.x + 11} y1="109" x2={slot.x + 11} y2="210" stroke="#C6923A" strokeWidth="2.2" strokeDasharray="2 2" />
                {/* DDR5 Key Notch */}
                <rect x={slot.x + 5} y="212" width="12" height="7" fill={slot.primary ? '#22D395' : '#64748B'} />
                <line x1={slot.x + 11} y1="222" x2={slot.x + 11} y2="307" stroke="#C6923A" strokeWidth="2.2" strokeDasharray="2 2" />
                {/* Bottom latch */}
                <rect x={slot.x + 2} y="312" width="18" height="10" rx="2" fill={slot.primary ? '#CBD5E1' : '#475569'} />
                {/* Silkscreen slot name */}
                <text
                  x={slot.x + 11}
                  y="333"
                  textAnchor="middle"
                  fill={slot.primary ? '#22D395' : '#7D968C'}
                  fontSize="7.5"
                  fontFamily="JetBrains Mono"
                >
                  {slot.label}
                </text>
              </g>
            ))}
            <text x="587" y="79" textAnchor="middle" fill="#22D395" fontSize="8" fontFamily="JetBrains Mono">
              DDR5 DIMM (A2/B2 FIRST)
            </text>
          </g>

          {/* ===================================================== */}
          {/* 04. ATX 24-PIN MAIN POWER                             */}
          {/* ===================================================== */}
          <g
            onClick={() => onSelectPart('atx-24pin')}
            onMouseEnter={() => onHoverPart('atx-24pin')}
            onMouseLeave={() => onHoverPart(null)}
            opacity={getPartOpacity('atx-24pin')}
            className="cursor-pointer transition-opacity duration-200"
          >
            <rect
              x="714"
              y="138"
              width="40"
              height="182"
              rx="4"
              fill="#111619"
              stroke={getStroke('atx-24pin', '#64748B')}
              strokeWidth={isHighlighted('atx-24pin') ? 3 : 1.6}
            />
            {/* Retention latch on outer right edge */}
            <rect x="754" y="212" width="6" height="34" rx="1.5" fill="#475569" />
            {/* 12×2 = 24 Pin Cavities */}
            {Array.from({ length: 12 }).map((_, row) =>
              [0, 1].map((col) => (
                <rect
                  key={`atx-${row}-${col}`}
                  x={721 + col * 14}
                  y={146 + row * 14}
                  width="10"
                  height="10"
                  rx={row % 2 === col ? 1 : 2.5}
                  fill="#070A0B"
                  stroke="#E8A849"
                  strokeWidth="0.85"
                />
              ))
            )}
            <text
              x="706"
              y="229"
              textAnchor="middle"
              transform="rotate(-90 706 229)"
              fill="#E8A849"
              fontSize="7.5"
              fontFamily="JetBrains Mono"
            >
              ATX 24-PIN PWR
            </text>
          </g>

          {/* ===================================================== */}
          {/* 08. M.2 NVMe SSD SLOTS (PRIMARY + SECONDARY)          */}
          {/* ===================================================== */}
          <g
            onClick={() => onSelectPart('m2-nvme')}
            onMouseEnter={() => onHoverPart('m2-nvme')}
            onMouseLeave={() => onHoverPart(null)}
            opacity={getPartOpacity('m2-nvme')}
            className="cursor-pointer transition-opacity duration-200"
          >
            {/* Primary M2_1 slot (between CPU and GPU) with sleek heatsink */}
            <rect
              x="212"
              y="326"
              width="224"
              height="42"
              rx="4"
              fill="#182B2A"
              stroke={getStroke('m2-nvme', '#2DD4BF')}
              strokeWidth={isHighlighted('m2-nvme') ? 3 : 1.5}
            />
            {/* M.2 M-Key Connector on right */}
            <rect x="412" y="330" width="20" height="34" rx="2" fill="#0B1113" stroke="#94A3B8" strokeWidth="1" />
            {/* Standoff screw holes (2242, 2260, 2280) */}
            {[226, 268, 304].map((x) => (
              <circle key={`m2s-${x}`} cx={x} cy="347" r="4" fill="#0C1713" stroke="#C6923A" strokeWidth="1.2" />
            ))}
            {/* Heatsink etched stripe */}
            <rect x="242" y="334" width="162" height="26" rx="2" fill="#1E3436" stroke="#2DD4BF" strokeWidth="0.7" opacity="0.8" />
            <text x="323" y="350" textAnchor="middle" fill="#99F6E4" fontSize="8" fontFamily="JetBrains Mono">
              M2_1 // PCIe 5.0 NVMe 2280
            </text>

            {/* Secondary M2_2 slot (exposed drive below GPU) */}
            <rect
              x="212"
              y="446"
              width="196"
              height="34"
              rx="3"
              fill="#132222"
              stroke={getStroke('m2-nvme', '#2C5C59')}
              strokeWidth={isHighlighted('m2-nvme') ? 2.5 : 1.2}
              strokeDasharray="3 2"
            />
            <rect x="388" y="450" width="16" height="26" rx="1.5" fill="#0B1113" stroke="#64748B" strokeWidth="1" />
            <circle cx="224" cy="463" r="3.5" fill="#0C1713" stroke="#C6923A" strokeWidth="1" />
            <text x="306" y="466" textAnchor="middle" fill="#5EEAD4" fontSize="7" fontFamily="JetBrains Mono">
              M2_2 // PCIe 4.0 x4
            </text>
          </g>

          {/* ===================================================== */}
          {/* 06. PRIMARY PCIe 5.0 x16 ARMORED SLOT                 */}
          {/* ===================================================== */}
          <g
            onClick={() => onSelectPart('pcie-x16')}
            onMouseEnter={() => onHoverPart('pcie-x16')}
            onMouseLeave={() => onHoverPart(null)}
            opacity={getPartOpacity('pcie-x16')}
            className="cursor-pointer transition-opacity duration-200"
          >
            {/* Steel armor outer sleeve */}
            <rect
              x="198"
              y="391"
              width="256"
              height="26"
              rx="3.5"
              fill="url(#steelArmor)"
              stroke={getStroke('pcie-x16', '#E2E8F0')}
              strokeWidth={isHighlighted('pcie-x16') ? 3.2 : 1.4}
            />
            {/* Dark inner contact slot */}
            <rect x="205" y="398" width="232" height="12" rx="1.5" fill="#070B0E" />
            {/* Gold contact comb */}
            <line x1="209" y1="404" x2="254" y2="404" stroke="#E2B35B" strokeWidth="2.4" strokeDasharray="2 1.8" />
            {/* PCIe notch bridge */}
            <rect x="256" y="397" width="8" height="14" fill="#94A3B8" />
            <line x1="268" y1="404" x2="432" y2="404" stroke="#E2B35B" strokeWidth="2.4" strokeDasharray="2 1.8" />
            {/* Butterfly retention latch */}
            <path
              d="M 442 393 L 465 390 L 468 404 L 465 418 L 442 415 Z"
              fill="#334155"
              stroke="#CBD5E1"
              strokeWidth="1"
            />
            <text x="326" y="430" textAnchor="middle" fill="#93C5FD" fontSize="8" fontFamily="JetBrains Mono">
              PCIEX16_1 // GEN 5.0 (STEEL ARMOR — GPU)
            </text>
          </g>

          {/* ===================================================== */}
          {/* 07. SECONDARY PCIe x1 / x4 SLOTS                      */}
          {/* ===================================================== */}
          <g
            onClick={() => onSelectPart('pcie-secondary')}
            onMouseEnter={() => onHoverPart('pcie-secondary')}
            onMouseLeave={() => onHoverPart(null)}
            opacity={getPartOpacity('pcie-secondary')}
            className="cursor-pointer transition-opacity duration-200"
          >
            {/* PCIe x1 */}
            <rect
              x="198"
              y="490"
              width="76"
              height="18"
              rx="2"
              fill="#0E1418"
              stroke={getStroke('pcie-secondary', '#60A5FA')}
              strokeWidth={isHighlighted('pcie-secondary') ? 2.8 : 1.3}
            />
            <line x1="204" y1="499" x2="268" y2="499" stroke="#C6923A" strokeWidth="2" strokeDasharray="2 2" />
            <text x="284" y="502" fill="#93C5FD" fontSize="7" fontFamily="JetBrains Mono">
              PCIe x1
            </text>

            {/* Full-length wired x4 slot */}
            <rect
              x="198"
              y="522"
              width="234"
              height="22"
              rx="2.5"
              fill="#0E1418"
              stroke={getStroke('pcie-secondary', '#60A5FA')}
              strokeWidth={isHighlighted('pcie-secondary') ? 3 : 1.4}
            />
            <line x1="205" y1="533" x2="248" y2="533" stroke="#C6923A" strokeWidth="2" strokeDasharray="2 2" />
            <rect x="250" y="526" width="7" height="14" fill="#475569" />
            <line x1="261" y1="533" x2="342" y2="533" stroke="#C6923A" strokeWidth="2" strokeDasharray="2 2" />
            <text x="315" y="556" textAnchor="middle" fill="#7FA4D8" fontSize="7.2" fontFamily="JetBrains Mono">
              PCIEX16_2 (WIRED x4 • CHIPSET)
            </text>
          </g>

          {/* ===================================================== */}
          {/* 11. BIOS SPI FLASH & CMOS BATTERY (CR2032)            */}
          {/* ===================================================== */}
          <g
            onClick={() => onSelectPart('bios-cmos')}
            onMouseEnter={() => onHoverPart('bios-cmos')}
            onMouseLeave={() => onHoverPart(null)}
            opacity={getPartOpacity('bios-cmos')}
            className="cursor-pointer transition-opacity duration-200"
          >
            {/* Battery socket */}
            <circle
              cx="466"
              cy="462"
              r="28"
              fill="#111619"
              stroke={getStroke('bios-cmos', '#94A3B8')}
              strokeWidth={isHighlighted('bios-cmos') ? 3 : 1.6}
            />
            {/* Silver coin cell */}
            <circle cx="466" cy="462" r="22" fill="url(#cmosSilver)" />
            <text x="466" y="458" textAnchor="middle" fill="#1E293B" fontSize="6.5" fontWeight="700" fontFamily="JetBrains Mono">
              CR2032
            </text>
            <text x="466" y="468" textAnchor="middle" fill="#334155" fontSize="5.8" fontFamily="JetBrains Mono">
              + 3V LI
            </text>
            {/* Retaining clip */}
            <rect x="490" y="455" width="7" height="14" rx="1.5" fill="#CBD5E1" />

            {/* UEFI SPI Flash 8-pin Chip right underneath */}
            <rect
              x="448"
              y="502"
              width="36"
              height="24"
              rx="2.5"
              fill="#12161B"
              stroke={getStroke('bios-cmos', '#818CF8')}
              strokeWidth={isHighlighted('bios-cmos') ? 2.5 : 1.2}
            />
            {[454, 462, 470, 478].map((x) => (
              <g key={`biospin-${x}`}>
                <line x1={x} y1="498" x2={x} y2="502" stroke="#CBD5E1" strokeWidth="1.8" />
                <line x1={x} y1="526" x2={x} y2="530" stroke="#CBD5E1" strokeWidth="1.8" />
              </g>
            ))}
            <text x="466" y="517" textAnchor="middle" fill="#C7D2FE" fontSize="6.2" fontFamily="JetBrains Mono">
              BIOS
            </text>
            <text x="466" y="541" textAnchor="middle" fill="#94A89F" fontSize="6.5" fontFamily="JetBrains Mono">
              CMOS + UEFI
            </text>
          </g>

          {/* ===================================================== */}
          {/* 10. CHIPSET / PCH HEATSINK                            */}
          {/* ===================================================== */}
          <g
            onClick={() => onSelectPart('chipset-pch')}
            onMouseEnter={() => onHoverPart('chipset-pch')}
            onMouseLeave={() => onHoverPart(null)}
            opacity={getPartOpacity('chipset-pch')}
            className="cursor-pointer transition-opacity duration-200"
          >
            <polygon
              points="526,434 658,434 658,538 638,558 526,558"
              fill="url(#metalHeatsink)"
              stroke={getStroke('chipset-pch', '#64748B')}
              strokeWidth={isHighlighted('chipset-pch') ? 3.2 : 1.8}
            />
            {/* Geometric diagonal machined accents */}
            <line x1="538" y1="446" x2="646" y2="446" stroke="#C6923A" strokeWidth="2" opacity="0.7" />
            <line x1="538" y1="544" x2="626" y2="544" stroke="#475569" strokeWidth="1.2" />
            <path d="M538 458 L560 458 L544 532" fill="none" stroke="#1E293B" strokeWidth="2" />
            <text x="592" y="488" textAnchor="middle" fill="#E2E8F0" fontSize="11" fontWeight="700" fontFamily="JetBrains Mono" letterSpacing="1.5">
              CHIPSET
            </text>
            <text x="592" y="505" textAnchor="middle" fill="#A5B4FC" fontSize="8.5" fontFamily="JetBrains Mono">
              PCH // DMI 4.0
            </text>
            <text x="592" y="522" textAnchor="middle" fill="#94A3B8" fontSize="6.8" fontFamily="JetBrains Mono">
              I/O CONTROLLER HUB
            </text>
          </g>

          {/* ===================================================== */}
          {/* 09. SATA III 6Gb/s PORTS                              */}
          {/* ===================================================== */}
          <g
            onClick={() => onSelectPart('sata-ports')}
            onMouseEnter={() => onHoverPart('sata-ports')}
            onMouseLeave={() => onHoverPart(null)}
            opacity={getPartOpacity('sata-ports')}
            className="cursor-pointer transition-opacity duration-200"
          >
            <rect
              x="706"
              y="436"
              width="52"
              height="112"
              rx="4"
              fill="#0D1417"
              stroke={getStroke('sata-ports', '#2DD4BF')}
              strokeWidth={isHighlighted('sata-ports') ? 3 : 1.5}
            />
            {[446, 480, 514].map((y, idx) => (
              <g key={`sata-${y}`}>
                <rect x="713" y={y} width="38" height="24" rx="2" fill="#182428" stroke="#475569" strokeWidth="1" />
                {/* L-shaped SATA key symbol */}
                <path
                  d={`M 720 ${y + 9} H 742 V ${y + 15} H 737 V ${y + 12} H 720 Z`}
                  fill="#2DD4BF"
                  opacity="0.85"
                />
                <text x="732" y={y + 21} textAnchor="middle" fill="#94A3B8" fontSize="5" fontFamily="JetBrains Mono">
                  SATA {idx * 2 + 1}/{idx * 2 + 2}
                </text>
              </g>
            ))}
            <text
              x="697"
              y="492"
              textAnchor="middle"
              transform="rotate(-90 697 492)"
              fill="#5EEAD4"
              fontSize="7.2"
              fontFamily="JetBrains Mono"
            >
              6× SATA 6Gb/s
            </text>
          </g>

          {/* ===================================================== */}
          {/* 13. ISOLATED AUDIO SECTION                            */}
          {/* ===================================================== */}
          <g
            onClick={() => onSelectPart('audio-section')}
            onMouseEnter={() => onHoverPart('audio-section')}
            onMouseLeave={() => onHoverPart(null)}
            opacity={getPartOpacity('audio-section')}
            className="cursor-pointer transition-opacity duration-200"
          >
            <rect
              x="58"
              y="438"
              width="108"
              height="146"
              rx="6"
              fill={isHighlighted('audio-section') ? 'rgba(129,140,248,0.1)' : 'rgba(198,146,58,0.05)'}
              stroke={getStroke('audio-section', '#C6923A')}
              strokeWidth={isHighlighted('audio-section') ? 2.8 : 1.2}
              strokeDasharray="4 2"
            />
            {/* Realtek Audio Codec Chip */}
            <rect x="78" y="462" width="42" height="42" rx="4" fill="#14181C" stroke="#94A3B8" strokeWidth="1.2" />
            <text x="99" y="481" textAnchor="middle" fill="#E2B35B" fontSize="6.5" fontFamily="JetBrains Mono">
              REALTEK
            </text>
            <text x="99" y="492" textAnchor="middle" fill="#CBD5E1" fontSize="6" fontFamily="JetBrains Mono">
              ALC1220
            </text>
            {/* 5 Gold Nichicon Audio Capacitors */}
            {[
              [140, 462],
              [140, 484],
              [140, 506],
              [82, 534],
              [106, 534],
              [130, 534],
            ].map(([cx, cy], idx) => (
              <g key={`acap-${idx}`}>
                <circle cx={cx} cy={cy} r="7.5" fill="#B47B2B" stroke="#F6D3A0" strokeWidth="1" />
                <circle cx={cx} cy={cy} r="4" fill="#E2B35B" opacity="0.6" />
              </g>
            ))}
            <text x="112" y="566" textAnchor="middle" fill="#E2B35B" fontSize="7" fontFamily="JetBrains Mono">
              ISOLATED HD AUDIO
            </text>
          </g>

          {/* ===================================================== */}
          {/* 14. FAN, USB & FRONT PANEL HEADERS                    */}
          {/* ===================================================== */}
          <g
            onClick={() => onSelectPart('headers-io')}
            onMouseEnter={() => onHoverPart('headers-io')}
            onMouseLeave={() => onHoverPart(null)}
            opacity={getPartOpacity('headers-io')}
            className="cursor-pointer transition-opacity duration-200"
          >
            {/* Top CPU_FAN / AIO_PUMP indicator */}
            <rect
              x="448"
              y="48"
              width="52"
              height="16"
              rx="2"
              fill="#111619"
              stroke={getStroke('headers-io', '#818CF8')}
              strokeWidth={isHighlighted('headers-io') ? 2.5 : 1.1}
            />
            {[456, 466, 476, 486].map((x) => (
              <circle key={`cfan-${x}`} cx={x} cy="56" r="1.8" fill="#E2B35B" />
            ))}
            <text x="474" y="75" textAnchor="middle" fill="#A5B4FC" fontSize="6.2" fontFamily="JetBrains Mono">
              CPU_FAN
            </text>

            {/* USB 3.2 Front header on right edge */}
            <rect
              x="718"
              y="346"
              width="34"
              height="68"
              rx="3"
              fill="#0E1726"
              stroke={getStroke('headers-io', '#60A5FA')}
              strokeWidth={isHighlighted('headers-io') ? 2.5 : 1.2}
            />
            <text
              x="735"
              y="380"
              textAnchor="middle"
              transform="rotate(-90 735 380)"
              fill="#93C5FD"
              fontSize="6.5"
              fontFamily="JetBrains Mono"
            >
              USB3_HDR
            </text>

            {/* Bottom Pin Header Strip */}
            <rect
              x="194"
              y="586"
              width="538"
              height="32"
              rx="5"
              fill={isHighlighted('headers-io') ? 'rgba(129,140,248,0.14)' : 'rgba(15,23,42,0.45)'}
              stroke={getStroke('headers-io', '#475569')}
              strokeWidth={isHighlighted('headers-io') ? 2.6 : 1.2}
            />
            {[
              { x: 206, w: 48, lbl: 'HD_AUD', color: '#E2B35B' },
              { x: 268, w: 50, lbl: '5V_ARGB', color: '#F472B6' },
              { x: 332, w: 54, lbl: 'SYS_FAN1', color: '#CBD5E1' },
              { x: 400, w: 66, lbl: 'USB2_INT', color: '#94A3B8' },
              { x: 482, w: 66, lbl: 'SYS_FAN2', color: '#CBD5E1' },
              { x: 564, w: 58, lbl: 'TPM_SPI', color: '#A5B4FC' },
              { x: 636, w: 82, lbl: 'F_PANEL', color: '#22D395' },
            ].map((hdr) => (
              <g key={hdr.lbl}>
                <rect x={hdr.x} y="592" width={hdr.w} height="12" rx="1.5" fill="#090D10" stroke={hdr.color} strokeWidth="0.9" />
                {Array.from({ length: Math.floor(hdr.w / 10) }).map((_, i) => (
                  <circle key={i} cx={hdr.x + 6 + i * 9} cy="598" r="1.4" fill="#E2B35B" />
                ))}
                <text
                  x={hdr.x + hdr.w / 2}
                  y="614"
                  textAnchor="middle"
                  fill={hdr.color}
                  fontSize="5.8"
                  fontFamily="JetBrains Mono"
                >
                  {hdr.lbl}
                </text>
              </g>
            ))}
          </g>

          {/* ===================================================== */}
          {/* ANIMATED SIGNAL BUS OVERLAY                           */}
          {/* ===================================================== */}
          {showBuses && (
            <g className="pointer-events-none" filter="url(#busGlow)">
              {SIGNAL_BUSES.map((bus) => {
                const isRelated =
                  bus.from === selectedPartId ||
                  bus.to === selectedPartId ||
                  bus.from === hoveredPartId ||
                  bus.to === hoveredPartId;
                return (
                  <g key={bus.id} opacity={isRelated ? 1 : 0.42}>
                    {/* Base steady line */}
                    <path
                      d={bus.path}
                      fill="none"
                      stroke={bus.color}
                      strokeWidth={isRelated ? 4 : 2.2}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      opacity={0.28}
                    />
                    {/* Animated flowing dashes */}
                    <path
                      d={bus.path}
                      fill="none"
                      stroke={bus.color}
                      strokeWidth={isRelated ? 3.2 : 2}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className={bus.reverse ? 'animate-bus-flow-reverse' : 'animate-bus-flow'}
                    />
                  </g>
                );
              })}
            </g>
          )}

          {/* ===================================================== */}
          {/* NUMBERED INTERACTIVE CALLOUT MARKERS (01 - 14)        */}
          {/* ===================================================== */}
          {MOTHERBOARD_PARTS.map((part) => {
            const visible = isPartVisible(part);
            const selected = selectedPartId === part.id;
            const hovered = hoveredPartId === part.id;
            const studied = studiedIds.includes(part.id);
            const meta = getSubsystemMeta(part.subsystem);

            return (
              <g
                key={`marker-${part.id}`}
                transform={`translate(${part.markerX}, ${part.markerY})`}
                onClick={() => onSelectPart(part.id)}
                onMouseEnter={() => onHoverPart(part.id)}
                onMouseLeave={() => onHoverPart(null)}
                opacity={visible ? 1 : 0.16}
                className="cursor-pointer transition-opacity duration-200"
                role="button"
                tabIndex={0}
                aria-label={`${part.number} - ${part.nameAr}`}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectPart(part.id);
                  }
                }}
              >
                {/* Animated pulse ring on active selection */}
                {selected && (
                  <circle
                    r="18"
                    fill="none"
                    stroke={meta.darkColor}
                    strokeWidth="2.5"
                    className="animate-node-pulse"
                  />
                )}
                {/* Outer ring */}
                <circle
                  r={selected || hovered ? 16 : 13.5}
                  fill={selected ? meta.darkColor : '#0B1511'}
                  stroke={selected ? '#FFFFFF' : meta.darkColor}
                  strokeWidth={selected ? 2.5 : 2}
                />
                {/* Number text */}
                <text
                  y="3.8"
                  textAnchor="middle"
                  fill={selected ? '#0A1410' : '#FFFFFF'}
                  fontSize="10"
                  fontWeight="700"
                  fontFamily="JetBrains Mono"
                >
                  {part.number}
                </text>

                {/* Studied tiny emerald dot */}
                {studied && (
                  <g transform="translate(11, -10)">
                    <circle r="5" fill="#10B981" stroke="#0B1511" strokeWidth="1.4" />
                    <path
                      d="M -2.2 0 L -0.5 1.8 L 2.5 -1.6"
                      fill="none"
                      stroke="#FFFFFF"
                      strokeWidth="1.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </g>
                )}
              </g>
            );
          })}
        </svg>

        {/* Subtle Floating Hover Label at Bottom Left */}
        {hoveredPart && (
          <div className="pointer-events-none hidden sm:flex items-center gap-2.5 absolute bottom-5 right-5 px-3.5 py-2 rounded-xl bg-[#0B1511]/95 border border-[#2C4E41] shadow-lg backdrop-blur-xs animate-fade-slide">
            <span
              className="w-6 h-6 rounded-full flex items-center justify-center text-[10.5px] font-mono font-bold text-[#0A1410]"
              style={{ backgroundColor: getSubsystemMeta(hoveredPart.subsystem).darkColor }}
            >
              {hoveredPart.number}
            </span>
            <div className="leading-tight">
              <div className="text-[12.5px] font-semibold text-white">{hoveredPart.nameAr}</div>
              <div className="text-[10.5px] font-mono text-[#94A89F]" dir="ltr">
                {hoveredPart.nameEn}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Bus Legend Strip (visible when signal buses toggled ON) */}
      {showBuses && (
        <div className="px-4 py-2.5 bg-[#0E1C17] border-t border-[#1E362D] flex flex-wrap items-center gap-x-5 gap-y-1.5 text-[11px]">
          <span className="text-[#94A89F] font-medium">دليل المسارات الحيّة:</span>
          {[
            { color: '#F59E0B', text: 'الطاقة (+12V / VRM)' },
            { color: '#22D395', text: 'الذاكرة DDR5 (~96 GB/s)' },
            { color: '#60A5FA', text: 'الرسوميات PCIe x16 (64 GB/s)' },
            { color: '#2DD4BF', text: 'التخزين NVMe / SATA' },
            { color: '#818CF8', text: 'ناقل الشريحة DMI 4.0 وBIOS' },
          ].map((item) => (
            <span key={item.text} className="inline-flex items-center gap-1.5 text-[#CBD5E1]">
              <span
                className="w-4 h-0.5 rounded-full"
                style={{ backgroundColor: item.color }}
              />
              {item.text}
            </span>
          ))}
        </div>
      )}
    </div>
  );
};
