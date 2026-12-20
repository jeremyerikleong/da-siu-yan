import { useEffect, useRef, useState, useCallback } from 'react';

import { LANGUAGE_OPTIONS } from '../i18n/translations';
import type { Language, SpeakOptions } from '../types';

export function useSpeech(lang: Language) {
    const [isSpeaking, setIsSpeaking] = useState(false);
    const activeUtteranceRef = useRef<SpeechSynthesisUtterance | null>(null);
    const isSupported = typeof window !== 'undefined' && 'speechSynthesis' in window;

    const cancel = useCallback(() => {
        if (!isSupported) return;
        window.speechSynthesis.cancel();
        activeUtteranceRef.current = null;
        setIsSpeaking(false);
    }, [isSupported]);

    const speak = useCallback(
        (text: string, options: SpeakOptions = {}) => {
            if (!isSupported) {
                options.onError?.();
                return;
            }

            cancel();

            const speechLang =
                LANGUAGE_OPTIONS.find((option) => option.code === lang)?.speechLang ?? 'zh-HK';
            const utterance = new SpeechSynthesisUtterance(text);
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

    return { speak, cancel, isSpeaking, isSupported };
}