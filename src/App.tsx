import { useState } from 'react';

import { InvitingStep } from './components/InvitingStep';
import { SettingStep } from './components/SettingStep';
import type { Step, Language, VillainHittingPayload } from './types';
import { STEP_DATA, TOTAL_STEPS } from './constants';
import { LANGUAGE_OPTIONS } from './i18n/translations';
import { createTranslator } from './i18n/useTranslation';

export default function App() {
  const [step, setStep] = useState<Step>('inviting');
  const [lang, setLang] = useState<Language>('yue');
  const [hittingSession, setHittingSession] = useState<VillainHittingPayload | null>(null);

  const currentStep = STEP_DATA[step];
  const t = createTranslator(lang);

  function handleStartHitting(payload: VillainHittingPayload) {
    setHittingSession(payload);
    setStep('hitting');
  }

  return (
    <div className="min-h-dvh bg-amber-50 text-slate-900 flex flex-col items-center px-4 py-4 select-none">
      <header className="w-full max-w-md flex items-center justify-between gap-2 border-b-4 border-slate-900 pb-3 relative z-20">
        <h1 className="text-xl sm:text-2xl font-black tracking-wider flex items-center gap-2 truncate">
          {t('M00001') /* 鵝頸橋線上打小人' */}
        </h1>

        <div
          role="group"
          aria-label="Language switcher"
          className="flex shrink-0 rounded-lg border-2 border-slate-900 bg-white overflow-hidden shadow-[2px_2px_0px_0px_rgba(15,23,42,1)]"
        >
          {LANGUAGE_OPTIONS.map((option) => {
            const isActive = lang === option.code;
            return (
              <button
                key={option.code}
                type="button"
                onClick={() => setLang(option.code)}
                className={`px-2 py-1 text-xs font-black cursor-pointer transition-colors ${isActive
                  ? 'bg-slate-900 text-amber-50'
                  : 'bg-white text-slate-700 hover:bg-amber-100'
                  }`}
              >
                {option.label}
              </button>
            );
          })}
        </div>
      </header>

      <div className="w-full max-w-md flex flex-col items-center justify-center gap-0.5 my-3 text-slate-700 relative z-20">
        <span className="text-xs font-black">
          {t('M00002' /* 第 {current}/{total} 步 */, { current: currentStep.number, total: TOTAL_STEPS })}
        </span>
        <span className="text-4xl font-black tracking-wider text-slate-900">
          {t(currentStep.labelId)}
        </span>
      </div>

      <main className="w-full max-w-md flex flex-col my-6 gap-6">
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
      </main>
    </div>
  );
}