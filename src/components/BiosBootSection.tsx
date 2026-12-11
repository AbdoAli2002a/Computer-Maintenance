import React, { useState, useEffect, useCallback } from 'react';
import {
  BatteryCharging,
  BatteryWarning,
  Settings,
  Volume2,
  VolumeX,
  Terminal,
  Play,
  Pause,
  RotateCcw,
  ChevronRight,
  ChevronLeft,
  Layers,
  AlertOctagon,
  Power,
  Keyboard,
  FolderOpen,
} from 'lucide-react';
import {
  SOFTWARE_LAYERS,
  BIOS_FOUR_FUNCTIONS,
  CMOS_STORED_ITEMS,
  BIOS_FAULT_SCENARIOS,
  SYSTEM_STARTUP_PHASES,
  F8_ADVANCED_OPTIONS,
  type SoftwareLayer,
} from '../data/biosBootData';

type BiosTabId = 'bios-layers' | 'cmos-setup' | 'errors-sim' | 'startup-sim';

const TABS: {
  id: BiosTabId;
  code: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: 'bios-layers', code: '01', label: 'BIOS وطبقات النظام', icon: Layers },
  { id: 'cmos-setup', code: '02', label: 'ذاكرة CMOS ومحاكاة Setup', icon: Settings },
  { id: 'errors-sim', code: '03', label: 'محاكي أخطاء BIOS والصفارات', icon: AlertOctagon },
  { id: 'startup-sim', code: '04', label: 'محاكاة إقلاع النظام و F8', icon: Power },
];

