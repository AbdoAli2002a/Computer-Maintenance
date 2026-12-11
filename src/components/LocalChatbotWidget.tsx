import React, { useState, useRef, useEffect } from 'react';
import {
  MessageSquareText,
  X,
  Send,
  RotateCcw,
  ArrowUpLeft,
  BookOpen,
  AlertCircle,
} from 'lucide-react';
import { answerFromSite, type ChatbotResponse } from '../utils/localChatbotEngine';

interface ChatMessage {
  id: string;
  role: 'user' | 'bot';
  text: string;
  response?: ChatbotResponse;
}

const STARTER_QUESTIONS: string[] = [
  'كل مكون بياخد كام فولت من الباور سبلاي؟',
  'الفرق بين M.2 SATA و M.2 NVMe',
  'الفرق بين SRAM و DRAM',
  'احسب عند Clock = 100',
  'تحذيرات تركيب كابلات الباور سبلاي',
  'الفرق بين BIOS و CMOS',
];

const INITIAL_MESSAGES: ChatMessage[] = [
  {
    id: 'welcome',
    role: 'bot',
    text: 'أهلاً بك في المساعد المحلي لموقع «صيانة الحاسب».',
    response: {
      found: true,
      title: 'يجيب من محتوى الموقع فقط — بدون سيرفر أو إنترنت',
      answer:
        'اسألني عن اللوحة الأم، الفولتيات ومزود الطاقة، الذاكرة RAM وحساباتها، التخزين وM.2، التدريبات العملية، أو BIOS ومراحل الإقلاع.',
      relatedTopics: [
        { label: 'فولتيات كل مكون', query: 'كل مكون بياخد كام فولت من الباور سبلاي؟' },
        { label: 'فجوات M.2', query: 'الفرق بين M.2 SATA و M.2 NVMe' },
        { label: 'توافق الباور سبلاي', query: 'توافقية مزود الطاقة' },
      ],
    },
  },
];

