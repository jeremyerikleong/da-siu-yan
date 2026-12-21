import { TRANSLATIONS, type TranslateFn } from './translations';
import type { Language } from '../types';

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
