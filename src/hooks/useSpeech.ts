import { useEffect, useRef, useState, useCallback } from 'react';

import { LANGUAGE_OPTIONS } from '../i18n/translations';
import { usePreferencesStore } from '../stores/preferencesStore';
import type { Language, SpeakOptions } from '../types';

export function useSpeech(langOverride?: Language) {
    const [isSpeaking, setIsSpeaking] = useState(false);
    const storeLang = usePreferencesStore((state) => state.lang);
    const isMuted = usePreferencesStore((state) => state.isMuted);
    const toggleStoreMute = usePreferencesStore((state) => state.toggleMute);

    const lang = langOverride ?? storeLang;
    const activeUtteranceRef = useRef<SpeechSynthesisUtterance | null>(null);
    const activeCallbacksRef = useRef<Pick<SpeakOptions, 'onEnd' | 'onError'> | null>(null);

    const isSupported =
        typeof window !== 'undefined' && 'speechSynthesis' in window;

    const cancel = useCallback(
        (notifyEnd = false) => {
            if (!isSupported) return;
            const prevUtterance = activeUtteranceRef.current;
            const prevCallbacks = activeCallbacksRef.current;

            activeUtteranceRef.current = null;
            activeCallbacksRef.current = null;

            if (prevUtterance) {
                prevUtterance.onstart = null;
                prevUtterance.onend = null;
                prevUtterance.onerror = null;
            }

            window.speechSynthesis.cancel();
            setIsSpeaking(false);

            if (notifyEnd) {
                prevCallbacks?.onEnd?.();
            }
        },
        [isSupported]
    );

    useEffect(() => {
        if (isMuted && isSupported) {
            cancel(true);
        }
    }, [cancel, isMuted, isSupported]);

    const toggleMute = useCallback(() => {
        toggleStoreMute();
    }, [toggleStoreMute]);

    const speak = useCallback(
        (text: string, options: SpeakOptions = {}) => {
            const trimmed = text?.trim() ?? '';
            if (!trimmed) {
                options.onEnd?.();
                return;
            }

            if (!isSupported) {
                options.onError?.();
                return;
            }

            if (usePreferencesStore.getState().isMuted) {
                cancel(false);
                options.onEnd?.();
                return;
            }

            cancel(false);

            const speechLang =
                LANGUAGE_OPTIONS.find((option) => option.code === lang)?.speechLang ??
                'zh-HK';
            const utterance = new SpeechSynthesisUtterance(trimmed);
            utterance.lang = speechLang;
            utterance.rate = options.rate ?? 0.95;

            activeCallbacksRef.current = {
                onEnd: options.onEnd,
                onError: options.onError,
            };

            utterance.onstart = () => setIsSpeaking(true);
            utterance.onend = () => {
                const onEnd = activeCallbacksRef.current?.onEnd;
                setIsSpeaking(false);
                activeUtteranceRef.current = null;
                activeCallbacksRef.current = null;
                onEnd?.();
            };
            utterance.onerror = () => {
                const onError = activeCallbacksRef.current?.onError;
                setIsSpeaking(false);
                activeUtteranceRef.current = null;
                activeCallbacksRef.current = null;
                onError?.();
            };

            activeUtteranceRef.current = utterance;
            window.speechSynthesis.speak(utterance);
        },
        [cancel, isSupported, lang]
    );

    useEffect(() => () => cancel(false), [cancel]);

    return { speak, cancel, isSpeaking, isMuted, toggleMute, isSupported };
}