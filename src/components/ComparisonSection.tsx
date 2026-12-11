import React, { useState, useMemo } from 'react';
import {
  Maximize2,
  HardDrive,
  MemoryStick,
  Calculator,
  CheckCircle2,
  AlertCircle,
  Zap,
} from 'lucide-react';
import {
  DDR_COMPARISON,
  FORM_FACTORS,
  STORAGE_COMPARISON,
} from '../data/learningData';

const CPU_TIERS = [
  { id: 'eco', label: 'فئة اقتصادية (Core i3 / Ryzen 3)', watts: 65, tier: 1 },
  { id: 'mid', label: 'فئة متوسطة (Core i5 / Ryzen 5)', watts: 115, tier: 2 },
  { id: 'high', label: 'فئة عليا (Core i7 / Ryzen 7)', watts: 170, tier: 3 },
  { id: 'ultra', label: 'فئة رائدة (Core i9 / Ryzen 9)', watts: 250, tier: 4 },
];

const GPU_TIERS = [
  { id: 'igpu', label: 'رسوميات مدمجة فقط (بدون كرت منفصل)', watts: 0, tier: 0 },
  { id: 'entry', label: 'بطاقة اقتصادية (مثل RTX 4060 / RX 7600)', watts: 145, tier: 1 },
  { id: 'mid', label: 'بطاقة متوسطة قوية (مثل RTX 4070 S / RX 7800 XT)', watts: 235, tier: 2 },
  { id: 'high', label: 'بطاقة عليا (مثل RTX 4080 S / RX 7900 XTX)', watts: 340, tier: 3 },
  { id: 'flag', label: 'بطاقة رائدة (مثل RTX 4090 / RTX 5090)', watts: 480, tier: 4 },
];

