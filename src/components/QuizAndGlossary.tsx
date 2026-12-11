import React, { useState, useMemo } from 'react';
import {
  Award,
  BookOpen,
  CheckCircle2,
  XCircle,
  RotateCcw,
  ChevronLeft,
  Search,
  FileDown,
} from 'lucide-react';
import { GLOSSARY_TERMS, QUIZ_QUESTIONS } from '../data/learningData';

export const QuizAndGlossary: React.FC<{
  activeTab: 'quiz' | 'glossary';
  onChangeTab: (tab: 'quiz' | 'glossary') => void;
  initialGlossaryQuery?: string;
  onOpenExport: (glossaryCategory?: string) => void;
}> = ({ activeTab, onChangeTab, initialGlossaryQuery = '', onOpenExport }) => {
  // Quiz state
  const [qIndex, setQIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [finished, setFinished] = useState(false);

  // Glossary state
  const [query, setQuery] = useState(initialGlossaryQuery);
  const [catFilter, setCatFilter] = useState('الكل');

  React.useEffect(() => {
    if (initialGlossaryQuery) setQuery(initialGlossaryQuery);
  }, [initialGlossaryQuery]);

  const currentQ = QUIZ_QUESTIONS[qIndex];
  const selectedOpt = answers[currentQ.id];
  const isAnswered = selectedOpt !== undefined;

  const score = useMemo(() => {
    return QUIZ_QUESTIONS.reduce((acc, q) => {
      return acc + (answers[q.id] === q.correctIndex ? 1 : 0);
    }, 0);
  }, [answers]);

  const handleSelectOption = (optIndex: number) => {
    if (isAnswered) return;
    setAnswers((prev) => ({ ...prev, [currentQ.id]: optIndex }));
  };

  const handleRestart = () => {
    setQIndex(0);
    setAnswers({});
    setFinished(false);
  };

  const glossaryCategories = useMemo(() => {
    const set = new Set(GLOSSARY_TERMS.map((t) => t.category));
    return ['الكل', ...Array.from(set)];
  }, []);

  const filteredGlossary = useMemo(() => {
    const q = query.trim().toLowerCase();
    return GLOSSARY_TERMS.filter((item) => {
      const catOk = catFilter === 'الكل' || item.category === catFilter;
      if (!catOk) return false;
      if (!q) return true;
      return (
        item.term.toLowerCase().includes(q) ||
        item.fullName.toLowerCase().includes(q) ||
        item.arabicName.toLowerCase().includes(q) ||
        item.definition.toLowerCase().includes(q)
      );
    });
  }, [query, catFilter]);

  const gradeInfo = useMemo(() => {
    const pct = Math.round((score / QUIZ_QUESTIONS.length) * 100);
    if (pct >= 90)
      return {
        title: 'مهندس عتاد محترف',
        desc: 'إتقان استثنائي لتفاصيل اللوحة الأم وبنية الحاسب الآلي وقواعد السلامة الكهربائية.',
        color: '#107C56',
      };
    if (pct >= 70)
      return {
        title: 'فاهم متقدم للعتاد',
        desc: 'أساس هندسي قوي جداً! راجع المكونات التي أخطأت بها لتصل إلى الإتقان الكامل.',
        color: '#2563EB',
      };
    if (pct >= 50)
      return {
        title: 'مستوى جيد وقابل للتطوير',
        desc: 'لديك معرفة جيدة بالمفاهيم الأساسية؛ ننصحك بجولة سريعة في المخطط التفاعلي أعلاه.',
        color: '#B4721C',
      };
    return {
      title: 'بداية رحلة التعلم',
      desc: 'لا بأس أبداً! استكشف مكونات اللوحة الأم الـ 14 ومحاكي الإقلاع ثم أعد المحاولة.',
      color: '#475569',
    };
  }, [score]);

  return (
    <section id="quiz-glossary" className="py-16 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading + Tab toggle */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 text-[12px] font-mono text-[#107C56] font-semibold mb-2">
              <span className="inline-block w-5 h-px bg-[#107C56]" />
              <span dir="ltr">SECTION 05 // ASSESSMENT & GLOSSARY</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0F172A]">
              اختبر فهمك الهندسي + قاموس المصطلحات
            </h2>
            <p className="text-[15px] text-[#475569] mt-2">
              ثبّت معلوماتك عبر 12 سؤالاً تقنياً متدرج الصعوبة مع تفسير فوري لكل إجابة، أو ابحث في قاموس أشهر 20 مصطلحاً في عتاد الحاسب.
            </p>
          </div>

          <div className="inline-flex p-1 rounded-xl bg-[#F1F5F9] border border-[#E2E6EC] self-start">
            <button
              type="button"
              onClick={() => onChangeTab('quiz')}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-[13px] font-semibold transition-all ${
                activeTab === 'quiz'
                  ? 'bg-[#0D1814] text-white shadow-xs'
                  : 'text-[#475569] hover:text-[#0F172A]'
              }`}
            >
              <Award className={`w-4 h-4 ${activeTab === 'quiz' ? 'text-[#E2B35B]' : ''}`} />
              <span>الاختبار التفاعلي (12)</span>
            </button>
            <button
              type="button"
              onClick={() => onChangeTab('glossary')}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-[13px] font-semibold transition-all ${
                activeTab === 'glossary'
                  ? 'bg-[#0D1814] text-white shadow-xs'
                  : 'text-[#475569] hover:text-[#0F172A]'
              }`}
            >
              <BookOpen className={`w-4 h-4 ${activeTab === 'glossary' ? 'text-[#22D395]' : ''}`} />
              <span>قاموس المصطلحات (20)</span>
            </button>
          </div>
        </div>

        {/* QUIZ MODE */}
        {activeTab === 'quiz' && (
          <div className="max-w-3xl mx-auto">
            {finished ? (
              <div className="rounded-2xl bg-[#F8F9FA] border border-[#E2E6EC] p-6 sm:p-10 text-center space-y-5 animate-fade-slide">
                <div
                  className="w-16 h-16 rounded-2xl mx-auto flex items-center justify-center text-white shadow-sm"
                  style={{ backgroundColor: gradeInfo.color }}
                >
                  <Award className="w-8 h-8" />
                </div>
                <div>
                  <div className="text-[12px] font-mono font-semibold text-[#64748B]" dir="ltr">
                    FINAL SCORE // HARDWARE ASSESSMENT
                  </div>
                  <div className="text-4xl font-mono font-bold text-[#0F172A] mt-2" dir="ltr">
                    {score} / {QUIZ_QUESTIONS.length}{' '}
                    <span className="text-xl text-[#64748B]">
                      ({Math.round((score / QUIZ_QUESTIONS.length) * 100)}%)
                    </span>
                  </div>
                  <h3
                    className="text-xl font-bold mt-2"
                    style={{ color: gradeInfo.color }}
                  >
                    {gradeInfo.title}
                  </h3>
                  <p className="text-[14.5px] text-[#475569] mt-2 max-w-lg mx-auto">
                    {gradeInfo.desc}
                  </p>
                </div>

                {/* Question summary pills */}
                <div className="flex flex-wrap justify-center gap-2 pt-2">
                  {QUIZ_QUESTIONS.map((q, i) => {
                    const correct = answers[q.id] === q.correctIndex;
                    return (
                      <button
                        key={q.id}
                        type="button"
                        onClick={() => {
                          setFinished(false);
                          setQIndex(i);
                        }}
                        className={`w-9 h-9 rounded-lg text-[12px] font-mono font-bold border transition-transform hover:scale-105 ${
                          correct
                            ? 'bg-[#ECFDF5] text-[#065F46] border-[#6EE7B7]'
                            : 'bg-[#FEF2F2] text-[#991B1B] border-[#FCA5A5]'
                        }`}
                        title={`مراجعة السؤال ${i + 1}`}
                      >
                        {i + 1}
                      </button>
                    );
                  })}
                </div>

                <div className="pt-3 flex flex-wrap justify-center gap-3">
                  <button
                    type="button"
                    onClick={handleRestart}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0D1814] text-white text-[13.5px] font-semibold hover:bg-[#172B23] transition-colors"
                  >
                    <RotateCcw className="w-4 h-4 text-[#E2B35B]" />
                    <span>إعادة الاختبار من جديد</span>
                  </button>
                  <a
                    href="#motherboard-explorer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white border border-[#CBD5E1] text-[#0F172A] text-[13.5px] font-semibold hover:bg-[#F8FAFC] transition-colors"
                  >
                    مراجعة اللوحة الأم
                  </a>
                </div>
              </div>
            ) : (
              <div className="rounded-2xl bg-[#F8F9FA] border border-[#E2E6EC] overflow-hidden shadow-xs">
                {/* Quiz progress bar */}
                <div className="px-5 sm:px-7 py-4 bg-white border-b border-[#E2E6EC] space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-[12.5px]">
                    <div className="flex items-center gap-2">
                      <span className="font-mono font-bold text-[#0F172A]" dir="ltr">
                        Q{qIndex + 1} / {QUIZ_QUESTIONS.length}
                      </span>
                      <span
                        className={`px-2 py-0.5 rounded-full text-[11px] font-semibold ${
                          currentQ.difficulty === 'أساسي'
                            ? 'bg-[#ECFDF5] text-[#065F46]'
                            : currentQ.difficulty === 'متوسط'
                            ? 'bg-[#FEF3E2] text-[#8C520A]'
                            : 'bg-[#EEF0FF] text-[#3730A3]'
                        }`}
                      >
                        {currentQ.difficulty}
                      </span>
                      <span className="text-[#64748B] text-[12px] hidden sm:inline">
                        • {currentQ.topic}
                      </span>
                    </div>
                    <div className="text-[12px] text-[#475569]">
                      النقاط:{' '}
                      <strong className="font-mono text-[#107C56]" dir="ltr">
                        {score}
                      </strong>
                    </div>
                  </div>
                  <div className="h-1.5 rounded-full bg-[#E2E6EC] overflow-hidden">
                    <div
                      className="h-full bg-[#0D1814] rounded-full transition-all duration-300"
                      style={{
                        width: `${((qIndex + 1) / QUIZ_QUESTIONS.length) * 100}%`,
                      }}
                    />
                  </div>
                </div>

                {/* Question + Options */}
                <div key={currentQ.id} className="p-5 sm:p-7 space-y-5 animate-fade-slide">
                  <h3 className="text-[17.5px] sm:text-[19px] font-bold text-[#0F172A] leading-relaxed">
                    {currentQ.question}
                  </h3>

                  <div className="space-y-2.5">
                    {currentQ.options.map((opt, idx) => {
                      const isCorrect = idx === currentQ.correctIndex;
                      const isPicked = selectedOpt === idx;

                      let styleClass =
                        'bg-white border-[#E2E6EC] text-[#1E293B] hover:border-[#94A3B8] hover:bg-[#F8FAFC]';
                      if (isAnswered) {
                        if (isCorrect) {
                          styleClass =
                            'bg-[#ECFDF5] border-[#10B981] text-[#064E3B] ring-1 ring-[#10B981]/30';
                        } else if (isPicked) {
                          styleClass =
                            'bg-[#FEF2F2] border-[#EF4444] text-[#7F1D1D]';
                        } else {
                          styleClass =
                            'bg-white/60 border-[#E2E6EC] text-[#94A3B8]';
                        }
                      }

                      return (
                        <button
                          key={idx}
                          type="button"
                          disabled={isAnswered}
                          onClick={() => handleSelectOption(idx)}
                          className={`w-full text-right p-4 rounded-xl border text-[14px] font-medium transition-all flex items-center justify-between gap-3 ${styleClass}`}
                        >
                          <div className="flex items-start gap-3">
                            <span className="w-6 h-6 rounded-md bg-[#F1F5F9] text-[#475569] text-[11.5px] font-mono font-bold flex items-center justify-center shrink-0 mt-0.5">
                              {['أ', 'ب', 'ج', 'د'][idx]}
                            </span>
                            <span className="leading-relaxed">{opt}</span>
                          </div>
                          {isAnswered && isCorrect && (
                            <CheckCircle2 className="w-5 h-5 text-[#10B981] shrink-0" />
                          )}
                          {isAnswered && isPicked && !isCorrect && (
                            <XCircle className="w-5 h-5 text-[#EF4444] shrink-0" />
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {/* Instant Explanation */}
                  {isAnswered && (
                    <div
                      className={`p-4 rounded-xl border text-[13.5px] leading-[1.8] animate-fade-slide ${
                        selectedOpt === currentQ.correctIndex
                          ? 'bg-[#ECFDF5] border-[#A7F3D0] text-[#064E3B]'
                          : 'bg-[#FEF8EC] border-[#F3DCAB] text-[#5C3D0E]'
                      }`}
                    >
                      <div className="font-bold mb-1">
                        {selectedOpt === currentQ.correctIndex
                          ? 'إجابة صحيحة! أحسنت:'
                          : 'إجابة غير دقيقة — إليك التفسير الهندسي:'}
                      </div>
                      <p>{currentQ.explanation}</p>
                    </div>
                  )}

                  {/* Navigation Row */}
                  <div className="pt-2 flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={handleRestart}
                      className="text-[12.5px] text-[#64748B] hover:text-[#0F172A] font-medium"
                    >
                      إعادة من البداية
                    </button>

                    <div className="flex items-center gap-2">
                      {qIndex > 0 && (
                        <button
                          type="button"
                          onClick={() => setQIndex((i) => i - 1)}
                          className="px-4 py-2 rounded-xl bg-white border border-[#CBD5E1] text-[13px] font-semibold text-[#334155] hover:bg-[#F8FAFC]"
                        >
                          السؤال السابق
                        </button>
                      )}
                      {qIndex < QUIZ_QUESTIONS.length - 1 ? (
                        <button
                          type="button"
                          disabled={!isAnswered}
                          onClick={() => setQIndex((i) => i + 1)}
                          className="inline-flex items-center gap-1.5 px-5 py-2 rounded-xl bg-[#0D1814] text-white text-[13px] font-semibold disabled:opacity-40 hover:bg-[#172B23] transition-colors"
                        >
                          <span>السؤال التالي</span>
                          <ChevronLeft className="w-4 h-4" />
                        </button>
                      ) : (
                        <button
                          type="button"
                          disabled={!isAnswered}
                          onClick={() => setFinished(true)}
                          className="inline-flex items-center gap-1.5 px-5 py-2 rounded-xl bg-[#107C56] text-white text-[13px] font-semibold disabled:opacity-40 hover:bg-[#0B5D40] transition-colors"
                        >
                          <span>عرض النتيجة النهائية</span>
                          <Award className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* GLOSSARY MODE */}
        {activeTab === 'glossary' && (
          <div className="space-y-6 animate-fade-slide">
            {/* Search, Category Filter & Export */}
            <div className="flex flex-col lg:flex-row gap-3 items-stretch lg:items-center justify-between">
              <div className="relative flex-1 max-w-md">
                <Search className="w-4 h-4 text-[#64748B] absolute right-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="ابحث بالمصطلح العربي أو الإنجليزي (مثل VRM, POST, NVMe)..."
                  className="w-full pr-10 pl-4 py-2.5 rounded-xl bg-[#F8F9FA] border border-[#CBD5E1] text-[13.5px] text-[#0F172A] placeholder:text-[#94A3B8] focus:outline-none focus:bg-white focus:border-[#0D1814]"
                />
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <div className="flex flex-wrap gap-1.5">
                  {glossaryCategories.map((c) => (
                    <button
                      key={c}
                      type="button"
                      onClick={() => setCatFilter(c)}
                      className={`px-3 py-1.5 rounded-lg text-[12px] font-semibold border transition-colors ${
                        catFilter === c
                          ? 'bg-[#0D1814] text-white border-[#0D1814]'
                          : 'bg-[#F8F9FA] text-[#475569] border-[#E2E6EC] hover:border-[#CBD5E1]'
                      }`}
                    >
                      {c}
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => onOpenExport(catFilter)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#0D1814] text-white text-[12.5px] font-semibold hover:bg-[#172B23] transition-colors shadow-2xs shrink-0"
                >
                  <FileDown className="w-3.5 h-3.5 text-[#E2B35B]" />
                  <span>تصدير القاموس PDF</span>
                </button>
              </div>
            </div>

            {/* Terms Grid */}
            {filteredGlossary.length === 0 ? (
              <div className="p-10 rounded-2xl bg-[#F8F9FA] border border-[#E2E6EC] text-center text-[#64748B] text-[14px]">
                لم يتم العثور على مصطلح مطابق لـ «{query}». جرّب كلمة بحث أخرى.
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredGlossary.map((t) => (
                  <div
                    key={t.term}
                    className="p-5 rounded-2xl bg-[#F8F9FA] border border-[#E2E6EC] hover:border-[#CBD5E1] hover:bg-white transition-all flex flex-col"
                  >
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <span
                        className="px-2.5 py-1 rounded-lg bg-[#0D1814] text-[#E2B35B] font-mono text-[13px] font-bold"
                        dir="ltr"
                      >
                        {t.term}
                      </span>
                      <span className="text-[11px] font-medium text-[#64748B] bg-white px-2 py-0.5 rounded border border-[#E2E6EC]">
                        {t.category}
                      </span>
                    </div>
                    <h4 className="text-[15px] font-bold text-[#0F172A]">{t.arabicName}</h4>
                    <div className="text-[11px] font-mono text-[#64748B] mb-2.5" dir="ltr">
                      {t.fullName}
                    </div>
                    <p className="text-[13px] text-[#475569] leading-[1.8] flex-1">
                      {t.definition}
                    </p>
                    {t.example && (
                      <div
                        className="mt-3 pt-2.5 border-t border-[#E2E6EC] text-[11px] font-mono text-[#107C56]"
                        dir="ltr"
                      >
                        e.g. {t.example}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
};
