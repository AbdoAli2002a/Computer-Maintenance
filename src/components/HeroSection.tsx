import React from 'react';
import { ArrowDownLeft, Layers, Cpu, Activity, Award } from 'lucide-react';

interface HeroSectionProps {
  onQuickInspect: (partId: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onQuickInspect }) => {
  return (
    <section
      id="top"
      className="relative bg-engineering-grid border-b border-[#E2E6EC] overflow-hidden"
    >
      {/* Subtle architectural edge accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-l from-transparent via-[#C6923A]/40 to-transparent"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Editorial Arabic Copy (Right column in RTL) */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2.5 px-3 py-1.5 rounded-full bg-white border border-[#E2E6EC] shadow-2xs">
              <span className="w-2 h-2 rounded-full bg-[#107C56]" />
              <span className="text-[12.5px] font-medium text-[#334155]">
                دليل هندسي عربي تفاعلي
              </span>
              <span className="text-[#CBD5E1]">|</span>
              <span className="tech-token text-[11px] font-medium text-[#8C5E14]">
                ATX • PCIe 5.0 • DDR5
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-[2.85rem] font-bold text-[#0F172A] leading-[1.24] tracking-tight">
              تشريح{' '}
              <span className="relative inline-block text-[#0D1814]">
                اللوحة الأم
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-1 h-2.5 bg-[#C6923A]/22 -z-10 rounded-xs"
                />
              </span>{' '}
              ومكونات الحاسب الآلي بدقة هندسية
            </h1>

            <p className="text-[15.5px] sm:text-[16.5px] text-[#475569] leading-[1.85] max-w-xl">
              استكشف كل مقبس، شريحة، منفذ، ومسار نحاسي داخل الحاسب الآلي بأسلوب تفاعلي مبسّط ودقيق.
              من دائرة تنظيم الجهد <span className="tech-token text-[13px] px-1.5 py-0.5 rounded bg-white border border-[#E2E6EC] text-[#0F172A]">VRM</span> ومقبس المعالج{' '}
              <span className="tech-token text-[13px] px-1.5 py-0.5 rounded bg-white border border-[#E2E6EC] text-[#0F172A]">LGA/AM5</span> حتى دورة الإقلاع{' '}
              <span className="tech-token text-[13px] px-1.5 py-0.5 rounded bg-white border border-[#E2E6EC] text-[#0F172A]">POST</span> وكيفية اختيار القطع المتوافقة.
            </p>

            {/* Primary Actions */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#motherboard-explorer"
                className="inline-flex items-center gap-2.5 px-5 py-3 rounded-xl bg-[#0D1814] text-white text-[14.5px] font-semibold hover:bg-[#152821] transition-all shadow-sm border border-[#1E382E]"
              >
                <span>استكشف اللوحة الأم تفاعلياً</span>
                <ArrowDownLeft className="w-4 h-4 text-[#E2B35B]" />
              </a>

              <a
                href="#pc-components"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white text-[#0F172A] text-[14.5px] font-semibold border border-[#CBD5E1] hover:border-[#94A3B8] hover:bg-[#F8FAFC] transition-colors"
              >
                <span>موسوعة مكونات الحاسب</span>
              </a>
            </div>

            {/* Quick jump chips for instant curiosity */}
            <div className="pt-2 flex flex-wrap items-center gap-2 text-[12px]">
              <span className="text-[#64748B] font-medium ml-1">وصول سريع:</span>
              {[
                { id: 'cpu-socket', label: 'مقبس المعالج' },
                { id: 'vrm-system', label: 'دائرة VRM' },
                { id: 'dimm-slots', label: 'شقوق RAM' },
                { id: 'pcie-x16', label: 'شق PCIe x16' },
                { id: 'm2-nvme', label: 'منافذ M.2' },
                { id: 'bios-cmos', label: 'BIOS / CMOS' },
              ].map((chip) => (
                <button
                  key={chip.id}
                  type="button"
                  onClick={() => onQuickInspect(chip.id)}
                  className="px-2.5 py-1 rounded-md bg-white/90 border border-[#E2E6EC] text-[#334155] hover:border-[#C6923A] hover:text-[#8C5E14] transition-colors"
                >
                  {chip.label}
                </button>
              ))}
            </div>
          </div>

          {/* Engineering Plate Visual Showcase (Left column in RTL) */}
          <div className="lg:col-span-6">
            <div className="relative rounded-2xl bg-[#0D1814] border border-[#243E34] p-3 sm:p-4 shadow-[0_20px_50px_-24px_rgba(13,24,20,0.45)]">
              {/* Top technical ruler strip */}
              <div className="flex items-center justify-between text-[11px] font-mono text-[#94A89F] pb-2.5 mb-2.5 border-b border-[#1E352C]" dir="ltr">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#1EC48A]" />
                  <span>PLATE 01 // ATX SYSTEM BOARD</span>
                </div>
                <span className="text-[#E2B35B]">305 × 244 mm</span>
              </div>

              {/* Clean Studio Motherboard Photograph */}
              <div className="relative rounded-xl overflow-hidden bg-[#09120F] aspect-[3/2]">
                <img
                  src="./images/hero-motherboard.jpg"
                  alt="صورة استوديوية علوية للوحة أم حديثة بمعيار ATX توضح مقبس المعالج والمشتتات وشقوق الذاكرة والتوسعة"
                  className="w-full h-full object-cover object-center"
                />
                {/* Subtle bottom gradient for clean caption legibility */}
                <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#09120F]/90 via-[#09120F]/40 to-transparent" />

                {/* Interactive minimal corner button to launch schematic */}
                <div className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-2">
                  <div className="text-[12px] text-white/90 font-medium">
                    لوحة أم قياسية حديثة — <span className="tech-token text-[#E2B35B] text-[11px]">6–8 Layer PCB</span>
                  </div>
                  <a
                    href="#motherboard-explorer"
                    className="shrink-0 px-3 py-1.5 rounded-lg bg-[#1EC48A]/18 hover:bg-[#1EC48A]/28 border border-[#1EC48A]/45 text-[#A7F3D0] text-[11.5px] font-semibold backdrop-blur-xs transition-colors"
                  >
                    افتح المخطط القابل للنقر
                  </a>
                </div>
              </div>

              {/* Bottom engineering legend ticks */}
              <div className="grid grid-cols-3 gap-2 pt-3 mt-1 text-center text-[11px]">
                <div className="rounded-lg bg-[#12221C] border border-[#1F372E] py-1.5 px-2">
                  <div className="tech-token text-[#E2B35B] font-semibold">VRM + EPS</div>
                  <div className="text-[#9CB0A7] text-[10.5px]">توزيع الطاقة</div>
                </div>
                <div className="rounded-lg bg-[#12221C] border border-[#1F372E] py-1.5 px-2">
                  <div className="tech-token text-[#22D395] font-semibold">DDR5 ×4</div>
                  <div className="text-[#9CB0A7] text-[10.5px]">قناة مزدوجة</div>
                </div>
                <div className="rounded-lg bg-[#12221C] border border-[#1F372E] py-1.5 px-2">
                  <div className="tech-token text-[#60A5FA] font-semibold">PCIe 5.0</div>
                  <div className="text-[#9CB0A7] text-[10.5px]">نقل فائق السرعة</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Clean 4-column Factual Specs Strip */}
        <div className="mt-12 pt-8 border-t border-[#E2E6EC] grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {[
            {
              icon: Layers,
              value: '14 + 9',
              label: 'مكوّن لوحة أم ومنفذ خلفي',
              sub: 'تشريح تفاعلي بالمواصفات والأعطال',
            },
            {
              icon: Cpu,
              value: '10',
              label: 'وحدات حاسب أساسية',
              sub: 'من المعالج حتى الشاشة والتبريد',
            },
            {
              icon: Activity,
              value: '12',
              label: 'مرحلة محاكاة حيّة',
              sub: 'تسلسل الإقلاع POST وتدفق البيانات',
            },
            {
              icon: Award,
              value: '12 + 20',
              label: 'سؤال اختبار ومصطلح تقني',
              sub: 'مع حاسبة الطاقة والتوافق',
            },
          ].map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                className="flex items-start gap-3.5 p-3.5 rounded-xl bg-white border border-[#E2E6EC]"
              >
                <div className="w-9 h-9 rounded-lg bg-[#F1F5F9] border border-[#E2E6EC] flex items-center justify-center shrink-0 text-[#0D1814]">
                  <Icon className="w-4.5 h-4.5" />
                </div>
                <div>
                  <div className="font-mono font-bold text-[18px] text-[#0F172A] leading-none" dir="ltr">
                    {stat.value}
                  </div>
                  <div className="text-[13px] font-semibold text-[#1E293B] mt-1">
                    {stat.label}
                  </div>
                  <div className="text-[11.5px] text-[#64748B] mt-0.5 hidden sm:block">
                    {stat.sub}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
