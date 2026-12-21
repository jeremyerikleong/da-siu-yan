import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Globe } from 'lucide-react';
import { LANGUAGE_OPTIONS } from '../i18n/translations';
import { usePreferencesStore } from '../stores/preferencesStore';
import type { LanguageDropdownProps } from '../types';

export function LanguageDropdown({ lang, onChange }: LanguageDropdownProps) {
    const storeLang = usePreferencesStore((state) => state.lang);
    const setStoreLang = usePreferencesStore((state) => state.setLang);
    const activeLang = lang ?? storeLang;

    const [open, setOpen] = useState(false);
    const containerRef = useRef<HTMLDivElement>(null);

    const currentOption =
        LANGUAGE_OPTIONS.find((option) => option.code === activeLang) ?? LANGUAGE_OPTIONS[0];

    useEffect(() => {
        if (!open) return;

        function handlePointerDown(event: MouseEvent) {
            if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
                setOpen(false);
            }
        }

        function handleKeyDown(event: KeyboardEvent) {
            if (event.key === 'Escape') {
                setOpen(false);
            }
        }

        document.addEventListener('mousedown', handlePointerDown);
        document.addEventListener('keydown', handleKeyDown);
        return () => {
            document.removeEventListener('mousedown', handlePointerDown);
            document.removeEventListener('keydown', handleKeyDown);
        };
    }, [open]);

    return (
        <div ref={containerRef} className="relative shrink-0">
            <button
                type="button"
                aria-haspopup="listbox"
                aria-expanded={open}
                aria-label="Language switcher"
                onClick={() => setOpen((prev) => !prev)}
                className="flex items-center gap-1.5 rounded-lg border-2 border-slate-900 bg-white px-2.5 py-1 text-xs font-black text-slate-900 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] hover:bg-amber-100 active:translate-x-px active:translate-y-px active:shadow-[1px_1px_0px_0px_rgba(15,23,42,1)] transition-all cursor-pointer"
            >
                <Globe className="w-3.5 h-3.5 stroke-[2.5]" />
                <span>{currentOption.label}</span>
                <ChevronDown
                    className={`w-3.5 h-3.5 stroke-[2.5] transition-transform duration-150 ${open ? 'rotate-180' : ''
                        }`}
                />
            </button>

            {open && (
                <>
                    <div
                        aria-hidden="true"
                        onClick={(event) => {
                            event.stopPropagation();
                            setOpen(false);
                        }}
                        className="fixed inset-0 z-40 bg-transparent cursor-default"
                    />

                    <div
                        role="listbox"
                        aria-label="Select language"
                        className="absolute right-0 mt-1.5 w-32 rounded-lg border-2 border-slate-900 bg-amber-50 p-1 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] z-50"
                    >
                        {LANGUAGE_OPTIONS.map((option) => {
                            const isSelected = option.code === activeLang;
                            return (
                                <button
                                    key={option.code}
                                    type="button"
                                    role="option"
                                    aria-selected={isSelected}
                                    onClick={() => {
                                        setStoreLang(option.code);
                                        onChange?.(option.code);
                                        setOpen(false);
                                    }}
                                    className={`flex w-full items-center justify-between rounded-md px-2.5 py-1.5 text-left text-xs font-black transition-colors cursor-pointer ${isSelected
                                        ? 'bg-slate-900 text-amber-50'
                                        : 'text-slate-800 hover:bg-amber-200/80'
                                        }`}
                                >
                                    <span>{option.label}</span>
                                </button>
                            );
                        })}
                    </div>
                </>
            )}
        </div>
    );
}