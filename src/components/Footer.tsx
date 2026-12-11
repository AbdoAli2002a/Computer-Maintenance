import React from 'react';
import { RotateCcw, ArrowUp } from 'lucide-react';

interface FooterProps {
  studiedCount: number;
  totalParts: number;
  onResetProgress: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  studiedCount,
  totalParts,
  onResetProgress,
}) => {
  return (
    <footer className="bg-[#0D1814] text-[#CBD5E1] border-t border-[#1F372E]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-[#1E352C]">
          {/* Brand Summary */}
          <div className="md:col-span-5 space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-[#13241E] border border-[#2B4B3F] flex items-center justify-center">
                <svg viewBox="0 0 28 28" className="w-5 h-5" fill="none">
                  <rect x="7" y="7" width="14" height="14" rx="2" stroke="#E2B35B" strokeWidth="1.8" />
                  <rect x="11" y="11" width="6" height="6" rx="0.8" fill="#1EC48A" />
                  <path
                    d="M10.5 3V7M17.5 3V7M10.5 21V25M17.5 21V25M3 10.5H7M3 17.5H7M21 10.5H25M21 17.5H25"
                    stroke="#E2B35B"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
              <div>
                <div className="text-[16px] font-bold text-white">صيانة الحاسب</div>
                <div className="text-[11.5px] text-[#8CA399]">
                  الدليل الهندسي التفاعلي لمكونات اللوحة الأم والحاسب الآلي
                </div>
              </div>
            </div>
            <p className="text-[13px] text-[#94A89F] leading-relaxed max-w-md">
              منصة تعليمية عربية مصممة لتبسيط هندسة الحاسب الآلي بدقة تقنية عالية، تشمل تشريحاً تفاعلياً للوحة الأم ATX ومنافذها، موسوعة القطع الكاملة، محاكي الإقلاع وتدفق البيانات، حاسبة الطاقة، واختباراً شاملاً.
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-4 space-y-2.5">
            <div className="text-[12.5px] font-bold text-white mb-3">أقسام المرجع</div>
            <ul className="space-y-2 text-[13px]">
              <li>
                <a href="#motherboard-explorer" className="text-[#9CB0A7] hover:text-[#E2B35B] transition-colors">
                  المستكشف التفاعلي للوحة الأم (14 مكوّناً)
                </a>
              </li>
              <li>
                <a href="#pc-components" className="text-[#9CB0A7] hover:text-[#E2B35B] transition-colors">
                  موسوعة مكونات الحاسب الآلي (10 وحدات)
                </a>
              </li>
              <li>
                <a href="#component-gallery" className="text-[#9CB0A7] hover:text-[#E2B35B] transition-colors">
                  صور المكونات وتصنيفاتها (73 صورة حقيقية)
                </a>
              </li>
              <li>
                <a href="#ram-guide" className="text-[#9CB0A7] hover:text-[#E2B35B] transition-colors">
                  دليل الذاكرة العشوائية RAM والحسابات والنواقل
                </a>
              </li>
              <li>
                <a href="#storage-guide" className="text-[#9CB0A7] hover:text-[#E2B35B] transition-colors">
                  واجهات توصيل التخزين ومقاسات M.2
                </a>
              </li>
              <li>
                <a href="#psu-guide" className="text-[#9CB0A7] hover:text-[#E2B35B] transition-colors">
                  مزود الطاقة (PSU): الفولتيات والتركيب والتوافق
                </a>
              </li>
              <li>
                <a href="#maintenance-labs" className="text-[#9CB0A7] hover:text-[#E2B35B] transition-colors">
                  التدريبات العملية لصيانة وتجميع الحاسب
                </a>
              </li>
              <li>
                <a href="#bios-boot-lab" className="text-[#9CB0A7] hover:text-[#E2B35B] transition-colors">
                  محاكاة BIOS وCMOS ومراحل إقلاع النظام
                </a>
              </li>
              <li>
                <a href="#data-flow" className="text-[#9CB0A7] hover:text-[#E2B35B] transition-colors">
                  محاكي تسلسل الإقلاع وتدفق البيانات
                </a>
              </li>
              <li>
                <a href="#comparisons" className="text-[#9CB0A7] hover:text-[#E2B35B] transition-colors">
                  المقارنات وحاسبة الطاقة والتوافق
                </a>
              </li>
              <li>
                <a href="#quiz-glossary" className="text-[#9CB0A7] hover:text-[#E2B35B] transition-colors">
                  الاختبار التفاعلي وقاموس المصطلحات
                </a>
              </li>
            </ul>
          </div>

          {/* Learning Progress */}
          <div className="md:col-span-3 space-y-3">
            <div className="text-[12.5px] font-bold text-white">تقدّم دراستك</div>
            <div className="p-4 rounded-xl bg-[#12221C] border border-[#223C32] space-y-2.5">
              <div className="flex items-center justify-between text-[12.5px]">
                <span className="text-[#9CB0A7]">مكونات اللوحة الأم</span>
                <span className="font-mono font-bold text-[#22D395]" dir="ltr">
                  {studiedCount} / {totalParts}
                </span>
              </div>
              <div className="h-2 rounded-full bg-[#0A1410] overflow-hidden">
                <div
                  className="h-full rounded-full bg-[#22D395] transition-all duration-300"
                  style={{ width: `${Math.round((studiedCount / totalParts) * 100)}%` }}
                />
              </div>
              {studiedCount > 0 && (
                <button
                  type="button"
                  onClick={onResetProgress}
                  className="inline-flex items-center gap-1.5 text-[11.5px] text-[#94A89F] hover:text-white pt-1 transition-colors"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>تصفير سجل الدراسة</span>
                </button>
              )}
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-[12px] text-[#7A948A]">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
            <span>
              © {new Date().getFullYear()} صيانة الحاسب — مرجع تعليمي لهندسة الحاسب الآلي ومكونات اللوحة الأم.
            </span>
            <span className="text-[#3A6353]" aria-hidden="true">|</span>
            <span className="text-[#E2B35B] font-semibold">اعداد:عبدالرحمن علي</span>
          </div>
          <a
            href="#top"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#12221C] border border-[#223C32] text-[#CBD5E1] hover:text-white hover:border-[#3A6353] transition-colors"
          >
            <span>العودة للأعلى</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
};
