import { useState } from 'react';

import { InvitingStep } from './components/InvitingStep';
import { SettingStep } from './components/SettingStep';
import type { Step, VillainHittingPayload } from './types';
import { STEP_DATA, TOTAL_STEPS } from './constants';

export default function App() {
  const [step, setStep] = useState<Step>('inviting');
  const [hittingSession, setHittingSession] = useState<VillainHittingPayload | null>(null);

  const currentStep = STEP_DATA[step];

  function handleStartHitting(payload: VillainHittingPayload) {
    setHittingSession(payload);
    setStep('hitting');
  }

  return (
    <div className="min-h-dvh bg-amber-50 text-slate-900 flex flex-col items-center px-4 py-4 select-none">
      <header className="w-full max-w-md flex items-center justify-between border-b-4 border-slate-900 pb-3">
        <h1 className="text-2xl font-black tracking-wider flex items-center gap-2">
          鵝頸橋線上打小人
        </h1>
      </header>

      <div className="w-full max-w-md flex flex-col items-center justify-center gap-0.5 my-3 text-slate-700 relative z-20">
        <span className="text-xs font-black">
          第 {currentStep.number}/{TOTAL_STEPS} 步
        </span>
        <span className="text-4xl font-black tracking-wider text-slate-900">
          {currentStep.label}
        </span>
      </div>

      <main className="w-full max-w-md flex flex-col my-6 gap-6">
        {step === 'inviting' && (
          <InvitingStep onComplete={() => setStep('setting')} />
        )}

        {step === 'setting' && (
          <SettingStep onSubmit={handleStartHitting} />
        )}
      </main>
    </div>
  );
}