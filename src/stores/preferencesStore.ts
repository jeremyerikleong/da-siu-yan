import { create } from 'zustand';
import { persist } from 'zustand/middleware';

import { LANGUAGE_OPTIONS } from '../i18n/translations';
import type { PreferencesState } from '../types';

const PREFERENCES_STORAGE_KEY = 'da-siu-yan-preferences';

export const usePreferencesStore = create<PreferencesState>()(
    persist(
        (set) => ({
            lang: 'yue',
            isMuted: false,
            setLang: (lang) => {
                if (LANGUAGE_OPTIONS.some((option) => option.code === lang)) {
                    set({ lang });
                }
            },
            setMuted: (isMuted) => set({ isMuted }),
            toggleMute: () => set((state) => ({ isMuted: !state.isMuted })),
        }),
        {
            name: PREFERENCES_STORAGE_KEY,
        }
    )
);