import React, { useState } from 'react';
import {
  CheckCircle2,
  AlertTriangle,
  ShieldAlert,
  RotateCcw,
  ArrowRight,
  ChevronRight,
  MessageSquare,
  HeartHandshake,
  ShieldCheck
} from 'lucide-react';
import heroDigitalShieldImg from '../assets/images/hero_digital_shield_1796755979670.jpg';
import {
  ChatBubble,
  CyberScenario,
  SCENARIOS,
  ScenarioChoice
} from '../data/cyberbullyingData';

export interface ScenarioProgress {
  completedSafe: boolean;
  lastOutcome: 'safe' | 'partial' | 'risky';
  bestSafetyScore: number;
}

interface ScenarioSimulatorProps {
  progressMap: Record<string, ScenarioProgress>;
  onCompleteScenario: (
    scenarioId: string,
    outcome: 'safe' | 'partial' | 'risky',
    safetyScore: number
  ) => void;
}

export const ScenarioSimulator: React.FC<ScenarioSimulatorProps> = ({
  progressMap,
  onCompleteScenario
}) => {
  const [selectedId, setSelectedId] = useState<string>(SCENARIOS[0].id);
  const scenario: CyberScenario =
    SCENARIOS.find((s) => s.id === selectedId) || SCENARIOS[0];

  const [currentNodeId, setCurrentNodeId] = useState<string>(scenario.startNodeId);
  const [transcript, setTranscript] = useState<ChatBubble[]>(
    scenario.nodes[scenario.startNodeId].messages
  );
  const [safetyScore, setSafetyScore] = useState<number>(50);
  const [empathyScore, setEmpathyScore] = useState<number>(50);
  const [lastFeedback, setLastFeedback] = useState<ScenarioChoice | null>(null);

  const loadScenario = (target: CyberScenario) => {
    setSelectedId(target.id);
    setCurrentNodeId(target.startNodeId);
    setTranscript(target.nodes[target.startNodeId].messages);
    setSafetyScore(50);
    setEmpathyScore(50);
    setLastFeedback(null);
  };

  const handleRestart = () => {
    loadScenario(scenario);
  };

  const currentNode = scenario.nodes[currentNodeId];

  const handleChoose = (choice: ScenarioChoice) => {
    const nextNode = scenario.nodes[choice.nextNodeId];
    if (!nextNode) return;

    const nextSafety = Math.max(0, Math.min(100, safetyScore + choice.safetyDelta));
    const nextEmpathy = Math.max(0, Math.min(100, empathyScore + choice.empathyDelta));

    setSafetyScore(nextSafety);
    setEmpathyScore(nextEmpathy);
    setLastFeedback(choice);
    setCurrentNodeId(nextNode.id);

    if (nextNode.messages.length > 0) {
      setTranscript((prev) => [...prev, ...nextNode.messages]);
    }

    if (nextNode.isEnding && nextNode.outcomeType) {
      onCompleteScenario(scenario.id, nextNode.outcomeType, nextSafety);
    }
  };

  const currentIdx = SCENARIOS.findIndex((s) => s.id === scenario.id);
  const nextScenario =
    currentIdx >= 0 && currentIdx < SCENARIOS.length - 1 ? SCENARIOS[currentIdx + 1] : null;

  return (
    <div className="max-w-7xl mx-auto px-6 py-8 space-y-8">
      {/* Compact Hero Intro */}
      <section className="bg-white border border-slate-200 rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
        <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-center">
          <div className="text-xs font-medium text-teal-700 mb-2">
            6. Sınıf Deneyim Atölyesi · İnteraktif Senaryolar
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight text-balance mb-3">
            Dijital Dünyada Doğru Kararı Deneyimleyerek Öğren
          </h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl">
            Gerçekçi sınıf sohbet gruplarında, çevrimiçi oyunlarda ve sosyal medyada karşına çıkabilecek durumları seç. Her kararın sohbetin gidişatını nasıl değiştirdiğini canlı olarak gör.
          </p>
        </div>
        <div className="lg:col-span-5 relative min-h-[200px] bg-teal-50">
          <img
            src={heroDigitalShieldImg}
            alt="Bilgisayar başında güvenli dijital öğrenme yapan 6. sınıf öğrencisi"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover lg:h-full"
          />
        </div>
      </section>

      {/* Two-Zone Sandbox Layout */}
      <div className="flex flex-col lg:flex-row gap-8 items-start">
        {/* Left: Scenario List */}
        <aside className="w-full lg:w-80 shrink-0 bg-white border border-slate-200 rounded-xl overflow-hidden">
          <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between">
            <h2 className="text-sm font-bold text-slate-900">Senaryo Seçimi</h2>
            <span className="text-xs font-mono text-slate-500 tabular-nums">
              {Object.values(progressMap).filter((p) => p.completedSafe).length} / {SCENARIOS.length} Güvenli
            </span>
          </div>
          <div className="divide-y divide-slate-200">
            {SCENARIOS.map((sc) => {
              const active = sc.id === scenario.id;
              const prog = progressMap[sc.id];
              return (
                <button
                  key={sc.id}
                  type="button"
                  onClick={() => loadScenario(sc)}
                  className={`w-full text-left px-5 py-4 transition-colors flex items-start justify-between gap-3 cursor-pointer ${
                    active ? 'bg-teal-50/70' : 'hover:bg-slate-50'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="text-xs text-slate-500 mb-1 tabular-nums">
                      {String(sc.number).padStart(2, '0')} · {sc.platform} · {sc.role}
                    </div>
                    <div
                      className={`text-sm font-semibold leading-snug ${
                        active ? 'text-teal-950' : 'text-slate-900'
                      }`}
                    >
                      {sc.title}
                    </div>
                    {prog && (
                      <div className="mt-1.5 text-xs font-medium flex items-center gap-1.5">
                        {prog.completedSafe ? (
                          <span className="inline-flex items-center gap-1 text-emerald-700">
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            Güvenli Çözüm Tamamlandı
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-amber-700">
                            <AlertTriangle className="w-3.5 h-3.5" />
                            Tekrar Denenebilir
                          </span>
                        )}
                      </div>
                    )}
                  </div>
                  <ChevronRight
                    className={`w-4 h-4 shrink-0 mt-1 ${
                      active ? 'text-teal-700' : 'text-slate-300'
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </aside>

        {/* Right: Simulated Chat Stage */}
        <section className="flex-1 min-w-0 w-full space-y-5">
          {/* Scenario Header + Scene Illustration */}
          <div className="bg-white border border-slate-200 rounded-xl overflow-hidden grid grid-cols-1 md:grid-cols-12 items-stretch">
            <div className="md:col-span-8 p-5 sm:p-6 flex flex-col justify-between gap-4">
              <div>
                <div className="text-xs text-slate-500 mb-1 tabular-nums">
                  Senaryo {String(scenario.number).padStart(2, '0')} · {scenario.platform} · Rolün:{' '}
                  {scenario.role} · {scenario.duration}
                </div>
                <h2 className="text-xl font-bold text-slate-900 tracking-tight">
                  {scenario.title}
                </h2>
                <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">
                  {scenario.summary}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-6 pt-2 border-t border-slate-100">
                <div className="flex items-center gap-2 text-xs">
                  <ShieldCheck className="w-4 h-4 text-teal-700" />
                  <span className="text-slate-600">Güvenlik Puanı:</span>
                  <span className="font-mono font-semibold text-slate-900 tabular-nums">
                    {safetyScore}/100
                  </span>
                </div>
                <div className="flex items-center gap-2 text-xs">
                  <HeartHandshake className="w-4 h-4 text-emerald-700" />
                  <span className="text-slate-600">Empati & Destek:</span>
                  <span className="font-mono font-semibold text-slate-900 tabular-nums">
                    {empathyScore}/100
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleRestart}
                  className="ml-auto inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-700 bg-slate-100 rounded-lg hover:bg-slate-200 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Baştan Başla
                </button>
              </div>
            </div>

            <div className="md:col-span-4 bg-slate-100 min-h-[160px]">
              <img
                src={scenario.image}
                alt={scenario.imageAlt}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover md:h-full"
              />
            </div>
          </div>

          {/* Chat Simulation Viewport */}
          <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
            <div className="px-5 py-3 bg-slate-50 border-b border-slate-200 flex items-center justify-between gap-4">
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-800">
                <MessageSquare className="w-4 h-4 text-teal-700" />
                <span>{scenario.platform}</span>
              </div>
              <span className="text-xs text-slate-500">{currentNode.situationNote}</span>
            </div>

            <div className="p-5 sm:p-6 space-y-3.5 bg-slate-50/40 min-h-[220px]">
              {transcript.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex items-start gap-3 ${msg.isUser ? 'flex-row-reverse' : ''}`}
                >
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${
                      msg.isUser
                        ? 'bg-teal-700 text-white'
                        : msg.tone === 'hurtful'
                          ? 'bg-red-100 text-red-800'
                          : msg.tone === 'supportive'
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-slate-200 text-slate-700'
                    }`}
                  >
                    {msg.initials}
                  </div>
                  <div
                    className={`max-w-[78%] rounded-xl px-4 py-2.5 border text-sm ${
                      msg.isUser
                        ? 'bg-teal-700 text-white border-teal-700'
                        : msg.tone === 'hurtful'
                          ? 'bg-red-50 text-slate-900 border-red-200'
                          : msg.tone === 'supportive'
                            ? 'bg-emerald-50 text-slate-900 border-emerald-200'
                            : 'bg-white text-slate-900 border-slate-200'
                    }`}
                  >
                    <div
                      className={`flex items-center justify-between gap-4 text-xs mb-1 ${
                        msg.isUser ? 'text-teal-100' : 'text-slate-500'
                      }`}
                    >
                      <span className="font-semibold">{msg.sender}</span>
                      <span className="font-mono tabular-nums">{msg.time}</span>
                    </div>
                    <p className="leading-relaxed">{msg.text}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Feedback Banner from Previous Choice */}
            {lastFeedback && (
              <div
                className={`px-5 py-4 border-t border-b flex items-start gap-3 ${
                  lastFeedback.quality === 'safe'
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                    : lastFeedback.quality === 'caution'
                      ? 'bg-amber-50 border-amber-200 text-amber-950'
                      : 'bg-red-50 border-red-200 text-red-950'
                }`}
              >
                {lastFeedback.quality === 'safe' ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
                ) : lastFeedback.quality === 'caution' ? (
                  <AlertTriangle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
                ) : (
                  <ShieldAlert className="w-5 h-5 text-red-700 shrink-0 mt-0.5" />
                )}
                <div className="text-sm">
                  <div className="font-bold">{lastFeedback.feedbackTitle}</div>
                  <p className="text-xs sm:text-sm mt-0.5 opacity-90 leading-relaxed">
                    {lastFeedback.feedbackBody}
                  </p>
                </div>
              </div>
            )}

            {/* Choices OR Ending */}
            <div className="p-5 sm:p-6 bg-white border-t border-slate-200">
              {currentNode.isEnding ? (
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    {currentNode.outcomeType === 'safe' ? (
                      <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0 mt-0.5" />
                    ) : currentNode.outcomeType === 'partial' ? (
                      <AlertTriangle className="w-6 h-6 text-amber-600 shrink-0 mt-0.5" />
                    ) : (
                      <ShieldAlert className="w-6 h-6 text-red-600 shrink-0 mt-0.5" />
                    )}
                    <div>
                      <h3 className="text-base font-bold text-slate-900">
                        {currentNode.outcomeTitle}
                      </h3>
                      <p className="text-sm text-slate-600 mt-1 leading-relaxed">
                        {currentNode.outcomeLesson}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                    <button
                      type="button"
                      onClick={handleRestart}
                      className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-slate-700 bg-slate-100 rounded-lg hover:bg-slate-200 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      Farklı Seçimle Tekrar Dene
                    </button>

                    {nextScenario && (
                      <button
                        type="button"
                        onClick={() => loadScenario(nextScenario)}
                        className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-teal-700 rounded-lg hover:bg-teal-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        Sonraki Senaryo: {nextScenario.title}
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              ) : (
                <div className="space-y-3">
                  <div className="text-xs font-semibold text-slate-700">
                    Sen olsaydın bu durumda ne yapardın?
                  </div>
                  <div className="space-y-2.5">
                    {currentNode.choices?.map((ch) => (
                      <button
                        key={ch.id}
                        type="button"
                        onClick={() => handleChoose(ch)}
                        className="w-full text-left px-4 py-3 text-sm font-medium text-slate-800 bg-slate-50 border border-slate-200 rounded-xl hover:bg-teal-50 hover:border-teal-400 hover:text-teal-950 transition-colors flex items-center justify-between gap-4 min-h-[48px] cursor-pointer"
                      >
                        <span>{ch.text}</span>
                        <ChevronRight className="w-4 h-4 text-slate-400 shrink-0" />
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
