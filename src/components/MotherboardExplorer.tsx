import React, { useState } from 'react';
import {
  CheckCircle2,
  Circle,
  ChevronRight,
  ChevronLeft,
  Wrench,
  Lightbulb,
  Activity,
  Cpu,
  Image as ImageIcon,
  Cable,
  Link2,
  FileDown,
} from 'lucide-react';
import {
  MOTHERBOARD_PARTS,
  REAR_IO_PORTS,
  SUBSYSTEMS,
  getSubsystemMeta,
} from '../data/motherboardData';
import { SubsystemId } from '../types/hardware';
import { MotherboardSchematic } from './MotherboardSchematic';

interface MotherboardExplorerProps {
  selectedPartId: string;
  onSelectPart: (id: string) => void;
  studiedIds: string[];
  onToggleStudied: (id: string) => void;
  initialViewMode?: 'blueprint' | 'rear-io' | 'photo';
  selectedRearPortId: string;
  onSelectRearPort: (id: string) => void;
  viewMode: 'blueprint' | 'rear-io' | 'photo';
  onChangeViewMode: (mode: 'blueprint' | 'rear-io' | 'photo') => void;
  onOpenExport: () => void;
}

export const MotherboardExplorer: React.FC<MotherboardExplorerProps> = ({
  selectedPartId,
  onSelectPart,
  studiedIds,
  onToggleStudied,
  selectedRearPortId,
  onSelectRearPort,
  viewMode,
  onChangeViewMode,
  onOpenExport,
}) => {
  const [activeFilter, setActiveFilter] = useState<SubsystemId>('all');
  const [hoveredPartId, setHoveredPartId] = useState<string | null>(null);
  const [showBuses, setShowBuses] = useState<boolean>(true);
  const [detailTab, setDetailTab] = useState<'overview' | 'specs' | 'troubleshoot'>('overview');

  const selectedIndex = MOTHERBOARD_PARTS.findIndex((p) => p.id === selectedPartId);
  const activePart = MOTHERBOARD_PARTS[selectedIndex] || MOTHERBOARD_PARTS[0];
  const partMeta = getSubsystemMeta(activePart.subsystem);
  const isStudied = studiedIds.includes(activePart.id);

  const activeRearPort =
    REAR_IO_PORTS.find((p) => p.id === selectedRearPortId) || REAR_IO_PORTS[0];

  const handlePrev = () => {
    const prevIdx = (selectedIndex - 1 + MOTHERBOARD_PARTS.length) % MOTHERBOARD_PARTS.length;
    onSelectPart(MOTHERBOARD_PARTS[prevIdx].id);
  };

  const handleNext = () => {
    const nextIdx = (selectedIndex + 1) % MOTHERBOARD_PARTS.length;
    onSelectPart(MOTHERBOARD_PARTS[nextIdx].id);
  };

  const handleSelectPartAndEnsureBlueprint = (id: string) => {
    onSelectPart(id);
    if (viewMode === 'rear-io') {
      onChangeViewMode('blueprint');
    }
  };

  return (
    <section
      id="motherboard-explorer"
      className="py-16 sm:py-20 bg-white border-b border-[#E2E6EC]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 text-[12px] font-mono text-[#8C5E14] font-semibold mb-2">
              <span className="inline-block w-5 h-px bg-[#C6923A]" />
              <span dir="ltr">SECTION 01 // MOTHERBOARD SCHEMATIC</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0F172A]">
              المستكشف التفاعلي لمكونات اللوحة الأم
            </h2>
            <p className="text-[15px] text-[#475569] mt-2">
              انقر على أي رقم أو منطقة داخل المخطط الهندسي لمعيار <span className="tech-token text-[13px] font-medium text-[#0F172A]">ATX</span> لعرض الشرح المعماري، المواصفات الدقيقة، خطوط الاتصال، والأعطال الشائعة.
            </p>
          </div>

          {/* View Mode Switcher */}
          <div className="inline-flex p-1 rounded-xl bg-[#F1F5F9] border border-[#E2E6EC] self-start">
            {[
              { id: 'blueprint' as const, label: 'المخطط الهندسي PCB', icon: Cpu },
              { id: 'rear-io' as const, label: 'المنافذ الخلفية I/O', icon: Cable },
              { id: 'photo' as const, label: 'صورة واقعية', icon: ImageIcon },
            ].map((tab) => {
              const Icon = tab.icon;
              const active = viewMode === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => onChangeViewMode(tab.id)}
                  className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-[12.5px] font-semibold transition-all ${
                    active
                      ? 'bg-[#0D1814] text-white shadow-xs'
                      : 'text-[#475569] hover:text-[#0F172A]'
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 ${active ? 'text-[#E2B35B]' : ''}`} />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Subsystem Filter Toolbar (shown in blueprint & interactive photo modes) */}
        {viewMode !== 'rear-io' && (
          <div className="flex flex-wrap items-center justify-between gap-3 mb-5 pb-4 border-b border-[#E2E6EC]">
            <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="تصفية حسب النظام الفرعي">
              {SUBSYSTEMS.map((sub) => {
                const active = activeFilter === sub.id;
                const count =
                  sub.id === 'all'
                    ? MOTHERBOARD_PARTS.length
                    : MOTHERBOARD_PARTS.filter((p) => p.subsystem === sub.id).length;
                return (
                  <button
                    key={sub.id}
                    type="button"
                    onClick={() => setActiveFilter(sub.id)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[12.5px] font-medium border transition-all ${
                      active
                        ? 'text-white border-transparent shadow-xs'
                        : 'bg-[#F8F9FA] text-[#334155] border-[#E2E6EC] hover:border-[#CBD5E1]'
                    }`}
                    style={active ? { backgroundColor: sub.color } : undefined}
                  >
                    {!active && sub.id !== 'all' && (
                      <span
                        className="w-2 h-2 rounded-full"
                        style={{ backgroundColor: sub.color }}
                      />
                    )}
                    <span>{sub.shortLabel}</span>
                    <span
                      className={`text-[11px] font-mono px-1.5 py-0.2 rounded-full ${
                        active ? 'bg-white/20 text-white' : 'bg-white text-[#64748B]'
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Live Signal Buses Toggle (PCB Blueprint only) */}
            {viewMode === 'blueprint' && (
            <button
              type="button"
              onClick={() => setShowBuses((prev) => !prev)}
              className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-[12.5px] font-semibold border transition-all ${
                showBuses
                  ? 'bg-[#E6F6EF] text-[#0B5D40] border-[#A7E3CA]'
                  : 'bg-[#F8F9FA] text-[#475569] border-[#E2E6EC] hover:border-[#CBD5E1]'
              }`}
              aria-pressed={showBuses}
            >
              <Activity className={`w-3.5 h-3.5 ${showBuses ? 'text-[#107C56]' : 'text-[#64748B]'}`} />
              <span>مسارات الإشارة الحيّة</span>
              <span
                className={`w-2 h-2 rounded-full ${
                  showBuses ? 'bg-[#107C56]' : 'bg-[#94A3B8]'
                }`}
              />
            </button>
            )}
          </div>
        )}

        {/* Asymmetric 2-Column Interactive Workspace */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Primary Canvas (7 cols on desktop) */}
          <div className="lg:col-span-7 xl:col-span-7">
            <MotherboardSchematic
              viewMode={viewMode}
              activeFilter={activeFilter}
              selectedPartId={selectedPartId}
              hoveredPartId={hoveredPartId}
              showBuses={showBuses}
              studiedIds={studiedIds}
              onSelectPart={(id) => {
                onSelectPart(id);
                setDetailTab('overview');
              }}
              onHoverPart={setHoveredPartId}
              selectedRearPortId={selectedRearPortId}
              onSelectRearPort={onSelectRearPort}
            />
          </div>

          {/* Sticky Inspection Card (5 cols on desktop) */}
          <div className="lg:col-span-5 xl:col-span-5 lg:sticky lg:top-20">
            {viewMode === 'rear-io' ? (
              <div
                key={activeRearPort.id}
                className="rounded-2xl bg-[#F8F9FA] border border-[#E2E6EC] overflow-hidden shadow-xs animate-fade-slide"
              >
                <div className="p-5 bg-white border-b border-[#E2E6EC]">
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11.5px] font-mono font-semibold text-white"
                      style={{ backgroundColor: activeRearPort.colorHex }}
                      dir="ltr"
                    >
                      {activeRearPort.code}
                    </span>
                    <span className="text-[12px] font-mono font-semibold text-[#0F172A] bg-[#F1F5F9] px-2.5 py-1 rounded-md border border-[#E2E6EC]" dir="ltr">
                      {activeRearPort.speed}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-[#0F172A]">{activeRearPort.nameAr}</h3>
                  <div className="text-[12.5px] font-mono text-[#64748B] mt-1" dir="ltr">
                    {activeRearPort.nameEn}
                  </div>
                </div>

                <div className="p-5 space-y-4">
                  <div>
                    <h4 className="text-[13px] font-bold text-[#0F172A] mb-1.5">الوظيفة والاستخدام</h4>
                    <p className="text-[14px] text-[#334155] leading-relaxed">
                      {activeRearPort.purpose}
                    </p>
                  </div>

                  <div className="p-3.5 rounded-xl bg-[#FEF8EC] border border-[#F3DCAB] flex items-start gap-2.5">
                    <Lightbulb className="w-4 h-4 text-[#B4721C] shrink-0 mt-1" />
                    <div>
                      <div className="text-[12px] font-bold text-[#8C520A] mb-0.5">
                        ملاحظة هندسية مهمة
                      </div>
                      <p className="text-[13px] text-[#5C3D0E] leading-relaxed">
                        {activeRearPort.notes}
                      </p>
                    </div>
                  </div>

                  {/* Quick color guide */}
                  <div className="pt-2 border-t border-[#E2E6EC]">
                    <div className="text-[12px] font-bold text-[#0F172A] mb-2">
                      دليل ألوان منافذ USB القياسي:
                    </div>
                    <div className="grid grid-cols-2 gap-2 text-[12px]">
                      <div className="flex items-center gap-2 bg-white p-2 rounded-lg border border-[#E2E6EC]">
                        <span className="w-3 h-3 rounded-xs bg-[#1E293B]" />
                        <span>أسود: <strong className="font-mono" dir="ltr">USB 2.0</strong></span>
                      </div>
                      <div className="flex items-center gap-2 bg-white p-2 rounded-lg border border-[#E2E6EC]">
                        <span className="w-3 h-3 rounded-xs bg-[#2563EB]" />
                        <span>أزرق: <strong className="font-mono" dir="ltr">5 Gbps</strong></span>
                      </div>
                      <div className="flex items-center gap-2 bg-white p-2 rounded-lg border border-[#E2E6EC]">
                        <span className="w-3 h-3 rounded-xs bg-[#DC2626]" />
                        <span>أحمر: <strong className="font-mono" dir="ltr">10 Gbps</strong></span>
                      </div>
                      <div className="flex items-center gap-2 bg-white p-2 rounded-lg border border-[#E2E6EC]">
                        <span className="w-3 h-3 rounded-xs bg-[#0D9488]" />
                        <span>فيروزي/C: <strong className="font-mono" dir="ltr">10–40G</strong></span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div
                key={activePart.id}
                className="rounded-2xl bg-[#F8F9FA] border border-[#E2E6EC] overflow-hidden shadow-xs animate-fade-slide"
              >
                {/* Header of Inspection Panel */}
                <div className="p-5 bg-white border-b border-[#E2E6EC]">
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <div className="flex items-center gap-2">
                      <span
                        className="w-7 h-7 rounded-lg flex items-center justify-center text-[12px] font-mono font-bold text-white"
                        style={{ backgroundColor: partMeta.color }}
                      >
                        {activePart.number}
                      </span>
                      <span
                        className="px-2.5 py-0.5 rounded-full text-[11.5px] font-semibold border"
                        style={{
                          backgroundColor: partMeta.badgeBg,
                          color: partMeta.badgeText,
                          borderColor: partMeta.borderColor,
                        }}
                      >
                        {partMeta.label}
                      </span>
                    </div>

                    {/* Mark Studied Toggle */}
                    <button
                      type="button"
                      onClick={() => onToggleStudied(activePart.id)}
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11.5px] font-semibold border transition-all ${
                        isStudied
                          ? 'bg-[#E6F6EF] text-[#0B5D40] border-[#A7E3CA]'
                          : 'bg-[#F8F9FA] text-[#475569] border-[#E2E6EC] hover:border-[#107C56]/50'
                      }`}
                    >
                      {isStudied ? (
                        <>
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#107C56]" />
                          <span>تمت دراسته</span>
                        </>
                      ) : (
                        <>
                          <Circle className="w-3.5 h-3.5 text-[#94A3B8]" />
                          <span>تحديد كمقروء</span>
                        </>
                      )}
                    </button>
                  </div>

                  <h3 className="text-xl font-bold text-[#0F172A] leading-snug">
                    {activePart.nameAr}
                  </h3>
                  <div className="flex flex-wrap items-center gap-2 mt-1">
                    <span className="text-[12px] font-mono text-[#64748B]" dir="ltr">
                      {activePart.nameEn}
                    </span>
                  </div>
                  <p className="text-[13.5px] text-[#334155] mt-3 pt-3 border-t border-[#F1F5F9] leading-relaxed">
                    {activePart.summary}
                  </p>

                  {/* Sub-tabs inside inspector */}
                  <div className="mt-4 flex items-center gap-1 p-1 rounded-lg bg-[#F1F5F9]">
                    {[
                      { id: 'overview' as const, label: 'الشرح والوظيفة' },
                      { id: 'specs' as const, label: 'المواصفات والربط' },
                      { id: 'troubleshoot' as const, label: 'الأعطال والنصائح' },
                    ].map((t) => (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => setDetailTab(t.id)}
                        className={`flex-1 py-1.5 px-2 rounded-md text-[12px] font-semibold transition-all ${
                          detailTab === t.id
                            ? 'bg-white text-[#0F172A] shadow-2xs'
                            : 'text-[#64748B] hover:text-[#0F172A]'
                        }`}
                      >
                        {t.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Body Content */}
                <div className="p-5 space-y-4 max-h-[430px] overflow-y-auto">
                  {detailTab === 'overview' && (
                    <>
                      <div>
                        <h4 className="text-[13px] font-bold text-[#0F172A] mb-1.5">
                          نظرة معمارية تفصيلية
                        </h4>
                        <p className="text-[13.5px] text-[#334155] leading-[1.85]">
                          {activePart.description}
                        </p>
                      </div>

                      <div className="p-3.5 rounded-xl bg-white border border-[#E2E6EC]">
                        <h4 className="text-[12.5px] font-bold text-[#0D1814] mb-1">
                          كيف يعمل تقنياً؟
                        </h4>
                        <p className="text-[13px] text-[#475569] leading-[1.8]">
                          {activePart.howItWorks}
                        </p>
                      </div>

                      <div>
                        <h4 className="text-[13px] font-bold text-[#0F172A] mb-2">
                          الوظائف الرئيسية
                        </h4>
                        <ul className="space-y-2">
                          {activePart.keyFunctions.map((fn, i) => (
                            <li
                              key={i}
                              className="flex items-start gap-2.5 text-[13px] text-[#334155] leading-relaxed"
                            >
                              <span
                                className="w-1.5 h-1.5 rounded-full shrink-0 mt-2"
                                style={{ backgroundColor: partMeta.color }}
                              />
                              <span>{fn}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </>
                  )}

                  {detailTab === 'specs' && (
                    <>
                      <div>
                        <h4 className="text-[13px] font-bold text-[#0F172A] mb-2.5">
                          المواصفات القياسية
                        </h4>
                        <div className="rounded-xl bg-white border border-[#E2E6EC] divide-y divide-[#F1F5F9] overflow-hidden">
                          {activePart.specs.map((row) => (
                            <div
                              key={row.label}
                              className="px-3.5 py-2.5 flex items-center justify-between gap-3 text-[12.5px]"
                            >
                              <span className="text-[#475569] font-medium">{row.label}</span>
                              <span
                                className={`text-[#0F172A] font-semibold text-left ${
                                  row.isMono ? 'font-mono text-[11.5px]' : ''
                                }`}
                                dir={row.isMono ? 'ltr' : 'rtl'}
                              >
                                {row.value}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div>
                        <h4 className="text-[13px] font-bold text-[#0F172A] mb-2 flex items-center gap-1.5">
                          <Link2 className="w-3.5 h-3.5 text-[#107C56]" />
                          <span>نقاط الاتصال والمسارات المرتبطة</span>
                        </h4>
                        <ul className="space-y-1.5">
                          {activePart.connections.map((conn, idx) => (
                            <li
                              key={idx}
                              className="px-3 py-2 rounded-lg bg-white border border-[#E2E6EC] text-[12.5px] text-[#334155]"
                            >
                              {conn}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </>
                  )}

                  {detailTab === 'troubleshoot' && (
                    <>
                      <div className="space-y-3">
                        <h4 className="text-[13px] font-bold text-[#0F172A] flex items-center gap-1.5">
                          <Wrench className="w-3.5 h-3.5 text-[#B4721C]" />
                          <span>الأعطال الشائعة وطريقة التشخيص</span>
                        </h4>
                        {activePart.troubleshooting.map((item, idx) => (
                          <div
                            key={idx}
                            className="p-3.5 rounded-xl bg-white border border-[#E2E6EC] space-y-2 text-[12.5px]"
                          >
                            <div className="font-bold text-[#991B1B] bg-[#FEF2F2] px-2.5 py-1 rounded-md border border-[#FECACA] inline-block">
                              العرض: {item.symptom}
                            </div>
                            <p className="text-[#475569]">
                              <strong className="text-[#0F172A]">السبب:</strong> {item.cause}
                            </p>
                            <p className="text-[#065F46] bg-[#ECFDF5] p-2 rounded-lg border border-[#D1FAE5]">
                              <strong>الحل:</strong> {item.solution}
                            </p>
                          </div>
                        ))}
                      </div>

                      <div className="p-3.5 rounded-xl bg-[#FEF8EC] border border-[#F3DCAB] flex items-start gap-2.5">
                        <Lightbulb className="w-4 h-4 text-[#B4721C] shrink-0 mt-0.5" />
                        <div>
                          <div className="text-[12px] font-bold text-[#8C520A] mb-0.5">
                            نصيحة فني محترف
                          </div>
                          <p className="text-[12.5px] text-[#5C3D0E] leading-relaxed">
                            {activePart.proTip}
                          </p>
                        </div>
                      </div>
                    </>
                  )}
                </div>

                {/* Footer Stepper */}
                <div className="px-4 py-3 bg-white border-t border-[#E2E6EC] flex items-center justify-between">
                  <button
                    type="button"
                    onClick={handlePrev}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-[12.5px] font-semibold text-[#334155] hover:bg-[#F1F5F9] transition-colors"
                  >
                    <ChevronRight className="w-4 h-4" />
                    <span>السابق</span>
                  </button>
                  <span className="text-[12px] font-mono text-[#64748B]" dir="ltr">
                    {activePart.number} / 14
                  </span>
                  <button
                    type="button"
                    onClick={handleNext}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-[12.5px] font-semibold text-[#0F172A] bg-[#F1F5F9] hover:bg-[#E2E8F0] transition-colors"
                  >
                    <span>التالي</span>
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Complete 14-Part Quick Index Grid Below Workspace */}
        <div className="mt-8 pt-6 border-t border-[#E2E6EC]">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
            <h3 className="text-[13.5px] font-bold text-[#0F172A]">
              فهرس سريع لجميع مكونات اللوحة الأم (14 مكوّناً)
            </h3>
            <div className="flex items-center gap-3">
              <span className="text-[12px] text-[#64748B]">
                تمت دراسة <strong className="text-[#107C56] font-mono">{studiedIds.length}</strong> من 14
              </span>
              <button
                type="button"
                onClick={onOpenExport}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0D1814] text-white text-[12px] font-semibold hover:bg-[#172B23] transition-colors shadow-2xs"
              >
                <FileDown className="w-3.5 h-3.5 text-[#E2B35B]" />
                <span>تصدير الملخص PDF</span>
              </button>
            </div>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-2">
            {MOTHERBOARD_PARTS.map((part) => {
              const active = viewMode !== 'rear-io' && selectedPartId === part.id;
              const studied = studiedIds.includes(part.id);
              const meta = getSubsystemMeta(part.subsystem);
              return (
                <button
                  key={part.id}
                  type="button"
                  onClick={() => handleSelectPartAndEnsureBlueprint(part.id)}
                  onMouseEnter={() => setHoveredPartId(part.id)}
                  onMouseLeave={() => setHoveredPartId(null)}
                  className={`text-right p-2.5 rounded-xl border transition-all flex flex-col gap-1 ${
                    active
                      ? 'bg-[#0D1814] text-white border-[#0D1814] shadow-xs'
                      : 'bg-[#F8F9FA] text-[#1E293B] border-[#E2E6EC] hover:border-[#CBD5E1] hover:bg-white'
                  }`}
                >
                  <div className="flex items-center justify-between w-full">
                    <span
                      className="text-[10.5px] font-mono font-bold px-1.5 py-0.5 rounded"
                      style={{
                        backgroundColor: active ? meta.darkColor : meta.badgeBg,
                        color: active ? '#0A1410' : meta.badgeText,
                      }}
                    >
                      {part.number}
                    </span>
                    {studied && (
                      <CheckCircle2
                        className={`w-3.5 h-3.5 ${active ? 'text-[#22D395]' : 'text-[#107C56]'}`}
                      />
                    )}
                  </div>
                  <div className="text-[11.5px] font-semibold leading-snug line-clamp-2 mt-0.5">
                    {part.nameAr}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
