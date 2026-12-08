import React, { useState } from 'react';
import {
  CheckCircle2,
  XCircle,
  SearchCheck,
  Smile,
  MessageCircleWarning,
  ShieldAlert,
  RotateCcw
} from 'lucide-react';
import { DETECTIVE_CASES, MessageCategory } from '../data/cyberbullyingData';

interface MessageDetectiveProps {
  answers: Record<string, MessageCategory>;
  onSelectAnswer: (caseId: string, category: MessageCategory) => void;
  onReset: () => void;
}

const OPTIONS: Array<{
  id: MessageCategory;
  label: string;
  desc: string;
  icon: React.ReactNode;
}> = [
  {
    id: 'joke',
    label: 'Arkadaşça Şakalaşma',
    desc: 'Karşılıklı rıza var, kimse incinmiyor.',
    icon: <Smile className="w-4 h-4 text-emerald-700" />
  },
  {
    id: 'conflict',
    label: 'Anlık Anlaşmazlık',
    desc: 'Tek seferlik fikir ayrılığı veya çözülen tartışma.',
    icon: <MessageCircleWarning className="w-4 h-4 text-amber-700" />
  },
  {
    id: 'cyberbullying',
    label: 'Siber Zorbalık',
    desc: 'Kasıtlı, tekrarlayan veya zarar veren dijital davranış.',
    icon: <ShieldAlert className="w-4 h-4 text-red-700" />
  }
];

