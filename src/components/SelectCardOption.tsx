import type { SelectCardProps } from '../types';

export function SelectCardOption({ label, badge, selected, onSelect, visual, size = 'villain' }: SelectCardProps) {
    const isWeapon = size === 'weapon';

    return (
        <button
            type="button"
            role="radio"
            aria-checked={selected}
            onClick={onSelect}
            className={`option-card ${isWeapon ? 'w-full p-2.5' : 'w-28 sm:w-auto p-3'
                } ${selected ? 'option-card-selected' : ''}`}
        >
            <div className={isWeapon ? 'my-1 text-3xl' : 'my-1'}>{visual}</div>

            <span
                className={`font-extrabold text-slate-900 text-sm tracking-wide ${isWeapon ? 'mt-1' : 'mt-1.5'
                    }`}
            >
                {label}
            </span>

            <span
                className={`option-badge ${isWeapon ? 'text-[10px] px-1.5 py-0.5' : 'text-[11px] px-2 py-0.5'
                    } ${selected ? 'option-badge-selected' : ''}`}
            >
                {badge}
            </span>
        </button>
    );
}
