import React, { useState, useEffect } from 'react';
import {
  Cpu,
  CircuitBoard,
  MonitorPlay,
  MemoryStick,
  HardDrive,
  Zap,
  Fan,
  Box,
  Keyboard,
  Monitor,
  ArrowUpLeft,
  X,
  CheckCircle2,
  AlertTriangle,
  Sliders,
  Layers,
} from 'lucide-react';
import { PC_CATEGORIES, PC_COMPONENTS } from '../data/pcComponentsData';
import { PCCategoryId, PCComponentItem } from '../types/hardware';

interface PCComponentsSectionProps {
  activeModalId: string | null;
  onOpenModal: (id: string | null) => void;
}

const ICON_MAP: Record<string, React.FC<{ className?: string }>> = {
  Cpu,
  CircuitBoard,
  MonitorPlay,
  MemoryStick,
  HardDrive,
  Zap,
  Fan,
  Box,
  Keyboard,
  Monitor,
};

export const PCComponentsSection: React.FC<PCComponentsSectionProps> = ({
  activeModalId,
  onOpenModal,
}) => {
  const [activeCategory, setActiveCategory] = useState<PCCategoryId>('all');
  const [modalTab, setModalTab] = useState<'architecture' | 'metrics' | 'compat' | 'issues'>(
    'architecture'
  );

  const activeItem: PCComponentItem | undefined = PC_COMPONENTS.find(
    (c) => c.id === activeModalId
  );

  useEffect(() => {
    setModalTab('architecture');
  }, [activeModalId]);

  useEffect(() => {
    if (!activeItem) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onOpenModal(null);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeItem, onOpenModal]);

  const filtered =
    activeCategory === 'all'
      ? PC_COMPONENTS
      : PC_COMPONENTS.filter((c) => c.category === activeCategory);

  return (
    <section
      id="pc-components"
      className="py-16 sm:py-20 bg-engineering-grid border-b border-[#E2E6EC]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 text-[12px] font-mono text-[#107C56] font-semibold mb-2">
              <span className="inline-block w-5 h-px bg-[#107C56]" />
              <span dir="ltr">SECTION 02 // COMPLETE PC HARDWARE</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0F172A]">
              موسوعة مكونات الحاسب الآلي بالتفصيل
            </h2>
            <p className="text-[15px] text-[#475569] mt-2">
              تعرّف على كل وحدة داخل وخارج صندوق الحاسب، بنيتها الداخلية، الأرقام التي تهمك عند الشراء، وقواعد التوافق والصيانة. انقر على أي بطاقة لفتح الدليل الهندسي الكامل.
            </p>
          </div>

          {/* Category filter pills */}
          <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="تصنيفات مكونات الحاسب">
            {PC_CATEGORIES.map((cat) => {
              const active = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(cat.id as PCCategoryId)}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-[13px] font-semibold border transition-all ${
                    active
                      ? 'bg-[#0D1814] text-white border-[#0D1814] shadow-xs'
                      : 'bg-white text-[#334155] border-[#E2E6EC] hover:border-[#CBD5E1]'
                  }`}
                >
                  <span>{cat.label}</span>
                  <span
                    className={`text-[11px] font-mono px-1.5 rounded ${
                      active ? 'bg-white/15 text-[#E2B35B]' : 'bg-[#F1F5F9] text-[#64748B]'
                    }`}
                  >
                    {cat.count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Clean 2/3-Column Hardware Catalog */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((item) => {
            const Icon = ICON_MAP[item.iconName] || Cpu;
            return (
              <article
                key={item.id}
                onClick={() => onOpenModal(item.id)}
                className="group cursor-pointer rounded-2xl bg-white border border-[#E2E6EC] hover:border-[#94A3B8] hover:shadow-[0_12px_32px_-16px_rgba(15,23,42,0.18)] transition-all duration-200 overflow-hidden flex flex-col"
              >
                {/* Clean Image Header (when image exists) OR Precision Schematic Accent Header */}
                {item.image ? (
                  <div className="relative h-44 bg-[#F1F5F9] overflow-hidden border-b border-[#E2E6EC]">
                    <img
                      src={item.image}
                      alt={item.nameAr}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                    />
                    <div className="absolute top-3 right-3 px-2.5 py-1 rounded-lg bg-white/92 backdrop-blur-xs border border-[#E2E6EC] text-[11px] font-semibold text-[#1E293B]">
                      {item.categoryLabel}
                    </div>
                  </div>
                ) : (
                  <div className="relative h-28 bg-[#F8FAFC] border-b border-[#E2E6EC] px-5 flex items-center justify-between overflow-hidden">
                    {/* Subtle diagonal schematic line background */}
                    <svg
                      aria-hidden="true"
                      className="absolute inset-0 w-full h-full opacity-[0.07]"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <defs>
                        <pattern
                          id={`pat-${item.id}`}
                          width="24"
                          height="24"
                          patternUnits="userSpaceOnUse"
                        >
                          <path
                            d="M 24 0 L 0 0 0 24"
                            fill="none"
                            stroke="#0F172A"
                            strokeWidth="1"
                          />
                        </pattern>
                      </defs>
                      <rect width="100%" height="100%" fill={`url(#pat-${item.id})`} />
                    </svg>
                    <div className="relative z-10 flex items-center gap-3">
                      <div
                        className="w-12 h-12 rounded-xl flex items-center justify-center text-white shadow-xs"
                        style={{ backgroundColor: item.accentColor }}
                      >
                        <Icon className="w-6 h-6" />
                      </div>
                      <span className="px-2.5 py-1 rounded-lg bg-white border border-[#E2E6EC] text-[11px] font-semibold text-[#334155]">
                        {item.categoryLabel}
                      </span>
                    </div>
                    <span
                      className="relative z-10 font-mono text-[10.5px] font-semibold uppercase tracking-wider text-[#94A3B8]"
                      dir="ltr"
                    >
                      UNIT // {item.id.toUpperCase()}
                    </span>
                  </div>
                )}

                {/* Card Body */}
                <div className="p-5 flex-1 flex flex-col">
                  <div className="flex items-start justify-between gap-2 mb-1.5">
                    <div>
                      <div
                        className="text-[11.5px] font-semibold mb-1"
                        style={{ color: item.accentColor }}
                      >
                        {item.roleBadge}
                      </div>
                      <h3 className="text-[17.5px] font-bold text-[#0F172A] group-hover:text-[#0D1814] leading-snug">
                        {item.nameAr}
                      </h3>
                      <div className="text-[11.5px] font-mono text-[#64748B] mt-0.5" dir="ltr">
                        {item.nameEn}
                      </div>
                    </div>
                    {item.image && (
                      <div
                        className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0 border"
                        style={{
                          backgroundColor: `${item.accentColor}12`,
                          borderColor: `${item.accentColor}30`,
                          color: item.accentColor,
                        }}
                      >
                        <Icon className="w-4.5 h-4.5" />
                      </div>
                    )}
                  </div>

                  <p className="text-[13.5px] text-[#475569] leading-[1.75] mt-2 mb-4">
                    {item.shortSummary}
                  </p>

                  {/* Concise quick specs strip */}
                  <div className="mt-auto pt-3.5 border-t border-[#F1F5F9] space-y-1.5">
                    {item.quickSpecs.map((sp) => (
                      <div
                        key={sp.label}
                        className="flex items-center justify-between text-[12px]"
                      >
                        <span className="text-[#64748B]">{sp.label}</span>
                        <span
                          className="font-mono text-[11px] font-semibold text-[#1E293B]"
                          dir="ltr"
                        >
                          {sp.value}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Card Footer Action */}
                  <div className="mt-4 pt-3 border-t border-[#F1F5F9] flex items-center justify-between text-[12.5px] font-semibold text-[#0D1814]">
                    <span className="group-hover:text-[#107C56] transition-colors">
                      افتح الشرح التفصيلي الكامل
                    </span>
                    <ArrowUpLeft className="w-4 h-4 text-[#64748B] group-hover:text-[#107C56] group-hover:-translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Visual Cutaway Note Banner */}
        <div className="mt-10 rounded-2xl bg-[#0D1814] border border-[#243E34] p-5 sm:p-7 text-white grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-7 space-y-2.5">
            <div className="text-[11.5px] font-mono text-[#E2B35B]" dir="ltr">
              SYSTEM ARCHITECTURE // GOLDEN RULE
            </div>
            <h3 className="text-xl font-bold leading-snug">
              كيف تتكامل هذه القطع العشر دون «عنق زجاجة»؟
            </h3>
            <p className="text-[14px] text-[#CBD5E1] leading-[1.85]">
              أداء الحاسب لا يعتمد على أغلى قطعة وحدها بل على <strong className="text-white">التوازن</strong>: معالج سريع مع ذاكرة كافية بقناة مزدوجة (<span className="tech-token text-[#22D395] text-[12.5px]">Dual-Channel</span>)، وقرص <span className="tech-token text-[#2DD4BF] text-[12.5px]">NVMe SSD</span> للنظام، وبطاقة رسوميات مناسبة لدقة شاشتك، ومزود طاقة معتمد يحمي الاستثمار بالكامل.
            </p>
            <div className="pt-2 flex flex-wrap gap-2.5">
              <a
                href="#comparisons"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#E2B35B] text-[#0D1814] text-[13px] font-bold hover:bg-[#EBC273] transition-colors"
              >
                جرّب حاسبة الطاقة والتوافق
              </a>
              <a
                href="#data-flow"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-white/10 text-white text-[13px] font-semibold hover:bg-white/15 border border-white/15 transition-colors"
              >
                شاهد محاكي تدفق البيانات
              </a>
            </div>
          </div>
          <div className="lg:col-span-5">
            <div className="rounded-xl overflow-hidden border border-[#2B493E] aspect-[16/10] bg-[#08100D]">
              <img
                src="./images/pc-architecture.jpg"
                alt="نظرة داخلية على تجميعة حاسب مكتبي منظمة"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Deep-Dive Component Encyclopedia Modal */}
      {activeItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#0A1410]/70 backdrop-blur-xs"
          onClick={() => onOpenModal(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="pc-modal-title"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-3xl max-h-[90vh] bg-white rounded-2xl border border-[#CBD5E1] shadow-2xl overflow-hidden flex flex-col animate-modal-enter"
          >
            {/* Modal Top Header */}
            <div className="px-5 sm:px-6 py-4 bg-[#F8F9FA] border-b border-[#E2E6EC] flex items-start justify-between gap-4">
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <span
                    className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold text-white"
                    style={{ backgroundColor: activeItem.accentColor }}
                  >
                    {activeItem.categoryLabel}
                  </span>
                  <span className="text-[11.5px] font-mono text-[#64748B]" dir="ltr">
                    {activeItem.nameEn}
                  </span>
                </div>
                <h3
                  id="pc-modal-title"
                  className="text-xl sm:text-2xl font-bold text-[#0F172A]"
                >
                  {activeItem.nameAr}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => onOpenModal(null)}
                className="p-2 rounded-xl bg-white border border-[#E2E6EC] text-[#475569] hover:text-[#0F172A] hover:border-[#94A3B8] transition-colors shrink-0"
                aria-label="إغلاق النافذة"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Sub-Tabs */}
            <div className="px-5 sm:px-6 py-2.5 bg-white border-b border-[#E2E6EC] flex items-center gap-1.5 overflow-x-auto">
              {[
                { id: 'architecture' as const, label: 'مبدأ العمل والتركيب', icon: Layers },
                { id: 'metrics' as const, label: 'المعايير والأنواع', icon: Sliders },
                { id: 'compat' as const, label: 'التوافق والشراء', icon: CheckCircle2 },
                { id: 'issues' as const, label: 'الأعطال والتشخيص', icon: AlertTriangle },
              ].map((t) => {
                const TIcon = t.icon;
                const active = modalTab === t.id;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setModalTab(t.id)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[12.5px] font-semibold whitespace-nowrap transition-all ${
                      active
                        ? 'bg-[#0D1814] text-white'
                        : 'text-[#475569] hover:bg-[#F1F5F9] hover:text-[#0F172A]'
                    }`}
                  >
                    <TIcon className={`w-3.5 h-3.5 ${active ? 'text-[#E2B35B]' : ''}`} />
                    <span>{t.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Modal Scrollable Body */}
            <div className="p-5 sm:p-6 overflow-y-auto space-y-5 flex-1">
              {modalTab === 'architecture' && (
                <>
                  {activeItem.image && (
                    <figure className="rounded-xl overflow-hidden border border-[#E2E6EC] bg-[#F8FAFC]">
                      <img
                        src={activeItem.image}
                        alt={activeItem.nameAr}
                        className="w-full h-52 sm:h-60 object-cover"
                      />
                      {activeItem.imageCaption && (
                        <figcaption className="px-4 py-2 text-[12px] text-[#64748B] border-t border-[#E2E6EC]">
                          {activeItem.imageCaption}
                        </figcaption>
                      )}
                    </figure>
                  )}

                  <p className="text-[14.5px] text-[#334155] leading-[1.9]">
                    {activeItem.detailedIntro}
                  </p>

                  <div>
                    <h4 className="text-[14px] font-bold text-[#0F172A] mb-3">
                      البنية الداخلية والمكونات الفرعية
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {activeItem.internalArchitecture.map((block, idx) => (
                        <div
                          key={block.title}
                          className="p-4 rounded-xl bg-[#F8F9FA] border border-[#E2E6EC]"
                        >
                          <div className="flex items-center gap-2 mb-1.5">
                            <span
                              className="w-5 h-5 rounded text-[10.5px] font-mono font-bold text-white flex items-center justify-center shrink-0"
                              style={{ backgroundColor: activeItem.accentColor }}
                            >
                              {idx + 1}
                            </span>
                            <h5 className="text-[13.5px] font-bold text-[#0F172A]">
                              {block.title}
                            </h5>
                          </div>
                          <p className="text-[12.5px] text-[#475569] leading-relaxed">
                            {block.detail}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </>
              )}

              {modalTab === 'metrics' && (
                <>
                  <div>
                    <h4 className="text-[14px] font-bold text-[#0F172A] mb-3">
                      كيف تقرأ المواصفات التقنية؟
                    </h4>
                    <div className="space-y-2.5">
                      {activeItem.keyMetrics.map((m) => (
                        <div
                          key={m.metric}
                          className="p-4 rounded-xl bg-[#F8F9FA] border border-[#E2E6EC] flex flex-col sm:flex-row sm:items-start justify-between gap-2"
                        >
                          <div className="space-y-1">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="text-[13.5px] font-bold text-[#0F172A]">
                                {m.metric}
                              </span>
                              <span
                                className="px-2 py-0.5 rounded bg-white border border-[#E2E6EC] text-[11px] font-mono font-semibold text-[#8C5E14]"
                                dir="ltr"
                              >
                                {m.token}
                              </span>
                            </div>
                            <p className="text-[13px] text-[#475569] leading-relaxed">
                              {m.explanation}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="text-[14px] font-bold text-[#0F172A] mb-3">
                      الفئات والأنواع والأجيال
                    </h4>
                    <div className="rounded-xl border border-[#E2E6EC] overflow-hidden divide-y divide-[#E2E6EC]">
                      {activeItem.typesOrGenerations.map((g) => (
                        <div key={g.name} className="p-4 bg-white">
                          <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                            <span className="font-bold text-[13.5px] text-[#0F172A]">
                              {g.name}
                            </span>
                            <span className="text-[11.5px] font-mono bg-[#F1F5F9] text-[#334155] px-2 py-0.5 rounded">
                              {g.specs}
                            </span>
                          </div>
                          <p className="text-[12.5px] text-[#475569]">
                            <strong className="text-[#107C56]">الأنسب لـ:</strong> {g.bestFor}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </>
              )}

              {modalTab === 'compat' && (
                <div className="space-y-3">
                  <h4 className="text-[14px] font-bold text-[#0F172A]">
                    قائمة التحقق قبل الشراء والتركيب
                  </h4>
                  {activeItem.compatibilityTips.map((tip, idx) => (
                    <div
                      key={idx}
                      className="p-4 rounded-xl bg-[#ECFDF5] border border-[#A7F3D0] flex items-start gap-3"
                    >
                      <CheckCircle2 className="w-5 h-5 text-[#059669] shrink-0 mt-0.5" />
                      <p className="text-[13.5px] text-[#064E3B] leading-relaxed">{tip}</p>
                    </div>
                  ))}
                </div>
              )}

              {modalTab === 'issues' && (
                <div className="space-y-3">
                  <h4 className="text-[14px] font-bold text-[#0F172A]">
                    الأعطال الشائعة وكيفية تشخيصها
                  </h4>
                  {activeItem.commonIssues.map((ci, idx) => (
                    <div
                      key={idx}
                      className="p-4 rounded-xl bg-[#FEF2F2] border border-[#FECACA] space-y-1.5"
                    >
                      <div className="flex items-start gap-2 font-bold text-[13.5px] text-[#991B1B]">
                        <AlertTriangle className="w-4.5 h-4.5 shrink-0 mt-0.5" />
                        <span>{ci.issue}</span>
                      </div>
                      <p className="text-[13px] text-[#7F1D1D]/90 leading-relaxed pr-6">
                        <strong>التشخيص والحل:</strong> {ci.diagnosis}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Modal Footer quick switcher */}
            <div className="px-5 sm:px-6 py-3 bg-[#F8F9FA] border-t border-[#E2E6EC] flex items-center justify-between gap-2">
              <div className="text-[12px] text-[#64748B]">
                اضغط <kbd className="px-1.5 py-0.5 bg-white border border-[#CBD5E1] rounded font-mono text-[10px]">ESC</kbd> للإغلاق
              </div>
              <button
                type="button"
                onClick={() => onOpenModal(null)}
                className="px-4 py-1.5 rounded-lg bg-[#0D1814] text-white text-[13px] font-semibold hover:bg-[#172B23] transition-colors"
              >
                إغلاق
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
