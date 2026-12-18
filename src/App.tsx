import { useState } from 'react';

import { VILLAIN_OPTIONS } from './data/villainOptions';
import { WEAPON_OPTIONS } from './data/weaponOptions';
import { SelectCardOption } from './components/SelectCardOption';
import type { WeaponType, Step, VillainHittingPayload } from './types';
import { MAX_STICKS, INVITE_TEXT } from './constants';

export default function App() {
  const [step, setStep] = useState<Step>('inviting');
  const [incenseCount, setIncenseCount] = useState(0);
  const [isInvitingDone, setIsInvitingDone] = useState(false);

  const [hittingSession, setHittingSession] = useState<VillainHittingPayload | null>(null);
  const [villainName, setVillainName] = useState('');
  const [selectedId, setSelectedId] = useState<string>(VILLAIN_OPTIONS[0].id);
  const [selectedWeaponId, setSelectedWeaponId] = useState<WeaponType>(WEAPON_OPTIONS[0].id);

  function speakInviteAndProceed() {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(INVITE_TEXT);
      utterance.lang = 'zh-HK';
      utterance.rate = 0.95;

      utterance.onend = () => {
        setTimeout(() => setStep('setting'), 1200);
      };
      utterance.onerror = () => {
        setTimeout(() => setStep('setting'), 1200);
      };

      window.speechSynthesis.speak(utterance);
    } else {
      setTimeout(() => setStep('setting'), 1500);
    }
  }

  function handleAddIncense() {
    if (incenseCount >= MAX_STICKS) return;

    const nextCount = incenseCount + 1;
    setIncenseCount(nextCount);

    if (nextCount === MAX_STICKS) {
      setIsInvitingDone(true);
      speakInviteAndProceed();
    }
  }

  function handleVillainHitting() {
    const selectedVillain = VILLAIN_OPTIONS.find((villain) => villain.id === selectedId);
    const selectedWeapon = WEAPON_OPTIONS.find((weapon) => weapon.id === selectedWeaponId);
    const trimmedName = villainName.trim();

    const payload: VillainHittingPayload = {
      villainType: selectedId,
      villainLabel: selectedVillain?.name ?? selectedId,
      villainName: trimmedName || '小人',
      weaponType: selectedWeaponId,
      weaponLabel: selectedWeapon?.name ?? selectedWeaponId,
    };

    console.log('开始打小人:', payload);
    setHittingSession(payload);
    setStep('hitting');
  };

  return (
    <div className="min-h-dvh bg-amber-50 text-slate-900 flex flex-col items-center px-4 py-4 select-none">
      <header className="w-full max-w-md flex items-center justify-between border-b-4 border-slate-900 pb-3">
        <h1 className="text-2xl font-black tracking-wider flex items-center gap-2">
          鵝頸橋線上打小人
        </h1>
      </header>

      <main className="w-full max-w-md flex flex-col my-6 gap-6">
        {step === 'inviting' && (
          <div className="flex flex-col items-center gap-6 py-8">
            <p className="text-center font-bold text-lg">
              {isInvitingDone ? INVITE_TEXT : `點擊上香，請神明降臨 (${incenseCount}/${MAX_STICKS})`}
            </p>

            <button
              type="button"
              onClick={handleAddIncense}
              disabled={isInvitingDone}
              className="w-64 h-64 rounded-2xl border-4 border-slate-900 bg-amber-100 hover:bg-amber-200/70 active:scale-95 transition-transform flex flex-col items-center justify-end pb-6 cursor-pointer disabled:cursor-default shadow-[6px_6px_0px_0px_rgba(15,23,42,1)]"
            >
              <div className="flex items-end justify-center gap-5 h-32">
                {Array.from({ length: incenseCount }).map((_, index) => (
                  <div key={index} className="flex flex-col items-center">
                    <span className="w-2.5 h-2.5 rounded-full bg-orange-500 animate-pulse shadow-[0_0_8px_rgba(249,115,22,0.9)]" />
                    <div className="w-1.5 h-24 bg-amber-700" />
                    <div className="w-1.5 h-6 bg-red-600" />
                  </div>
                ))}
              </div>

              <div className="w-36 h-14 rounded-b-3xl rounded-t-md border-4 border-slate-900 bg-amber-600 flex items-center justify-center">
                <span className="text-amber-100 font-black tracking-widest">香爐</span>
              </div>
            </button>

            <span className="hint-label">
              {isInvitingDone ? '正在恭請神明...' : `再點 ${MAX_STICKS - incenseCount} 次即可開始`}
            </span>
          </div>
        )}

        {step === 'setting' && (
          <>
            <div>
              <div className="flex items-center justify-between">
                <label htmlFor="villain-type" className="input-label">
                  揀個小人
                </label>

                <span className="md:hidden hint-label">
                  左右滑动选择 →
                </span>
              </div>

              <div
                id="villain-type"
                role="radiogroup"
                aria-label="选个小人"
                className="flex gap-3 overflow-x-auto pb-3 pt-1 px-1 snap-x snap-mandatory sm:grid grid-cols-3 sm:overflow-visible sm:pb-0"
              >
                {VILLAIN_OPTIONS.map((villain) => (
                  <SelectCardOption
                    key={villain.id}
                    label={villain.name}
                    badge={villain.role}
                    selected={selectedId === villain.id}
                    onSelect={() => setSelectedId(villain.id)}
                    visual={villain.renderPaperDoll()}
                    size="villain"
                  />
                ))}
              </div>
            </div>

            <div>
              <label htmlFor="villain-name" className="input-label">
                小人名字 (可選)
              </label>

              <div className="flex items-center justify-between gap-2 px-3 py-2 bg-amber-100 rounded my-1">
                <input
                  id="villain-name"
                  type="text"
                  value={villainName}
                  onChange={(evt) => setVillainName(evt.target.value)}
                  className="w-full bg-transparent placeholder:text-slate-500 focus:outline-none"
                  placeholder="輸入小人名字"
                />
                {villainName && (
                  <button
                    type="button"
                    onClick={() => setVillainName('')}
                    aria-label="清除輸入"
                    className="text-slate-500 hover:text-slate-700 focus:outline-none px-1 cursor-pointer"
                  >
                    ✕
                  </button>
                )}
              </div>

              <span className="hint-label">
                只會顯示在這网页上, 一旦烧完就沒了, 且不會儲存
              </span>
            </div>

            <div>
              <label htmlFor="weapon-type" className="input-label">
                揀件架生
              </label>

              <div
                id="weapon-type"
                role="radiogroup"
                aria-label="揀件架生"
                className="grid grid-cols-2 md:grid-cols-4 gap-3 pt-1 px-1 pb-2"
              >
                {WEAPON_OPTIONS.map((weapon) => (
                  <SelectCardOption
                    key={weapon.id}
                    label={weapon.name}
                    badge={weapon.tag}
                    selected={selectedWeaponId === weapon.id}
                    onSelect={() => setSelectedWeaponId(weapon.id)}
                    visual={weapon.icon}
                    size="weapon"
                  />
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={handleVillainHitting}
              className="mt-2 w-full py-3.5 px-4 rounded-xl border-2 border-slate-900 bg-red-500 hover:bg-red-600 active:translate-y-0.5 text-white font-black text-lg tracking-wider shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] transition-transform duration-100 cursor-pointer select-none"
            >
              开始打小人
            </button>
          </>
        )}

        {step === 'hitting' && hittingSession && (
          <div className="flex flex-col items-center gap-4 p-6 rounded-xl border-2 border-slate-900 bg-amber-100">
            <p className="text-lg font-bold">
              正在用「{hittingSession.weaponLabel}」打 {hittingSession.villainName}（{hittingSession.villainLabel}）
            </p>
            <button
              type="button"
              onClick={() => setStep('setting')}
              className="py-2 px-4 rounded-lg border-2 border-slate-900 bg-white font-bold cursor-pointer"
            >
              返回重選
            </button>
          </div>
        )}
      </main>
    </div>
  );
}