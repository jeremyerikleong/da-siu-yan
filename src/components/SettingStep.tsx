import { useState } from 'react';

import { VILLAIN_OPTIONS } from '../data/villainOptions';
import { WEAPON_OPTIONS } from '../data/weaponOptions';
import { SelectCardOption } from './SelectCardOption';
import type { SettingStepProps, VillainHittingPayload, WeaponType } from '../types';

export function SettingStep({ t, onSubmit }: SettingStepProps) {
    const [villainName, setVillainName] = useState('');
    const [selectedId, setSelectedId] = useState<string>(VILLAIN_OPTIONS[0].id);
    const [selectedWeaponId, setSelectedWeaponId] = useState<WeaponType>(WEAPON_OPTIONS[0].id);

    function handleVillainHitting() {
        const selectedVillain = VILLAIN_OPTIONS.find((villain) => villain.id === selectedId);
        const selectedWeapon = WEAPON_OPTIONS.find((weapon) => weapon.id === selectedWeaponId);
        const trimmedName = villainName.trim();

        const payload: VillainHittingPayload = {
            villainType: selectedId,
            villainLabel: selectedVillain ? t(selectedVillain.nameId) : selectedId,
            villainName: trimmedName || t('M00019' /* 小人 */),
            weaponType: selectedWeaponId,
            weaponLabel: selectedWeapon ? t(selectedWeapon.nameId) : selectedWeaponId,
        };

        console.log('开始打小人:', payload);
        onSubmit(payload);
    }

    return (
        <>
            <div>
                <div className="flex items-center justify-between">
                    <label htmlFor="villain-type" className="input-label">
                        {t('M00011') /* 揀個小人 */}
                    </label>

                    <span className="md:hidden hint-label">
                        {t('M00012') /* 左右滑動選擇 → */}
                    </span>
                </div>

                <div
                    id="villain-type"
                    role="radiogroup"
                    aria-label={t('M00011') /* 揀個小人 */}
                    className="flex gap-3 overflow-x-auto pb-3 pt-1 px-1 snap-x snap-mandatory sm:grid grid-cols-3 sm:overflow-visible sm:pb-0"
                >
                    {VILLAIN_OPTIONS.map((villain) => (
                        <SelectCardOption
                            key={villain.id}
                            label={t(villain.nameId)}
                            badge={t(villain.roleId)}
                            selected={selectedId === villain.id}
                            onSelect={() => setSelectedId(villain.id)}
                            visual={villain.renderPaperDoll()}
                            size="villain"
                        />
                    ))}
                </div>
            </div>

            <div>
                <label htmlFor="villain-name" className="input-label">
                    {t('M00013') /* 小人名字 (可選) */}
                </label>

                <div className="flex items-center justify-between gap-2 px-3 py-2 bg-amber-100 rounded my-1">
                    <input
                        id="villain-name"
                        type="text"
                        value={villainName}
                        onChange={(evt) => setVillainName(evt.target.value)}
                        className="w-full bg-transparent placeholder:text-slate-500 focus:outline-none"
                        placeholder={t('M00014') /* 輸入小人名字 */}
                    />
                    {villainName && (
                        <button
                            type="button"
                            onClick={() => setVillainName('')}
                            aria-label={t('M00015') /* 清除輸入 */}
                            className="text-slate-500 hover:text-slate-700 focus:outline-none px-1 cursor-pointer"
                        >
                            ✕
                        </button>
                    )}
                </div>

                <span className="hint-label">
                    {t('M00016') /* 只會顯示在這網頁上，一旦燒完就沒了，且不會儲存 */}
                </span>
            </div>

            <div>
                <label htmlFor="weapon-type" className="input-label">
                    {t('M00017') /* 揀件架生 */}
                </label>

                <div
                    id="weapon-type"
                    role="radiogroup"
                    aria-label={t('M00017')}
                    className="grid grid-cols-2 md:grid-cols-4 gap-3 pt-1 px-1 pb-2"
                >
                    {WEAPON_OPTIONS.map((weapon) => (
                        <SelectCardOption
                            key={weapon.id}
                            label={t(weapon.nameId)}
                            badge={t(weapon.tagId)}
                            selected={selectedWeaponId === weapon.id}
                            onSelect={() => setSelectedWeaponId(weapon.id)}
                            visual={weapon.icon}
                            size="weapon"
                        />
                    ))}
                </div>
            </div>

            <button
                type="button"
                onClick={handleVillainHitting}
                className="mt-2 w-full py-3.5 px-4 rounded-xl border-2 border-slate-900 bg-red-500 hover:bg-red-600 active:translate-y-0.5 text-white font-black text-lg tracking-wider shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] transition-transform duration-100 cursor-pointer select-none"
            >
                {t('M00018') /* 寫好*/}
            </button>
        </>
    );
}
