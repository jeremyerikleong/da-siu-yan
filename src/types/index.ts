export type WeaponType = 'slipper' | 'heel' | 'flip-flop' | 'shoe';

export interface VillainOption {
    id: string;
    name: string;
    role: string;
    renderPaperDoll: () => React.ReactNode;
}