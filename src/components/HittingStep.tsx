import { useState, useEffect, useRef, useMemo, useCallback } from 'react';

import { VILLAIN_OPTIONS } from '../data/villainOptions';
import { WEAPON_OPTIONS } from '../data/weaponOptions';
import { useSpeech } from '../hooks/useSpeech';
import { createTranslator } from '../i18n/useTranslation';
import type { HittingStepExtendedProps } from '../types';
import { HIT_QUOTE_KEYS, TAPS_PER_CHANT } from '../constants';
import { Modal } from './Modal';

const COMPLETION_MODAL_DELAY_MS = 1500;

export function HittingStep({ session, onBack, onNext, lang = 'yue' }: HittingStepExtendedProps) {
    const [phase, setPhase] = useState<'announcing' | 'hitting' | 'completed'>('announcing');
    const [quoteIndex, setQuoteIndex] = useState(0);
    const [lineTapCount, setLineTapCount] = useState(0);
    const [hitCount, setHitCount] = useState(0);
    const [isHitting, setIsHitting] = useState(false);
    const [showCompletionModal, setShowCompletionModal] = useState(false);
    const [showBackConfirmModal, setShowBackConfirmModal] = useState(false);

    const hitTimeoutRef = useRef<number | null>(null);
    const modalTimeoutRef = useRef<number | null>(null);
    const completionSequenceRef = useRef(0);
    const hasStartedIntroRef = useRef(false);

    const t = useMemo(() => createTranslator(lang), [lang]);
    const { speak, cancel, isSpeaking } = useSpeech(lang);

    const selectedVillain = VILLAIN_OPTIONS.find((v) => v.id === session.villainType);
    const selectedWeapon = WEAPON_OPTIONS.find((w) => w.id === session.weaponType);

    const currentKey = HIT_QUOTE_KEYS[quoteIndex];
    const currentQuote = t(currentKey);
    const introText = t('M000076', { villain: session.villainName });

    const clearCompletionModalTimeout = useCallback(() => {
        if (modalTimeoutRef.current !== null) {
            window.clearTimeout(modalTimeoutRef.current);
            modalTimeoutRef.current = null;
        }
    }, []);

    const startRitualSequence = useCallback(
        (includeIntro = true) => {
            completionSequenceRef.current += 1;
            cancel();
            clearCompletionModalTimeout();
            setShowCompletionModal(false);
            setShowBackConfirmModal(false);
            setQuoteIndex(0);
            setLineTapCount(0);

            if (!includeIntro) {
                setPhase('hitting');
                speak(t('M00062'));
                return;
            }

            setPhase('announcing');
            speak(introText, {
                onEnd: () => {
                    setPhase('hitting');
                    setQuoteIndex(0);
                    setLineTapCount(0);
                    speak(t('M00062'));
                },
                onError: () => {
                    setPhase('hitting');
                    setQuoteIndex(0);
                    setLineTapCount(0);
                },
            });
        },
        [cancel, clearCompletionModalTimeout, introText, speak, t]
    );

    useEffect(() => {
        if (hasStartedIntroRef.current) return;
        hasStartedIntroRef.current = true;
        startRitualSequence(true);

        return () => {
            completionSequenceRef.current += 1;
            cancel();
            clearCompletionModalTimeout();
            if (hitTimeoutRef.current !== null) {
                window.clearTimeout(hitTimeoutRef.current);
            }
        };
    }, [cancel, clearCompletionModalTimeout, startRitualSequence]);

    function scheduleCompletionModal(token: number) {
        clearCompletionModalTimeout();
        modalTimeoutRef.current = window.setTimeout(() => {
            modalTimeoutRef.current = null;
            if (completionSequenceRef.current === token) {
                setShowCompletionModal(true);
            }
        }, COMPLETION_MODAL_DELAY_MS);
    }

    function handleHit() {
        setHitCount((prev) => prev + 1);
        setIsHitting(true);
        if (hitTimeoutRef.current !== null) {
            window.clearTimeout(hitTimeoutRef.current);
        }
        hitTimeoutRef.current = window.setTimeout(() => setIsHitting(false), 120);

        if (phase !== 'hitting') return;

        const nextLineTaps = lineTapCount + 1;

        if (nextLineTaps < TAPS_PER_CHANT) {
            setLineTapCount(nextLineTaps);
            return;
        }

        const nextIndex = quoteIndex + 1;
        if (nextIndex < HIT_QUOTE_KEYS.length) {
            setQuoteIndex(nextIndex);
            setLineTapCount(0);
            speak(t(HIT_QUOTE_KEYS[nextIndex]));
        } else {
            const completionToken = ++completionSequenceRef.current;
            let settled = false;

            const openModalOnce = () => {
                if (settled || completionSequenceRef.current !== completionToken) return;
                settled = true;
                clearCompletionModalTimeout();
                setShowCompletionModal(true);
            };

            setLineTapCount(TAPS_PER_CHANT);
            setPhase('completed');
            scheduleCompletionModal(completionToken);

            speak(t('M00086'), {
                onEnd: openModalOnce,
                onError: openModalOnce,
            });
        }
    }

    function handleHitAgain() {
        setHitCount(0);
        startRitualSequence(false);
    }

    function handleProceedNext() {
        completionSequenceRef.current += 1;
        cancel();
        clearCompletionModalTimeout();
        setShowCompletionModal(false);
        setShowBackConfirmModal(false);
        if (onNext) {
            onNext();
        } else {
            onBack();
        }
    }

    function handleBackClick() {
        if (hitCount === 0) {
            performBack();
            return;
        }
        setShowBackConfirmModal(true);
    }

    function performBack() {
        completionSequenceRef.current += 1;
        cancel();
        clearCompletionModalTimeout();
        setShowCompletionModal(false);
        setShowBackConfirmModal(false);
        onBack();
    }

    return (
        <div className="flex flex-col items-center gap-5 py-4">
            <div className="text-center">
                <p className="text-sm font-bold text-slate-600">
                    {t('M00077' /* 正在用「{weapon}」打 */, { weapon: session.weaponLabel })}
                </p>
                <h2 className="text-2xl font-black mt-0.5">
                    {session.villainName}（{session.villainLabel}）
                </h2>
                <p className="text-sm font-bold text-slate-800 mt-2 min-h-10">
                    {phase === 'announcing' ? introText : currentQuote}
                </p>
            </div>

            <button
                type="button"
                onClick={handleHit}
                disabled={phase === 'announcing'}
                className={`relative w-64 h-64 rounded-2xl border-4 border-slate-900 bg-amber-100 flex flex-col items-center justify-center gap-3 cursor-pointer shadow-[6px_6px_0px_0px_rgba(15,23,42,1)] transition-transform duration-75 disabled:opacity-80 disabled:cursor-wait ${isHitting ? 'scale-95 translate-y-1 bg-red-100' : 'hover:bg-amber-200/70'
                    }`}
            >
                <div className={`transition-transform duration-75 ${isHitting ? 'rotate-6 scale-90' : ''}`}>
                    {selectedVillain?.renderPaperDoll()}
                </div>

                <span className="text-sm font-black px-3 py-1 rounded-full bg-slate-900 text-amber-50">
                    {selectedWeapon?.icon}{' '}
                    {phase === 'announcing'
                        ? isSpeaking
                            ? t('M00078' /* 稟告神明中... */)
                            : t('M00079' /* 準備中... */)
                        : t('M00080' /* 點擊打擊（{step}/{totalSteps} · {lineTaps}/{maxLineTaps} · 總計 {totalHits} 下) */, {
                            step: quoteIndex + 1,
                            totalSteps: HIT_QUOTE_KEYS.length,
                            lineTaps: lineTapCount,
                            maxLineTaps: TAPS_PER_CHANT,
                            totalHits: hitCount,
                        })}
                </span>
            </button>

            <button
                type="button"
                onClick={handleBackClick}
                className="w-full py-2.5 px-4 rounded-xl border-2 border-slate-900 bg-white hover:bg-rose-50 hover:border-rose-900 font-bold cursor-pointer shadow-[3px_3px_0px_0px_rgba(15,23,42,1)]"
            >
                {t('M00081' /* 返回重選 */)}
            </button>

            <Modal open={showCompletionModal} labelledBy="hitting-complete-title">
                <h3 id="hitting-complete-title" className="text-xl font-black text-slate-900">
                    {t('M00082' /* 打小人完成！ */)}
                </h3>
                <p className="mt-2 text-sm font-bold text-slate-700">
                    {t('M00083' /* 已完成 14 句口訣（共 {totalHits} 下），要再打一輪還是進入下一步？ */, {
                        totalHits: hitCount,
                    })}
                </p>

                <div className="mt-5 flex flex-col gap-3">
                    <button
                        type="button"
                        onClick={handleProceedNext}
                        className="w-full py-2.5 px-4 rounded-xl border-2 border-slate-900 bg-amber-300 hover:bg-amber-400 font-black text-slate-900 cursor-pointer shadow-[3px_3px_0px_0px_rgba(15,23,42,1)]"
                    >
                        {t('M00084' /* 進入下一步 */)}
                    </button>
                    <button
                        type="button"
                        onClick={handleHitAgain}
                        className="w-full py-2.5 px-4 rounded-xl border-2 border-slate-900 bg-white hover:bg-slate-100 font-bold text-slate-900 cursor-pointer shadow-[3px_3px_0px_0px_rgba(15,23,42,1)]"
                    >
                        {t('M00085' /* 再打一次 */)}
                    </button>
                </div>
            </Modal>

            <Modal
                open={showBackConfirmModal}
                onClose={() => setShowBackConfirmModal(false)}
                closeOnBackdrop
                closeOnEscape
                labelledBy="back-confirm-title"
            >
                <h3 id="back-confirm-title" className="text-xl font-black text-slate-900">
                    {t('M00087' /* 確定要返回重選嗎？ */)}
                </h3>
                <p className="mt-2 text-sm font-bold text-slate-700">
                    {t('M00088' /* 目前打擊進度將會重置，確定要返回上一頁嗎？ */)}
                </p>

                <div className="mt-5 flex flex-col gap-3">
                    <button
                        type="button"
                        onClick={performBack}
                        className="w-full py-2.5 px-4 rounded-xl border-2 border-slate-900 bg-rose-500 hover:bg-rose-600 font-black text-white cursor-pointer shadow-[3px_3px_0px_0px_rgba(15,23,42,1)]"
                    >
                        {t('M00089' /* 確定返回 */)}
                    </button>
                    <button
                        type="button"
                        onClick={() => setShowBackConfirmModal(false)}
                        className="w-full py-2.5 px-4 rounded-xl border-2 border-slate-900 bg-white hover:bg-slate-100 font-bold text-slate-900 cursor-pointer shadow-[3px_3px_0px_0px_rgba(15,23,42,1)]"
                    >
                        {t('M00085' /* 取消 */)}
                    </button>
                </div>
            </Modal>
        </div>
    );
}