export const LocalChatbotWidget: React.FC = () => {
  const [open, setOpen] = useState<boolean>(false);
  const [input, setInput] = useState<string>('');
  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_MESSAGES);
  const scrollEndRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (open) {
      scrollEndRef.current?.scrollIntoView({ behavior: 'smooth' });
      const t = window.setTimeout(() => inputRef.current?.focus(), 140);
      return () => window.clearTimeout(t);
    }
  }, [open, messages.length]);

  const sendQuery = (rawQuestion: string) => {
    const trimmed = rawQuestion.trim();
    if (!trimmed) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      role: 'user',
      text: trimmed,
    };

    const res = answerFromSite(trimmed);
    const botMsg: ChatMessage = {
      id: `b-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      role: 'bot',
      text: res.answer,
      response: res,
    };

    setMessages((prev) => [...prev, userMsg, botMsg]);
    setInput('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendQuery(input);
  };

  const handleJumpToSection = (href: string) => {
    const targetId = href.replace('#', '');
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    if (window.innerWidth < 640) {
      setOpen(false);
    }
  };

  return (
    <div className="fixed bottom-4 left-4 z-50 flex flex-col items-start">
      {/* Chat Drawer Panel */}
      {open && (
        <div
          className="mb-3 w-[calc(100vw-2rem)] sm:w-[410px] h-[min(74vh,560px)] bg-white rounded-2xl border border-[#CBD5E1] shadow-2xl overflow-hidden flex flex-col animate-modal-enter"
          role="dialog"
          aria-label="المساعد المحلي لموقع صيانة الحاسب"
        >
          {/* Header */}
          <div className="px-4 py-3.5 bg-[#0D1814] text-white flex items-center justify-between gap-2 shrink-0 border-b border-[#223E33]">
            <div className="min-w-0">
              <div className="text-[14px] font-bold text-white truncate">
                المساعد المحلي للموقع
              </div>
              <div className="text-[11px] text-[#9CB0A7] truncate">
                إجابات فورية من محتوى «صيانة الحاسب» فقط
              </div>
            </div>
            <div className="flex items-center gap-1 shrink-0">
              <button
                type="button"
                onClick={() => setMessages(INITIAL_MESSAGES)}
                title="محادثة جديدة"
                aria-label="محادثة جديدة"
                className="p-2 rounded-lg text-[#9CB0A7] hover:text-white hover:bg-white/10 transition-colors"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setOpen(false)}
                title="إغلاق"
                aria-label="إغلاق المساعد"
                className="p-2 rounded-lg text-[#9CB0A7] hover:text-white hover:bg-white/10 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Starter Quick Prompts Strip */}
          <div className="px-3 py-2 bg-[#F8F9FA] border-b border-[#E2E6EC] flex items-center gap-1.5 overflow-x-auto shrink-0">
            {STARTER_QUESTIONS.map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => sendQuery(q)}
                className="px-2.5 py-1 rounded-lg bg-white border border-[#E2E6EC] hover:border-[#107C56] text-[11.5px] font-medium text-[#334155] hover:text-[#0F172A] transition-colors whitespace-nowrap shrink-0"
              >
                {q}
              </button>
            ))}
          </div>

          {/* Messages Stream */}
          <div className="flex-1 overflow-y-auto p-3.5 space-y-3 bg-[#F8F9FA]">
            {messages.map((msg) => {
              if (msg.role === 'user') {
                return (
                  <div key={msg.id} className="flex justify-start">
                    <div className="max-w-[85%] px-3.5 py-2.5 rounded-2xl rounded-tr-sm bg-[#0D1814] text-white text-[13px] leading-relaxed shadow-2xs">
                      {msg.text}
                    </div>
                  </div>
                );
              }

              const res = msg.response;
              return (
                <div key={msg.id} className="flex justify-end">
                  <div className="w-[92%] p-3.5 rounded-2xl rounded-tl-sm bg-white border border-[#E2E6EC] space-y-2.5 shadow-2xs">
                    {res && (
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-start gap-1.5 text-[13px] font-bold text-[#0F172A] leading-snug">
                          {res.found ? (
                            <BookOpen className="w-4 h-4 text-[#107C56] shrink-0 mt-0.5" />
                          ) : (
                            <AlertCircle className="w-4 h-4 text-[#B4721C] shrink-0 mt-0.5" />
                          )}
                          <span>{res.title}</span>
                        </div>
                      </div>
                    )}

                    <p className="text-[12.5px] text-[#334155] leading-relaxed">{msg.text}</p>

                    {res?.bullets && res.bullets.length > 0 && (
                      <ul className="space-y-1.5 pt-1 border-t border-[#F1F5F9] text-[12px] text-[#334155]">
                        {res.bullets.map((b, idx) => (
                          <li key={idx} className="flex items-start gap-1.5 leading-relaxed">
                            <span className="text-[#107C56] font-bold shrink-0">•</span>
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    {res?.sourceHref && res.sourceLabel && (
                      <div className="pt-1">
                        <button
                          type="button"
                          onClick={() => handleJumpToSection(res.sourceHref!)}
                          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#F8F9FA] border border-[#CBD5E1] hover:border-[#107C56] text-[11.5px] font-semibold text-[#107C56] transition-colors"
                        >
                          <span>فتح قسم: {res.sourceLabel}</span>
                          <ArrowUpLeft className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    )}

                    {res?.relatedTopics && res.relatedTopics.length > 0 && (
                      <div className="pt-2 border-t border-[#F1F5F9] flex flex-wrap gap-1.5">
                        {res.relatedTopics.map((rel) => (
                          <button
                            key={rel.label}
                            type="button"
                            onClick={() => sendQuery(rel.query)}
                            className="px-2 py-1 rounded-md bg-[#F1F5F9] hover:bg-[#E2E8F0] text-[11px] font-medium text-[#334155] transition-colors"
                          >
                            {rel.label}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
            <div ref={scrollEndRef} />
          </div>

          {/* Input Bar */}
          <form
            onSubmit={handleSubmit}
            className="p-2.5 bg-white border-t border-[#E2E6EC] flex items-center gap-2 shrink-0"
          >
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="اسأل عن الفولت، الرام، M.2، أو BIOS..."
              className="flex-1 px-3 py-2 rounded-xl bg-[#F8F9FA] border border-[#E2E6EC] text-[13px] text-[#0F172A] placeholder:text-[#94A3B8] focus:outline-none focus:border-[#107C56]"
            />
            <button
              type="submit"
              disabled={!input.trim()}
              aria-label="إرسال السؤال"
              className="p-2.5 rounded-xl bg-[#0D1814] text-[#E2B35B] hover:bg-[#172B23] disabled:opacity-45 transition-colors shrink-0"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}

      {/* Floating Toggle Button */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="inline-flex items-center gap-2 px-4 py-3 rounded-2xl bg-[#0D1814] border border-[#28463B] text-white shadow-lg hover:border-[#C6923A] transition-all"
        aria-label={open ? 'إغلاق المساعد المحلي' : 'فتح المساعد المحلي'}
      >
        {open ? (
          <X className="w-5 h-5 text-[#E2B35B]" />
        ) : (
          <MessageSquareText className="w-5 h-5 text-[#22D395]" />
        )}
        <span className="text-[13px] font-bold whitespace-nowrap">
          {open ? 'إغلاق المساعد' : 'اسأل المساعد المحلي'}
        </span>
      </button>
    </div>
  );
};