export const MessageDetective: React.FC<MessageDetectiveProps> = ({
  answers,
  onSelectAnswer,
  onReset
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = DETECTIVE_CASES[activeIndex];
  const chosen = answers[current.id];

  const totalAnswered = Object.keys(answers).length;
  const correctCount = DETECTIVE_CASES.filter((c) => answers[c.id] === c.correctType).length;

  return (
    <div className="max-w-5xl mx-auto px-6 py-8 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-slate-200">
        <div>
          <div className="text-xs font-medium text-teal-700 mb-1">
            Mesaj Dedektifi · Ayırt Etme Pratiği
          </div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
            Şaka mı, Anlaşmazlık mı, Siber Zorbalık mı?
          </h1>
          <p className="text-sm text-slate-600 mt-1 max-w-2xl">
            Her dijital mesaj zorbalık değildir. 3 temel ölçüte (Kasıtlılık, Tekrar/Kalıcılık, Zarar) bakarak aşağıdaki 6 vakayı incele.
          </p>
        </div>

        <div className="flex items-center gap-4 shrink-0">
          <div className="text-xs font-mono text-slate-700 tabular-nums">
            Doğru: <strong className="text-slate-900">{correctCount}</strong> / {DETECTIVE_CASES.length}{' '}
            ({totalAnswered} incelendi)
          </div>
          <button
            type="button"
            onClick={() => {
              onReset();
              setActiveIndex(0);
            }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Sıfırla
          </button>
        </div>
      </div>

      {/* Case Stepper */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {DETECTIVE_CASES.map((item, idx) => {
          const ans = answers[item.id];
          const isCurrent = idx === activeIndex;
          const isOk = ans && ans === item.correctType;
          const isWrong = ans && ans !== item.correctType;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className={`px-3.5 py-2 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer flex items-center gap-1.5 ${
                isCurrent
                  ? 'bg-slate-900 text-white border-slate-900'
                  : isOk
                    ? 'bg-emerald-50 text-emerald-900 border-emerald-200'
                    : isWrong
                      ? 'bg-red-50 text-red-900 border-red-200'
                      : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
              }`}
            >
              <span>Vaka {item.number}</span>
              {isOk && <CheckCircle2 className="w-3.5 h-3.5" />}
              {isWrong && <XCircle className="w-3.5 h-3.5" />}
            </button>
          );
        })}
      </div>

      {/* Case Inspection Card */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
          <span>
            Vaka {String(current.number).padStart(2, '0')} · {current.platform} · Gönderen:{' '}
            {current.sender}
          </span>
        </div>

        {/* Simulated Message Frame */}
        <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 space-y-3">
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-600">
            <SearchCheck className="w-4 h-4 text-teal-700" />
            <span>İncelenen Dijital Mesaj</span>
          </div>
          <blockquote className="text-base sm:text-lg font-medium text-slate-900 leading-relaxed">
            “{current.message}”
          </blockquote>
          <div className="pt-2 border-t border-slate-200 grid grid-cols-1 md:grid-cols-2 gap-3 text-xs text-slate-600">
            <div>
              <strong className="text-slate-800">Ortam & Bağlam:</strong> {current.context}
            </div>
            <div>
              <strong className="text-slate-800">Karşı Tarafın Tepkisi:</strong> {current.reaction}
            </div>
          </div>
        </div>

        {/* Classification Options */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {OPTIONS.map((opt) => {
            const isSelected = chosen === opt.id;
            const isCorrectOpt = current.correctType === opt.id;
            let stateStyle = 'border-slate-200 bg-white hover:border-teal-400 hover:bg-teal-50/40';
            if (chosen) {
              if (isCorrectOpt) {
                stateStyle = 'border-emerald-500 bg-emerald-50 ring-1 ring-emerald-500';
              } else if (isSelected) {
                stateStyle = 'border-red-400 bg-red-50';
              } else {
                stateStyle = 'border-slate-200 bg-slate-50/50 opacity-70';
              }
            }
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => onSelectAnswer(current.id, opt.id)}
                className={`text-left p-4 rounded-xl border transition-colors cursor-pointer flex flex-col gap-1.5 ${stateStyle}`}
              >
                <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
                  {opt.icon}
                  <span>{opt.label}</span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">{opt.desc}</p>
              </button>
            );
          })}
        </div>

        {/* Criteria Analysis Reveal */}
        {chosen && (
          <div
            className={`p-5 rounded-xl border space-y-3 ${
              chosen === current.correctType
                ? 'bg-emerald-50/70 border-emerald-200'
                : 'bg-amber-50/70 border-amber-200'
            }`}
          >
            <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
              {chosen === current.correctType ? (
                <>
                  <CheckCircle2 className="w-5 h-5 text-emerald-700" />
                  <span>Doğru Tespit!</span>
                </>
              ) : (
                <>
                  <XCircle className="w-5 h-5 text-red-700" />
                  <span>
                    Doğru Kategori:{' '}
                    {OPTIONS.find((o) => o.id === current.correctType)?.label}
                  </span>
                </>
              )}
            </div>
            <p className="text-sm text-slate-700 leading-relaxed">{current.explanation}</p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 border-t border-slate-200/80 text-xs text-slate-700">
              <div>
                <div className="font-semibold text-slate-900 mb-0.5">1. Kasıtlılık</div>
                {current.criteria.intent}
              </div>
              <div>
                <div className="font-semibold text-slate-900 mb-0.5">2. Tekrar / Kalıcılık</div>
                {current.criteria.repetition}
              </div>
              <div>
                <div className="font-semibold text-slate-900 mb-0.5">3. Zarar / Güç Dengesi</div>
                {current.criteria.harm}
              </div>
            </div>
          </div>
        )}

        <div className="flex items-center justify-between pt-2">
          <button
            type="button"
            disabled={activeIndex === 0}
            onClick={() => setActiveIndex((i) => Math.max(0, i - 1))}
            className="px-4 py-2 text-xs font-semibold text-slate-700 bg-slate-100 rounded-lg hover:bg-slate-200 disabled:opacity-40 cursor-pointer"
          >
            Önceki Vaka
          </button>
          <button
            type="button"
            disabled={activeIndex === DETECTIVE_CASES.length - 1}
            onClick={() => setActiveIndex((i) => Math.min(DETECTIVE_CASES.length - 1, i + 1))}
            className="px-4 py-2 text-xs font-semibold text-white bg-teal-700 rounded-lg hover:bg-teal-800 disabled:opacity-40 cursor-pointer"
          >
            Sonraki Vaka
          </button>
        </div>
      </div>
    </div>
  );
};
