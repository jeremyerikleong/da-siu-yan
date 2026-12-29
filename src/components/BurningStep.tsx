import { useState, useEffect, useRef, useMemo, useCallback } from 'react';

import { VILLAIN_OPTIONS } from '../data/villainOptions';
import { useSpeech } from '../hooks/useSpeech';
import { createTranslator } from '../i18n/useTranslation';
import { usePreferencesStore } from '../stores/preferencesStore';
import type { BurningStepProps } from '../types';
import { Modal } from './Modal';

const BURN_FADE_MS = 1400;
const SPEECH_DELAY_MS = 350;
const MODAL_DELAY_MS = 500;
const SPEECH_FALLBACK_MS = 5000;

export function BurningStep({ session, lang, onBack, onComplete }: BurningStepProps) {
    const storeLang = usePreferencesStore((state) => state.lang);
    const isMuted = usePreferencesStore((state) => state.isMuted);
    const activeLang = lang ?? storeLang;

    const t = useMemo(() => createTranslator(activeLang), [activeLang]);
    const { speak, cancel, isSpeaking } = useSpeech(activeLang);

    const [burnState, setBurnState] = useState<'idle' | 'burning' | 'burned'>('idle');
    const [showDoneModal, setShowDoneModal] = useState(false);

    const burnTimerRef = useRef<number | null>(null);
    const speechTimerRef = useRef<number | null>(null);
    const lockTimerRef = useRef<number | null>(null);
    const modalTimerRef = useRef<number | null>(null);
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
        if (burnTimerRef.current !== null) {
            window.clearTimeout(burnTimerRef.current);
            burnTimerRef.current = null;
        }
        if (speechTimerRef.current !== null) {
            window.clearTimeout(speechTimerRef.current);
            speechTimerRef.current = null;
        }
        if (lockTimerRef.current !== null) {
            window.clearTimeout(lockTimerRef.current);
            lockTimerRef.current = null;
        }
        if (modalTimerRef.current !== null) {
            window.clearTimeout(modalTimerRef.current);
            modalTimerRef.current = null;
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
        if (!isMuted || burnState !== 'burned' || showDoneModal) return;
        if (lockTimerRef.current !== null) {
            window.clearTimeout(lockTimerRef.current);
            lockTimerRef.current = null;
        }
        setShowDoneModal(true);
    }, [isMuted, burnState, showDoneModal]);

    const selectedVillain = VILLAIN_OPTIONS.find((v) => v.id === session.villainType);
    const displayVillainName = session.villainName || t('M00019' /* 小人 */);
    const ashesText = t('M00107' /* {villain} 已化為灰燼 */, { villain: displayVillainName });
    const meritText = t('M00106' /* 功德無量 */);

    function handleBurn() {
        if (burnState !== 'idle') return;

        const token = ++speechSeqRef.current;
        clearTimers();
        setBurnState('burning');

        burnTimerRef.current = window.setTimeout(() => {
            burnTimerRef.current = null;
            if (speechSeqRef.current !== token) return;

            setBurnState('burned');

            speechTimerRef.current = window.setTimeout(() => {
                speechTimerRef.current = null;
                if (speechSeqRef.current !== token) return;

                let settled = false;
                const openModalOnce = () => {
                    if (settled || speechSeqRef.current !== token) return;
                    settled = true;
                    if (lockTimerRef.current !== null) {
                        window.clearTimeout(lockTimerRef.current);
                        lockTimerRef.current = null;
                    }
                    modalTimerRef.current = window.setTimeout(() => {
                        modalTimerRef.current = null;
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

                speakRef.current(`${meritText}。${ashesText}`, {
                    rate: 0.95,
                    onEnd: openModalOnce,
                    onError: openModalOnce,
                });
            }, SPEECH_DELAY_MS);
        }, BURN_FADE_MS);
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
                    {displayVillainName}（{session.villainLabel}）
                </p>
                <h2 className="text-2xl font-black mt-0.5">
                    {t('M00104' /* 化寶燒衣 */)}
                </h2>
                <p className="text-sm font-bold text-slate-800 mt-2 min-h-10">
                    {burnState === 'burned' ? ashesText : t('M00105' /* 點擊化寶，將小人紙化為灰燼 */)}
                </p>
            </div>

            <button
                type="button"
                onClick={handleBurn}
                disabled={burnState !== 'idle'}
                className={`relative w-64 h-64 rounded-2xl border-4 border-slate-900 flex flex-col items-center justify-center gap-3 cursor-pointer shadow-[6px_6px_0px_0px_rgba(15,23,42,1)] transition-colors duration-300 disabled:opacity-90 disabled:cursor-wait ${burnState === 'idle'
                        ? 'bg-amber-100 hover:bg-amber-200/70'
                        : 'bg-orange-100'
                    }`}
            >
                <div
                    className={`transition-all duration-[1400ms] ease-out ${burnState === 'idle'
                            ? 'opacity-100 scale-100 blur-0'
                            : 'opacity-0 scale-75 blur-sm -translate-y-4'
                        }`}
                >
                    {selectedVillain?.renderPaperDoll()}
                </div>

                {burnState !== 'idle' && (
                    <span
                        className="text-4xl select-none animate-pulse pointer-events-none"
                        aria-hidden="true"
                    >
                        🔥
                    </span>
                )}

                <span className="text-sm font-black px-3 py-1 rounded-full bg-slate-900 text-amber-50">
                    {isSpeaking
                        ? t('M00097' /* 婆婆念着口诀... */)
                        : burnState === 'burning'
                            ? '🔥'
                            : burnState === 'burned'
                                ? meritText
                                : t('M00104' /* 化寶燒衣 */)}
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

            <Modal open={showDoneModal} labelledBy="burn-complete-title">
                <h3 id="burn-complete-title" className="text-xl font-black text-slate-900">
                    {meritText}
                </h3>
                <p className="mt-2 text-sm font-bold text-slate-700">
                    {ashesText}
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