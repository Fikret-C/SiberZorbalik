import { useEffect, useState } from 'react';
import { LifeBuoy } from 'lucide-react';
import { MessageCategory } from './data/cyberbullyingData';
import { ScenarioProgress, ScenarioSimulator } from './components/ScenarioSimulator';
import { MessageDetective } from './components/MessageDetective';
import { ShieldPracticeLab } from './components/ShieldPracticeLab';
import { ProgressReportView } from './components/ProgressReportView';
import { HelpModal } from './components/HelpModal';

type AppTab = 'scenarios' | 'detective' | 'shield' | 'report';

const STORAGE_KEY = 'dijitalkalkan_6sinif_progress_v1';

interface SavedState {
  scenarioProgress: Record<string, ScenarioProgress>;
  detectiveAnswers: Record<string, MessageCategory>;
  shieldCompleted: boolean;
}

const DEFAULT_STATE: SavedState = {
  scenarioProgress: {},
  detectiveAnswers: {},
  shieldCompleted: false
};

export default function App() {
  const [activeTab, setActiveTab] = useState<AppTab>('scenarios');
  const [helpOpen, setHelpOpen] = useState(false);

  const [state, setState] = useState<SavedState>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? { ...DEFAULT_STATE, ...(JSON.parse(raw) as Partial<SavedState>) } : DEFAULT_STATE;
    } catch {
      return DEFAULT_STATE;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Storage unavailable
    }
  }, [state]);

  const handleCompleteScenario = (
    scenarioId: string,
    outcome: 'safe' | 'partial' | 'risky',
    safetyScore: number
  ) => {
    setState((prev) => {
      const existing = prev.scenarioProgress[scenarioId];
      return {
        ...prev,
        scenarioProgress: {
          ...prev.scenarioProgress,
          [scenarioId]: {
            completedSafe: Boolean(existing?.completedSafe) || outcome === 'safe',
            lastOutcome: outcome,
            bestSafetyScore: Math.max(existing?.bestSafetyScore ?? 0, safetyScore)
          }
        }
      };
    });
  };

  const handleSelectDetectiveAnswer = (caseId: string, category: MessageCategory) => {
    setState((prev) => ({
      ...prev,
      detectiveAnswers: {
        ...prev.detectiveAnswers,
        [caseId]: category
      }
    }));
  };

  const handleResetDetective = () => {
    setState((prev) => ({
      ...prev,
      detectiveAnswers: {}
    }));
  };

  const handleCompleteShield = () => {
    setState((prev) => ({
      ...prev,
      shieldCompleted: true
    }));
  };

  const handleResetAll = () => {
    setState(DEFAULT_STATE);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      {/* Strict 3-Zone Top Bar Contract */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-xs border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 py-3.5 flex items-center justify-between gap-8">
          <button
            type="button"
            onClick={() => setActiveTab('scenarios')}
            className="font-display text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 cursor-pointer"
          >
            DijitalKalkan
          </button>

          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600" aria-label="Ana gezinme">
            <button
              type="button"
              onClick={() => setActiveTab('scenarios')}
              className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'scenarios'
                  ? 'border-teal-700 text-slate-900'
                  : 'border-transparent hover:text-slate-900 hover:border-slate-300'
              }`}
            >
              Senaryolar
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('detective')}
              className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'detective'
                  ? 'border-teal-700 text-slate-900'
                  : 'border-transparent hover:text-slate-900 hover:border-slate-300'
              }`}
            >
              Mesaj Dedektifi
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('shield')}
              className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'shield'
                  ? 'border-teal-700 text-slate-900'
                  : 'border-transparent hover:text-slate-900 hover:border-slate-300'
              }`}
            >
              Kalkan Pratiği
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('report')}
              className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'report'
                  ? 'border-teal-700 text-slate-900'
                  : 'border-transparent hover:text-slate-900 hover:border-slate-300'
              }`}
            >
              Deneyim Karnem
            </button>
          </nav>

          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => setHelpOpen(true)}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-teal-700 rounded-lg hover:bg-teal-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <LifeBuoy className="w-3.5 h-3.5" />
              Hızlı Yardım
            </button>
          </div>
        </div>

        {/* Mobile Nav */}
        <div className="md:hidden border-t border-slate-200 px-4 py-2 flex items-center gap-4 overflow-x-auto text-xs font-medium text-slate-600">
          <button
            type="button"
            onClick={() => setActiveTab('scenarios')}
            className={`whitespace-nowrap shrink-0 py-1 ${activeTab === 'scenarios' ? 'text-teal-700 font-semibold' : ''}`}
          >
            Senaryolar
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('detective')}
            className={`whitespace-nowrap shrink-0 py-1 ${activeTab === 'detective' ? 'text-teal-700 font-semibold' : ''}`}
          >
            Mesaj Dedektifi
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('shield')}
            className={`whitespace-nowrap shrink-0 py-1 ${activeTab === 'shield' ? 'text-teal-700 font-semibold' : ''}`}
          >
            Kalkan Pratiği
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('report')}
            className={`whitespace-nowrap shrink-0 py-1 ${activeTab === 'report' ? 'text-teal-700 font-semibold' : ''}`}
          >
            Deneyim Karnem
          </button>
        </div>
      </header>

      <main className="flex-1">
        {activeTab === 'scenarios' && (
          <ScenarioSimulator
            progressMap={state.scenarioProgress}
            onCompleteScenario={handleCompleteScenario}
          />
        )}

        {activeTab === 'detective' && (
          <MessageDetective
            answers={state.detectiveAnswers}
            onSelectAnswer={handleSelectDetectiveAnswer}
            onReset={handleResetDetective}
          />
        )}

        {activeTab === 'shield' && (
          <ShieldPracticeLab
            completed={state.shieldCompleted}
            onComplete={handleCompleteShield}
          />
        )}

        {activeTab === 'report' && (
          <ProgressReportView
            scenarioProgress={state.scenarioProgress}
            detectiveAnswers={state.detectiveAnswers}
            shieldCompleted={state.shieldCompleted}
            onResetAll={handleResetAll}
          />
        )}
      </main>

      <HelpModal isOpen={helpOpen} onClose={() => setHelpOpen(false)} />
    </div>
  );
}
