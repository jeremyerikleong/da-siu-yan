import { useEffect, useRef, useState } from 'react';

import { MAX_STICKS } from '../constants';
import { LANGUAGE_OPTIONS } from '../i18n/translations';
import type { InvitingStepProps } from '../types';

export function InvitingStep({ lang, t, onComplete }: InvitingStepProps) {
    const [incenseCount, setIncenseCount] = useState(0);
    const [isInvitingDone, setIsInvitingDone] = useState(false);
    const timerRef = useRef<number | null>(null);

    useEffect(() => {
        return () => {
            if (timerRef.current !== null) {
                window.clearTimeout(timerRef.current);
            }
            if ('speechSynthesis' in window) {
                window.speechSynthesis.cancel();
            }
        };
    }, []);

    function scheduleNextStep(delayMs: number) {
        if (timerRef.current !== null) {
            window.clearTimeout(timerRef.current);
        }
        timerRef.current = window.setTimeout(() => {
            onComplete();
        }, delayMs);
    }

    function speakInviteAndProceed() {
        const inviteText = t('M00006' /* 奉請天地神明，打走小人，迎來貴人！ */);
        const speechLang =
            LANGUAGE_OPTIONS.find((option) => option.code === lang)?.speechLang ?? 'zh-HK';

        if ('speechSynthesis' in window) {
            window.speechSynthesis.cancel();
            const utterance = new SpeechSynthesisUtterance(inviteText);
            utterance.lang = speechLang;
            utterance.rate = 0.95;

            utterance.onend = () => {
                scheduleNextStep(1000);
            };
            utterance.onerror = () => {
                scheduleNextStep(1500);
            };

            window.speechSynthesis.speak(utterance);
        } else {
            scheduleNextStep(1200);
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

    return (
        <button
            type="button"
            onClick={handleAddIncense}
            disabled={isInvitingDone}
            className="fixed inset-0 z-10 flex flex-col items-center justify-center gap-6 bg-transparent px-4 py-8 cursor-pointer disabled:cursor-default select-none active:bg-amber-100/80 transition-colors"
        >
            <p className="text-center font-bold text-lg">
                {isInvitingDone
                    ? t('M00006' /* 弟子誠心誠意，請各位神明落嚟啦! */)
                    : t('M00007' /* 點擊上香，請神明降臨 ({count}/{max}) */, { count: incenseCount, max: MAX_STICKS })}
            </p>

            <div className="w-64 h-64 rounded-2xl border-4 border-slate-900 bg-amber-100 flex flex-col items-center justify-end pb-6 shadow-[6px_6px_0px_0px_rgba(15,23,42,1)] pointer-events-none">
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
                    <span className="text-amber-100 font-black tracking-widest">
                        {t('M00010') /* 香爐 */}
                    </span>
                </div>
            </div>

            <span className="hint-label">
                {isInvitingDone
                    ? t('M00008' /* 正在恭請神明... */)
                    : t('M00009' /* 再點 {remaining} 次即可開始 */, { remaining: MAX_STICKS - incenseCount })}
            </span>
        </button>
    );
}
