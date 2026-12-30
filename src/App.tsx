import { useState, useMemo } from 'react';
import { Volume2, VolumeX } from 'lucide-react';

import { InvitingStep } from './components/InvitingStep';
import { SettingStep } from './components/SettingStep';
import { HittingStep } from './components/HittingStep';
import { AppeasingStep } from './components/AppeasingStep';
import { ResolvingStep } from './components/ResolvingStep';
import { PrayingStep } from './components/PrayingStep';
import { BurningStep } from './components/BurningStep';
import type { Step, VillainHittingPayload, Page } from './types';
import { STEP_DATA, TOTAL_STEPS } from './constants';
import { createTranslator } from './i18n/useTranslation';
import { usePreferencesStore } from './stores/preferencesStore';
import { LanguageDropdown } from './components/LanguageDropdown';
import { HomePage } from './pages/HomePage';
import { GuidePage } from './pages/GuidePage';
import { useSpeech } from './hooks/useSpeech';

export default function App() {
  const [page, setPage] = useState<Page>('home');
  const [step, setStep] = useState<Step>('inviting');
  const [hittingSession, setHittingSession] = useState<VillainHittingPayload | null>(null);

  const lang = usePreferencesStore((state) => state.lang);
  const setLang = usePreferencesStore((state) => state.setLang);

  const currentStep = STEP_DATA[step];
  const t = useMemo(() => createTranslator(lang), [lang]);
  const { isMuted, toggleMute, isSupported } = useSpeech(lang);

  function handleStartApp() {
    setStep('inviting');
    setPage('app');
  }

  function handleStartHitting(payload: VillainHittingPayload) {
    setHittingSession(payload);
    setStep('hitting');
  }

  function handleAppeasingComplete() {
    setHittingSession(null);
    setStep('inviting');
    setPage('home');
  }

  return (
    <div className="min-h-dvh bg-amber-50 text-slate-900 flex flex-col items-center px-4 py-4 select-none">
      <header className="w-full max-w-md flex items-center justify-between gap-2 border-b-4 border-slate-900 pb-3 relative z-30">
        <button
          type="button"
          onClick={() => setPage('home')}
          className="text-xl sm:text-2xl font-black tracking-wider flex items-center gap-2 truncate cursor-pointer hover:opacity-80"
        >
          {t('M00001') /* 鵝頸橋線上打小人 */}
        </button>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={toggleMute}
            disabled={!isSupported}
            aria-label={isMuted ? 'Unmute audio' : 'Mute audio'}
            aria-pressed={isMuted}
            title={isMuted ? 'Unmute audio' : 'Mute audio'}
            className="inline-flex items-center justify-center h-10 w-10  disabled:opacity-50 cursor-pointer"
          >
            {isMuted ? (
              <VolumeX className="h-5 w-5" />
            ) : (
              <Volume2 className="h-5 w-5" />
            )}
          </button>

          <LanguageDropdown lang={lang} onChange={setLang} />
        </div>
      </header>

      {page === 'app' && (
        <div className="w-full max-w-md flex flex-col items-center justify-center gap-0.5 my-3 text-slate-700 relative z-20">
          <span className="text-xs font-black">
            {t('M00002' /* 第 {current}/{total} 步 */, { current: currentStep.number, total: TOTAL_STEPS })}
          </span>
          <span className="text-4xl font-black tracking-wider text-slate-900">
            {t(currentStep.labelId)}
          </span>
        </div>
      )}

      <main className="w-full max-w-md flex flex-col my-6 gap-6">
        {page === 'home' && (
          <HomePage
            t={t}
            onStart={handleStartApp}
            onGuide={() => setPage('guide')}
          />
        )}

        {page === 'guide' && (
          <GuidePage
            t={t}
            onBack={() => setPage('home')}
            onStart={handleStartApp}
          />
        )}

        {page === 'app' && (
          <>
            {step === 'inviting' && (
              <InvitingStep
                lang={lang}
                t={t}
                onComplete={() => setStep('setting')}
              />
            )}

            {step === 'setting' && (
              <SettingStep
                t={t}
                onSubmit={handleStartHitting}
              />
            )}

            {step === 'hitting' && hittingSession && (
              <HittingStep
                lang={lang}
                session={hittingSession}
                onBack={() => setStep('setting')}
                onNext={() => setStep('appeasing')}
              />
            )}

            {step === 'appeasing' && hittingSession && (
              <AppeasingStep
                lang={lang}
                session={hittingSession}
                onBack={() => setStep('hitting')}
                onComplete={() => setStep('resolving')}
              />
            )}

            {step === 'resolving' && hittingSession && (
              <ResolvingStep
                lang={lang}
                session={hittingSession}
                onBack={() => setStep('appeasing')}
                onComplete={() => setStep('praying')}
              />
            )}

            {step === 'praying' && hittingSession && (
              <PrayingStep
                lang={lang}
                session={hittingSession}
                onBack={() => setStep('resolving')}
                onComplete={() => setStep('burning')}
              />
            )}

            {step === 'burning' && hittingSession && (
              <BurningStep
                lang={lang}
                session={hittingSession}
                onBack={() => setStep('praying')}
                onComplete={handleAppeasingComplete}
              />
            )}
          </>
        )}
      </main>
    </div>
  );
}