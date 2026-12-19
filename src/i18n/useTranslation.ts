import { LANGUAGE_OPTIONS, TRANSLATIONS, type TranslateFn } from './translations';
import type { Language } from '../types';

const LANG_STORAGE_KEY = 'da-siu-yan-lang';

export function getInitialLanguage(): Language {
    try {
        const saved = localStorage.getItem(LANG_STORAGE_KEY);
        if (saved && LANGUAGE_OPTIONS.some((option) => option.code === saved)) {
            return saved as Language;
        }
    } catch (err) {
        console.warn('[i18n] Failed to retrieve language preference from localStorage:', err);
    }
    return 'yue';
}

export function saveLanguage(lang: Language): void {
    try {
        localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch (err) {
        console.warn('[i18n] Failed to save language preference to localStorage:', err);
    }
}

export function createTranslator(lang: Language): TranslateFn {
    return (id, params) => {
        const entry = TRANSLATIONS[id];

        if (!entry) {
            console.warn(`[i18n] Missing translation entry for "${String(id)}"`);
            return String(id);
        }

        let text: string = entry[lang] ?? entry.yue;

        if (params) {
            for (const [key, value] of Object.entries(params)) {
                text = text.replace(`{${key}}`, String(value));
            }
        }

        return text;
    };
}
