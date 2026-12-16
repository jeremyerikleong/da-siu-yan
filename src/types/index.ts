export type WeaponType = 'slipper' | 'heel' | 'flip-flop' | 'shoe';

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