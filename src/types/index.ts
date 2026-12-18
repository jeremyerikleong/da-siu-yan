import type { ReactNode } from 'react';

export type WeaponType = 'slipper' | 'heel' | 'flip-flop' | 'shoe';

export type Step = 'inviting' | 'setting' | 'hitting';

export interface WeaponOption {
    id: WeaponType;
    name: string;
    tag: string;
    icon: string;
}

export interface VillainOption {
    id: string;
    name: string;
    role: string;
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
    onComplete: () => void;
}

export interface SettingStepProps {
    onSubmit: (payload: VillainHittingPayload) => void;
}