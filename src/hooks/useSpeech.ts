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
    const isMutedRef = useRef<boolean>(isMuted);

    useEffect(() => {
        isMutedRef.current = isMuted;
    }, [isMuted]);

    const isSupported =
        typeof window !== 'undefined' && 'speechSynthesis' in window;

    const cancel = useCallback(() => {
        if (!isSupported) return;
        if (activeUtteranceRef.current) {
            activeUtteranceRef.current.onstart = null;
            activeUtteranceRef.current.onend = null;
            activeUtteranceRef.current.onerror = null;
            activeUtteranceRef.current = null;
        }
        window.speechSynthesis.cancel();
        setIsSpeaking(false);
    }, [isSupported]);

    useEffect(() => {
        if (isMuted && isSupported) {
            cancel();
        }
    }, [cancel, isMuted, isSupported]);

    const toggleMute = useCallback(() => {
        const next = !isMutedRef.current;
        isMutedRef.current = next;
        toggleStoreMute();

        if (next && isSupported) {
            cancel();
        }
    }, [cancel, isSupported, toggleStoreMute]);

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

            if (isMutedRef.current) {
                cancel();
                options.onEnd?.();
                return;
            }

            cancel();

            const speechLang =
                LANGUAGE_OPTIONS.find((option) => option.code === lang)?.speechLang ??
                'zh-HK';
            const utterance = new SpeechSynthesisUtterance(trimmed);
            utterance.lang = speechLang;
            utterance.rate = options.rate ?? 0.95;

            utterance.onstart = () => setIsSpeaking(true);
            utterance.onend = () => {
                setIsSpeaking(false);
                activeUtteranceRef.current = null;
                options.onEnd?.();
            };
            utterance.onerror = () => {
                setIsSpeaking(false);
                activeUtteranceRef.current = null;
                options.onError?.();
            };

            activeUtteranceRef.current = utterance;
            window.speechSynthesis.speak(utterance);
        },
        [cancel, isSupported, lang]
    );

    useEffect(() => cancel, [cancel]);

    return { speak, cancel, isSpeaking, isMuted, toggleMute, isSupported };
}