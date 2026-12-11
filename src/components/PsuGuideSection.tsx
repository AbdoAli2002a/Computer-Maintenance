import React, { useState, useMemo } from 'react';
import {
  Zap,
  ShieldCheck,
  Cable,
  Wrench,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  Cpu,
  Gauge,
} from 'lucide-react';
import {
  VOLTAGE_RAILS,
  PSU_CONNECTOR_GUIDES,
  PSU_PROTECTION_CIRCUITS,
  PSU_EFFICIENCY_TIERS,
  PSU_INSTALL_STEPS,
  type VoltageRailSpec,
  type PsuConnectorGuide,
} from '../data/psuGuideData';

type PsuTabId = 'principles' | 'voltages' | 'installation' | 'compatibility';

const PSU_TABS: {
  id: PsuTabId;
  code: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: 'principles', code: '01', label: 'المبادئ والكفاءة والحماية', icon: ShieldCheck },
  { id: 'voltages', code: '02', label: 'كل مكون يأخذ كام فولت؟', icon: Zap },
  { id: 'installation', code: '03', label: 'دليل التركيب والكابلات', icon: Wrench },
  { id: 'compatibility', code: '04', label: 'مختبر توافقية الباور سبلاي', icon: Gauge },
];

const COMPONENT_VOLTAGE_TABLE: {
  part: string;
  railInput: string;
  regulatedFinal: string;
  connector: string;
  note: string;
}[] = [
  {
    part: 'المعالج المركزي (CPU)',
    railInput: '+12V',
    regulatedFinal: '~0.9V – 1.45V',
    connector: '4+4 Pin EPS',
    note: 'تُخفّض عبر دوائر VRM على اللوحة الأم قبل دخول المعالج.',
  },
  {
    part: 'كرت الشاشة (GPU)',
    railInput: '+12V (و +3.3V منطقي)',
    regulatedFinal: '~0.8V – 1.15V',
    connector: 'PCIe x16 + 6+2 / 12V-2x6',
    note: 'الشق يعطي حتى 75W والباقي من كابلات الطاقة المباشرة.',
  },
  {
    part: 'اللوحة الأم والشيبست',
    railInput: '+12V, +5V, +3.3V, +5VSB',
    regulatedFinal: '1.0V – 3.3V / 5V',
    connector: '24-Pin ATX',
    note: '+5VSB يبقى حياً لاستقبال زر الباور حتى والجهاز مطفأ.',
  },
  {
    part: 'الذاكرة العشوائية (RAM)',
    railInput: '+3.3V / +5V',
    regulatedFinal: '1.5V (DDR3) · 1.2V (DDR4) · 1.1V (DDR5)',
    connector: 'عبر اللوحة (DDR5 تحول عبر PMIC)',
    note: 'كل جيل يعمل بفولت دقيق منخفض ومختلف.',
  },
  {
    part: 'قرص M.2 NVMe / SATA',
    railInput: '+3.3V',
    regulatedFinal: '3.3V (منفذ M.2)',
    connector: 'مباشرة من شق M.2',
    note: 'لا يحتاج أي كابل طاقة منفصل من المزود.',
  },
  {
    part: 'قرص 2.5" SATA SSD',
    railInput: '+5V',
    regulatedFinal: '5V',
    connector: 'SATA Power 15-Pin',
    note: 'يعتمد غالباً على خط +5V فقط لتشغيل الذاكرة والمتحكم.',
  },
  {
    part: 'قرص 3.5" HDD الميكانيكي',
    railInput: '+12V + +5V',
    regulatedFinal: '12V للمحرك · 5V للوحة',
    connector: 'SATA Power 15-Pin',
    note: 'لا يدور القرص بدون خط +12V ولا تتعرف اللوحة عليه بدون +5V.',
  },
  {
    part: 'منافذ USB والإضاءة ARGB',
    railInput: '+5V (أو +12V لـ RGB القديم)',
    regulatedFinal: '5V (USB & ARGB)',
    connector: 'اللوحة الأم / SATA',
    note: 'خلط 12V RGB على رأس 5V ARGB يحرق الإضاءة فوراً.',
  },
];

const COMPAT_CPU_OPTIONS = [
  { id: 'c65', label: 'معالج اقتصادي (65W — مثل Core i3 / i5 العادي)', watts: 75 },
  { id: 'c125', label: 'معالج متوسط/فوق متوسط (125W–150W)', watts: 145 },
  { id: 'c240', label: 'معالج رائد قوي (230W–250W — Core i9 / Ryzen 9)', watts: 245 },
];

const COMPAT_GPU_OPTIONS = [
  { id: 'g0', label: 'بدون كرت شاشة منفصل (مدمج)', watts: 0, pcie8: 0, needs12v2x6: false },
  { id: 'g160', label: 'كرت فئة اقتصادية/متوسطة (~160W — 1× 8-Pin)', watts: 160, pcie8: 1, needs12v2x6: false },
  { id: 'g250', label: 'كرت فئة قوية (~250W — 2× 8-Pin)', watts: 250, pcie8: 2, needs12v2x6: false },
  { id: 'g340', label: 'كرت فئة عليا (~340W — 3× 8-Pin أو 12V-2x6)', watts: 340, pcie8: 3, needs12v2x6: true },
  { id: 'g480', label: 'كرت رائد (~480W — كابل ATX 3.0/3.1 12V-2x6)', watts: 480, pcie8: 4, needs12v2x6: true },
];

