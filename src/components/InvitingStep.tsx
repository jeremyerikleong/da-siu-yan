import { useEffect, useRef, useState, useCallback } from 'react';

import { MAX_STICKS } from '../constants';
import { useSpeech } from '../hooks/useSpeech';
import { usePreferencesStore } from '../stores/preferencesStore';
import type { InvitingStepProps } from '../types';

export function InvitingStep({ lang, t, onComplete }: InvitingStepProps) {
    const storeLang = usePreferencesStore((state) => state.lang);
    const isMuted = usePreferencesStore((state) => state.isMuted);
    const activeLang = lang ?? storeLang;

    const [incenseCount, setIncenseCount] = useState(0);
    const [isInvitingDone, setIsInvitingDone] = useState(false);
    const timerRef = useRef<number | null>(null);
    const hasScheduledRef = useRef(false);
    const { speak, isSupported } = useSpeech(activeLang);

    const scheduleNextStep = useCallback(
        (delayMs: number) => {
            if (hasScheduledRef.current) return;
            hasScheduledRef.current = true;

            if (timerRef.current !== null) {
                window.clearTimeout(timerRef.current);
            }
            timerRef.current = window.setTimeout(() => {
                timerRef.current = null;
                onComplete();
            }, delayMs);
        },
        [onComplete]
    );

    useEffect(() => {
        return () => {
            if (timerRef.current !== null) {
                window.clearTimeout(timerRef.current);
                timerRef.current = null;
            }
        };
    }, []);

    useEffect(() => {
        if (isInvitingDone && isMuted && !hasScheduledRef.current) {
            scheduleNextStep(1000);
        }
    }, [isInvitingDone, isMuted, scheduleNextStep]);

    function speakInviteAndProceed() {
        const inviteText = t('M00006' /* 弟子誠心誠意，請各位神明落嚟啦! */);

        if (isMuted || !isSupported) {
            scheduleNextStep(isSupported ? 1000 : 1200);
            return;
        }

        speak(inviteText, {
            rate: 0.95,
            onEnd: () => scheduleNextStep(1000),
            onError: () => scheduleNextStep(1500),
        });
    }

    function handleAddIncense() {
        if (incenseCount >= MAX_STICKS || isInvitingDone) return;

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
