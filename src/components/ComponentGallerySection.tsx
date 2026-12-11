import React, { useState, useMemo, useEffect, useCallback } from 'react';
import {
  Images,
  Search,
  X,
  ZoomIn,
  ChevronRight,
  ChevronLeft,
  Wrench,
  Eye,
  Maximize2,
  Minimize2,
  Layers,
} from 'lucide-react';
import {
  GALLERY_CATEGORIES,
  COMPONENT_GALLERY_ITEMS,
  GalleryCategoryId,
  ComponentGalleryItem,
} from '../data/componentGalleryData';

const INITIAL_ALL_LIMIT = 24;

export const ComponentGallerySection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<GalleryCategoryId>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [showAllInAllTab, setShowAllInAllTab] = useState(false);
  const [selectedItemId, setSelectedItemId] = useState<string | null>(null);
  const [zoomed, setZoomed] = useState(false);
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});

  const categoryCounts = useMemo(() => {
    const counts: Record<GalleryCategoryId, number> = {
      all: COMPONENT_GALLERY_ITEMS.length,
      motherboards: 0,
      slots: 0,
      cards: 0,
      ports: 0,
      cpus: 0,
      ram: 0,
      storage: 0,
    };
    for (const item of COMPONENT_GALLERY_ITEMS) {
      counts[item.category] += 1;
    }
    return counts;
  }, []);

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return COMPONENT_GALLERY_ITEMS.filter((item) => {
      if (activeCategory !== 'all' && item.category !== activeCategory) {
        return false;
      }
      if (!q) return true;
      const searchable = [
        item.titleAr,
        item.modelEn,
        item.categoryLabel,
        item.whatItIs,
        item.maintenanceTip,
        ...item.visibleMarks,
      ]
        .join(' ')
        .toLowerCase();
      return searchable.includes(q);
    });
  }, [activeCategory, searchQuery]);

  const visibleItems = useMemo(() => {
    if (activeCategory !== 'all' || searchQuery.trim() !== '' || showAllInAllTab) {
      return filteredItems;
    }
    return filteredItems.slice(0, INITIAL_ALL_LIMIT);
  }, [activeCategory, searchQuery, showAllInAllTab, filteredItems]);

  const selectedIndex = useMemo(
    () => (selectedItemId ? filteredItems.findIndex((i) => i.id === selectedItemId) : -1),
    [selectedItemId, filteredItems]
  );

  const selectedItem: ComponentGalleryItem | null =
    selectedIndex >= 0 ? filteredItems[selectedIndex] : null;

  const handlePrev = useCallback(() => {
    if (filteredItems.length === 0 || selectedIndex < 0) return;
    const prevIdx = (selectedIndex - 1 + filteredItems.length) % filteredItems.length;
    setSelectedItemId(filteredItems[prevIdx].id);
    setZoomed(false);
  }, [filteredItems, selectedIndex]);

  const handleNext = useCallback(() => {
    if (filteredItems.length === 0 || selectedIndex < 0) return;
    const nextIdx = (selectedIndex + 1) % filteredItems.length;
    setSelectedItemId(filteredItems[nextIdx].id);
    setZoomed(false);
  }, [filteredItems, selectedIndex]);

  useEffect(() => {
    if (!selectedItem) return;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedItemId(null);
        setZoomed(false);
      } else if (e.key === 'ArrowRight') {
        handlePrev();
      } else if (e.key === 'ArrowLeft') {
        handleNext();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedItem, handlePrev, handleNext]);

  const activeCategoryMeta = GALLERY_CATEGORIES.find((c) => c.id === activeCategory);

  return (
    <section
      id="component-gallery"
      className="py-16 sm:py-20 bg-white border-b border-[#E2E6EC]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 text-[12px] font-mono text-[#107C56] font-semibold mb-2">
              <span className="inline-block w-5 h-px bg-[#107C56]" />
              <span dir="ltr">VISUAL ATLAS // REAL HARDWARE PHOTOGRAPHS</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0F172A] flex items-center gap-2.5">
              <Images className="w-7 h-7 text-[#107C56] shrink-0" />
              <span>صور المكونات</span>
            </h2>
            <p className="text-[15px] text-[#475569] mt-2 leading-[1.8]">
              أطلس مصوّر يضم صوراً حقيقية ومخططات تعليمية للوحات الأم، شقوق التوسعة، بطاقات الشاشة والصوت والشبكة، المعالجات ودلالات تسميتها، شرائح الذاكرة{' '}
              <span className="tech-token text-[13px]">RAM</span>، وكابلات التخزين؛ مصنّفة بدقة مع شرح ماهية كل صورة وعلاماتها الظاهرة.
            </p>
          </div>

          {/* Search box */}
          <div className="w-full lg:w-80 shrink-0">
            <label htmlFor="gallery-search" className="sr-only">
              ابحث في صور المكونات
            </label>
            <div className="relative flex items-center">
              <Search className="w-4 h-4 text-[#64748B] absolute right-3.5 pointer-events-none" />
              <input
                id="gallery-search"
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="ابحث بالاسم أو الطراز (مثل AGP، DDR3، Xeon)..."
                className="w-full pr-10 pl-9 py-2.5 rounded-xl bg-[#F8F9FA] border border-[#E2E6EC] text-[13.5px] text-[#0F172A] placeholder:text-[#94A3B8] focus:bg-white focus:border-[#107C56] focus:outline-none transition-colors"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute left-2.5 p-1 rounded-md text-[#64748B] hover:text-[#0F172A] hover:bg-[#E2E6EC]/60"
                  aria-label="مسح البحث"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div
          className="flex flex-wrap gap-2 mb-6"
          role="tablist"
          aria-label="تصنيفات صور المكونات"
        >
          {GALLERY_CATEGORIES.map((cat) => {
            const active = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setActiveCategory(cat.id);
                  if (cat.id !== 'all') setShowAllInAllTab(false);
                }}
                className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-[13px] font-semibold border transition-all ${
                  active
                    ? 'bg-[#0D1814] text-white border-[#0D1814] shadow-xs'
                    : 'bg-[#F8F9FA] text-[#334155] border-[#E2E6EC] hover:border-[#CBD5E1] hover:bg-white'
                }`}
              >
                <span>{cat.label}</span>
                <span
                  className={`text-[11px] font-mono px-1.5 py-0.5 rounded ${
                    active ? 'bg-white/15 text-[#E2B35B]' : 'bg-white text-[#64748B] border border-[#E2E6EC]'
                  }`}
                >
                  {categoryCounts[cat.id]}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Category Context Strip */}
        <div className="mb-6 px-4 py-3 rounded-xl bg-[#F8F9FA] border border-[#E2E6EC] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[13px]">
          <div className="flex items-center gap-2 text-[#334155]">
            <Layers className="w-4 h-4 text-[#107C56] shrink-0" />
            <span>
              <strong className="text-[#0F172A]">{activeCategoryMeta?.label}:</strong>{' '}
              {activeCategoryMeta?.shortDesc}
            </span>
          </div>
          <div className="font-mono text-[12px] text-[#64748B] shrink-0">
            عرض {visibleItems.length} من أصل {filteredItems.length} صورة مطابقة
          </div>
        </div>

        {/* Gallery Grid */}
        {visibleItems.length === 0 ? (
          <div className="py-16 px-4 text-center rounded-2xl bg-[#F8F9FA] border border-dashed border-[#CBD5E1]">
            <Images className="w-10 h-10 text-[#94A3B8] mx-auto mb-3" />
            <div className="text-[16px] font-bold text-[#0F172A]">
              لم يتم العثور على صور مطابقة لـ «{searchQuery}»
            </div>
            <p className="text-[13.5px] text-[#64748B] mt-1">
              جرّب البحث باسم عام مثل: اللوحة، PCIe، AGP، DDR4، SATA، المعالج، أو أعد تعيين التصنيف للكل.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setActiveCategory('all');
              }}
              className="mt-4 px-4 py-2 rounded-xl bg-[#0D1814] text-white text-[13px] font-semibold hover:bg-[#172B23] transition-colors"
            >
              عرض جميع الصور
            </button>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {visibleItems.map((item) => {
                const isBroken = Boolean(brokenImages[item.id]);
                return (
                  <article
                    key={item.id}
                    className="group rounded-2xl bg-white border border-[#E2E6EC] hover:border-[#94A3B8] hover:shadow-[0_12px_30px_-14px_rgba(15,23,42,0.16)] transition-all duration-200 overflow-hidden flex flex-col"
                  >
                    {/* Image Frame */}
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedItemId(item.id);
                        setZoomed(false);
                      }}
                      className="relative aspect-[16/11] w-full bg-[#0F172A]/[0.035] border-b border-[#E2E6EC] overflow-hidden flex items-center justify-center p-2 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#107C56]"
                      aria-label={`معاينة صورة: ${item.titleAr}`}
                    >
                      {!isBroken ? (
                        <img
                          src={item.image}
                          alt={item.titleAr}
                          loading="lazy"
                          onError={() =>
                            setBrokenImages((prev) => ({ ...prev, [item.id]: true }))
                          }
                          className="max-w-full max-h-full w-auto h-auto object-contain rounded-lg group-hover:scale-[1.03] transition-transform duration-300"
                        />
                      ) : (
                        <div className="flex flex-col items-center justify-center text-center p-4 text-[#64748B]">
                          <Images className="w-8 h-8 mb-2 opacity-60" />
                          <span className="text-[12px] font-mono" dir="ltr">
                            {item.modelEn}
                          </span>
                        </div>
                      )}

                      {/* Top-right category label */}
                      <span className="absolute top-2.5 right-2.5 px-2.5 py-1 rounded-lg bg-white/95 backdrop-blur-xs border border-[#E2E6EC] text-[11px] font-semibold text-[#1E293B] shadow-2xs">
                        {item.categoryLabel}
                      </span>

                      {/* Top-left photo index + zoom cue */}
                      <span
                        className="absolute top-2.5 left-2.5 inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-[#0D1814]/85 text-white text-[10.5px] font-mono"
                        dir="ltr"
                      >
                        <ZoomIn className="w-3 h-3 text-[#E2B35B]" />
                        <span>#{String(item.pageNumber).padStart(2, '0')}</span>
                      </span>
                    </button>

                    {/* Card Details */}
                    <div className="p-4 sm:p-5 flex-1 flex flex-col">
                      <h3 className="text-[16px] font-bold text-[#0F172A] leading-snug">
                        {item.titleAr}
                      </h3>
                      <div
                        className="text-[11.5px] font-mono text-[#107C56] mt-1 truncate"
                        dir="ltr"
                        title={item.modelEn}
                      >
                        {item.modelEn}
                      </div>

                      <p className="text-[13px] text-[#475569] leading-[1.75] mt-2.5 line-clamp-3">
                        {item.whatItIs}
                      </p>

                      {/* Key marks */}
                      <div className="mt-3 pt-3 border-t border-[#F1F5F9] flex flex-wrap gap-1.5">
                        {item.visibleMarks.slice(0, 3).map((mark) => (
                          <span
                            key={mark}
                            className="px-2 py-0.5 rounded bg-[#F8F9FA] border border-[#E2E6EC] text-[11px] font-mono text-[#334155]"
                          >
                            {mark}
                          </span>
                        ))}
                      </div>

                      {/* Open Lightbox Action */}
                      <div className="mt-auto pt-3.5">
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedItemId(item.id);
                            setZoomed(false);
                          }}
                          className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-[#F8F9FA] hover:bg-[#0D1814] text-[#0F172A] hover:text-white border border-[#E2E6EC] hover:border-[#0D1814] text-[12.5px] font-semibold transition-colors"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          <span>تكبير الصورة وتوضيح ماهيتها</span>
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            {/* Show All toggle when viewing "All" without search */}
            {activeCategory === 'all' &&
              searchQuery.trim() === '' &&
              filteredItems.length > INITIAL_ALL_LIMIT && (
                <div className="mt-8 text-center">
                  <button
                    type="button"
                    onClick={() => setShowAllInAllTab((prev) => !prev)}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#0D1814] hover:bg-[#172B23] text-white text-[13.5px] font-semibold shadow-sm transition-colors"
                  >
                    <Images className="w-4 h-4 text-[#E2B35B]" />
                    <span>
                      {showAllInAllTab
                        ? `تقليص العرض إلى أول ${INITIAL_ALL_LIMIT} صورة`
                        : `عرض جميع الصور المصنّفة (${filteredItems.length} صورة)`}
                    </span>
                  </button>
                </div>
              )}
          </>
        )}
      </div>

      {/* Interactive Lightbox Modal */}
      {selectedItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#0A1410]/80 backdrop-blur-xs"
          onClick={() => {
            setSelectedItemId(null);
            setZoomed(false);
          }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="gallery-modal-title"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl max-h-[92vh] bg-white rounded-2xl border border-[#CBD5E1] shadow-2xl overflow-hidden flex flex-col animate-modal-enter"
          >
            {/* Modal Top Header */}
            <div className="px-4 sm:px-6 py-3.5 bg-[#F8F9FA] border-b border-[#E2E6EC] flex items-start justify-between gap-3">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <span className="px-2.5 py-0.5 rounded-md bg-[#0D1814] text-[#E2B35B] text-[11px] font-semibold">
                    {selectedItem.categoryLabel}
                  </span>
                  <span className="text-[11px] font-mono text-[#64748B]" dir="ltr">
                    IMG #{String(selectedItem.pageNumber).padStart(2, '0')} • {selectedIndex + 1} /{' '}
                    {filteredItems.length}
                  </span>
                </div>
                <h3
                  id="gallery-modal-title"
                  className="text-lg sm:text-xl font-bold text-[#0F172A] leading-snug"
                >
                  {selectedItem.titleAr}
                </h3>
                <div className="text-[12px] font-mono text-[#107C56] mt-0.5" dir="ltr">
                  {selectedItem.modelEn}
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => setZoomed((z) => !z)}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white border border-[#E2E6EC] text-[12px] font-semibold text-[#334155] hover:text-[#0F172A] hover:border-[#94A3B8] transition-colors"
                  title={zoomed ? 'تصغير للملائمة' : 'تكبير الصورة'}
                >
                  {zoomed ? (
                    <>
                      <Minimize2 className="w-3.5 h-3.5" />
                      <span className="hidden sm:inline">ملائمة</span>
                    </>
                  ) : (
                    <>
                      <Maximize2 className="w-3.5 h-3.5" />
                      <span className="hidden sm:inline">تكبير</span>
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedItemId(null);
                    setZoomed(false);
                  }}
                  className="p-2 rounded-lg bg-white border border-[#E2E6EC] text-[#475569] hover:text-[#0F172A] hover:border-[#94A3B8] transition-colors"
                  aria-label="إغلاق المعاينة"
                >
                  <X className="w-4.5 h-4.5" />
                </button>
              </div>
            </div>

            {/* Scrollable Inspection Stage + Details */}
            <div className="overflow-y-auto flex-1 divide-y divide-[#E2E6EC]">
              {/* Image Stage */}
              <div className="relative bg-[#0D1814] p-3 sm:p-5 flex items-center justify-center min-h-[260px] max-h-[55vh] overflow-auto">
                <img
                  src={selectedItem.image}
                  alt={selectedItem.titleAr}
                  className={`rounded-lg transition-transform duration-200 ${
                    zoomed
                      ? 'max-w-none w-[140%] sm:w-[125%] cursor-zoom-out'
                      : 'max-w-full max-h-[48vh] object-contain cursor-zoom-in'
                  }`}
                  onClick={() => setZoomed((z) => !z)}
                />

                {/* Prev / Next floating buttons inside stage */}
                {filteredItems.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={handlePrev}
                      className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/90 hover:bg-white text-[#0F172A] shadow-md transition-colors"
                      aria-label="الصورة السابقة"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                    <button
                      type="button"
                      onClick={handleNext}
                      className="absolute left-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/90 hover:bg-white text-[#0F172A] shadow-md transition-colors"
                      aria-label="الصورة التالية"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                  </>
                )}
              </div>

              {/* Technical Explanation */}
              <div className="p-5 sm:p-6 space-y-4 bg-white">
                <div>
                  <h4 className="text-[13.5px] font-bold text-[#0F172A] mb-1.5">
                    ماهية المكوّن والتفاصيل الظاهرة في الصورة
                  </h4>
                  <p className="text-[14px] text-[#334155] leading-[1.85]">
                    {selectedItem.whatItIs}
                  </p>
                </div>

                {/* Visible markings */}
                <div>
                  <div className="text-[12.5px] font-bold text-[#475569] mb-2">
                    أبرز العلامات والبيانات المقروءة:
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {selectedItem.visibleMarks.map((mark) => (
                      <span
                        key={mark}
                        className="px-2.5 py-1 rounded-lg bg-[#F8F9FA] border border-[#E2E6EC] text-[12px] font-mono text-[#0F172A]"
                      >
                        {mark}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Maintenance Tip */}
                <div className="p-4 rounded-xl bg-[#ECFDF5] border border-[#A7F3D0] flex items-start gap-3">
                  <Wrench className="w-5 h-5 text-[#107C56] shrink-0 mt-0.5" />
                  <div className="text-[13.5px] text-[#064E3B] leading-relaxed">
                    <strong className="font-bold">ملاحظة فني الصيانة: </strong>
                    {selectedItem.maintenanceTip}
                  </div>
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="px-4 sm:px-6 py-3 bg-[#F8F9FA] border-t border-[#E2E6EC] flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrev}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white border border-[#E2E6EC] text-[12.5px] font-semibold text-[#334155] hover:border-[#94A3B8]"
                >
                  <ChevronRight className="w-4 h-4" />
                  <span>السابقة</span>
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white border border-[#E2E6EC] text-[12.5px] font-semibold text-[#334155] hover:border-[#94A3B8]"
                >
                  <span>التالية</span>
                  <ChevronLeft className="w-4 h-4" />
                </button>
              </div>
              <button
                type="button"
                onClick={() => {
                  setSelectedItemId(null);
                  setZoomed(false);
                }}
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