export const ComparisonSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'form-factors' | 'storage' | 'ddr' | 'calc'>(
    'form-factors'
  );
  const [selectedFF, setSelectedFF] = useState<string>('atx');

  // Calculator states
  const [cpuId, setCpuId] = useState('mid');
  const [gpuId, setGpuId] = useState('mid');
  const [ramSticks, setRamSticks] = useState(2);
  const [nvmeCount, setNvmeCount] = useState(1);
  const [hddCount, setHddCount] = useState(0);
  const [coolingType, setCoolingType] = useState<'air' | 'aio'>('air');
  const [moboSize, setMoboSize] = useState<'atx' | 'matx' | 'itx' | 'eatx'>('atx');

  const calcResult = useMemo(() => {
    const cpu = CPU_TIERS.find((c) => c.id === cpuId) || CPU_TIERS[1];
    const gpu = GPU_TIERS.find((g) => g.id === gpuId) || GPU_TIERS[2];
    const moboWatts = moboSize === 'eatx' ? 65 : moboSize === 'atx' ? 55 : 45;
    const ramWatts = ramSticks * 5;
    const storageWatts = nvmeCount * 7 + hddCount * 10;
    const coolingWatts = coolingType === 'aio' ? 28 : 12;
    const fansMiscWatts = 25;

    const peakLoad =
      cpu.watts + gpu.watts + moboWatts + ramWatts + storageWatts + coolingWatts + fansMiscWatts;

    // Recommend 35% safety/efficiency headroom rounded to standard PSU tiers
    const rawRec = peakLoad * 1.35;
    const standardPsus = [450, 550, 650, 750, 850, 1000, 1200];
    const recommendedPsu =
      standardPsus.find((w) => w >= rawRec) || 1200;

    const efficiencyBadge =
      recommendedPsu >= 850
        ? '80+ Gold / ATX 3.1 (12V-2x6)'
        : recommendedPsu >= 650
        ? '80+ Gold الموصى به'
        : '80+ Bronze / Gold';

    const caseRecommendation =
      moboSize === 'eatx'
        ? 'Full Tower أو Mid Tower كبير يدعم E-ATX'
        : moboSize === 'atx'
        ? 'Mid Tower قياسي بواجهة شبكية (Mesh)'
        : moboSize === 'matx'
        ? 'Mini Tower أو Mid Tower'
        : 'صندوق Mini-ITX (SFF) مع مراعاة طول بطاقة GPU';

    const notes: { type: 'ok' | 'warn'; text: string }[] = [];

    if (ramSticks === 1) {
      notes.push({
        type: 'warn',
        text: 'شريحة ذاكرة واحدة تعمل بوضع Single-Channel؛ يُنصح بشريحتين (مثلاً 2×16GB) لمضاعفة عرض النطاق.',
      });
    } else if (ramSticks === 4 && moboSize === 'itx') {
      notes.push({
        type: 'warn',
        text: 'تحذير توافق: لوحات Mini-ITX تحتوي على شقين فقط للذاكرة (لا تقبل 4 شرائح!).',
      });
    } else {
      notes.push({
        type: 'ok',
        text: 'تكوين الذاكرة يدعم القناة المزدوجة (Dual-Channel) بكفاءة ممتازة.',
      });
    }

    if (gpu.tier >= 3 && cpu.tier <= 1) {
      notes.push({
        type: 'warn',
        text: 'عنق زجاجة محتمل (Bottleneck): المعالج الاقتصادي قد يقيّد أداء بطاقة الرسوميات القوية؛ يُفضّل الترقية لفئة متوسطة أو عليا.',
      });
    } else if (cpu.tier === 4 && coolingType === 'air') {
      notes.push({
        type: 'warn',
        text: 'المعالج الرائد يستهلك حرارة عالية تحت الضغط؛ اختر مبرداً مائياً AIO 360mm أو مبرداً هوائياً مزدوج البرج قوياً جداً.',
      });
    } else {
      notes.push({
        type: 'ok',
        text: 'التوازن بين المعالج وبطاقة الرسوميات ونظام التبريد ممتاز ومنطقي.',
      });
    }

    if (gpu.tier >= 3 && moboSize === 'itx') {
      notes.push({
        type: 'warn',
        text: 'تحقق من خلوص الطول والسُمك (3-Slot GPU) داخل صندوق Mini-ITX قبل الشراء.',
      });
    }

    return {
      peakLoad,
      recommendedPsu,
      efficiencyBadge,
      caseRecommendation,
      notes,
      loadRatio: Math.min(95, Math.round((peakLoad / recommendedPsu) * 100)),
    };
  }, [cpuId, gpuId, ramSticks, nvmeCount, hddCount, coolingType, moboSize]);

  const activeFFObj = FORM_FACTORS.find((f) => f.id === selectedFF) || FORM_FACTORS[1];

  return (
    <section
      id="comparisons"
      className="py-16 sm:py-20 bg-engineering-grid border-b border-[#E2E6EC]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="max-w-2xl mb-8">
          <div className="flex items-center gap-2 text-[12px] font-mono text-[#8C5E14] font-semibold mb-2">
            <span className="inline-block w-5 h-px bg-[#C6923A]" />
            <span dir="ltr">SECTION 04 // BENCHMARKS & COMPATIBILITY</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#0F172A]">
            المقارنات الهندسية وحاسبة التوافق والطاقة
          </h2>
          <p className="text-[15px] text-[#475569] mt-2">
            قارن بين مقاسات اللوحات الأم، وسرعات وسائط التخزين، وأجيال الذاكرة العشوائية، واحسب قدرة مزود الطاقة المناسبة لجهازك.
          </p>
        </div>

        {/* Section Tabs */}
        <div className="flex flex-wrap gap-2 mb-6" role="tablist">
          {[
            { id: 'form-factors' as const, label: 'مقاسات اللوحة الأم', icon: Maximize2 },
            { id: 'storage' as const, label: 'مقارنة التخزين', icon: HardDrive },
            { id: 'ddr' as const, label: 'DDR3 vs DDR4 vs DDR5', icon: MemoryStick },
            { id: 'calc' as const, label: 'حاسبة الطاقة والتوافق', icon: Calculator },
          ].map((t) => {
            const Icon = t.icon;
            const active = activeTab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(t.id)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-[13px] font-semibold border transition-all ${
                  active
                    ? 'bg-[#0D1814] text-white border-[#0D1814] shadow-xs'
                    : 'bg-white text-[#334155] border-[#E2E6EC] hover:border-[#CBD5E1]'
                }`}
              >
                <Icon className={`w-4 h-4 ${active ? 'text-[#E2B35B]' : 'text-[#64748B]'}`} />
                <span>{t.label}</span>
              </button>
            );
          })}
        </div>

        {/* Tab 1: Form Factors (To-Scale SVG Comparison) */}
        {activeTab === 'form-factors' && (
          <div className="rounded-2xl bg-white border border-[#E2E6EC] p-5 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center animate-fade-slide">
            {/* Nested To-Scale Blueprint SVG */}
            <div className="lg:col-span-6 rounded-2xl bg-pcb-grid border border-[#243E34] p-5">
              <div
                className="flex items-center justify-between text-[11px] font-mono text-[#94A89F] pb-3 mb-4 border-b border-[#1E352C]"
                dir="ltr"
              >
                <span>TRUE-TO-SCALE OVERLAY (1:1 RATIO)</span>
                <span className="text-[#E2B35B]">UNITS: MM</span>
              </div>
              <svg
                viewBox="0 0 360 365"
                className="w-full max-w-[360px] mx-auto h-auto select-none"
                role="img"
                aria-label="مقارنة نسبية لأحجام اللوحات الأم E-ATX و ATX و Micro-ATX و Mini-ITX"
              >
                {/* All boards share top-left origin (34, 24) aligned with Rear I/O */}
                {[
                  { id: 'eatx', w: 277, h: 305, color: '#818CF8', label: 'E-ATX (277×305)' },
                  { id: 'atx', w: 244, h: 305, color: '#22D395', label: 'ATX (244×305)' },
                  { id: 'matx', w: 244, h: 244, color: '#E8A849', label: 'mATX (244×244)' },
                  { id: 'itx', w: 170, h: 170, color: '#60A5FA', label: 'Mini-ITX (170×170)' },
                ].map((b) => {
                  const active = selectedFF === b.id;
                  return (
                    <g
                      key={b.id}
                      onClick={() => setSelectedFF(b.id)}
                      className="cursor-pointer transition-all"
                    >
                      <rect
                        x="38"
                        y="24"
                        width={b.w}
                        height={b.h}
                        rx="6"
                        fill={active ? `${b.color}26` : 'rgba(13,24,20,0.35)'}
                        stroke={b.color}
                        strokeWidth={active ? 3 : 1.5}
                        strokeDasharray={active ? 'none' : '5 3'}
                      />
                      <text
                        x={38 + b.w - 8}
                        y={24 + b.h - 10}
                        textAnchor="end"
                        fill={active ? '#FFFFFF' : b.color}
                        fontSize={b.id === 'eatx' ? '8.5' : '9.5'}
                        fontWeight={active ? '700' : '500'}
                        fontFamily="JetBrains Mono"
                      >
                        {b.id === 'eatx' ? 'E-ATX' : b.label}
                      </text>
                    </g>
                  );
                })}
                {/* Reference Rear I/O indicator common to all */}
                <rect x="44" y="42" width="22" height="90" rx="2" fill="#334155" stroke="#94A3B8" strokeWidth="1" />
                <text
                  x="55"
                  y="87"
                  textAnchor="middle"
                  transform="rotate(-90 55 87)"
                  fill="#CBD5E1"
                  fontSize="7"
                  fontFamily="JetBrains Mono"
                >
                  REAR I/O
                </text>
                {/* Reference CPU position */}
                <rect x="92" y="54" width="46" height="46" rx="4" fill="#182B24" stroke="#E2B35B" strokeWidth="1.2" />
                <text x="115" y="80" textAnchor="middle" fill="#E2B35B" fontSize="8" fontFamily="JetBrains Mono">
                  CPU
                </text>
                <text x="180" y="352" textAnchor="middle" fill="#94A89F" fontSize="11" fontFamily="IBM Plex Sans Arabic">
                  انقر على أي مقاس للمقارنة المباشرة
                </text>
              </svg>
            </div>

            {/* Selector Cards + Detail Summary */}
            <div className="lg:col-span-6 space-y-4">
              <div className="grid grid-cols-2 gap-3">
                {FORM_FACTORS.map((ff) => {
                  const active = ff.id === selectedFF;
                  return (
                    <button
                      key={ff.id}
                      type="button"
                      onClick={() => setSelectedFF(ff.id)}
                      className={`text-right p-4 rounded-xl border transition-all ${
                        active
                          ? 'bg-[#0D1814] text-white border-[#0D1814] shadow-sm'
                          : 'bg-[#F8F9FA] text-[#0F172A] border-[#E2E6EC] hover:border-[#CBD5E1]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <span
                          className="w-2.5 h-2.5 rounded-full"
                          style={{ backgroundColor: ff.color }}
                        />
                        <span
                          className={`text-[11px] font-mono ${
                            active ? 'text-[#E2B35B]' : 'text-[#64748B]'
                          }`}
                          dir="ltr"
                        >
                          {ff.heightMm}×{ff.widthMm}mm
                        </span>
                      </div>
                      <div className="font-mono font-bold text-[14px]" dir="ltr">
                        {ff.name}
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="p-5 rounded-xl bg-[#F8F9FA] border border-[#E2E6EC] space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-bold text-[#0F172A] font-mono" dir="ltr">
                    {activeFFObj.name}
                  </h3>
                  <span
                    className="px-2.5 py-1 rounded-md text-[11.5px] font-mono font-semibold text-white"
                    style={{ backgroundColor: activeFFObj.color }}
                    dir="ltr"
                  >
                    {activeFFObj.heightMm} × {activeFFObj.widthMm} mm
                  </span>
                </div>
                <p className="text-[13.5px] text-[#475569] leading-relaxed">
                  {activeFFObj.summary}
                </p>
                <div className="grid grid-cols-2 gap-2.5 pt-2">
                  {[
                    { k: 'شقوق الذاكرة RAM', v: activeFFObj.maxRamSlots },
                    { k: 'شقوق PCIe', v: activeFFObj.maxPcieSlots },
                    { k: 'منافذ M.2 NVMe', v: activeFFObj.m2Slots },
                    { k: 'الصندوق المناسب', v: activeFFObj.idealCase },
                  ].map((item) => (
                    <div
                      key={item.k}
                      className="p-2.5 rounded-lg bg-white border border-[#E2E6EC]"
                    >
                      <div className="text-[11px] text-[#64748B]">{item.k}</div>
                      <div className="text-[13px] font-bold text-[#0F172A] mt-0.5">{item.v}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Storage Speed Comparison */}
        {activeTab === 'storage' && (
          <div className="rounded-2xl bg-white border border-[#E2E6EC] p-5 sm:p-8 space-y-6 animate-fade-slide">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h3 className="text-lg font-bold text-[#0F172A] mb-1">
                  مقارنة سرعة القراءة التسلسلية القصوى (MB/s)
                </h3>
                <p className="text-[13px] text-[#64748B]">
                  لاحظ الفجوة الهائلة: قرص NVMe Gen5 أسرع بنحو <strong className="text-[#0F172A]">78 ضعفاً</strong> من القرص الميكانيكي HDD!
                </p>
              </div>
              <a
                href="#storage-guide"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#F8F9FA] border border-[#CBD5E1] text-[12.5px] font-semibold text-[#0F172A] hover:border-[#0D9488] hover:text-[#0D9488] transition-colors shrink-0 self-start"
              >
                <HardDrive className="w-3.5 h-3.5 text-[#0D9488]" />
                <span>دليل IDE / SATA / SCSI ومقاسات M.2</span>
              </a>
            </div>

            <div className="space-y-4">
              {STORAGE_COMPARISON.map((s) => {
                const pct = Math.max(3, Math.round((s.seqRead / 14200) * 100));
                return (
                  <div key={s.name} className="space-y-1.5">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-[13.5px]">
                      <div className="flex items-center gap-2">
                        <span
                          className="w-2.5 h-2.5 rounded-full"
                          style={{ backgroundColor: s.color }}
                        />
                        <span className="font-bold text-[#0F172A]">{s.name}</span>
                        <span className="text-[11px] font-mono text-[#64748B] bg-[#F1F5F9] px-2 py-0.5 rounded" dir="ltr">
                          {s.interface}
                        </span>
                      </div>
                      <span className="font-mono font-bold text-[#0F172A]" dir="ltr">
                        {s.maxLabel}
                      </span>
                    </div>
                    <div className="h-3.5 rounded-full bg-[#F1F5F9] overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-700"
                        style={{ width: `${pct}%`, backgroundColor: s.color }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Clean comparison table */}
            <div className="overflow-x-auto pt-4 border-t border-[#E2E6EC]">
              <table className="w-full text-right border-collapse text-[13px] min-w-[680px]">
                <thead>
                  <tr className="border-b border-[#E2E6EC] text-[#64748B] text-[12px]">
                    <th className="py-3 px-3 font-semibold">النوع</th>
                    <th className="py-3 px-3 font-semibold">زمن الاستجابة</th>
                    <th className="py-3 px-3 font-semibold">أجزاء متحركة</th>
                    <th className="py-3 px-3 font-semibold">الضوضاء</th>
                    <th className="py-3 px-3 font-semibold">التكلفة / GB</th>
                    <th className="py-3 px-3 font-semibold">أفضل استخدام</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F1F5F9]">
                  {STORAGE_COMPARISON.map((s) => (
                    <tr key={s.name} className="hover:bg-[#F8F9FA]">
                      <td className="py-3 px-3 font-bold text-[#0F172A]">{s.name}</td>
                      <td className="py-3 px-3 font-mono text-[12px]" dir="ltr">{s.latency}</td>
                      <td className="py-3 px-3 text-[#475569]">{s.movingParts}</td>
                      <td className="py-3 px-3 text-[#475569]">{s.noise}</td>
                      <td className="py-3 px-3 text-[#334155] font-medium">{s.costPerGb}</td>
                      <td className="py-3 px-3 text-[#475569]">{s.bestUse}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Tab 3: DDR3 vs DDR4 vs DDR5 */}
        {activeTab === 'ddr' && (
          <div className="rounded-2xl bg-white border border-[#E2E6EC] overflow-hidden animate-fade-slide">
            <div className="p-5 sm:p-6 border-b border-[#E2E6EC]">
              <h3 className="text-lg font-bold text-[#0F172A]">
                تطور أجيال الذاكرة العشوائية (DDR3 مقابل DDR4 مقابل DDR5)
              </h3>
              <p className="text-[13px] text-[#64748B] mt-1">
                تنبيه: الأجيال الثلاثة <strong className="text-[#991B1B]">غير متوافقة فيزيائياً ولا كهربائياً</strong> مع بعضها؛ لكل جيل موضع شق مختلف في مقبس اللوحة الأم.
              </p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-right border-collapse text-[13.5px] min-w-[620px]">
                <thead>
                  <tr className="bg-[#F8F9FA] border-b border-[#E2E6EC]">
                    <th className="py-3.5 px-5 font-bold text-[#0F172A]">المعيار الهندسي</th>
                    <th className="py-3.5 px-5 font-mono font-bold text-[#64748B]" dir="ltr">DDR3</th>
                    <th className="py-3.5 px-5 font-mono font-bold text-[#2563EB]" dir="ltr">DDR4</th>
                    <th className="py-3.5 px-5 font-mono font-bold text-[#107C56] bg-[#ECFDF5]/60" dir="ltr">
                      DDR5 (الأحدث)
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F1F5F9]">
                  {DDR_COMPARISON.map((row) => (
                    <tr key={row.metric} className="hover:bg-[#F8FAFC]">
                      <td className="py-3.5 px-5 font-semibold text-[#0F172A]">{row.metric}</td>
                      <td className="py-3.5 px-5 text-[#64748B]">{row.ddr3}</td>
                      <td className="py-3.5 px-5 text-[#1E293B]">{row.ddr4}</td>
                      <td className="py-3.5 px-5 font-semibold text-[#065F46] bg-[#ECFDF5]/35">
                        {row.ddr5}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Tab 4: Interactive PSU & Compatibility Calculator */}
        {activeTab === 'calc' && (
          <div className="rounded-2xl bg-white border border-[#E2E6EC] p-5 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 animate-fade-slide">
            {/* Inputs (7 cols) */}
            <div className="lg:col-span-7 space-y-5">
              <div>
                <h3 className="text-lg font-bold text-[#0F172A]">
                  أدخل مواصفات التجميعة المقترحة
                </h3>
                <p className="text-[13px] text-[#64748B]">
                  سنحسب لك الاستهلاك الأقصى التقديري، قدرة مزود الطاقة الموصى بها (مع هامش أمان 35%)، ونفحص التوافق وعنق الزجاجة.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* CPU Tier */}
                <label className="block space-y-1.5">
                  <span className="text-[12.5px] font-bold text-[#1E293B]">فئة المعالج (CPU)</span>
                  <select
                    value={cpuId}
                    onChange={(e) => setCpuId(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8F9FA] border border-[#CBD5E1] text-[13px] text-[#0F172A] focus:outline-none focus:border-[#0D1814]"
                  >
                    {CPU_TIERS.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.label} (~{c.watts}W)
                      </option>
                    ))}
                  </select>
                </label>

                {/* GPU Tier */}
                <label className="block space-y-1.5">
                  <span className="text-[12.5px] font-bold text-[#1E293B]">
                    بطاقة الرسوميات (GPU)
                  </span>
                  <select
                    value={gpuId}
                    onChange={(e) => setGpuId(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8F9FA] border border-[#CBD5E1] text-[13px] text-[#0F172A] focus:outline-none focus:border-[#0D1814]"
                  >
                    {GPU_TIERS.map((g) => (
                      <option key={g.id} value={g.id}>
                        {g.label} {g.watts > 0 ? `(~${g.watts}W)` : ''}
                      </option>
                    ))}
                  </select>
                </label>

                {/* Motherboard size */}
                <label className="block space-y-1.5">
                  <span className="text-[12.5px] font-bold text-[#1E293B]">مقاس اللوحة الأم</span>
                  <select
                    value={moboSize}
                    onChange={(e) =>
                      setMoboSize(e.target.value as 'atx' | 'matx' | 'itx' | 'eatx')
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8F9FA] border border-[#CBD5E1] text-[13px] text-[#0F172A] focus:outline-none focus:border-[#0D1814]"
                  >
                    <option value="atx">ATX القياسي (305×244mm)</option>
                    <option value="matx">Micro-ATX المتوسط (244×244mm)</option>
                    <option value="itx">Mini-ITX المدمج (170×170mm)</option>
                    <option value="eatx">E-ATX الكبير (305×277mm)</option>
                  </select>
                </label>

                {/* Cooling */}
                <label className="block space-y-1.5">
                  <span className="text-[12.5px] font-bold text-[#1E293B]">نظام التبريد</span>
                  <select
                    value={coolingType}
                    onChange={(e) => setCoolingType(e.target.value as 'air' | 'aio')}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8F9FA] border border-[#CBD5E1] text-[13px] text-[#0F172A] focus:outline-none focus:border-[#0D1814]"
                  >
                    <option value="air">تبريد هوائي برجي (Air Tower)</option>
                    <option value="aio">تبريد مائي مغلق (AIO 240/360mm)</option>
                  </select>
                </label>
              </div>

              {/* Numeric counters */}
              <div className="grid grid-cols-3 gap-3 pt-1">
                <div className="p-3 rounded-xl bg-[#F8F9FA] border border-[#E2E6EC]">
                  <div className="text-[11.5px] font-semibold text-[#475569] mb-2">
                    شرائح الـ RAM
                  </div>
                  <div className="flex gap-1">
                    {[1, 2, 4].map((n) => (
                      <button
                        key={n}
                        type="button"
                        onClick={() => setRamSticks(n)}
                        className={`flex-1 py-1.5 rounded-lg text-[12.5px] font-mono font-bold transition-colors ${
                          ramSticks === n
                            ? 'bg-[#0D1814] text-white'
                            : 'bg-white border border-[#E2E6EC] text-[#334155]'
                        }`}
                      >
                        {n}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-[#F8F9FA] border border-[#E2E6EC]">
                  <div className="text-[11.5px] font-semibold text-[#475569] mb-2">
                    أقراص NVMe
                  </div>
                  <div className="flex gap-1">
                    {[1, 2, 3].map((n) => (
                      <button
                        key={n}
                        type="button"
                        onClick={() => setNvmeCount(n)}
                        className={`flex-1 py-1.5 rounded-lg text-[12.5px] font-mono font-bold transition-colors ${
                          nvmeCount === n
                            ? 'bg-[#0D1814] text-white'
                            : 'bg-white border border-[#E2E6EC] text-[#334155]'
                        }`}
                      >
                        {n}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-[#F8F9FA] border border-[#E2E6EC]">
                  <div className="text-[11.5px] font-semibold text-[#475569] mb-2">
                    أقراص HDD
                  </div>
                  <div className="flex gap-1">
                    {[0, 1, 2].map((n) => (
                      <button
                        key={n}
                        type="button"
                        onClick={() => setHddCount(n)}
                        className={`flex-1 py-1.5 rounded-lg text-[12.5px] font-mono font-bold transition-colors ${
                          hddCount === n
                            ? 'bg-[#0D1814] text-white'
                            : 'bg-white border border-[#E2E6EC] text-[#334155]'
                        }`}
                      >
                        {n}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Live Recommendation Panel (5 cols) */}
            <div className="lg:col-span-5 rounded-2xl bg-[#0D1814] border border-[#243E34] p-6 text-white flex flex-col justify-between space-y-5">
              <div>
                <div className="flex items-center justify-between text-[11px] font-mono text-[#94A89F] pb-3 border-b border-[#1E352C]" dir="ltr">
                  <span className="flex items-center gap-1.5">
                    <Zap className="w-3.5 h-3.5 text-[#E2B35B]" />
                    POWER & FIT REPORT
                  </span>
                  <span className="text-[#22D395]">LIVE</span>
                </div>

                <div className="grid grid-cols-2 gap-4 mt-5">
                  <div>
                    <div className="text-[12px] text-[#94A89F]">الاستهلاك الأقصى</div>
                    <div className="text-2xl font-mono font-bold text-white mt-0.5" dir="ltr">
                      ~{calcResult.peakLoad}W
                    </div>
                  </div>
                  <div className="border-r border-[#1F372E] pr-4">
                    <div className="text-[12px] text-[#E2B35B]">المزود الموصى به</div>
                    <div className="text-3xl font-mono font-bold text-[#E2B35B] mt-0.5" dir="ltr">
                      {calcResult.recommendedPsu}W
                    </div>
                  </div>
                </div>

                {/* Efficiency sweet-spot meter */}
                <div className="mt-4 space-y-1.5">
                  <div className="flex justify-between text-[11px] text-[#94A89F]">
                    <span>نسبة التحميل القصوى على المزود</span>
                    <span className="font-mono text-[#22D395]" dir="ltr">
                      {calcResult.loadRatio}%
                    </span>
                  </div>
                  <div className="h-2.5 rounded-full bg-[#172B23] overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-l from-[#E2B35B] to-[#22D395] transition-all duration-300"
                      style={{ width: `${calcResult.loadRatio}%` }}
                    />
                  </div>
                  <div className="text-[11px] text-[#8CA399]">
                    التصنيف المقترح:{' '}
                    <span className="font-mono text-white" dir="ltr">
                      {calcResult.efficiencyBadge}
                    </span>
                  </div>
                </div>

                <div className="mt-4 p-3 rounded-xl bg-[#13241E] border border-[#234035] text-[12.5px]">
                  <span className="text-[#94A89F]">الصندوق المناسب: </span>
                  <span className="text-white font-semibold">
                    {calcResult.caseRecommendation}
                  </span>
                </div>
              </div>

              {/* Compatibility Diagnostic Notes */}
              <div className="space-y-2 pt-3 border-t border-[#1E352C]">
                {calcResult.notes.map((n, i) => (
                  <div
                    key={i}
                    className={`flex items-start gap-2 p-2.5 rounded-lg text-[12px] leading-relaxed ${
                      n.type === 'warn'
                        ? 'bg-[#3B260A]/70 border border-[#C6923A]/40 text-[#FDE68A]'
                        : 'bg-[#0F2F23]/70 border border-[#1EC48A]/35 text-[#A7F3D0]'
                    }`}
                  >
                    {n.type === 'warn' ? (
                      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-[#FBBF24]" />
                    ) : (
                      <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-[#34D399]" />
                    )}
                    <span>{n.text}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
