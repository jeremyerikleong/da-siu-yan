import { useEffect, useRef, useState, useCallback } from 'react';

import { LANGUAGE_OPTIONS } from '../i18n/translations';
import type { Language, SpeakOptions } from '../types';

const SPEECH_MUTED_STORAGE_KEY = 'da-siu-yan-speech-muted';

function readMutedStorage(): boolean {
    if (typeof window === 'undefined') return false;
    try {
        return window.localStorage.getItem(SPEECH_MUTED_STORAGE_KEY) === 'true';
    } catch (err) {
        console.warn('Failed to read speech mute state from localStorage:', err);
        return false;
    }
}

function writeMutedStorage(isMuted: boolean): void {
    if (typeof window === 'undefined') return;
    try {
        window.localStorage.setItem(SPEECH_MUTED_STORAGE_KEY, String(isMuted));
    } catch (err) {
        console.warn('Failed to write speech mute state to localStorage:', err);
    }
}

export function useSpeech(lang: Language) {
    const [isSpeaking, setIsSpeaking] = useState(false);
    const [isMuted, setIsMuted] = useState<boolean>(readMutedStorage);

    const activeUtteranceRef = useRef<SpeechSynthesisUtterance | null>(null);
    const isMutedRef = useRef<boolean>(isMuted);

    useEffect(() => {
        isMutedRef.current = isMuted;
    }, [isMuted]);

    const isSupported =
        typeof window !== 'undefined' && 'speechSynthesis' in window;

    const cancel = useCallback(() => {
        if (!isSupported) return;
        window.speechSynthesis.cancel();
        activeUtteranceRef.current = null;
        setIsSpeaking(false);
    }, [isSupported]);

    const toggleMute = useCallback(() => {
        const next = !isMutedRef.current;
        isMutedRef.current = next;
        setIsMuted(next);
        writeMutedStorage(next);

        if (next && isSupported) {
            window.speechSynthesis.cancel();
            activeUtteranceRef.current = null;
            setIsSpeaking(false);
        }
    }, [isSupported]);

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