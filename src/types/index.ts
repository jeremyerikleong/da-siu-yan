import type { ReactNode } from 'react';
import type { TranslateFn, TranslationId } from '../i18n/translations';

export type WeaponType = 'slipper' | 'heel' | 'flip-flop' | 'shoe';

export type Step = 'inviting' | 'setting' | 'hitting' | 'appeasing' | 'resolving' | 'praying' | 'burning';

export type Language = 'yue' | 'zh' | 'en';

export type Page = 'home' | 'guide' | 'app';

export interface WeaponOption {
    id: WeaponType;
    nameId: TranslationId;
    tagId: TranslationId;
    icon: string;
}

export interface VillainOption {
    id: string;
    nameId: TranslationId;
    roleId: TranslationId;
    renderPaperDoll: () => React.ReactNode;
}

export interface SelectCardProps {
    label: string;
    badge: string;
    selected: boolean;
    onSelect: () => void;
    visual: ReactNode;
    size?: 'villain' | 'weapon';
}

export interface VillainHittingPayload {
    villainType: string;
    villainLabel: string;
    villainName: string;
    weaponType: WeaponType;
    weaponLabel: string;
}

export interface InvitingStepProps {
    lang: Language;
    t: TranslateFn;
    onComplete: () => void;
}

export interface SettingStepProps {
    t: TranslateFn;
    onSubmit: (payload: VillainHittingPayload) => void;
}

export interface LanguageDropdownProps {
    lang?: Language;
    onChange?: (lang: Language) => void;
}

export interface HomePageProps {
    t: TranslateFn;
    onStart: () => void;
    onGuide: () => void;
}

export interface GuidePageProps {
    t: TranslateFn;
    onBack: () => void;
    onStart: () => void;
}

export interface SpeakOptions {
    rate?: number;
    onEnd?: () => void;
    onError?: () => void;
}

export interface HittingStepProps {
    session: VillainHittingPayload;
    onBack: () => void;
}

export type HittingStepExtendedProps = HittingStepProps & {
    lang?: Language;
    onNext?: () => void;
};

export interface ModalProps {
    open: boolean;
    onClose?: () => void;
    closeOnBackdrop?: boolean;
    closeOnEscape?: boolean;
    labelledBy?: string;
    children: ReactNode;
}

export interface PreferencesState {
    lang: Language;
    isMuted: boolean;
    setLang: (lang: Language) => void;
    setMuted: (muted: boolean) => void;
    toggleMute: () => void;
}

export interface RitualStepProps {
    session: VillainHittingPayload;
    lang?: Language;
    onBack?: () => void;
    onComplete: () => void;
}

export type AppeasingStepProps = RitualStepProps;
export type ResolvingStepProps = RitualStepProps;
export type PrayingStepProps = RitualStepProps;
export type BurningStepProps = RitualStepProps;