export const BiosBootSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<BiosTabId>('startup-sim');

  // Tab 1: Software Layers
  const [selectedLayerId, setSelectedLayerId] = useState<SoftwareLayer['id']>('bios');

  // Tab 2: CMOS & Setup Utility Simulator
  const [batteryHealthy, setBatteryHealthy] = useState<boolean>(true);
  const [inSetupScreen, setInSetupScreen] = useState<boolean>(true);
  const [bootFirstDevice, setBootFirstDevice] = useState<string>('NVMe / Hard Disk');
  const [cpu64BitEnabled, setCpu64BitEnabled] = useState<boolean>(true);
  const [setupPasswordSet, setSetupPasswordSet] = useState<boolean>(false);
  const [setupSavedMsg, setSetupSavedMsg] = useState<string>('');

  // Tab 3: BIOS Errors & Beep Audio Synthesizer
  const [selectedFaultId, setSelectedFaultId] = useState<string>('ram-beep');
  const [audioEnabled, setAudioEnabled] = useState<boolean>(true);
  const [isBeeping, setIsBeeping] = useState<boolean>(false);

  // Tab 4: System Startup Simulator + F8 + Hibernation
  const [startupStepIdx, setStartupStepIdx] = useState<number>(0);
  const [isPlayingStartup, setIsPlayingStartup] = useState<boolean>(false);
  const [hibernationActive, setHibernationActive] = useState<boolean>(false);
  const [f8MenuOpen, setF8MenuOpen] = useState<boolean>(false);
  const [selectedF8Id, setSelectedF8Id] = useState<string>('safe-mode');

  const activeLayer =
    SOFTWARE_LAYERS.find((l) => l.id === selectedLayerId) || SOFTWARE_LAYERS[2];
  const activeFault =
    BIOS_FAULT_SCENARIOS.find((f) => f.id === selectedFaultId) || BIOS_FAULT_SCENARIOS[0];
  const activePhase =
    SYSTEM_STARTUP_PHASES[startupStepIdx] || SYSTEM_STARTUP_PHASES[0];
  const activeF8Option =
    F8_ADVANCED_OPTIONS.find((o) => o.id === selectedF8Id) || F8_ADVANCED_OPTIONS[1];

  // Auto-play timer for System Startup simulator
  useEffect(() => {
    if (!isPlayingStartup || f8MenuOpen) return;
    const timer = window.setInterval(() => {
      setStartupStepIdx((prev) => {
        if (prev >= SYSTEM_STARTUP_PHASES.length - 1) {
          setIsPlayingStartup(false);
          return prev;
        }
        return prev + 1;
      });
    }, 2900);
    return () => window.clearInterval(timer);
  }, [isPlayingStartup, f8MenuOpen]);

  // Gentle synthesized Web Audio beep sequence for Beep Codes on user click
  const playBeepSequence = useCallback(
    (durations: number[]) => {
      setIsBeeping(true);
      const totalMs = durations.reduce((sum, d) => sum + d + 200, 0);
      window.setTimeout(() => setIsBeeping(false), Math.min(totalMs, 2600));

      if (!audioEnabled) return;
      try {
        const AudioCtx =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext?: typeof AudioContext })
            .webkitAudioContext;
        if (!AudioCtx) return;
        const ctx = new AudioCtx();
        let offset = ctx.currentTime + 0.04;
        durations.forEach((ms) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'square';
          osc.frequency.setValueAtTime(840, offset);
          gain.gain.setValueAtTime(0.05, offset);
          gain.gain.exponentialRampToValueAtTime(0.001, offset + ms / 1000);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(offset);
          osc.stop(offset + ms / 1000);
          offset += ms / 1000 + 0.18;
        });
      } catch {
        // Ignore Web Audio autoplay/browser restriction cleanly
      }
    },
    [audioEnabled]
  );

  const handleTriggerFault = (faultId: string) => {
    setSelectedFaultId(faultId);
    const found = BIOS_FAULT_SCENARIOS.find((f) => f.id === faultId);
    if (found?.beepPattern && found.beepPattern.length > 0) {
      playBeepSequence(found.beepPattern);
    } else {
      setIsBeeping(false);
    }
  };

  const handleToggleBattery = (healthy: boolean) => {
    setBatteryHealthy(healthy);
    setSetupSavedMsg(
      healthy
        ? 'تم تركيب بطارية CMOS سليمة — الذاكرة تحتفظ بالإعدادات والوقت بشكل دائم.'
        : 'انخفضت شحنة البطارية! عاد برنامج الإعداد للافتراضي وفُقد التاريخ والوقت.'
    );
  };

  const handleSaveSetup = () => {
    setBatteryHealthy(true);
    setSetupSavedMsg('تم حفظ تغييرات BIOS/CMOS بنجاح داخل شريحة CMOS (سعة 64KB).');
  };

  const bootOrderCycle = [
    'NVMe / Hard Disk',
    'USB Flash Drive',
    'Optical DVD-ROM',
    'Network PXE Boot',
  ];

  const cycleBootDevice = () => {
    const idx = bootOrderCycle.indexOf(bootFirstDevice);
    setBootFirstDevice(bootOrderCycle[(idx + 1) % bootOrderCycle.length]);
    setSetupSavedMsg('');
  };

  return (
    <section
      id="bios-boot-lab"
      className="py-16 sm:py-20 bg-white border-b border-[#E2E6EC]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Section Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2 text-[12px] font-mono text-[#107C56] font-semibold mb-2">
              <span className="inline-block w-5 h-px bg-[#107C56]" />
              <span dir="ltr">SOFTWARE LAYER // BIOS, CMOS, SETUP &amp; BOOT SEQUENCE</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0F172A]">
              المكونات المرنة للنظام: محاكاة <span className="tech-token text-[#107C56]">BIOS</span> و{' '}
              <span className="tech-token text-[#8C5E14]">CMOS</span> وإقلاع النظام
            </h2>
            <p className="text-[15px] text-[#475569] mt-2 leading-relaxed">
              تعرّف على دور طبقة البرمجيات الأساسية (<span className="tech-token font-semibold text-[#0F172A]">BIOS ROM</span>) كجسر بين العتاد ونظام التشغيل، وجرّب محاكاة حية لبطارية وشاشة إعداد <span className="tech-token font-semibold text-[#0F172A]">CMOS Setup</span>، وأكواد الأعطال الصوتية والنصية، ومراحل الإقلاع الست وصولاً إلى قائمة <span className="tech-token font-semibold text-[#0F172A]">F8</span>.
            </p>
          </div>

          <div className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#F8F9FA] border border-[#E2E6EC] text-[12.5px] text-[#334155] shrink-0">
            <Terminal className="w-4 h-4 text-[#107C56]" />
            <span>شرح معمّق + 4 محاكيات تفاعلية حيّة</span>
          </div>
        </div>

        {/* 4-Tab Bar */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {TABS.map((t) => {
            const Icon = t.icon;
            const active = activeTab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setActiveTab(t.id)}
                className={`text-right rounded-xl p-3.5 border transition-all flex items-center gap-3 ${
                  active
                    ? 'bg-[#0D1814] border-[#22D395] text-white shadow-md'
                    : 'bg-[#F8F9FA] border-[#E2E6EC] text-[#1E293B] hover:border-[#CBD5E1] hover:bg-white'
                }`}
              >
                <div
                  className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${
                    active
                      ? 'bg-[#172B23] text-[#22D395] border border-[#2D4F41]'
                      : 'bg-white text-[#475569] border border-[#E2E6EC]'
                  }`}
                >
                  <Icon className="w-4.5 h-4.5" />
                </div>
                <div className="min-w-0">
                  <div
                    className={`text-[10.5px] font-mono font-bold ${
                      active ? 'text-[#E2B35B]' : 'text-[#107C56]'
                    }`}
                    dir="ltr"
                  >
                    MODULE {t.code}
                  </div>
                  <div className="text-[13.5px] font-bold truncate">{t.label}</div>
                </div>
              </button>
            );
          })}
        </div>

        {/* ===================================================================== */}
        {/* TAB 1: BIOS ARCHITECTURE LAYERS & 4 CORE FUNCTIONS                    */}
        {/* ===================================================================== */}
        {activeTab === 'bios-layers' && (
          <div className="space-y-6 animate-fade-slide">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Interactive 4-Layer Architecture Stack */}
              <div className="lg:col-span-6 rounded-2xl bg-[#0D1814] border border-[#243E34] p-5 sm:p-6 text-white space-y-5">
                <div className="flex items-center justify-between border-b border-[#1E352C] pb-3">
                  <div>
                    <div className="text-[11px] font-mono text-[#E2B35B]" dir="ltr">
                      SYSTEM ARCHITECTURE // HARDWARE-TO-USER STACK
                    </div>
                    <h3 className="text-lg font-bold mt-1">
                      كيف يتوسط <span className="tech-token text-[#22D395]">BIOS</span> بين العتاد ونظام التشغيل؟
                    </h3>
                  </div>
                </div>

                {/* Clickable 4 Stacked Layers */}
                <div className="space-y-2.5">
                  {SOFTWARE_LAYERS.map((layer, index) => {
                    const active = selectedLayerId === layer.id;
                    return (
                      <div key={layer.id} className="space-y-2">
                        <button
                          type="button"
                          onClick={() => setSelectedLayerId(layer.id)}
                          className={`w-full rounded-xl p-4 border-2 text-center transition-all ${
                            active
                              ? 'bg-[#173026] shadow-md scale-[1.01]'
                              : 'bg-[#11201A] border-[#254236] hover:border-[#3A6353]'
                          }`}
                          style={{
                            borderColor: active ? layer.accent : undefined,
                          }}
                        >
                          <div className="font-mono text-[13px] font-bold" style={{ color: layer.accent }} dir="ltr">
                            {layer.titleEn}
                          </div>
                          <div className="text-[13.5px] font-bold text-white mt-0.5">
                            {layer.titleAr}
                          </div>
                        </button>
                        {index < SOFTWARE_LAYERS.length - 1 && (
                          <div className="flex justify-center text-[11px] font-mono text-[#64748B]" dir="ltr">
                            ▲ ▼ {index === 1 ? 'BIOS Calls & Drivers' : index === 2 ? 'Direct Hardware I/O' : 'System API'}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>

                {/* Layer Inspector */}
                <div className="rounded-xl bg-[#13241E] border border-[#28473B] p-4 space-y-2">
                  <div className="text-[11.5px] font-mono" style={{ color: activeLayer.accent }} dir="ltr">
                    ACTIVE LAYER // {activeLayer.titleEn}
                  </div>
                  <p className="text-[13.5px] text-white leading-relaxed">{activeLayer.role}</p>
                  <p className="text-[12.5px] text-[#9CB0A7] leading-relaxed">
                    {activeLayer.interactionNote}
                  </p>
                </div>
              </div>

              {/* Right Column: Definition & 4 Core BIOS Functions */}
              <div className="lg:col-span-6 space-y-4">
                <div className="rounded-2xl bg-[#F8F9FA] border border-[#E2E6EC] p-5 space-y-2">
                  <h3 className="text-[16px] font-bold text-[#0F172A]">
                    أولاً: ما هو نظام الإدخال والإخراج الأساسي (<span className="tech-token">BIOS</span>)؟
                  </h3>
                  <p className="text-[13.5px] text-[#334155] leading-relaxed">
                    أول وأهم مكون برمجي يتحكم في الطبقة المادية؛ وهو مجموعة متنوعة من البرامج المنفصلة (<span className="tech-token">Routines</span>) محفوظة على ذاكرة غير متطايرة من النوع <strong className="tech-token">ROM</strong>، ويقود عملية بدء التشغيل المسماة <strong>الإقلاع (<span className="tech-token">Booting</span>)</strong>، كما يوفر استدعاءات مكتبية قياسية (<span className="tech-token">BIOS Calls / Functions</span>) ومشغلات (<span className="tech-token">Drivers</span>) تعمل كواجهة وسيطة بين العتاد ونظام التشغيل.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {BIOS_FOUR_FUNCTIONS.map((fn) => (
                    <div
                      key={fn.num}
                      className="rounded-xl bg-white border border-[#E2E6EC] p-4 space-y-2 hover:border-[#107C56]/50 transition-colors"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="w-7 h-7 rounded-lg bg-[#0D1814] text-[#E2B35B] font-mono text-[12px] font-bold flex items-center justify-center">
                          {fn.num}
                        </span>
                        <span className="text-[10.5px] font-mono text-[#107C56] font-semibold" dir="ltr">
                          {fn.termEn}
                        </span>
                      </div>
                      <h4 className="text-[14px] font-bold text-[#0F172A]">{fn.titleAr}</h4>
                      <p className="text-[12.5px] text-[#475569] leading-relaxed">{fn.detail}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ===================================================================== */}
        {/* TAB 2: CMOS MEMORY + BATTERY SIMULATOR + INTERACTIVE SETUP UTILITY    */}
        {/* ===================================================================== */}
        {activeTab === 'cmos-setup' && (
          <div className="space-y-6 animate-fade-slide">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* CMOS Memory & Live Battery Failure Simulator */}
              <div className="lg:col-span-6 rounded-2xl bg-[#F8F9FA] border border-[#E2E6EC] p-5 sm:p-6 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E2E6EC] pb-4">
                  <div>
                    <span className="text-[11px] font-mono text-[#8C5E14] font-bold" dir="ltr">
                      CMOS RAM (64 KB) + CR2032 BATTERY SIMULATOR
                    </span>
                    <h3 className="text-lg font-bold text-[#0F172A] mt-0.5">
                      محاكي شريحة <span className="tech-token">CMOS</span> وتأثير انخفاض البطارية
                    </h3>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleToggleBattery(true)}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[12px] font-bold border transition-all ${
                        batteryHealthy
                          ? 'bg-[#107C56] text-white border-[#107C56]'
                          : 'bg-white text-[#475569] border-[#E2E6EC]'
                      }`}
                    >
                      <BatteryCharging className="w-4 h-4" />
                      <span>بطارية سليمة (3.0V)</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleToggleBattery(false)}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[12px] font-bold border transition-all ${
                        !batteryHealthy
                          ? 'bg-[#DC2626] text-white border-[#DC2626]'
                          : 'bg-white text-[#475569] border-[#E2E6EC]'
                      }`}
                    >
                      <BatteryWarning className="w-4 h-4" />
                      <span>بطارية فارغة (0.4V)</span>
                    </button>
                  </div>
                </div>

                {!batteryHealthy && (
                  <div className="rounded-xl bg-[#FEF2F2] border border-[#FECACA] p-3.5 text-[12.5px] text-[#991B1B] leading-relaxed">
                    <strong>أثر انخفاض شحنة البطارية:</strong> تفقد شريحة <span className="tech-token">CMOS</span> إعداداتها، فيظهر تاريخ ووقت غير صحيحين وقد يعجز الجهاز عن التعرف على أحد المكونات المادية لرجوع <span className="tech-token">Setup</span> إلى الإعدادات الافتراضية المصنعية!
                  </div>
                )}

                {/* 6 CMOS Stored Data Items Live Table */}
                <div className="space-y-2.5">
                  {CMOS_STORED_ITEMS.map((item) => {
                    let displayVal = batteryHealthy ? item.healthyVal : item.deadBatteryVal;
                    if (batteryHealthy && item.id === 'bootseq') {
                      displayVal = `1st: ${bootFirstDevice} • 2nd: USB • 3rd: DVD`;
                    }
                    if (batteryHealthy && item.id === 'cpu') {
                      displayVal = cpu64BitEnabled
                        ? '64-Bit Enabled • Virtualization ON'
                        : 'Legacy 32-Bit Safe Mode';
                    }
                    if (batteryHealthy && item.id === 'passwords') {
                      displayVal = setupPasswordSet
                        ? 'Supervisor Password: ENABLED'
                        : 'Supervisor Password: None';
                    }

                    return (
                      <div
                        key={item.id}
                        className={`rounded-xl p-3.5 border transition-colors ${
                          batteryHealthy
                            ? 'bg-white border-[#E2E6EC]'
                            : 'bg-[#FFF5F5] border-[#FECACA]'
                        }`}
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="text-[13.5px] font-bold text-[#0F172A]">
                            {item.labelAr}
                          </span>
                          <span
                            className={`text-[11.5px] font-mono px-2 py-0.5 rounded ${
                              batteryHealthy
                                ? 'bg-[#ECFDF5] text-[#065F46]'
                                : 'bg-[#FEE2E2] text-[#991B1B]'
                            }`}
                            dir="ltr"
                          >
                            {displayVal}
                          </span>
                        </div>
                        <p className="text-[12px] text-[#64748B] mt-1">{item.description}</p>
                      </div>
                    );
                  })}
                </div>

                <div className="rounded-xl bg-[#0D1814] text-white p-4 text-[12.5px] leading-relaxed">
                  <strong className="text-[#E2B35B]">قاعدة الصيانة:</strong> شريحة <span className="tech-token">CMOS</span> تخزن حتى <span className="tech-token">64 KB</span>، ويجب تحديث بياناتها كلما أضفنا أو استبدلنا قطعة (مثل القرص الصلب)؛ وإلا سيعمل الجهاز بمشكلات أو يتوقف عن التعرّف عليها.
                </div>
              </div>

              {/* Interactive BIOS / CMOS Setup Utility Screen */}
              <div className="lg:col-span-6 space-y-4">
                <div className="rounded-2xl bg-[#0B1E4A] border-4 border-[#1E3A8A] shadow-xl overflow-hidden text-white font-mono">
                  {/* Top Bar */}
                  <div className="bg-[#94A3B8] text-[#0F172A] px-4 py-2 flex items-center justify-between text-[12px] font-bold" dir="ltr">
                    <span>CMOS Setup Utility — Copyright (C) BIOS ROM</span>
                    <button
                      type="button"
                      onClick={() => setInSetupScreen((p) => !p)}
                      className="px-2 py-0.5 rounded bg-[#0F172A] text-[#E2B35B] text-[10.5px]"
                    >
                      {inSetupScreen ? 'ESC: POST View' : 'DEL: Enter SETUP'}
                    </button>
                  </div>

                  {!inSetupScreen ? (
                    <div className="p-6 bg-[#050A14] min-h-[340px] flex flex-col justify-between text-[12.5px]" dir="ltr">
                      <div className="space-y-1.5 text-[#CBD5E1]">
                        <div className="text-[#E2B35B] font-bold">
                          Award Modular BIOS v6.00PG — Power On Self Test
                        </div>
                        <div>Main Processor : Intel(R) Core(TM) CPU</div>
                        <div>Memory Testing : 16384M OK</div>
                        <div className="pt-2 text-[#22D395]">
                          {batteryHealthy
                            ? 'CMOS Checksum OK — Custom Settings Active'
                            : 'CMOS checksum error - Defaults loaded!'}
                        </div>
                        {!batteryHealthy && (
                          <div className="text-[#F87171]">
                            Keyboard Error or CMOS battery failed!
                          </div>
                        )}
                      </div>
                      <div className="pt-6 border-t border-[#1E293B] flex items-center justify-between">
                        <span className="text-[#FDE68A]">
                          Press DEL to enter SETUP, F8 for Boot Menu
                        </span>
                        <button
                          type="button"
                          onClick={() => setInSetupScreen(true)}
                          className="px-3 py-1.5 rounded bg-[#1E3A8A] text-white font-bold hover:bg-[#2563EB]"
                        >
                          Press DEL
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="p-5 space-y-4 min-h-[340px] flex flex-col justify-between">
                      <div className="space-y-3 text-[12.5px]" dir="ltr">
                        <div className="text-center text-[#FDE68A] border-b border-[#3B82F6]/40 pb-2 font-bold">
                          Standard CMOS &amp; Advanced BIOS Features (Runs without Hard Disk)
                        </div>

                        {/* Interactive Setup Row 1 */}
                        <div className="flex items-center justify-between p-2.5 rounded bg-[#0F2963] border border-[#3B82F6]/40">
                          <span className="text-[#CBD5E1]">System Date / Time:</span>
                          <span className={batteryHealthy ? 'text-[#22D395]' : 'text-[#FCA5A5]'}>
                            {batteryHealthy ? '2026-12-11  10:30:00' : '2008-01-01  00:00:00'}
                          </span>
                        </div>

                        {/* Interactive Setup Row 2 */}
                        <div className="flex items-center justify-between p-2.5 rounded bg-[#0F2963] border border-[#3B82F6]/40">
                          <span className="text-[#CBD5E1]">1st Boot Device (Sequence):</span>
                          <button
                            type="button"
                            onClick={cycleBootDevice}
                            className="px-2.5 py-1 rounded bg-[#1D4ED8] text-[#FDE68A] hover:bg-[#2563EB] font-bold"
                          >
                            [{bootFirstDevice}] ↻
                          </button>
                        </div>

                        {/* Interactive Setup Row 3 */}
                        <div className="flex items-center justify-between p-2.5 rounded bg-[#0F2963] border border-[#3B82F6]/40">
                          <span className="text-[#CBD5E1]">CPU 64-Bit Execution Mode:</span>
                          <button
                            type="button"
                            onClick={() => setCpu64BitEnabled((v) => !v)}
                            className={`px-2.5 py-1 rounded font-bold ${
                              cpu64BitEnabled
                                ? 'bg-[#065F46] text-[#A7F3D0]'
                                : 'bg-[#7F1D1D] text-[#FECACA]'
                            }`}
                          >
                            {cpu64BitEnabled ? '[Enabled]' : '[Disabled]'}
                          </button>
                        </div>

                        {/* Interactive Setup Row 4 */}
                        <div className="flex items-center justify-between p-2.5 rounded bg-[#0F2963] border border-[#3B82F6]/40">
                          <span className="text-[#CBD5E1]">Supervisor / Setup Password:</span>
                          <button
                            type="button"
                            onClick={() => setSetupPasswordSet((v) => !v)}
                            className={`px-2.5 py-1 rounded font-bold ${
                              setupPasswordSet
                                ? 'bg-[#B45309] text-[#FEF3C7]'
                                : 'bg-[#334155] text-[#E2E8F0]'
                            }`}
                          >
                            {setupPasswordSet ? '[Set / Protected]' : '[Not Set]'}
                          </button>
                        </div>
                      </div>

                      {setupSavedMsg && (
                        <div className="px-3 py-2 rounded bg-[#065F46] text-[#A7F3D0] text-[12px] font-sans text-right">
                          {setupSavedMsg}
                        </div>
                      )}

                      {/* Footer Key Hints */}
                      <div className="pt-3 border-t border-[#3B82F6]/40 flex flex-wrap items-center justify-between gap-2 text-[11.5px]">
                        <span className="text-[#93C5FD]" dir="ltr">
                          F10: Save &amp; Exit  •  DEL: Setup  •  No Disk Required
                        </span>
                        <button
                          type="button"
                          onClick={handleSaveSetup}
                          className="px-3.5 py-1.5 rounded bg-[#E2B35B] text-[#0D1814] font-sans font-bold hover:bg-[#F3C873]"
                        >
                          حفظ في CMOS (F10)
                        </button>
                      </div>
                    </div>
                  )}
                </div>

                {/* Setup Notes */}
                <div className="rounded-xl bg-[#F8F9FA] border border-[#E2E6EC] p-4 text-[13px] text-[#334155] leading-relaxed">
                  <div className="font-bold text-[#0F172A] mb-1">
                    ثالثاً: برنامج الإعداد (<span className="tech-token">Setup</span>):
                  </div>
                  يوجد برنامج <span className="tech-token">Setup</span> داخل شريحة <span className="tech-token">BIOS ROM</span> ويعمل مستقلاً دون الحاجة لأقراص تخزين. يُفتح عادة بالضغط على <span className="tech-token font-bold">DEL</span> عند رسالة <em>Press DEL to enter SETUP</em>، أو يُجبر المستخدم على دخوله عند ظهور أخطاء مثل <span className="tech-token font-mono">Keyboard Error</span> أو بعد تغيير/إضافة قطعة لتعريفها.
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ===================================================================== */}
        {/* TAB 3: BIOS ERRORS SIMULATOR (BEEP CODES vs TEXT vs BOOT SECTOR)      */}
        {/* ===================================================================== */}
        {activeTab === 'errors-sim' && (
          <div className="space-y-6 animate-fade-slide">
            <div className="rounded-2xl bg-[#0D1814] border border-[#243E34] p-5 sm:p-7 text-white space-y-6">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#1E352C] pb-4">
                <div>
                  <div className="text-[11px] font-mono text-[#E2B35B]" dir="ltr">
                    POST DIAGNOSTICS // BEEP CODES vs TEXT ERRORS vs BOOT SECTOR
                  </div>
                  <h3 className="text-xl font-bold mt-1">
                    رابعاً: محاكي أخطاء <span className="tech-token text-[#22D395]">BIOS</span> التشخيصية
                  </h3>
                  <p className="text-[13px] text-[#9CB0A7] mt-1">
                    اختر عطلاً لمحاكاة الفرق بين <strong>الشفرات الصوتية</strong> (التي تصدر قبل تشغيل كرت الشاشة) و<strong>الرسائل النصية</strong> (التي تظهر بعد تشغيل الشاشة).
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setAudioEnabled((a) => !a)}
                  className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border text-[12.5px] font-semibold shrink-0 ${
                    audioEnabled
                      ? 'bg-[#152922] border-[#22D395] text-[#22D395]'
                      : 'bg-[#101C18] border-[#2C473C] text-[#94A89F]'
                  }`}
                >
                  {audioEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
                  <span>{audioEnabled ? 'صوت الصفارة مُفعّل' : 'صوت الصفارة مكتوم'}</span>
                </button>
              </div>

              {/* Fault Selector Buttons */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5">
                {BIOS_FAULT_SCENARIOS.map((fault) => {
                  const active = selectedFaultId === fault.id;
                  return (
                    <button
                      key={fault.id}
                      type="button"
                      onClick={() => handleTriggerFault(fault.id)}
                      className={`text-right rounded-xl p-3 border transition-all ${
                        active
                          ? 'bg-[#3A1618] border-[#F87171] text-white shadow-sm'
                          : 'bg-[#12221C] border-[#223C32] text-[#CBD5E1] hover:border-[#3E6A58]'
                      }`}
                    >
                      <div className="text-[10.5px] font-mono text-[#E2B35B]" dir="ltr">
                        {fault.stage === 'before-display'
                          ? 'PRE-DISPLAY (BEEP)'
                          : fault.stage === 'after-display'
                            ? 'POST-DISPLAY (TEXT)'
                            : 'BOOT SECTOR'}
                      </div>
                      <div className="text-[12.5px] font-bold mt-1">{fault.triggerLabel}</div>
                    </button>
                  );
                })}
              </div>

              {/* Live Monitor Preview + Fault Analysis */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
                {/* Simulated CRT/BIOS Terminal Monitor */}
                <div className="lg:col-span-7 rounded-2xl bg-[#05080B] border-4 border-[#1F2937] p-5 flex flex-col justify-between min-h-[250px] shadow-inner">
                  <div className="flex items-center justify-between text-[11px] font-mono text-[#64748B] border-b border-[#1E293B] pb-2" dir="ltr">
                    <span>SIMULATED MONITOR OUTPUT</span>
                    <span
                      className={
                        activeFault.stage === 'before-display'
                          ? 'text-[#F87171]'
                          : 'text-[#22D395]'
                      }
                    >
                      {activeFault.stage === 'before-display'
                        ? 'DISPLAY: NO SIGNAL (STANDBY)'
                        : 'DISPLAY ADAPTER: INITIALIZED'}
                    </span>
                  </div>

                  <div className="my-4 space-y-2 font-mono text-[13px]" dir="ltr">
                    {activeFault.screenLines.map((line, i) => (
                      <div
                        key={i}
                        className={
                          activeFault.indicatorType === 'boot-error'
                            ? 'bg-black border border-[#334155] px-3 py-2 text-white font-bold'
                            : line.includes('failed') ||
                                line.includes('error') ||
                                line.includes('not found') ||
                                line.includes('HALTED') ||
                                line.includes('BEEP')
                              ? 'text-[#FCA5A5] font-bold'
                              : 'text-[#CBD5E1]'
                        }
                      >
                        {line || '\u00A0'}
                      </div>
                    ))}
                  </div>

                  {/* Beep Pattern Indicator if Beep Scenario */}
                  {activeFault.beepPattern ? (
                    <div className="pt-3 border-t border-[#1E293B] flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-2">
                        <span
                          className={`w-3 h-3 rounded-full ${
                            isBeeping ? 'bg-[#EF4444] animate-ping' : 'bg-[#F59E0B]'
                          }`}
                        />
                        <span className="text-[12.5px] text-[#FDE68A] font-semibold">
                          {activeFault.beepPatternLabel}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => playBeepSequence(activeFault.beepPattern || [])}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#D97706] text-white text-[12px] font-bold hover:bg-[#B45309]"
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                        <span>تشغيل الصفارة مجدداً</span>
                      </button>
                    </div>
                  ) : (
                    <div className="pt-3 border-t border-[#1E293B] text-[12px] text-[#94A89F]">
                      تظهر الرسالة النصية بوضوح على الشاشة بعد نجاح BIOS في تشغيل محول العرض.
                    </div>
                  )}
                </div>

                {/* Diagnosis & Remedy Panel */}
                <div className="lg:col-span-5 rounded-2xl bg-[#13241E] border border-[#28473B] p-5 space-y-4 flex flex-col justify-between">
                  <div className="space-y-3">
                    <div className="text-[11px] font-mono text-[#22D395]" dir="ltr">
                      TROUBLESHOOTING GUIDE
                    </div>
                    <h4 className="text-[17px] font-bold text-white">{activeFault.titleAr}</h4>
                    <div className="p-3.5 rounded-xl bg-[#0D1814] border border-[#223C32] space-y-1">
                      <div className="text-[11.5px] font-bold text-[#E2B35B]">
                        التفسير التقني ووقت الظهور:
                      </div>
                      <p className="text-[13px] text-[#CBD5E1] leading-relaxed">
                        {activeFault.causeAr}
                      </p>
                    </div>
                    <div className="p-3.5 rounded-xl bg-[#0F2920] border border-[#1E5640] space-y-1">
                      <div className="text-[11.5px] font-bold text-[#22D395]">
                        خطوات الحل والإصلاح:
                      </div>
                      <p className="text-[13px] text-[#E2E8F0] leading-relaxed">
                        {activeFault.remedyAr}
                      </p>
                    </div>
                  </div>

                  <div className="text-[11.5px] text-[#9CB0A7] pt-2 border-t border-[#1E352C]">
                    تختلف الشفرات الصوتية من شركة مصنعة لأخرى (AMI / Award / Phoenix)؛ راجع دائماً كتيب اللوحة الأم.
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ===================================================================== */}
        {/* TAB 4: SYSTEM STARTUP SIMULATOR (BIOS -> MBR -> BOOTMGR -> F8 -> OS)  */}
        {/* ===================================================================== */}
        {activeTab === 'startup-sim' && (
          <div className="space-y-6 animate-fade-slide">
            <div className="rounded-2xl bg-[#0D1814] border border-[#243E34] p-5 sm:p-7 text-white space-y-6">
              {/* Header + Simulation Switches (Hibernation & F8) */}
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-[#1E352C] pb-4">
                <div>
                  <div className="text-[11px] font-mono text-[#22D395]" dir="ltr">
                    LIVE BOOT SIMULATOR // BIOS → MBR → ACTIVE PARTITION → BOOTMGR → WINLOAD → KERNEL
                  </div>
                  <h3 className="text-xl font-bold mt-1">
                    خامساً: محاكاة مراحل بدء تشغيل النظام (<span className="tech-token text-[#E2B35B]">System Startup</span>)
                  </h3>
                </div>

                {/* Interactive Branching Controls */}
                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => setHibernationActive((h) => !h)}
                    className={`px-3 py-2 rounded-xl text-[12px] font-bold border transition-all ${
                      hibernationActive
                        ? 'bg-[#2A2212] border-[#E2B35B] text-[#FDE68A]'
                        : 'bg-[#12221C] border-[#28473B] text-[#CBD5E1]'
                    }`}
                  >
                    حالة الإسبات (Hibernation): {hibernationActive ? 'مُفعّلة' : 'مُعطّلة'}
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setIsPlayingStartup(false);
                      setF8MenuOpen((o) => !o);
                    }}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-[12px] font-bold border transition-all ${
                      f8MenuOpen
                        ? 'bg-[#E2B35B] text-[#0D1814] border-[#E2B35B]'
                        : 'bg-[#1A2E26] text-[#22D395] border-[#22D395]/60 hover:bg-[#1E3D31]'
                    }`}
                  >
                    <Keyboard className="w-4 h-4" />
                    <span>{f8MenuOpen ? 'إغلاق قائمة F8' : 'اضغط F8 (خيارات متقدمة)'}</span>
                  </button>
                </div>
              </div>

              {/* Animated Chain SVG Diagram matching PDF p.8 (BIOS -> MBR -> Active Partition -> Bootloader -> Kernel -> Logon) */}
              <div className="rounded-xl bg-[#08110E] border border-[#1E352C] p-4 overflow-x-auto">
                <svg
                  viewBox="0 0 780 120"
                  className="w-full min-w-[640px] h-auto select-none"
                  role="img"
                  aria-label="تسلسل الإقلاع من BIOS إلى MBR والقسم النشط ثم Bootmgr"
                >
                  {[
                    { key: 'bios', x: 14, label: '1. BIOS', sub: 'POST + Hardware', step: 0 },
                    { key: 'mbr', x: 142, label: '2. MBR (Disk 0)', sub: 'Master Boot Code', step: 1 },
                    { key: 'partition', x: 270, label: '3. Active Partition', sub: 'Boot Sector Code', step: 1 },
                    {
                      key: 'bootloader',
                      x: 398,
                      label: hibernationActive ? 'Bootmgr → WINRESUME' : '4. Bootmgr + BCD',
                      sub: hibernationActive ? 'Resume Hibernation' : 'Boot Menu / F8',
                      step: 2,
                    },
                    { key: 'winload', x: 526, label: '5. Winload.exe', sub: '64-bit Boot Loader', step: 3 },
                    { key: 'kernel', x: 654, label: '6. Kernel & Logon', sub: 'ntoskrnl + UI', step: 4 },
                  ].map((blk, i) => {
                    const isCurrent =
                      (i === 0 && startupStepIdx === 0) ||
                      ((i === 1 || i === 2) && startupStepIdx === 1) ||
                      (i === 3 && startupStepIdx === 2) ||
                      (i === 4 && startupStepIdx === 3) ||
                      (i === 5 && startupStepIdx >= 4);
                    const passed = startupStepIdx > blk.step;
                    return (
                      <g
                        key={blk.key}
                        className="cursor-pointer"
                        onClick={() => {
                          setIsPlayingStartup(false);
                          setF8MenuOpen(false);
                          setStartupStepIdx(blk.step);
                        }}
                      >
                        {i < 5 && (
                          <path
                            d={`M ${blk.x + 112} 60 L ${blk.x + 128} 60`}
                            stroke={passed || isCurrent ? '#22D395' : '#2C473C'}
                            strokeWidth="3"
                            markerEnd="none"
                          />
                        )}
                        <rect
                          x={blk.x}
                          y="24"
                          width="112"
                          height="72"
                          rx="10"
                          fill={isCurrent ? '#173A2D' : passed ? '#112920' : '#0E1A16'}
                          stroke={isCurrent ? '#E2B35B' : passed ? '#22D395' : '#28453A'}
                          strokeWidth={isCurrent ? 2.6 : 1.4}
                        />
                        <text
                          x={blk.x + 56}
                          y="54"
                          textAnchor="middle"
                          fill={isCurrent ? '#FFFFFF' : '#CBD5E1'}
                          fontSize="10"
                          fontFamily="JetBrains Mono"
                          fontWeight="700"
                        >
                          {blk.label}
                        </text>
                        <text
                          x={blk.x + 56}
                          y="73"
                          textAnchor="middle"
                          fill={isCurrent ? '#E2B35B' : '#8CA399'}
                          fontSize="8.5"
                          fontFamily="JetBrains Mono"
                        >
                          {blk.sub}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>

              {/* Playback Bar */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setF8MenuOpen(false);
                      if (startupStepIdx >= SYSTEM_STARTUP_PHASES.length - 1 && !isPlayingStartup) {
                        setStartupStepIdx(0);
                      }
                      setIsPlayingStartup((p) => !p);
                    }}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#1EC48A] text-[#0A1410] text-[13px] font-bold hover:bg-[#34D399]"
                  >
                    {isPlayingStartup ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                    <span>{isPlayingStartup ? 'إيقاف المحاكاة' : 'تشغيل المحاكاة تلقائياً'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setIsPlayingStartup(false);
                      setF8MenuOpen(false);
                      setStartupStepIdx(0);
                    }}
                    className="p-2 rounded-xl bg-[#13241E] border border-[#28473B] text-[#CBD5E1] hover:text-white"
                    aria-label="إعادة المحاكاة"
                  >
                    <RotateCcw className="w-4 h-4" />
                  </button>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={startupStepIdx === 0}
                    onClick={() => {
                      setIsPlayingStartup(false);
                      setF8MenuOpen(false);
                      setStartupStepIdx((s) => Math.max(0, s - 1));
                    }}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#13241E] border border-[#28473B] text-[12.5px] disabled:opacity-40"
                  >
                    <ChevronRight className="w-4 h-4" />
                    <span>السابق</span>
                  </button>
                  <span className="font-mono text-[12.5px] text-[#E2B35B]" dir="ltr">
                    PHASE {startupStepIdx + 1} / {SYSTEM_STARTUP_PHASES.length}
                  </span>
                  <button
                    type="button"
                    disabled={startupStepIdx === SYSTEM_STARTUP_PHASES.length - 1}
                    onClick={() => {
                      setIsPlayingStartup(false);
                      setF8MenuOpen(false);
                      setStartupStepIdx((s) =>
                        Math.min(SYSTEM_STARTUP_PHASES.length - 1, s + 1)
                      );
                    }}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#13241E] border border-[#28473B] text-[12.5px] disabled:opacity-40"
                  >
                    <span>التالي</span>
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Split View: Simulated Screen (F8 or Phase Output) + 6 Phases Breakdown */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                {/* Simulated Live Monitor */}
                <div className="lg:col-span-6 space-y-4">
                  {f8MenuOpen ? (
                    <div className="rounded-2xl bg-[#3F3F46] border-4 border-[#18181B] p-5 font-mono text-[12px] text-white space-y-3 shadow-2xl" dir="ltr">
                      <div className="bg-[#D4D4D8] text-[#18181B] text-center font-bold py-0.5 text-[11.5px]">
                        Advanced Boot Options (F8)
                      </div>
                      <div className="text-[#E4E4E7] text-[11.5px]">
                        Choose Advanced Options for: Windows (Use arrow/click to highlight):
                      </div>
                      <div className="space-y-1">
                        {F8_ADVANCED_OPTIONS.map((opt) => {
                          const selected = selectedF8Id === opt.id;
                          return (
                            <button
                              key={opt.id}
                              type="button"
                              onClick={() => setSelectedF8Id(opt.id)}
                              className={`w-full text-left px-2.5 py-1 rounded transition-colors ${
                                selected
                                  ? 'bg-[#F4F4F5] text-[#09090B] font-bold'
                                  : 'text-[#E4E4E7] hover:bg-[#52525B]'
                              }`}
                            >
                              {opt.labelEn}
                            </button>
                          );
                        })}
                      </div>
                      <div className="pt-2 border-t border-[#52525B] text-right font-sans text-[12.5px] text-[#FDE68A]" dir="rtl">
                        <strong>{activeF8Option.labelAr}:</strong> {activeF8Option.desc}
                      </div>
                    </div>
                  ) : (
                    <div className="rounded-2xl bg-[#05080B] border-4 border-[#1E293B] p-5 space-y-4 min-h-[290px] flex flex-col justify-between">
                      <div className="space-y-3">
                        <div className="flex items-center justify-between text-[11px] font-mono text-[#22D395] border-b border-[#1E293B] pb-2" dir="ltr">
                          <span>{activePhase.screenPreviewTitle}</span>
                          <span>{activePhase.component}</span>
                        </div>

                        <div className="space-y-1.5 font-mono text-[12.5px]" dir="ltr">
                          {activePhase.screenPreviewLines.map((ln, idx) => (
                            <div key={idx} className="text-[#E2E8F0]">
                              &gt; {ln}
                            </div>
                          ))}

                          {activePhase.supportsHibernation && hibernationActive && (
                            <div className="mt-3 p-2.5 rounded bg-[#2A2212] border border-[#E2B35B] text-[#FDE68A]">
                              [HIBERNATION DETECTED] Loading WINRESUME.EXE &amp; restoring RAM state from hiberfil.sys...
                            </div>
                          )}
                        </div>
                      </div>

                      <div className="pt-3 border-t border-[#1E293B] space-y-2">
                        <div className="text-[14px] font-bold text-[#E2B35B]">
                          {activePhase.phaseAr}
                        </div>
                        <p className="text-[13px] text-[#CBD5E1] leading-relaxed">
                          {activePhase.detailAr}
                        </p>
                      </div>
                    </div>
                  )}

                  {/* System Reserved Partition Reference Box (PDF p.10) */}
                  <div className="rounded-xl bg-[#13241E] border border-[#28473B] p-4 space-y-2">
                    <div className="flex items-center gap-2 text-[13px] font-bold text-white">
                      <FolderOpen className="w-4 h-4 text-[#E2B35B]" />
                      <span>محتويات قسم الإقلاع المخفي (<span className="tech-token font-mono">System Reserved</span>)</span>
                    </div>
                    <div className="flex flex-wrap gap-2 font-mono text-[11.5px]" dir="ltr">
                      {['Boot/ (BCD)', 'bootmgr', 'BOOTSECT.BAK', 'System Volume Information'].map(
                        (file) => (
                          <span
                            key={file}
                            className="px-2.5 py-1 rounded bg-[#0D1814] border border-[#243E34] text-[#A7F3D0]"
                          >
                            {file}
                          </span>
                        )
                      )}
                    </div>
                  </div>
                </div>

                {/* 6 Startup Phases Clickable Table */}
                <div className="lg:col-span-6 space-y-2.5">
                  <div className="text-[13px] font-bold text-[#E2B35B] mb-1">
                    جدول المراحل الست الرئيسية لبدء تشغيل النظام:
                  </div>
                  {SYSTEM_STARTUP_PHASES.map((ph, idx) => {
                    const active = idx === startupStepIdx;
                    return (
                      <button
                        key={ph.step}
                        type="button"
                        onClick={() => {
                          setIsPlayingStartup(false);
                          setF8MenuOpen(false);
                          setStartupStepIdx(idx);
                        }}
                        className={`w-full text-right rounded-xl p-3.5 border transition-all flex items-start justify-between gap-3 ${
                          active
                            ? 'bg-[#17362A] border-[#22D395] text-white'
                            : 'bg-[#11211B] border-[#223C32] text-[#CBD5E1] hover:border-[#3A6353]'
                        }`}
                      >
                        <div className="space-y-0.5">
                          <div className="text-[13.5px] font-bold text-white">{ph.phaseAr}</div>
                          <div className="text-[12px] text-[#9CB0A7] leading-relaxed">
                            {ph.summaryAr}
                          </div>
                        </div>
                        <span
                          className="text-[10.5px] font-mono text-[#E2B35B] shrink-0 text-left"
                          dir="ltr"
                        >
                          {ph.phaseEn}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
