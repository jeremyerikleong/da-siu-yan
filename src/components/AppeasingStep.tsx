import { useState, useEffect, useRef, useMemo, useCallback } from 'react';

import { useSpeech } from '../hooks/useSpeech';
import { createTranslator } from '../i18n/useTranslation';
import { usePreferencesStore } from '../stores/preferencesStore';
import type { AppeasingStepProps } from '../types';
import { Modal } from './Modal';

const FEEDINGS_REQUIRED = 3;
const FEED_FLASH_MS = 180;
const CHANT_GAP_MS = 500;
const SPEECH_FALLBACK_MS = 5000;

export function AppeasingStep({ session, lang, onBack, onComplete }: AppeasingStepProps) {
    const storeLang = usePreferencesStore((state) => state.lang);
    const activeLang = lang ?? storeLang;

    const t = useMemo(() => createTranslator(activeLang), [activeLang]);
    const { speak, cancel, isSpeaking, isMuted } = useSpeech(activeLang);

    const [feedCount, setFeedCount] = useState(0);
    const [isFeeding, setIsFeeding] = useState(false);
    const [isLocked, setIsLocked] = useState(true);
    const [isDone, setIsDone] = useState(false);
    const [activePromptKey, setActivePromptKey] = useState<'M00092' | 'M00093' | 'M00094'>('M00092');
    const [showDoneModal, setShowDoneModal] = useState(false);

    const flashTimerRef = useRef<number | null>(null);
    const lockTimerRef = useRef<number | null>(null);
    const sequenceTimerRef = useRef<number | null>(null);
    const speechSeqRef = useRef(0);
    const hasInitializedRef = useRef(false);

    const tRef = useRef(t);
    const speakRef = useRef(speak);
    const cancelRef = useRef(cancel);
    const isMutedRef = useRef(isMuted);

    useEffect(() => {
        tRef.current = t;
    }, [t]);

    useEffect(() => {
        speakRef.current = speak;
        cancelRef.current = cancel;
    }, [speak, cancel]);

    useEffect(() => {
        isMutedRef.current = isMuted;
    }, [isMuted]);

    const clearTimers = useCallback(() => {
        if (flashTimerRef.current !== null) {
            window.clearTimeout(flashTimerRef.current);
            flashTimerRef.current = null;
        }
        if (lockTimerRef.current !== null) {
            window.clearTimeout(lockTimerRef.current);
            lockTimerRef.current = null;
        }
        if (sequenceTimerRef.current !== null) {
            window.clearTimeout(sequenceTimerRef.current);
            sequenceTimerRef.current = null;
        }
    }, []);

    const speakLine = useCallback(
        (
            messageKey: 'M00092' | 'M00093' | 'M00094',
            token: number,
            onFinished?: () => void
        ) => {
            if (speechSeqRef.current !== token) return;

            if (lockTimerRef.current !== null) {
                window.clearTimeout(lockTimerRef.current);
                lockTimerRef.current = null;
            }

            setActivePromptKey(messageKey);
            setIsLocked(true);

            let settled = false;
            const finishOnce = () => {
                if (settled || speechSeqRef.current !== token) return;
                settled = true;
                if (lockTimerRef.current !== null) {
                    window.clearTimeout(lockTimerRef.current);
                    lockTimerRef.current = null;
                }
                onFinished?.();
            };

            if (isMutedRef.current) {
                finishOnce();
                return;
            }

            lockTimerRef.current = window.setTimeout(finishOnce, SPEECH_FALLBACK_MS);

            speakRef.current(tRef.current(messageKey), {
                rate: 0.95,
                onEnd: finishOnce,
                onError: finishOnce,
            });
        },
        []
    );

    useEffect(() => {
        if (hasInitializedRef.current) return;
        hasInitializedRef.current = true;

        const token = ++speechSeqRef.current;

        speakLine('M00092', token, () => {
            sequenceTimerRef.current = window.setTimeout(() => {
                sequenceTimerRef.current = null;
                speakLine('M00093', token, () => {
                    if (speechSeqRef.current === token) {
                        setIsLocked(false);
                    }
                });
            }, CHANT_GAP_MS);
        });

        return () => {
            hasInitializedRef.current = false;
            speechSeqRef.current += 1;
            cancelRef.current();
            clearTimers();
        };
    }, [clearTimers, speakLine]);

    function handleFeedTiger() {
        if (isLocked || isDone || feedCount >= FEEDINGS_REQUIRED) return;

        const nextCount = feedCount + 1;
        setFeedCount(nextCount);
        setIsFeeding(true);

        if (flashTimerRef.current !== null) {
            window.clearTimeout(flashTimerRef.current);
        }
        flashTimerRef.current = window.setTimeout(() => {
            flashTimerRef.current = null;
            setIsFeeding(false);
        }, FEED_FLASH_MS);

        if (nextCount < FEEDINGS_REQUIRED) {
            return;
        }

        const token = ++speechSeqRef.current;
        setIsDone(true);
        setIsLocked(true);

        if (sequenceTimerRef.current !== null) {
            window.clearTimeout(sequenceTimerRef.current);
        }

        sequenceTimerRef.current = window.setTimeout(() => {
            sequenceTimerRef.current = null;
            speakLine('M00094', token, () => {
                sequenceTimerRef.current = window.setTimeout(() => {
                    sequenceTimerRef.current = null;
                    if (speechSeqRef.current === token) {
                        setShowDoneModal(true);
                    }
                }, CHANT_GAP_MS);
            });
        }, CHANT_GAP_MS);
    }

    function handleFinish() {
        speechSeqRef.current += 1;
        cancelRef.current();
        clearTimers();
        setShowDoneModal(false);
        onComplete();
    }

    return (
        <div className="flex flex-col items-center gap-5 py-4">
            <div className="text-center">
                <p className="text-sm font-bold text-slate-600">
                    {session.villainName || t('M00019' /* 小人 */)}
                </p>
                <h2 className="text-2xl font-black mt-0.5">
                    {t('M00093' /* 白虎開口，要餵飽佢 */)}
                </h2>
                <p className="text-sm font-bold text-slate-800 mt-2 min-h-10">
                    {t(activePromptKey)}
                </p>
            </div>

            <button
                type="button"
                onClick={handleFeedTiger}
                disabled={isLocked || isDone}
                className={`relative w-64 h-64 rounded-2xl border-4 border-slate-900 bg-amber-100 flex flex-col items-center justify-center gap-3 cursor-pointer shadow-[6px_6px_0px_0px_rgba(15,23,42,1)] transition-transform duration-100 disabled:opacity-85 disabled:cursor-wait ${isFeeding ? 'scale-95 bg-amber-200' : 'hover:bg-amber-200/70'
                    }`}
            >
                <div
                    className={`text-6xl select-none transition-transform duration-150 ${isFeeding ? 'scale-110 -rotate-3' : ''
                        }`}
                    aria-hidden="true"
                >
                    🐯
                </div>

                <div className="flex items-center gap-2 text-xs font-black text-slate-900">
                    {Array.from({ length: FEEDINGS_REQUIRED }).map((_, idx) => (
                        <span
                            key={idx}
                            className={`px-2.5 py-1 rounded-full border-2 border-slate-900 ${idx < feedCount ? 'bg-amber-300' : 'bg-white'
                                }`}
                        >
                            🥓 {idx + 1}
                        </span>
                    ))}
                </div>

                <span className="text-sm font-black px-3 py-1 rounded-full bg-slate-900 text-amber-50">
                    {isSpeaking
                        ? t('M00097' /* 婆婆念着口诀... */)
                        : isDone
                            ? t('M00094' /* 餵飽白虎，唔再傷人 */)
                            : `${feedCount}/${FEEDINGS_REQUIRED}`}
                </span>
            </button>

            {onBack && (
                <button
                    type="button"
                    onClick={() => {
                        speechSeqRef.current += 1;
                        cancelRef.current();
                        clearTimers();
                        onBack();
                    }}
                    className="w-full py-2.5 px-4 rounded-xl border-2 border-slate-900 bg-white hover:bg-slate-100 font-bold cursor-pointer shadow-[3px_3px_0px_0px_rgba(15,23,42,1)]"
                >
                    {t('M00081' /* 返回重選 */)}
                </button>
            )}

            <Modal open={showDoneModal} labelledBy="appease-complete-title">
                <h3 id="appease-complete-title" className="text-xl font-black text-slate-900">
                    {t('M00094' /* 餵飽白虎，唔再傷人 */)}
                </h3>
                <p className="mt-2 text-sm font-bold text-slate-700">
                    {t('M00092' /* 嗱，小人退散，貴人扶持 */)}
                </p>
                <button
                    type="button"
                    onClick={handleFinish}
                    className="mt-5 w-full py-2.5 px-4 rounded-xl border-2 border-slate-900 bg-amber-300 hover:bg-amber-400 font-black text-slate-900 cursor-pointer shadow-[3px_3px_0px_0px_rgba(15,23,42,1)]"
                >
                    {t('M00084' /* 進入下一步 */)}
                </button>
            </Modal>
        </div>
    );
}