import React, { useState, useEffect, useMemo, useRef } from 'react';
import { Search, X, Cpu, Layers, Cable, BookOpen, ArrowUpLeft } from 'lucide-react';
import { MOTHERBOARD_PARTS, REAR_IO_PORTS } from '../data/motherboardData';
import { PC_COMPONENTS } from '../data/pcComponentsData';
import { GLOSSARY_TERMS } from '../data/learningData';

interface SearchResult {
  id: string;
  type: 'mobo' | 'rear' | 'pc' | 'glossary';
  typeLabel: string;
  title: string;
  subtitle: string;
  targetId: string;
}

interface SearchModalProps {
  open: boolean;
  onClose: () => void;
  onSelectResult: (result: SearchResult) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  open,
  onClose,
  onSelectResult,
}) => {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setQuery('');
      window.setTimeout(() => inputRef.current?.focus(), 40);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const allItems = useMemo<SearchResult[]>(() => {
    const mobo: SearchResult[] = MOTHERBOARD_PARTS.map((p) => ({
      id: `mobo-${p.id}`,
      type: 'mobo',
      typeLabel: 'مكوّن لوحة أم',
      title: `${p.number}. ${p.nameAr}`,
      subtitle: `${p.nameEn} — ${p.summary}`,
      targetId: p.id,
    }));
    const rear: SearchResult[] = REAR_IO_PORTS.map((r) => ({
      id: `rear-${r.id}`,
      type: 'rear',
      typeLabel: 'منفذ خلفي I/O',
      title: r.nameAr,
      subtitle: `${r.nameEn} (${r.speed})`,
      targetId: r.id,
    }));
    const pc: SearchResult[] = PC_COMPONENTS.map((c) => ({
      id: `pc-${c.id}`,
      type: 'pc',
      typeLabel: 'وحدة حاسب',
      title: c.nameAr,
      subtitle: `${c.nameEn} — ${c.shortSummary}`,
      targetId: c.id,
    }));
    const gloss: SearchResult[] = GLOSSARY_TERMS.map((g) => ({
      id: `gloss-${g.term}`,
      type: 'glossary',
      typeLabel: 'مصطلح تقني',
      title: `${g.term} — ${g.arabicName}`,
      subtitle: g.definition,
      targetId: g.term,
    }));
    return [...mobo, ...pc, ...rear, ...gloss];
  }, []);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return allItems.slice(0, 8);
    return allItems
      .filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.subtitle.toLowerCase().includes(q) ||
          item.typeLabel.toLowerCase().includes(q)
      )
      .slice(0, 14);
  }, [query, allItems]);

  if (!open) return null;

  const getIcon = (type: SearchResult['type']) => {
    switch (type) {
      case 'mobo':
        return Layers;
      case 'rear':
        return Cable;
      case 'pc':
        return Cpu;
      case 'glossary':
        return BookOpen;
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4 bg-[#0A1410]/65 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="بحث سريع في صيانة الحاسب"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-2xl bg-white rounded-2xl border border-[#CBD5E1] shadow-2xl overflow-hidden animate-modal-enter"
      >
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-[#E2E6EC]">
          <Search className="w-5 h-5 text-[#64748B] shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="ابحث عن أي مكوّن أو منفذ أو مصطلح (مثال: VRM، PCIe، BIOS، مزود الطاقة، SATA)..."
            className="flex-1 text-[14.5px] text-[#0F172A] placeholder:text-[#94A3B8] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-[#64748B] hover:bg-[#F1F5F9] hover:text-[#0F172A]"
            aria-label="إغلاق البحث"
          >
            <X className="w-4.5 h-4.5" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-2 divide-y divide-[#F1F5F9]">
          {results.length === 0 ? (
            <div className="py-12 text-center text-[14px] text-[#64748B]">
              لا توجد نتائج مطابقة لـ «{query}»
            </div>
          ) : (
            results.map((r) => {
              const Icon = getIcon(r.type);
              return (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => {
                    onSelectResult(r);
                    onClose();
                  }}
                  className="w-full text-right p-3 rounded-xl hover:bg-[#F8F9FA] transition-colors flex items-center justify-between gap-3 group"
                >
                  <div className="flex items-start gap-3 min-w-0">
                    <div className="w-9 h-9 rounded-lg bg-[#F1F5F9] border border-[#E2E6EC] flex items-center justify-center shrink-0 text-[#0D1814] group-hover:bg-[#0D1814] group-hover:text-[#E2B35B] transition-colors">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-[13.5px] font-bold text-[#0F172A] truncate">
                          {r.title}
                        </span>
                        <span className="text-[10.5px] font-semibold px-2 py-0.5 rounded bg-[#F1F5F9] text-[#475569]">
                          {r.typeLabel}
                        </span>
                      </div>
                      <p className="text-[12px] text-[#64748B] truncate mt-0.5">
                        {r.subtitle}
                      </p>
                    </div>
                  </div>
                  <ArrowUpLeft className="w-4 h-4 text-[#94A3B8] group-hover:text-[#107C56] shrink-0" />
                </button>
              );
            })
          )}
        </div>

        <div className="px-4 py-2.5 bg-[#F8F9FA] border-t border-[#E2E6EC] flex items-center justify-between text-[11.5px] text-[#64748B]">
          <span>يشمل البحث 14 مكوّن لوحة أم + 9 منافذ خلفية + 10 وحدات حاسب + 20 مصطلحاً</span>
          <span className="font-mono" dir="ltr">ESC</span>
        </div>
      </div>
    </div>
  );
};
