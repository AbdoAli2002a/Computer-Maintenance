import React, { useState, useEffect } from 'react';
import {
  Play,
  Pause,
  RotateCcw,
  ChevronRight,
  ChevronLeft,
  Power,
  Cpu,
  Gauge,
} from 'lucide-react';
import {
  BOOT_SEQUENCE_STEPS,
  DATA_FLOW_STEPS,
  MEMORY_HIERARCHY,
} from '../data/simulatorData';

export const DataFlowSimulator: React.FC = () => {
  const [mode, setMode] = useState<'boot' | 'flow'>('boot');
  const [stepIdx, setStepIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const steps = mode === 'boot' ? BOOT_SEQUENCE_STEPS : DATA_FLOW_STEPS;
  const current = steps[stepIdx] || steps[0];

  useEffect(() => {
    setStepIdx(0);
    setIsPlaying(false);
  }, [mode]);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setStepIdx((prev) => {
        if (prev >= steps.length - 1) {
          setIsPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 3200);
    return () => window.clearInterval(timer);
  }, [isPlaying, steps.length]);

  const isNodeActive = (id: string) => current.activeNodes.includes(id);
  const isEdgeActive = (id: string) => current.activeEdges.includes(id);

  return (
    <section
      id="data-flow"
      className="py-16 sm:py-20 bg-white border-b border-[#E2E6EC]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading + Mode Toggle */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 text-[12px] font-mono text-[#2563EB] font-semibold mb-2">
              <span className="inline-block w-5 h-px bg-[#2563EB]" />
              <span dir="ltr">SECTION 03 // LIVE SYSTEM SIMULATOR</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0F172A]">
              كيف يعمل الحاسب؟ — الإقلاع وتدفق البيانات
            </h2>
            <p className="text-[15px] text-[#475569] mt-2">
              تتبّع خطوة بخطوة ماذا يحدث خلال أجزاء من الثانية عند ضغط زر التشغيل أو فتح تطبيق، وراقب تنقّل الطاقة والبيانات بين الوحدات.
            </p>
          </div>

          <div className="inline-flex p-1 rounded-xl bg-[#F1F5F9] border border-[#E2E6EC] self-start">
            <button
              type="button"
              onClick={() => setMode('boot')}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-[13px] font-semibold transition-all ${
                mode === 'boot'
                  ? 'bg-[#0D1814] text-white shadow-xs'
                  : 'text-[#475569] hover:text-[#0F172A]'
              }`}
            >
              <Power className={`w-3.5 h-3.5 ${mode === 'boot' ? 'text-[#E2B35B]' : ''}`} />
              <span>تسلسل الإقلاع (POST)</span>
            </button>
            <button
              type="button"
              onClick={() => setMode('flow')}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-[13px] font-semibold transition-all ${
                mode === 'flow'
                  ? 'bg-[#0D1814] text-white shadow-xs'
                  : 'text-[#475569] hover:text-[#0F172A]'
              }`}
            >
              <Cpu className={`w-3.5 h-3.5 ${mode === 'flow' ? 'text-[#22D395]' : ''}`} />
              <span>دورة تنفيذ أمر وبيانات</span>
            </button>
          </div>
        </div>

        {/* Interactive Block Diagram + Step Explanation */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Dark Architectural SVG Canvas */}
          <div className="lg:col-span-7 rounded-2xl bg-pcb-grid border border-[#243E34] p-4 sm:p-5 flex flex-col justify-between">
            <div
              className="flex items-center justify-between text-[11px] font-mono text-[#94A89F] pb-3 mb-2 border-b border-[#1E352C]"
              dir="ltr"
            >
              <span>{current.code}</span>
              <span className="text-[#E2B35B]">TIMING: {current.duration}</span>
            </div>

            <svg
              viewBox="0 0 700 390"
              className="w-full h-auto my-2 select-none"
              role="img"
              aria-label="مخطط تدفق البيانات والإقلاع بين مكونات الحاسب"
            >
              <defs>
                <filter id="simGlow" x="-25%" y="-25%" width="150%" height="150%">
                  <feGaussianBlur stdDeviation="3" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {/* Connecting Bus Edges */}
              {[
                { id: 'psu-mobo', path: 'M 145 100 L 245 100', color: '#F59E0B', lbl: '24P / 8P +12V', lx: 195, ly: 88 },
                { id: 'mobo-cpu', path: 'M 335 142 L 335 190', color: '#E2B35B', lbl: 'VRM 1.25V / DMI', lx: 386, ly: 170 },
                { id: 'cpu-bios', path: 'M 255 225 L 150 286', color: '#A78BFA', lbl: 'SPI Flash', lx: 185, ly: 245 },
                { id: 'cpu-ram', path: 'M 415 215 L 520 132', color: '#22D395', lbl: 'DDR5 Dual-Ch', lx: 484, ly: 192 },
                { id: 'cpu-storage', path: 'M 335 276 L 335 316', color: '#2DD4BF', lbl: 'NVMe PCIe x4', lx: 382, ly: 300 },
                { id: 'cpu-gpu', path: 'M 415 245 L 520 265', color: '#60A5FA', lbl: 'PCIe 5.0 x16', lx: 468, ly: 242 },
                { id: 'gpu-monitor', path: 'M 595 304 L 595 330', color: '#38BDF8', lbl: 'DP / HDMI', lx: 636, ly: 320 },
              ].map((edge) => {
                const active = isEdgeActive(edge.id);
                return (
                  <g key={edge.id}>
                    <path
                      d={edge.path}
                      fill="none"
                      stroke={active ? edge.color : '#28453A'}
                      strokeWidth={active ? 4.5 : 2}
                      strokeLinecap="round"
                      opacity={active ? 0.35 : 0.7}
                    />
                    <path
                      d={edge.path}
                      fill="none"
                      stroke={active ? edge.color : '#28453A'}
                      strokeWidth={active ? 3 : 1.5}
                      strokeLinecap="round"
                      className={active ? 'animate-bus-flow' : ''}
                      filter={active ? 'url(#simGlow)' : undefined}
                    />
                    <text
                      x={edge.lx}
                      y={edge.ly}
                      textAnchor="middle"
                      fill={active ? edge.color : '#5D7A6E'}
                      fontSize="9"
                      fontFamily="JetBrains Mono"
                      fontWeight={active ? '600' : '400'}
                    >
                      {edge.lbl}
                    </text>
                  </g>
                );
              })}

              {/* Nodes */}
              {[
                { id: 'psu', x: 25, y: 58, w: 120, h: 82, title: 'مزود الطاقة', sub: 'PSU • AC→DC', color: '#F59E0B' },
                { id: 'mobo', x: 245, y: 58, w: 180, h: 82, title: 'اللوحة الأم + VRM', sub: 'Motherboard / PCH', color: '#E2B35B' },
                { id: 'cpu', x: 255, y: 190, w: 160, h: 86, title: 'المعالج المركزي', sub: 'CPU • ALU / Cache', color: '#22D395' },
                { id: 'bios', x: 25, y: 262, w: 132, h: 74, title: 'UEFI / BIOS', sub: 'POST + CMOS', color: '#A78BFA' },
                { id: 'ram', x: 520, y: 68, w: 152, h: 84, title: 'الذاكرة العشوائية', sub: 'DDR5 RAM (~60ns)', color: '#22D395' },
                { id: 'storage', x: 245, y: 316, w: 180, h: 58, title: 'التخزين الدائم', sub: 'NVMe SSD (~50µs)', color: '#2DD4BF' },
                { id: 'gpu', x: 520, y: 222, w: 152, h: 82, title: 'بطاقة الرسوميات', sub: 'GPU + VRAM', color: '#60A5FA' },
                { id: 'monitor', x: 520, y: 330, w: 152, h: 46, title: 'الشاشة والعرض', sub: 'Display Output', color: '#38BDF8' },
              ].map((n) => {
                const active = isNodeActive(n.id);
                return (
                  <g key={n.id} className="transition-all duration-300">
                    <rect
                      x={n.x}
                      y={n.y}
                      width={n.w}
                      height={n.h}
                      rx="10"
                      fill={active ? '#152B23' : '#0E1C17'}
                      stroke={active ? n.color : '#28453A'}
                      strokeWidth={active ? 2.5 : 1.3}
                      filter={active ? 'url(#simGlow)' : undefined}
                    />
                    {/* Active LED corner dot */}
                    <circle
                      cx={n.x + n.w - 14}
                      cy={n.y + 14}
                      r="4"
                      fill={active ? n.color : '#2A453B'}
                    />
                    <text
                      x={n.x + n.w / 2}
                      y={n.y + n.h / 2 - (n.h > 50 ? 4 : 2)}
                      textAnchor="middle"
                      fill={active ? '#FFFFFF' : '#8CA399'}
                      fontSize={n.h > 50 ? '13.5' : '11.5'}
                      fontWeight="700"
                      fontFamily="IBM Plex Sans Arabic"
                    >
                      {n.title}
                    </text>
                    <text
                      x={n.x + n.w / 2}
                      y={n.y + n.h / 2 + (n.h > 50 ? 15 : 13)}
                      textAnchor="middle"
                      fill={active ? n.color : '#5B756A'}
                      fontSize="9.5"
                      fontFamily="JetBrains Mono"
                    >
                      {n.sub}
                    </text>
                  </g>
                );
              })}
            </svg>

            {/* Playback Controls */}
            <div className="pt-3 mt-2 border-t border-[#1E352C] flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    if (stepIdx >= steps.length - 1 && !isPlaying) setStepIdx(0);
                    setIsPlaying((p) => !p);
                  }}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#1EC48A] text-[#0A1410] text-[12.5px] font-bold hover:bg-[#34D399] transition-colors"
                >
                  {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                  <span>{isPlaying ? 'إيقاف مؤقت' : 'تشغيل تلقائي'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setIsPlaying(false);
                    setStepIdx(0);
                  }}
                  className="p-2 rounded-lg bg-[#142720] text-[#CBD5E1] border border-[#28453A] hover:text-white transition-colors"
                  aria-label="إعادة من البداية"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  disabled={stepIdx === 0}
                  onClick={() => {
                    setIsPlaying(false);
                    setStepIdx((s) => Math.max(0, s - 1));
                  }}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#142720] text-[#CBD5E1] border border-[#28453A] text-[12px] disabled:opacity-35 hover:text-white transition-colors"
                >
                  <ChevronRight className="w-3.5 h-3.5" />
                  <span>السابق</span>
                </button>
                <span className="px-2 text-[12px] font-mono text-[#E2B35B]" dir="ltr">
                  {stepIdx + 1} / {steps.length}
                </span>
                <button
                  type="button"
                  disabled={stepIdx === steps.length - 1}
                  onClick={() => {
                    setIsPlaying(false);
                    setStepIdx((s) => Math.min(steps.length - 1, s + 1));
                  }}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#142720] text-[#CBD5E1] border border-[#28453A] text-[12px] disabled:opacity-35 hover:text-white transition-colors"
                >
                  <span>التالي</span>
                  <ChevronLeft className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>

          {/* Right/Left Stepper List + Active Card */}
          <div className="lg:col-span-5 flex flex-col gap-3">
            {/* Active Step Detail Box */}
            <div
              key={`${mode}-${current.id}`}
              className="p-5 rounded-2xl bg-[#F8F9FA] border border-[#E2E6EC] space-y-3 animate-fade-slide"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="px-2.5 py-1 rounded-md bg-[#0D1814] text-[#E2B35B] text-[11px] font-mono font-semibold" dir="ltr">
                  {current.code}
                </span>
                <span className="text-[11.5px] font-mono font-semibold text-[#107C56]" dir="ltr">
                  {current.duration}
                </span>
              </div>
              <h3 className="text-lg font-bold text-[#0F172A] leading-snug">
                {current.title}
              </h3>
              <div className="text-[11.5px] font-mono text-[#64748B]" dir="ltr">
                {current.subtitle}
              </div>
              <p className="text-[13.5px] text-[#334155] leading-[1.85]">
                {current.description}
              </p>
              <div className="p-3 rounded-xl bg-white border border-[#E2E6EC] text-[12.5px] text-[#475569] leading-relaxed">
                <strong className="text-[#0F172A]">ملاحظة تقنية:</strong> {current.technicalNote}
              </div>
            </div>

            {/* All 6 Steps Mini Navigation List */}
            <div className="space-y-1.5 flex-1">
              {steps.map((st, idx) => {
                const active = idx === stepIdx;
                const passed = idx < stepIdx;
                return (
                  <button
                    key={st.id}
                    type="button"
                    onClick={() => {
                      setIsPlaying(false);
                      setStepIdx(idx);
                    }}
                    className={`w-full text-right px-3.5 py-2.5 rounded-xl border transition-all flex items-center gap-3 ${
                      active
                        ? 'bg-[#0D1814] text-white border-[#0D1814] shadow-2xs'
                        : passed
                        ? 'bg-[#ECFDF5]/60 text-[#065F46] border-[#A7F3D0]/80 hover:bg-[#ECFDF5]'
                        : 'bg-white text-[#334155] border-[#E2E6EC] hover:bg-[#F8F9FA]'
                    }`}
                  >
                    <span
                      className={`w-6 h-6 rounded-full text-[11px] font-mono font-bold flex items-center justify-center shrink-0 ${
                        active
                          ? 'bg-[#E2B35B] text-[#0D1814]'
                          : passed
                          ? 'bg-[#107C56] text-white'
                          : 'bg-[#F1F5F9] text-[#64748B]'
                      }`}
                    >
                      {st.id}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="text-[12.5px] font-semibold truncate">{st.title}</div>
                    </div>
                    <span
                      className={`text-[10px] font-mono shrink-0 ${
                        active ? 'text-[#A7F3D0]' : 'text-[#64748B]'
                      }`}
                      dir="ltr"
                    >
                      {st.duration}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Memory Speed & Latency Hierarchy Visual */}
        <div className="mt-12 rounded-2xl bg-[#F8F9FA] border border-[#E2E6EC] p-5 sm:p-7">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-5">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-lg bg-[#0D1814] text-[#E2B35B] flex items-center justify-center">
                <Gauge className="w-4.5 h-4.5" />
              </div>
              <div>
                <h3 className="text-[16.5px] font-bold text-[#0F172A]">
                  هرمية الذاكرة: لماذا يحتاج الحاسب إلى كاش وRAM وSSD معاً؟
                </h3>
                <p className="text-[12.5px] text-[#64748B]">
                  كلما اقتربت الذاكرة من نواة المعالج زادت سرعتها وتكلفتها وقلّت سعتها (1 ثانية = مليار نانوثانية <span className="font-mono" dir="ltr">ns</span>)
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            {MEMORY_HIERARCHY.map((row) => (
              <div
                key={row.level}
                className="p-3.5 rounded-xl bg-white border border-[#E2E6EC] grid grid-cols-1 md:grid-cols-12 gap-3 items-center"
              >
                <div className="md:col-span-4">
                  <div className="text-[13.5px] font-bold text-[#0F172A]">{row.level}</div>
                  <div className="text-[11.5px] text-[#64748B]">التشبيه: {row.analogy}</div>
                </div>
                <div className="md:col-span-5">
                  <div className="h-3 w-full rounded-full bg-[#F1F5F9] overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{ width: `${row.barPercent}%`, backgroundColor: row.color }}
                    />
                  </div>
                </div>
                <div className="md:col-span-3 flex items-center justify-between md:justify-end gap-4 text-[11.5px] font-mono" dir="ltr">
                  <span className="text-[#475569]">{row.size}</span>
                  <span
                    className="px-2 py-0.5 rounded font-semibold text-white"
                    style={{ backgroundColor: row.color }}
                  >
                    {row.latency}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
