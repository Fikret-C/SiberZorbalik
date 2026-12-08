import React, { useState } from 'react';
import { Award, CheckCircle2, Lock, Printer, RotateCcw } from 'lucide-react';
import { BADGES, DETECTIVE_CASES, MessageCategory, SCENARIOS } from '../data/cyberbullyingData';
import { ScenarioProgress } from './ScenarioSimulator';

interface ProgressReportViewProps {
  scenarioProgress: Record<string, ScenarioProgress>;
  detectiveAnswers: Record<string, MessageCategory>;
  shieldCompleted: boolean;
  onResetAll: () => void;
}

export const ProgressReportView: React.FC<ProgressReportViewProps> = ({
  scenarioProgress,
  detectiveAnswers,
  shieldCompleted,
  onResetAll
}) => {
  const [studentName, setStudentName] = useState('');
  const [pledges, setPledges] = useState<Record<string, boolean>>({
    p1: true,
    p2: true,
    p3: false,
    p4: false
  });

  const safeScenariosCount = Object.values(scenarioProgress).filter((p) => p.completedSafe).length;
  const detectiveCorrectCount = DETECTIVE_CASES.filter(
    (c) => detectiveAnswers[c.id] === c.correctType
  ).length;

  const unlockedBadges: Record<string, boolean> = {
    'badge-witness':
      Boolean(scenarioProgress['sc-group-photo']?.completedSafe) ||
      Boolean(scenarioProgress['sc-fake-account']?.completedSafe),
    'badge-gamer': Boolean(scenarioProgress['sc-game-chat']?.completedSafe),
    'badge-privacy': Boolean(scenarioProgress['sc-dm-pressure']?.completedSafe),
    'badge-detective': detectiveCorrectCount >= 5,
    'badge-shield': shieldCompleted
  };

  const earnedCount = Object.values(unlockedBadges).filter(Boolean).length;

  return (
    <div className="max-w-6xl mx-auto px-6 py-8 space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-slate-200">
        <div>
          <div className="text-xs font-medium text-teal-700 mb-1">
            6. Sınıf Dijital Vatandaşlık Karnesi
          </div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
            Deneyim Karnem ve Rozetlerim
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Tamamladığın senaryolar, Mesaj Dedektifi başarı oranın ve kazandığın dijital güvenlik rozetleri.
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onResetAll}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Tüm İlerlemeyi Sıfırla
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-teal-700 rounded-lg hover:bg-teal-800 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5" />
            Karneyi Yazdır
          </button>
        </div>
      </div>

      {/* 4 Summary Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 tabular-nums">
        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <div className="text-xs text-slate-500 mb-1">Güvenli Senaryo Tamamlama</div>
          <div className="text-2xl font-bold font-mono text-slate-900">
            {safeScenariosCount} / {SCENARIOS.length}
          </div>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <div className="text-xs text-slate-500 mb-1">Mesaj Dedektifi Doğru</div>
          <div className="text-2xl font-bold font-mono text-slate-900">
            {detectiveCorrectCount} / {DETECTIVE_CASES.length}
          </div>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <div className="text-xs text-slate-500 mb-1">4 Adım Kalkan Pratiği</div>
          <div className="text-2xl font-bold text-slate-900">
            {shieldCompleted ? 'Tamamlandı' : 'Bekleniyor'}
          </div>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <div className="text-xs text-slate-500 mb-1">Kazanılan Rozetler</div>
          <div className="text-2xl font-bold font-mono text-teal-700">
            {earnedCount} / {BADGES.length}
          </div>
        </div>
      </div>

      {/* Badges Grid */}
      <div className="space-y-4">
        <h2 className="text-base font-bold text-slate-900">Dijital Vatandaşlık Rozetleri</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {BADGES.map((badge) => {
            const unlocked = unlockedBadges[badge.id];
            return (
              <div
                key={badge.id}
                className={`p-5 rounded-xl border transition-colors ${
                  unlocked
                    ? 'bg-emerald-50/60 border-emerald-200'
                    : 'bg-white border-slate-200'
                }`}
              >
                <div className="flex items-start justify-between gap-3 mb-2">
                  <div className="flex items-center gap-2">
                    <Award
                      className={`w-5 h-5 ${unlocked ? 'text-emerald-700' : 'text-slate-400'}`}
                    />
                    <h3 className="text-sm font-bold text-slate-900">{badge.title}</h3>
                  </div>
                  {unlocked ? (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 shrink-0">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      Kazanıldı
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-xs text-slate-500 shrink-0">
                      <Lock className="w-3.5 h-3.5" />
                      Kilitli
                    </span>
                  )}
                </div>
                <p className="text-xs text-slate-600 leading-relaxed mb-2">{badge.description}</p>
                <div className="text-xs text-slate-500 font-medium">{badge.requirementText}</div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Interactive Student Pledge */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-5">
        <div>
          <h2 className="text-lg font-bold text-slate-900">
            6. Sınıf Dijital Güvenlik Sözüm
          </h2>
          <p className="text-sm text-slate-600 mt-1">
            Kendi adını yazarak dijital dünyada uygulayacağın temel ilkeleri işaretle.
          </p>
        </div>

        <div className="max-w-sm">
          <label htmlFor="student-name" className="block text-xs font-medium text-slate-700 mb-1">
            Öğrenci Adı Soyadı
          </label>
          <input
            id="student-name"
            type="text"
            value={studentName}
            onChange={(e) => setStudentName(e.target.value)}
            placeholder="Örn. Zeynep Yılmaz · 6-B"
            className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-600"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {[
            { id: 'p1', text: 'Başkasının izni olmadan fotoğraf veya ses kaydı paylaşmayacağım.' },
            { id: 'p2', text: 'Bir arkadaşım zorbalığa uğradığında sessiz kalmayıp destek olacağım.' },
            { id: 'p3', text: 'Kötü bir mesaj aldığımda öfkeyle yanıt vermek yerine kanıt alıp engelleyeceğim.' },
            { id: 'p4', text: 'Beni rahatsız eden her durumu ailem veya okul rehber öğretmenimle paylaşacağım.' }
          ].map((item) => (
            <label
              key={item.id}
              className="flex items-start gap-3 p-3.5 bg-slate-50 border border-slate-200 rounded-xl cursor-pointer"
            >
              <input
                type="checkbox"
                checked={Boolean(pledges[item.id])}
                onChange={(e) =>
                  setPledges((prev) => ({ ...prev, [item.id]: e.target.checked }))
                }
                className="w-4 h-4 mt-0.5 accent-teal-700 rounded cursor-pointer"
              />
              <span className="text-xs sm:text-sm text-slate-800 leading-relaxed">
                {item.text}
              </span>
            </label>
          ))}
        </div>

        {studentName.trim() && Object.values(pledges).every(Boolean) && (
          <div className="p-4 bg-teal-50 border border-teal-200 rounded-xl text-sm text-teal-950 font-medium">
            {studentName.trim()}, dijital dünyada saygılı, empatik ve bilinçli bir 6. sınıf öğrencisi olarak Dijital Kalkan ilkelerini onayladı.
          </div>
        )}
      </div>
    </div>
  );
};