export const PsuGuideSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<PsuTabId>('voltages');

  // Tab 1: Modularity selector
  const [modularityType, setModularityType] = useState<'non' | 'semi' | 'full'>('full');

  // Tab 2: Selected voltage rail
  const [selectedRailId, setSelectedRailId] = useState<VoltageRailSpec['id']>('12v');

  // Tab 3: Selected connector guide
  const [selectedConnectorId, setSelectedConnectorId] =
    useState<PsuConnectorGuide['id']>('eps-cpu');

  // Tab 4: Compatibility Lab state
  const [psuWattage, setPsuWattage] = useState<number>(650);
  const [psuQuality, setPsuQuality] = useState<'genuine' | 'cheap'>('genuine');
  const [psuFormFactor, setPsuFormFactor] = useState<'atx' | 'sfx'>('atx');
  const [caseFormFactor, setCaseFormFactor] = useState<'atx' | 'itx'>('atx');
  const [atx31Support, setAtx31Support] = useState<boolean>(true);
  const [compatCpuId, setCompatCpuId] = useState<string>('c125');
  const [compatGpuId, setCompatGpuId] = useState<string>('g250');
  const [sataDriveCount, setSataDriveCount] = useState<number>(2);

  const activeRail = VOLTAGE_RAILS.find((r) => r.id === selectedRailId) || VOLTAGE_RAILS[0];
  const activeConnector =
    PSU_CONNECTOR_GUIDES.find((c) => c.id === selectedConnectorId) || PSU_CONNECTOR_GUIDES[1];

  const compatAnalysis = useMemo(() => {
    const cpu = COMPAT_CPU_OPTIONS.find((c) => c.id === compatCpuId) || COMPAT_CPU_OPTIONS[1];
    const gpu = COMPAT_GPU_OPTIONS.find((g) => g.id === compatGpuId) || COMPAT_GPU_OPTIONS[2];

    const other12vWatts = 35 + sataDriveCount * 8; // fans, pump, HDD motors, mobo 12V
    const otherRailsWatts = 35 + sataDriveCount * 5; // 3.3V & 5V rails
    const required12vWatts = cpu.watts + gpu.watts + other12vWatts;
    const totalPeakWatts = required12vWatts + otherRailsWatts;

    // Genuine 80+ PSUs deliver ~94% of total wattage on +12V rail; cheap unlabeled PSUs often deliver only ~55%
    const rail12vRatio = psuQuality === 'genuine' ? 0.94 : 0.55;
    const available12vWatts = Math.round(psuWattage * rail12vRatio);
    const available12vAmps = Math.round((available12vWatts / 12) * 10) / 10;
    const required12vAmps = Math.round((required12vWatts / 12) * 10) / 10;

    const loadPctOn12V = Math.round((required12vWatts / Math.max(1, available12vWatts)) * 100);

    const issues: { level: 'ok' | 'warn' | 'danger'; text: string }[] = [];

    // 1. Physical Form Factor check
    if (psuFormFactor === 'atx' && caseFormFactor === 'itx') {
      issues.push({
        level: 'danger',
        text: 'عدم توافق حجمي: صندوق Mini-ITX المدمج يطلب غالباً مزود SFX / SFX-L؛ مزود ATX القياسي قد لا يدخل في الصندوق.',
      });
    } else if (psuFormFactor === 'sfx' && caseFormFactor === 'atx') {
      issues.push({
        level: 'ok',
        text: 'الحجم متوافق (مع استخدام براكيت محوّل من SFX إلى ATX ومراعاة طول الكابلات).',
      });
    } else {
      issues.push({
        level: 'ok',
        text: 'مقاس مزود الطاقة متطابق تماماً مع مقاس الصندوق المختار.',
      });
    }

    // 2. +12V Rail Capacity check
    if (loadPctOn12V > 92) {
      issues.push({
        level: 'danger',
        text: `عجز حرج على خط +12V: المكونات تحتاج ${required12vWatts}W (${required12vAmps}A) بينما المزود يعطي فعلياً ${available12vWatts}W (${available12vAmps}A) فقط على خط 12V — قد ينطفئ الجهاز أو تحترق الدائرة!`,
      });
    } else if (loadPctOn12V > 78) {
      issues.push({
        level: 'warn',
        text: `هامش أمان منخفض (${loadPctOn12V}% تحميل على +12V): يعمل، لكن عند قفزات الطاقة المفاجئة أو الترقية مستقبلاً يُفضل قدرة أعلى (هامش 25%–30%).`,
      });
    } else {
      issues.push({
        level: 'ok',
        text: `قدرة خط +12V ممتازة (${loadPctOn12V}% تحميل فقط) — توفر استقراراً عالياً وكفاءة مثالية.`,
      });
    }

    // 3. Quality & ATX 3.0 / 3.1 Spikes check
    if (psuQuality === 'cheap' && gpu.watts >= 150) {
      issues.push({
        level: 'danger',
        text: 'تحذير جودة: المزودات التجارية غير المعتمدة تفشل في تصفية التموج وتضعف عند خط +12V؛ لا تركبها مع بطاقة رسوميات منفصلة أبداً!',
      });
    }

    if (gpu.needs12v2x6 && !atx31Support) {
      issues.push({
        level: 'warn',
        text: `هذه الفئة من البطاقات (${gpu.watts}W) تطلق قفزات طاقة لحظية وتحتاج غالباً كابل 12V-2x6؛ يُنصح بمزود ATX 3.0 / 3.1 لتجنب استخدام محولات متعددة.`,
      });
    } else if (gpu.needs12v2x6 && atx31Support) {
      issues.push({
        level: 'ok',
        text: 'دعم ATX 3.0 / 3.1 مفعّل: كابل 12V-2x6 المباشر يتحمل قفزات البطاقة دون محولات.',
      });
    }

    const overallStatus: 'ok' | 'warn' | 'danger' = issues.some((i) => i.level === 'danger')
      ? 'danger'
      : issues.some((i) => i.level === 'warn')
      ? 'warn'
      : 'ok';

    return {
      totalPeakWatts,
      required12vWatts,
      required12vAmps,
      available12vWatts,
      available12vAmps,
      loadPctOn12V: Math.min(125, loadPctOn12V),
      overallStatus,
      issues,
      gpuPciePins: gpu.pcie8,
      gpuNeeds12v2x6: gpu.needs12v2x6,
    };
  }, [
    psuWattage,
    psuQuality,
    psuFormFactor,
    caseFormFactor,
    atx31Support,
    compatCpuId,
    compatGpuId,
    sataDriveCount,
  ]);

  return (
    <section
      id="psu-guide"
      className="py-16 sm:py-20 bg-[#F8F9FA] border-b border-[#E2E6EC]"
      aria-labelledby="psu-guide-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Section Header */}
        <div className="max-w-3xl space-y-2.5">
          <div className="inline-flex items-center gap-2 text-[12px] font-semibold text-[#B4721C]">
            <Zap className="w-4 h-4" />
            <span>المرجع الهندسي الشامل لمزود الطاقة (<span className="tech-token">Power Supply / PSU</span>)</span>
          </div>
          <h2 id="psu-guide-heading" className="text-2xl sm:text-3xl font-bold text-[#0F172A] text-balance">
            مزود الطاقة بالتفصيل: الفولتيات، كل مكون، دليل التركيب، والتوافقية
          </h2>
          <p className="text-[15px] text-[#475569] leading-relaxed">
            افهم كيف يحوّل مزود الطاقة تيار المنزل (<span className="tech-token">AC</span>) إلى جهود مستمرة منظمة، وتعرّف بدقة كم فولت يأخذ كل مكون في الحاسب، وكيف تركّب الكابلات بأمان وتفحص توافق الباور مع قطعتك.
          </p>
        </div>

        {/* 4 Module Tabs */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
          {PSU_TABS.map((tab) => {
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
                    : 'bg-white border-[#E2E6EC] text-[#334155] hover:border-[#CBD5E1]'
                }`}
              >
                <span
                  className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                    active
                      ? 'bg-[#C6923A]/20 border border-[#E2B35B]/45 text-[#E2B35B]'
                      : 'bg-[#F8F9FA] border border-[#E2E6EC] text-[#64748B]'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                </span>
                <div className="min-w-0">
                  <div
                    className={`text-[11px] font-mono tabular-nums ${
                      active ? 'text-[#E2B35B]' : 'text-[#64748B]'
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
            TAB 1: PRINCIPLES, EFFICIENCY & PROTECTIONS
           ============================================================ */}
        {activeTab === 'principles' && (
          <div className="space-y-6 animate-fade-slide">
            {/* AC -> DC Overview + Modularity Switcher */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
              <div className="lg:col-span-6 rounded-2xl bg-white border border-[#E2E6EC] p-6 space-y-4">
                <h3 className="text-[18px] font-bold text-[#0F172A]">
                  كيف يعمل مزود الطاقة (<span className="tech-token">Switching PSU</span>)؟
                </h3>
                <p className="text-[14px] text-[#334155] leading-relaxed">
                  يدخل إليه التيار المتردد من مقبس الحائط (<span className="tech-token font-semibold">110V–240V AC</span>)، فيمر بمرحلة ترشيح وتقويم ثم تحويل عالي التردد عبر محولات إلكترونية ليخرج في صورة تيار مستمر نقي ومستقر (<span className="tech-token font-semibold">DC</span>) على مسارات فولتية محددة (<span className="tech-token">+12V, +5V, +3.3V</span>).
                </p>

                {/* Modularity Selector */}
                <div className="pt-2 space-y-3">
                  <div className="text-[13px] font-bold text-[#0F172A]">
                    أنواع توصيل الكابلات (اختر للمقارنة):
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { id: 'non' as const, label: 'Non-Modular' },
                      { id: 'semi' as const, label: 'Semi-Modular' },
                      { id: 'full' as const, label: 'Fully Modular' },
                    ].map((m) => (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => setModularityType(m.id)}
                        className={`py-2 px-2.5 rounded-lg text-[12px] font-mono font-bold border transition-colors ${
                          modularityType === m.id
                            ? 'bg-[#0D1814] border-[#0D1814] text-[#E2B35B]'
                            : 'bg-[#F8F9FA] border-[#E2E6EC] text-[#334155] hover:border-[#94A3B8]'
                        }`}
                        dir="ltr"
                      >
                        {m.label}
                      </button>
                    ))}
                  </div>
                  <div className="p-3.5 rounded-xl bg-[#F8F9FA] border border-[#E2E6EC] text-[13px] text-[#334155]">
                    {modularityType === 'non' &&
                      'غير معياري (Non-Modular): جميع الكابلات ملحومة دائماً داخل المزود؛ اقتصادي لكنه يترك كابلات فائضة داخل الصندوق.'}
                    {modularityType === 'semi' &&
                      'شبه معياري (Semi-Modular): الكابلات الأساسية فقط (24-Pin و CPU 8-Pin) ثابتة، وباقي كابلات GPU و SATA قابلة للفصل عند عدم الحاجة.'}
                    {modularityType === 'full' &&
                      'معياري بالكامل (Fully Modular): كل الكابلات قابلة للفك والتركيب، ما يسهل التركيب والتهوية — بشرط عدم خلطها بكابلات مزود آخر أبداً!'}
                  </div>
                </div>
              </div>

              {/* 80 PLUS Efficiency Tiers */}
              <div className="lg:col-span-6 rounded-2xl bg-[#0D1814] border border-[#223E33] p-6 text-white space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-[17px] font-bold text-white">
                    شهادة الكفاءة <span className="tech-token text-[#E2B35B]">80 PLUS</span> ومعيار <span className="tech-token text-[#22D395]">ATX 3.1</span>
                  </h3>
                  <span className="text-[12px] font-mono text-[#9CB0A7]">@ 50% Load</span>
                </div>
                <p className="text-[13px] text-[#CBD5E1] leading-relaxed">
                  تعني شهادة <span className="tech-token">80 PLUS</span> أن نسبة الفقد الحراري من كهرباء الحائط لا تتجاوز 20%؛ وتبلغ الكفاءة ذروتها عادة عند تحميل المزود بنسبة ~50%.
                </p>

                <div className="space-y-2.5">
                  {PSU_EFFICIENCY_TIERS.map((tier) => (
                    <div
                      key={tier.tier}
                      className="p-3 rounded-xl bg-[#13241E] border border-[#243E34] flex items-center justify-between gap-3"
                    >
                      <div>
                        <div className="font-mono font-bold text-[13px]" style={{ color: tier.color }} dir="ltr">
                          {tier.tier}
                        </div>
                        <div className="text-[12px] text-[#CBD5E1] mt-0.5">{tier.note}</div>
                      </div>
                      <span className="font-mono font-bold text-[14px] text-white shrink-0 tabular-nums" dir="ltr">
                        {tier.load50}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* 6 Protection Circuits */}
            <div className="rounded-2xl bg-white border border-[#E2E6EC] p-6 space-y-4">
              <div>
                <h3 className="text-[17px] font-bold text-[#0F172A]">
                  دوائر الحماية الكهربائية الست (<span className="tech-token">Safety Protections</span>) في المزودات الموثوقة
                </h3>
                <p className="text-[13px] text-[#64748B]">
                  الفرق الجوهري بين المزود الأصلي والمزود التجاري الرديء هو وجود هذه الحمايات الست فعلياً لحماية القطع الغالية:
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
                {PSU_PROTECTION_CIRCUITS.map((p) => (
                  <div
                    key={p.code}
                    className="p-4 rounded-xl bg-[#F8F9FA] border border-[#E2E6EC] space-y-1.5"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-[14px] text-[#0F172A]">{p.nameAr}</span>
                      <span className="font-mono font-bold text-[12px] text-[#107C56]" dir="ltr">
                        {p.code}
                      </span>
                    </div>
                    <p className="text-[12.5px] text-[#475569] leading-relaxed">{p.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ============================================================
            TAB 2: VOLTAGE RAILS & EXACT VOLTAGE PER COMPONENT
           ============================================================ */}
        {activeTab === 'voltages' && (
          <div className="space-y-6 animate-fade-slide">
            {/* Two-Zone Interactive Rail Explorer */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
              {/* Interactive SVG Rail Map */}
              <div className="lg:col-span-7 rounded-2xl bg-[#0D1814] border border-[#223E33] p-5 text-white space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-[15.5px] font-bold text-white">
                    مخطط توزيع مسارات الفولتية من مزود الطاقة إلى القطع
                  </h3>
                  <span className="text-[12px] text-[#9CB0A7]">اضغط على أي مسار بالأسفل لتتبعه</span>
                </div>

                {/* Rail Selector Buttons */}
                <div className="grid grid-cols-3 sm:grid-cols-6 gap-1.5">
                  {VOLTAGE_RAILS.map((r) => {
                    const active = r.id === selectedRailId;
                    return (
                      <button
                        key={r.id}
                        type="button"
                        onClick={() => setSelectedRailId(r.id)}
                        className={`py-2 px-2 rounded-lg border font-mono text-[12px] font-bold transition-all ${
                          active
                            ? 'bg-[#173026] text-white border-[#E2B35B]'
                            : 'bg-[#12221C] text-[#9CB0A7] border-[#223C32] hover:text-white'
                        }`}
                        dir="ltr"
                      >
                        <span
                          className="inline-block w-2 h-2 rounded-full mr-1.5 align-middle"
                          style={{ backgroundColor: r.wireHex }}
                        />
                        {r.rail}
                      </button>
                    );
                  })}
                </div>

                {/* SVG Diagram */}
                <svg
                  viewBox="0 0 640 245"
                  className="w-full h-auto rounded-xl bg-[#09120F] border border-[#1E362C]"
                  role="img"
                  aria-label="خريطة مسارات الفولتية من مزود الطاقة"
                >
                  {/* PSU Block */}
                  <rect x="20" y="25" width="145" height="195" rx="12" fill="#13251E" stroke="#E2B35B" strokeWidth="2" />
                  <text x="92" y="108" textAnchor="middle" fill="#E2B35B" fontSize="15" fontWeight="bold" fontFamily="JetBrains Mono">
                    PSU
                  </text>
                  <text x="92" y="130" textAnchor="middle" fill="#CBD5E1" fontSize="11" fontFamily="IBM Plex Sans Arabic, sans-serif">
                    مزود الطاقة
                  </text>
                  <text x="92" y="150" textAnchor="middle" fill="#94A3B8" fontSize="9.5" fontFamily="JetBrains Mono">
                    AC → DC Rails
                  </text>

                  {/* Rail 1: +12V */}
                  <g onClick={() => setSelectedRailId('12v')} className="cursor-pointer">
                    <path
                      d="M 165 52 L 385 52"
                      stroke="#EAB308"
                      strokeWidth={selectedRailId === '12v' ? 5 : 2}
                      opacity={selectedRailId === '12v' ? 1 : 0.35}
                      className={selectedRailId === '12v' ? 'animate-bus-flow' : ''}
                    />
                    <rect
                      x="390"
                      y="30"
                      width="230"
                      height="44"
                      rx="8"
                      fill={selectedRailId === '12v' ? '#2B240C' : '#11211B'}
                      stroke="#EAB308"
                      strokeWidth={selectedRailId === '12v' ? 2 : 1}
                    />
                    <text x="505" y="49" textAnchor="middle" fill="#FDE047" fontSize="11.5" fontWeight="bold" fontFamily="IBM Plex Sans Arabic, sans-serif">
                      +12V: CPU + GPU + محرك HDD + مراوح
                    </text>
                    <text x="505" y="65" textAnchor="middle" fill="#CBD5E1" fontSize="9.5" fontFamily="JetBrains Mono">
                      Yellow Wire · 85–95% of System Power
                    </text>
                  </g>

                  {/* Rail 2: +5V */}
                  <g onClick={() => setSelectedRailId('5v')} className="cursor-pointer">
                    <path
                      d="M 165 100 L 385 100"
                      stroke="#EF4444"
                      strokeWidth={selectedRailId === '5v' ? 5 : 2}
                      opacity={selectedRailId === '5v' ? 1 : 0.35}
                      className={selectedRailId === '5v' ? 'animate-bus-flow' : ''}
                    />
                    <rect
                      x="390"
                      y="80"
                      width="230"
                      height="42"
                      rx="8"
                      fill={selectedRailId === '5v' ? '#2F1316' : '#11211B'}
                      stroke="#EF4444"
                      strokeWidth={selectedRailId === '5v' ? 2 : 1}
                    />
                    <text x="505" y="99" textAnchor="middle" fill="#FCA5A5" fontSize="11.5" fontWeight="bold" fontFamily="IBM Plex Sans Arabic, sans-serif">
                      +5V: USB + 2.5&quot; SSD + ARGB + لوحة HDD
                    </text>
                    <text x="505" y="114" textAnchor="middle" fill="#CBD5E1" fontSize="9.5" fontFamily="JetBrains Mono">
                      Red Wire · Logic & Peripherals
                    </text>
                  </g>

                  {/* Rail 3: +3.3V */}
                  <g onClick={() => setSelectedRailId('3v3')} className="cursor-pointer">
                    <path
                      d="M 165 148 L 385 148"
                      stroke="#F97316"
                      strokeWidth={selectedRailId === '3v3' ? 5 : 2}
                      opacity={selectedRailId === '3v3' ? 1 : 0.35}
                      className={selectedRailId === '3v3' ? 'animate-bus-flow' : ''}
                    />
                    <rect
                      x="390"
                      y="128"
                      width="230"
                      height="42"
                      rx="8"
                      fill={selectedRailId === '3v3' ? '#331A0A' : '#11211B'}
                      stroke="#F97316"
                      strokeWidth={selectedRailId === '3v3' ? 2 : 1}
                    />
                    <text x="505" y="147" textAnchor="middle" fill="#FDBA74" fontSize="11.5" fontWeight="bold" fontFamily="IBM Plex Sans Arabic, sans-serif">
                      +3.3V: M.2 NVMe + الشيبست + منطق PCIe
                    </text>
                    <text x="505" y="162" textAnchor="middle" fill="#CBD5E1" fontSize="9.5" fontFamily="JetBrains Mono">
                      Orange Wire · Chipset & M.2 Slots
                    </text>
                  </g>

                  {/* Rail 4: +5VSB / Control */}
                  <g onClick={() => setSelectedRailId('5vsb')} className="cursor-pointer">
                    <path
                      d="M 165 196 L 385 196"
                      stroke="#A855F7"
                      strokeWidth={selectedRailId === '5vsb' || selectedRailId === 'control' ? 5 : 2}
                      opacity={selectedRailId === '5vsb' || selectedRailId === 'control' ? 1 : 0.35}
                      className={selectedRailId === '5vsb' || selectedRailId === 'control' ? 'animate-bus-flow' : ''}
                    />
                    <rect
                      x="390"
                      y="176"
                      width="230"
                      height="42"
                      rx="8"
                      fill={selectedRailId === '5vsb' ? '#29153E' : '#11211B'}
                      stroke="#A855F7"
                      strokeWidth={selectedRailId === '5vsb' ? 2 : 1}
                    />
                    <text x="505" y="195" textAnchor="middle" fill="#E9D5FF" fontSize="11.5" fontWeight="bold" fontFamily="IBM Plex Sans Arabic, sans-serif">
                      +5VSB / PG / PS_ON#: زر الباور والاستقرار
                    </text>
                    <text x="505" y="210" textAnchor="middle" fill="#CBD5E1" fontSize="9.5" fontFamily="JetBrains Mono">
                      Purple / Gray / Green Wires
                    </text>
                  </g>
                </svg>
              </div>

              {/* Active Rail Detail Card */}
              <div className="lg:col-span-5 rounded-2xl bg-white border border-[#E2E6EC] p-5 sm:p-6 flex flex-col justify-between space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xl font-bold text-[#0F172A]" dir="ltr">
                      {activeRail.rail}
                    </span>
                    <span className="text-[12px] font-mono text-[#64748B] tabular-nums" dir="ltr">
                      {activeRail.tolerance}
                    </span>
                  </div>
                  <h4 className="text-[15.5px] font-bold text-[#107C56]">{activeRail.titleAr}</h4>
                  <div className="text-[12.5px] text-[#475569]">
                    <strong>لون السلك القياسي:</strong> {activeRail.wireColorAr}
                  </div>
                  <p className="text-[13.5px] text-[#334155] leading-relaxed">
                    {activeRail.roleSummary}
                  </p>
                </div>

                <div className="space-y-2.5 pt-3 border-t border-[#E2E6EC]">
                  <div className="text-[12.5px] font-bold text-[#0F172A]">
                    المكونات التي يغذيها هذا المسار:
                  </div>
                  {activeRail.componentsFed.map((item) => (
                    <div
                      key={item.component}
                      className="p-3 rounded-xl bg-[#F8F9FA] border border-[#E2E6EC] space-y-1"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-1">
                        <span className="text-[13px] font-bold text-[#0F172A]">{item.component}</span>
                        <span className="text-[11px] font-mono text-[#B4721C]" dir="ltr">
                          {item.connector}
                        </span>
                      </div>
                      <p className="text-[12px] text-[#475569] leading-relaxed">{item.detail}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Complete Component-by-Component Voltage Table */}
            <div className="rounded-2xl bg-white border border-[#E2E6EC] overflow-hidden">
              <div className="p-5 sm:p-6 border-b border-[#E2E6EC]">
                <h3 className="text-[17px] font-bold text-[#0F172A]">
                  الجدول المرجعي السريع: كل مكون في الحاسب وكم فولت يأخذ من الباور سبلاي
                </h3>
                <p className="text-[13px] text-[#64748B] mt-1">
                  لاحظ الفرق بين <strong>الفولت الداخل من المزود</strong> وبين <strong>الفولت النهائي</strong> بعد تخفيضه عبر دوائر التنظيم (<span className="tech-token">VRM / PMIC</span>) على اللوحة أو القطعة.
                </p>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-right border-collapse text-[13px] min-w-[720px]">
                  <thead>
                    <tr className="bg-[#0D1814] text-white">
                      <th className="py-3 px-4 font-semibold">المكوّن</th>
                      <th className="py-3 px-4 font-semibold">المسار الداخل من الـ PSU</th>
                      <th className="py-3 px-4 font-semibold">الفولت الفعلي للعمل</th>
                      <th className="py-3 px-4 font-semibold">الكابل / المنفذ</th>
                      <th className="py-3 px-4 font-semibold">ملاحظة هندسية</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E2E6EC]">
                    {COMPONENT_VOLTAGE_TABLE.map((row) => (
                      <tr key={row.part} className="hover:bg-[#F8F9FA]">
                        <td className="py-3 px-4 font-bold text-[#0F172A]">{row.part}</td>
                        <td className="py-3 px-4 font-mono font-bold text-[#B4721C] tabular-nums" dir="ltr">
                          {row.railInput}
                        </td>
                        <td className="py-3 px-4 font-mono font-semibold text-[#107C56] tabular-nums" dir="ltr">
                          {row.regulatedFinal}
                        </td>
                        <td className="py-3 px-4 font-mono text-[12px] text-[#334155]" dir="ltr">
                          {row.connector}
                        </td>
                        <td className="py-3 px-4 text-[#475569]">{row.note}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ============================================================
            TAB 3: INSTALLATION GUIDE, CONNECTORS & POLARITY WARNINGS
           ============================================================ */}
        {activeTab === 'installation' && (
          <div className="space-y-6 animate-fade-slide">
            {/* Step-by-step installation guide */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {PSU_INSTALL_STEPS.map((st) => (
                <div
                  key={st.step}
                  className="p-5 rounded-2xl bg-white border border-[#E2E6EC] space-y-2.5"
                >
                  <div className="font-mono text-[12px] font-bold text-[#B4721C] tabular-nums" dir="ltr">
                    STEP {st.step}
                  </div>
                  <h4 className="text-[14.5px] font-bold text-[#0F172A]">{st.title}</h4>
                  <p className="text-[13px] text-[#475569] leading-relaxed">{st.detail}</p>
                </div>
              ))}
            </div>

            {/* Interactive Connector Guide + CPU vs PCIe Polarity Warning */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
              <div className="lg:col-span-7 rounded-2xl bg-white border border-[#E2E6EC] p-5 sm:p-6 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-[16.5px] font-bold text-[#0F172A]">
                    دليل فيش وكابلات مزود الطاقة (<span className="tech-token">PSU Connectors</span>)
                  </h3>
                  <span className="text-[12px] text-[#64748B]">اختر الكابل لمعرفة مواصفاته</span>
                </div>

                <div className="flex flex-wrap gap-2">
                  {PSU_CONNECTOR_GUIDES.map((c) => (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => setSelectedConnectorId(c.id)}
                      className={`px-3 py-2 rounded-lg text-[12px] font-mono font-bold border transition-colors ${
                        selectedConnectorId === c.id
                          ? 'bg-[#0D1814] border-[#0D1814] text-[#E2B35B]'
                          : 'bg-[#F8F9FA] border-[#E2E6EC] text-[#334155] hover:border-[#94A3B8]'
                      }`}
                      dir="ltr"
                    >
                      {c.pins}
                    </button>
                  ))}
                </div>

                <div className="p-4 rounded-xl bg-[#F8F9FA] border border-[#E2E6EC] space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h4 className="text-[15px] font-bold text-[#0F172A]">{activeConnector.name}</h4>
                    <span className="font-mono text-[12px] font-bold text-[#107C56]" dir="ltr">
                      {activeConnector.voltage}
                    </span>
                  </div>
                  <div className="text-[13px] text-[#334155]">
                    <strong>مكان التوصيل:</strong> {activeConnector.target}
                  </div>
                  <div className="text-[13px] text-[#334155]">
                    <strong>قاعدة التركيب الصحيح:</strong> {activeConnector.keyRule}
                  </div>
                  {activeConnector.dangerNote && (
                    <div className="p-3 rounded-lg bg-rose-50 border border-rose-300 text-[12.5px] text-[#881337] flex items-start gap-2">
                      <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                      <span>{activeConnector.dangerNote}</span>
                    </div>
                  )}
                </div>
              </div>

              {/* CPU 4+4 vs PCIe 6+2 Polarity Comparison SVG + Modular Cable Rule */}
              <div className="lg:col-span-5 rounded-2xl bg-[#0D1814] border border-[#223E33] p-5 text-white flex flex-col justify-between space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-[14px] font-bold text-[#E2B35B]">
                    <Cable className="w-4 h-4" />
                    <span>مقارنة حاسمة: كابل CPU (4+4) مقابل PCIe (6+2)</span>
                  </div>

                  <svg viewBox="0 0 420 128" className="w-full h-auto rounded-xl bg-[#09120F] border border-[#1E362C]">
                    {/* CPU EPS 8-pin: Top row +12V, Bottom row GND */}
                    <text x="105" y="20" textAnchor="middle" fill="#E2B35B" fontSize="11" fontWeight="bold" fontFamily="JetBrains Mono">
                      CPU / EPS (4+4 Pin)
                    </text>
                    {[0, 1, 2, 3].map((i) => (
                      <g key={`cpu-${i}`}>
                        <rect x={46 + i * 30} y="30" width="22" height="20" rx="3" fill="#EAB308" />
                        <text x={57 + i * 30} y="43" textAnchor="middle" fill="#0D1814" fontSize="8" fontWeight="bold" fontFamily="JetBrains Mono">+12V</text>
                        <rect x={46 + i * 30} y="56" width="22" height="20" rx="3" fill="#334155" stroke="#64748B" />
                        <text x={57 + i * 30} y="69" textAnchor="middle" fill="#E2E8F0" fontSize="8" fontFamily="JetBrains Mono">GND</text>
                      </g>
                    ))}

                    {/* Divider */}
                    <line x1="210" y1="16" x2="210" y2="92" stroke="#28463B" strokeDasharray="4 4" />

                    {/* PCIe 6+2 pin: Top row GND, Bottom row +12V */}
                    <text x="315" y="20" textAnchor="middle" fill="#22D395" fontSize="11" fontWeight="bold" fontFamily="JetBrains Mono">
                      PCIe GPU (6+2 Pin)
                    </text>
                    {[0, 1, 2, 3].map((i) => (
                      <g key={`pcie-${i}`}>
                        <rect x={256 + i * 30} y="30" width="22" height="20" rx="3" fill="#334155" stroke="#64748B" />
                        <text x={267 + i * 30} y="43" textAnchor="middle" fill="#E2E8F0" fontSize="8" fontFamily="JetBrains Mono">GND</text>
                        <rect
                          x={256 + i * 30}
                          y="56"
                          width="22"
                          height="20"
                          rx="3"
                          fill={i === 3 ? '#334155' : '#EAB308'}
                          stroke={i === 3 ? '#64748B' : 'none'}
                        />
                        <text x={267 + i * 30} y="69" textAnchor="middle" fill={i === 3 ? '#E2E8F0' : '#0D1814'} fontSize="8" fontWeight="bold" fontFamily="JetBrains Mono">
                          {i === 3 ? 'GND' : '+12V'}
                        </text>
                      </g>
                    ))}

                    <text x="210" y="112" textAnchor="middle" fill="#FCA5A5" fontSize="10.5" fontFamily="IBM Plex Sans Arabic, sans-serif">
                      ترتيب الأقطاب معكوس تماماً — لا تجبر كابلاً في مقبس غيره!
                    </text>
                  </svg>
                </div>

                <div className="p-3.5 rounded-xl bg-rose-950/60 border border-rose-400/40 text-[12.5px] text-rose-100 leading-relaxed flex items-start gap-2.5">
                  <AlertTriangle className="w-4.5 h-4.5 text-rose-400 shrink-0 mt-0.5" />
                  <span>
                    <strong>القاعدة الذهبية للكابلات المعيارية (Modular):</strong> لا تستخدم كابلات مزود طاقة معياري مع مزود من شركة أو موديل مختلف نهائياً؛ لأن جهة الـ PSU غير موحّدة وقد تشتعل الأقراص أو اللوحة عند التشغيل.
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ============================================================
            TAB 4: PSU COMPATIBILITY & +12V RAIL ANALYZER
           ============================================================ */}
        {activeTab === 'compatibility' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch animate-fade-slide">
            {/* Controls Deck */}
            <div className="lg:col-span-7 rounded-2xl bg-white border border-[#E2E6EC] p-5 sm:p-6 space-y-5">
              <div>
                <h3 className="text-[17px] font-bold text-[#0F172A]">
                  مختبر توافقية الباور سبلاي مع مكونات جهازك
                </h3>
                <p className="text-[13px] text-[#64748B]">
                  اختر مواصفات مزود الطاقة والقطع للتحقق من قدرة خط <span className="tech-token">+12V</span> الفعلية، التوافق الحجمي، وكابلات التوصيل.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="block space-y-1.5">
                  <span className="text-[12.5px] font-bold text-[#0F172A]">
                    قدرة مزود الطاقة المكتوبة (<span className="tech-token">Wattage</span>)
                  </span>
                  <select
                    value={psuWattage}
                    onChange={(e) => setPsuWattage(Number(e.target.value))}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8F9FA] border border-[#CBD5E1] font-mono text-[13px] font-bold text-[#0F172A]"
                    dir="ltr"
                  >
                    {[450, 550, 650, 750, 850, 1000, 1200].map((w) => (
                      <option key={w} value={w}>
                        {w}W PSU
                      </option>
                    ))}
                  </select>
                </label>

                <label className="block space-y-1.5">
                  <span className="text-[12.5px] font-bold text-[#0F172A]">
                    جودة المزود وكفاءة خط <span className="tech-token">+12V</span>
                  </span>
                  <select
                    value={psuQuality}
                    onChange={(e) => setPsuQuality(e.target.value as 'genuine' | 'cheap')}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8F9FA] border border-[#CBD5E1] text-[13px] text-[#0F172A]"
                  >
                    <option value="genuine">مزود أصلي 80+ (يعطي ~94% على +12V)</option>
                    <option value="cheap">مزود تجاري رديء (يعطي ~55% فقط على +12V)</option>
                  </select>
                </label>

                <label className="block space-y-1.5">
                  <span className="text-[12.5px] font-bold text-[#0F172A]">فئة المعالج (CPU)</span>
                  <select
                    value={compatCpuId}
                    onChange={(e) => setCompatCpuId(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8F9FA] border border-[#CBD5E1] text-[13px] text-[#0F172A]"
                  >
                    {COMPAT_CPU_OPTIONS.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.label}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="block space-y-1.5">
                  <span className="text-[12.5px] font-bold text-[#0F172A]">بطاقة الرسوميات (GPU)</span>
                  <select
                    value={compatGpuId}
                    onChange={(e) => setCompatGpuId(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8F9FA] border border-[#CBD5E1] text-[13px] text-[#0F172A]"
                  >
                    {COMPAT_GPU_OPTIONS.map((g) => (
                      <option key={g.id} value={g.id}>
                        {g.label}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
                <div className="p-3 rounded-xl bg-[#F8F9FA] border border-[#E2E6EC] space-y-2">
                  <div className="text-[12px] font-bold text-[#0F172A]">مقاس المزود</div>
                  <div className="flex gap-1.5">
                    {(['atx', 'sfx'] as const).map((ff) => (
                      <button
                        key={ff}
                        type="button"
                        onClick={() => setPsuFormFactor(ff)}
                        className={`flex-1 py-1.5 rounded-lg text-[12px] font-mono font-bold uppercase ${
                          psuFormFactor === ff
                            ? 'bg-[#0D1814] text-[#E2B35B]'
                            : 'bg-white border border-[#E2E6EC] text-[#334155]'
                        }`}
                        dir="ltr"
                      >
                        {ff}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-[#F8F9FA] border border-[#E2E6EC] space-y-2">
                  <div className="text-[12px] font-bold text-[#0F172A]">مقاس الصندوق</div>
                  <div className="flex gap-1.5">
                    {[
                      { id: 'atx' as const, label: 'ATX' },
                      { id: 'itx' as const, label: 'Mini-ITX' },
                    ].map((cs) => (
                      <button
                        key={cs.id}
                        type="button"
                        onClick={() => setCaseFormFactor(cs.id)}
                        className={`flex-1 py-1.5 rounded-lg text-[12px] font-mono font-bold ${
                          caseFormFactor === cs.id
                            ? 'bg-[#0D1814] text-[#E2B35B]'
                            : 'bg-white border border-[#E2E6EC] text-[#334155]'
                        }`}
                        dir="ltr"
                      >
                        {cs.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-[#F8F9FA] border border-[#E2E6EC] space-y-2">
                  <div className="text-[12px] font-bold text-[#0F172A]">أقراص SATA/HDD</div>
                  <div className="flex gap-1">
                    {[1, 2, 4].map((cnt) => (
                      <button
                        key={cnt}
                        type="button"
                        onClick={() => setSataDriveCount(cnt)}
                        className={`flex-1 py-1.5 rounded-lg text-[12px] font-mono font-bold ${
                          sataDriveCount === cnt
                            ? 'bg-[#0D1814] text-white'
                            : 'bg-white border border-[#E2E6EC] text-[#334155]'
                        }`}
                      >
                        {cnt}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <label className="flex items-center gap-2.5 text-[13px] text-[#334155] cursor-pointer pt-1">
                <input
                  type="checkbox"
                  checked={atx31Support}
                  onChange={(e) => setAtx31Support(e.target.checked)}
                  className="w-4 h-4 accent-[#107C56] rounded"
                />
                <span>
                  المزود يدعم معيار <strong className="tech-token">ATX 3.0 / 3.1</strong> مع كابل مباشر <strong className="tech-token">12V-2x6</strong>
                </span>
              </label>
            </div>

            {/* Compatibility Diagnostic Output Panel */}
            <div className="lg:col-span-5 rounded-2xl bg-[#0D1814] border border-[#223E33] p-6 text-white flex flex-col justify-between space-y-5">
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-[#1E352C] pb-3">
                  <div className="flex items-center gap-2 text-[14px] font-bold">
                    <Cpu className="w-4 h-4 text-[#E2B35B]" />
                    <span>نتيجة فحص التوافقية والطاقة</span>
                  </div>
                  <span
                    className={`px-2.5 py-1 rounded-md text-[11.5px] font-bold flex items-center gap-1 ${
                      compatAnalysis.overallStatus === 'ok'
                        ? 'bg-emerald-950/80 border border-emerald-400/50 text-[#22D395]'
                        : compatAnalysis.overallStatus === 'warn'
                        ? 'bg-amber-950/80 border border-amber-400/50 text-[#FBBF24]'
                        : 'bg-rose-950/80 border border-rose-400/50 text-rose-300'
                    }`}
                  >
                    {compatAnalysis.overallStatus === 'ok' && <CheckCircle2 className="w-3.5 h-3.5" />}
                    {compatAnalysis.overallStatus === 'warn' && <AlertTriangle className="w-3.5 h-3.5" />}
                    {compatAnalysis.overallStatus === 'danger' && <XCircle className="w-3.5 h-3.5" />}
                    <span>
                      {compatAnalysis.overallStatus === 'ok'
                        ? 'متوافق وآمن'
                        : compatAnalysis.overallStatus === 'warn'
                        ? 'توافق حرج'
                        : 'غير متوافق / خطر'}
                    </span>
                  </span>
                </div>

                {/* +12V Rail Readout */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="p-3.5 rounded-xl bg-[#13241E] border border-[#243E34]">
                    <div className="text-[11px] text-[#9CB0A7]">مطلوب على خط +12V</div>
                    <div className="font-mono text-xl font-bold text-white mt-0.5 tabular-nums" dir="ltr">
                      {compatAnalysis.required12vWatts}W{' '}
                      <span className="text-[12px] text-[#E2B35B]">({compatAnalysis.required12vAmps}A)</span>
                    </div>
                  </div>
                  <div className="p-3.5 rounded-xl bg-[#13241E] border border-[#243E34]">
                    <div className="text-[11px] text-[#9CB0A7]">المتاح فعلياً على +12V</div>
                    <div
                      className={`font-mono text-xl font-bold mt-0.5 tabular-nums ${
                        compatAnalysis.loadPctOn12V > 92 ? 'text-rose-400' : 'text-[#22D395]'
                      }`}
                      dir="ltr"
                    >
                      {compatAnalysis.available12vWatts}W{' '}
                      <span className="text-[12px] text-[#CBD5E1]">({compatAnalysis.available12vAmps}A)</span>
                    </div>
                  </div>
                </div>

                {/* Required Cables Checklist */}
                <div className="p-3.5 rounded-xl bg-[#13241E] border border-[#243E34] text-[12.5px] space-y-1.5">
                  <div className="font-bold text-[#E2B35B]">الكابلات المطلوبة من المزود لهذه التجميعة:</div>
                  <div className="text-[#CBD5E1] font-mono text-[11.5px]" dir="ltr">
                    • 1× ATX 24-Pin • 1× CPU 4+4 Pin • {sataDriveCount}× SATA Power
                    {compatAnalysis.gpuPciePins > 0 &&
                      (compatAnalysis.gpuNeeds12v2x6 && atx31Support
                        ? ' • 1× 12V-2x6 (16-Pin)'
                        : ` • ${compatAnalysis.gpuPciePins}× PCIe 6+2 Pin`)}
                  </div>
                </div>
              </div>

              {/* Diagnostic Issues List */}
              <div className="space-y-2 pt-2 border-t border-[#1E352C]">
                {compatAnalysis.issues.map((iss, idx) => (
                  <div
                    key={idx}
                    className={`p-2.5 rounded-lg border text-[12px] leading-relaxed flex items-start gap-2 ${
                      iss.level === 'danger'
                        ? 'bg-rose-950/70 border-rose-400/45 text-rose-100'
                        : iss.level === 'warn'
                        ? 'bg-amber-950/60 border-amber-400/45 text-amber-100'
                        : 'bg-[#0F2F23]/80 border-[#1EC48A]/40 text-emerald-100'
                    }`}
                  >
                    {iss.level === 'danger' && <XCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />}
                    {iss.level === 'warn' && <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />}
                    {iss.level === 'ok' && <CheckCircle2 className="w-4 h-4 text-[#22D395] shrink-0 mt-0.5" />}
                    <span>{iss.text}</span>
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
