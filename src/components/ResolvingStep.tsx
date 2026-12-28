import { useState, useEffect, useRef, useMemo, useCallback } from 'react';

import { useSpeech } from '../hooks/useSpeech';
import { createTranslator } from '../i18n/useTranslation';
import { usePreferencesStore } from '../stores/preferencesStore';
import type { ResolvingStepProps } from '../types';
import { Modal } from './Modal';

const SCATTERS_REQUIRED = 4;
const SCATTER_FLASH_MS = 180;
const SCATTER_CHANT_DELAY_MS = 300;
const MODAL_DELAY_MS = 500;
const SPEECH_FALLBACK_MS = 5000;

export function ResolvingStep({ session, lang, onBack, onComplete }: ResolvingStepProps) {
    const storeLang = usePreferencesStore((state) => state.lang);
    const isMuted = usePreferencesStore((state) => state.isMuted);
    const activeLang = lang ?? storeLang;

    const t = useMemo(() => createTranslator(activeLang), [activeLang]);
    const { speak, cancel, isSpeaking } = useSpeech(activeLang);

    const [scatterCount, setScatterCount] = useState(0);
    const [isScattering, setIsScattering] = useState(false);
    const [isLocked, setIsLocked] = useState(false);
    const [isDone, setIsDone] = useState(false);
    const [showDoneModal, setShowDoneModal] = useState(false);

    const flashTimerRef = useRef<number | null>(null);
    const lockTimerRef = useRef<number | null>(null);
    const sequenceTimerRef = useRef<number | null>(null);
    const speechSeqRef = useRef(0);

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

    useEffect(() => {
        return () => {
            speechSeqRef.current += 1;
            cancelRef.current(false);
            clearTimers();
        };
    }, [clearTimers]);

    useEffect(() => {
        if (!isMuted || !isDone || showDoneModal) return;
        if (lockTimerRef.current !== null) {
            window.clearTimeout(lockTimerRef.current);
            lockTimerRef.current = null;
        }
        setShowDoneModal(true);
    }, [isMuted, isDone, showDoneModal]);

    function handleScatter() {
        if (isLocked || isDone || scatterCount >= SCATTERS_REQUIRED) return;

        const nextCount = scatterCount + 1;
        setScatterCount(nextCount);
        setIsScattering(true);

        if (flashTimerRef.current !== null) {
            window.clearTimeout(flashTimerRef.current);
        }
        flashTimerRef.current = window.setTimeout(() => {
            flashTimerRef.current = null;
            setIsScattering(false);
        }, SCATTER_FLASH_MS);

        if (nextCount < SCATTERS_REQUIRED) {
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
            if (speechSeqRef.current !== token) return;

            let settled = false;
            const openModalOnce = () => {
                if (settled || speechSeqRef.current !== token) return;
                settled = true;
                if (lockTimerRef.current !== null) {
                    window.clearTimeout(lockTimerRef.current);
                    lockTimerRef.current = null;
                }
                sequenceTimerRef.current = window.setTimeout(() => {
                    sequenceTimerRef.current = null;
                    if (speechSeqRef.current === token) {
                        setShowDoneModal(true);
                    }
                }, MODAL_DELAY_MS);
            };

            if (isMutedRef.current) {
                openModalOnce();
                return;
            }

            lockTimerRef.current = window.setTimeout(openModalOnce, SPEECH_FALLBACK_MS);

            speakRef.current(tRef.current('M00100' /* 撒走啲是非，趕走晒啲衰運先 */), {
                rate: 0.95,
                onEnd: openModalOnce,
                onError: openModalOnce,
            });
        }, SCATTER_CHANT_DELAY_MS);
    }

    function handleFinish() {
        speechSeqRef.current += 1;
        cancelRef.current(false);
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
                    {t('M00098' /* 撒豆驅邪 */)}
                </h2>
                <p className="text-sm font-bold text-slate-800 mt-2 min-h-10">
                    {isDone
                        ? t('M00100' /* 撒走啲是非，趕走晒啲衰運先 */)
                        : t('M00099' /* 點擊撒豆或米，驅走霉運 */)}
                </p>
            </div>

            <button
                type="button"
                onClick={handleScatter}
                disabled={isLocked || isDone}
                className={`relative w-64 h-64 rounded-2xl border-4 border-slate-900 bg-amber-100 flex flex-col items-center justify-center gap-3 cursor-pointer shadow-[6px_6px_0px_0px_rgba(15,23,42,1)] transition-transform duration-100 disabled:opacity-85 disabled:cursor-wait ${isScattering ? 'scale-95 bg-amber-200' : 'hover:bg-amber-200/70'
                    }`}
            >
                <div className={`text-6xl select-none transition-transform duration-150 ${isScattering ? 'scale-110 rotate-6' : ''}`}
                    aria-hidden="true"
                >
                    {isScattering ? '✨' : '🫘'}
                </div>

                <div className="flex items-center gap-1.5 text-xs font-black text-slate-900">
                    {Array.from({ length: SCATTERS_REQUIRED }).map((_, idx) => (
                        <span
                            key={idx}
                            className={`px-2 py-1 rounded-full border-2 border-slate-900 ${idx < scatterCount ? 'bg-amber-300' : 'bg-white'
                                }`}
                        >
                            {idx % 2 === 0 ? '🫘' : '🍚'} {idx + 1}
                        </span>
                    ))}
                </div>

                <span className="text-sm font-black px-3 py-1 rounded-full bg-slate-900 text-amber-50">
                    {isSpeaking
                        ? t('M00097' /* 婆婆念着口诀... */)
                        : isDone
                            ? t('M00100' /* 撒走啲是非，趕走晒啲衰運先 */)
                            : `${scatterCount}/${SCATTERS_REQUIRED}`}
                </span>
            </button>

            {onBack && (
                <button
                    type="button"
                    onClick={() => {
                        speechSeqRef.current += 1;
                        cancelRef.current(false);
                        clearTimers();
                        onBack();
                    }}
                    className="w-full py-2.5 px-4 rounded-xl border-2 border-slate-900 bg-white hover:bg-slate-100 font-bold cursor-pointer shadow-[3px_3px_0px_0px_rgba(15,23,42,1)]"
                >
                    {t('M00081' /* 返回重選 */)}
                </button>
            )}

            <Modal open={showDoneModal} labelledBy="resolve-complete-title">
                <h3 id="resolve-complete-title" className="text-xl font-black text-slate-900">
                    {t('M00098' /* 撒豆驅邪 */)}
                </h3>
                <p className="mt-2 text-sm font-bold text-slate-700">
                    {t('M00100' /* 撒走啲是非，趕走晒啲衰運先 */)}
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