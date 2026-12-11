import React, { useState, useEffect } from 'react';
import { Search, Menu, X, CheckCircle2, FileDown } from 'lucide-react';

interface NavbarProps {
  studiedCount: number;
  totalParts: number;
  onOpenSearch: () => void;
  onOpenExport: () => void;
}

const NAV_LINKS = [
  { href: '#motherboard-explorer', label: 'اللوحة الأم' },
  { href: '#pc-components', label: 'المكونات' },
  { href: '#component-gallery', label: 'صور المكونات' },
  { href: '#ram-guide', label: 'الذاكرة RAM' },
  { href: '#storage-guide', label: 'التخزين' },
  { href: '#psu-guide', label: 'مزود الطاقة' },
  { href: '#maintenance-labs', label: 'التدريبات' },
  { href: '#bios-boot-lab', label: 'BIOS' },
  { href: '#data-flow', label: 'التدفق' },
  { href: '#comparisons', label: 'المقارنات' },
  { href: '#quiz-glossary', label: 'الاختبار' },
];

export const Navbar: React.FC<NavbarProps> = ({
  studiedCount,
  totalParts,
  onOpenSearch,
  onOpenExport,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const progressPct = Math.round((studiedCount / totalParts) * 100);

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-200 ${
        scrolled
          ? 'bg-white/92 backdrop-blur-md border-b border-[#E2E6EC] shadow-[0_1px_12px_rgba(15,23,42,0.04)]'
          : 'bg-[#F8F9FA]/88 backdrop-blur-sm border-b border-[#E2E6EC]/70'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="h-16 flex items-center justify-between gap-4">
          {/* Brand Logo */}
          <a
            href="#top"
            className="flex items-center gap-3 group shrink-0"
            aria-label="صيانة الحاسب — الرئيسية"
          >
            <div className="w-9 h-9 rounded-lg bg-[#0D1814] border border-[#28463B] flex items-center justify-center shadow-xs group-hover:border-[#C6923A] transition-colors">
              <svg
                viewBox="0 0 28 28"
                className="w-5 h-5"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <rect
                  x="7"
                  y="7"
                  width="14"
                  height="14"
                  rx="2"
                  stroke="#E2B35B"
                  strokeWidth="1.8"
                />
                <rect x="11" y="11" width="6" height="6" rx="0.8" fill="#1EC48A" />
                <path
                  d="M10.5 3V7M17.5 3V7M10.5 21V25M17.5 21V25M3 10.5H7M3 17.5H7M21 10.5H25M21 17.5H25"
                  stroke="#E2B35B"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
              </svg>
            </div>
            <div className="leading-tight">
              <div className="text-[15px] font-bold text-[#0F172A] tracking-tight whitespace-nowrap">
                صيانة الحاسب
              </div>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-0.5" aria-label="التنقل الرئيسي">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="px-1 xl:px-1.5 py-2 rounded-lg text-[11px] xl:text-[12px] font-medium text-[#334155] hover:text-[#0F172A] hover:bg-[#0F172A]/[0.04] transition-colors whitespace-nowrap shrink-0"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Actions: Progress + Search + Mobile Menu */}
          <div className="flex items-center gap-2.5">
            {/* Progress pill */}
            <a
              href="#motherboard-explorer"
              title="تقدمك في دراسة مكونات اللوحة الأم"
              className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-[#E2E6EC] text-[12px] text-[#334155] hover:border-[#107C56]/40 transition-colors"
            >
              <CheckCircle2
                className={`w-3.5 h-3.5 ${
                  studiedCount === totalParts ? 'text-[#107C56]' : 'text-[#B4721C]'
                }`}
              />
              <span className="font-medium">
                {studiedCount} / {totalParts}
              </span>
              <span className="w-10 h-1.5 rounded-full bg-[#E2E6EC] overflow-hidden">
                <span
                  className="block h-full bg-[#107C56] rounded-full transition-all duration-300"
                  style={{ width: `${progressPct}%` }}
                />
              </span>
            </a>

            {/* Export PDF study guide button */}
            <button
              type="button"
              onClick={onOpenExport}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0D1814] text-white text-[12.5px] font-semibold hover:bg-[#172B23] transition-colors shadow-2xs"
              title="تصدير ملخص اللوحة الأم والقاموس بصيغة PDF"
            >
              <FileDown className="w-3.5 h-3.5 text-[#E2B35B]" />
              <span>دليل PDF</span>
            </button>

            {/* Search button */}
            <button
              type="button"
              onClick={onOpenSearch}
              className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white border border-[#E2E6EC] text-[13px] text-[#475569] hover:text-[#0F172A] hover:border-[#CBD5E1] transition-colors shadow-2xs"
              aria-label="بحث في المكونات والمصطلحات"
            >
              <Search className="w-4 h-4 text-[#64748B]" />
              <span className="hidden md:inline">بحث سريع...</span>
              <kbd className="hidden xl:inline-flex items-center px-1.5 py-0.5 text-[10px] font-mono bg-[#F1F5F9] text-[#64748B] rounded border border-[#E2E6EC]" dir="ltr">
                Ctrl+K
              </kbd>
            </button>

            {/* Mobile toggle */}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="lg:hidden p-2 rounded-lg text-[#334155] hover:bg-[#0F172A]/[0.05] transition-colors"
              aria-label={mobileOpen ? 'إغلاق القائمة' : 'فتح القائمة'}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-[#E2E6EC] px-4 py-3 space-y-1 animate-fade-slide">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="block px-3.5 py-2.5 rounded-lg text-[14px] font-medium text-[#1E293B] hover:bg-[#F8F9FA]"
            >
              {item.label}
            </a>
          ))}
          <div className="pt-2 mt-2 border-t border-[#E2E6EC] space-y-2 px-3.5 py-1.5">
            <div className="flex items-center justify-between text-[12.5px] text-[#475569]">
              <span>التقدم في مكونات اللوحة الأم</span>
              <span className="font-mono font-semibold text-[#107C56]" dir="ltr">
                {studiedCount}/{totalParts} ({progressPct}%)
              </span>
            </div>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenExport();
              }}
              className="w-full inline-flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-xl bg-[#0D1814] text-white text-[13px] font-semibold"
            >
              <FileDown className="w-4 h-4 text-[#E2B35B]" />
              <span>تصدير دليل المذاكرة (PDF)</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
