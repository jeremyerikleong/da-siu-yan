import { useState } from 'react';

import { VILLAIN_OPTIONS } from './data/villainOptions';
import { WEAPON_OPTIONS } from './data/weaponOptions';
import type { WeaponType } from './types';

export default function App() {
  const [villainName, setVillainName] = useState('');
  const [selectedId, setSelectedId] = useState<string>(VILLAIN_OPTIONS[0].id);
  const [selectedWeaponId, setSelectedWeaponId] = useState<WeaponType>(WEAPON_OPTIONS[0].id);

  return (
    <div className="min-h-screen bg-amber-50 text-slate-900 flex flex-col items-center p-4 select-none">
      <header className="w-full max-w-md flex items-center justify-between border-b-4 border-slate-900 pb-3">
        <h1 className="text-2xl font-black tracking-wider flex items-center gap-2">
          鵝頸橋線上打小人
        </h1>
      </header>

      <main className="w-full max-w-md flex flex-col my-6 gap-6">
        <div>
          <div className="flex items-center justify-between">
            <label htmlFor="villain-type" className="input-label">
              揀個小人
            </label>

            <span className="md:hidden text-xs font-medium text-slate-500">
              左右滑动选择 →
            </span>
          </div>

          <div id="villain-type"
            role="radiogroup"
            aria-label="选个小人"
            className="flex gap-3 overflow-x-auto pb-3 pt-1 px-1 snap-x snap-mandatory scroll-smooth sm:grid grid-cols-3 sm:overflow-visible sm:pb-0"
          >
            {VILLAIN_OPTIONS.map((villain) => {
              const isSelected = selectedId === villain.id;

              return (
                <button
                  key={villain.id}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  onClick={() => setSelectedId(villain.id)}
                  className={`snap-start shrink-0 w-28 sm:w-auto flex flex-col items-center p-3 rounded-xl border-2 border-slate-900 transition-all cursor-pointer select-none ${isSelected
                    ? 'bg-amber-300 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] -translate-y-0.5'
                    : 'bg-amber-50 hover:bg-amber-100 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)]'
                    }`}
                >
                  <div className="my-1">{villain.renderPaperDoll()}</div>

                  <span className="mt-1.5 font-extrabold text-slate-900 text-sm tracking-wide">
                    {villain.name}
                  </span>

                  <span
                    className={`mt-1 text-[11px] font-semibold px-2 py-0.5 rounded-full border border-slate-900 ${isSelected ? 'bg-red-500 text-white' : 'bg-white text-slate-700'
                      }`}
                  >
                    {villain.role}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <label htmlFor="villain-name" className="input-label">
            小人名字 (可選)
          </label>

          <div className="flex items-center justify-between gap-2 px-3 py-2 bg-amber-100 rounded my-1">
            <input
              id="villain-name"
              type="text"
              value={villainName}
              onChange={(evt) => setVillainName(evt.target.value)}
              className="w-full bg-transparent placeholder:text-slate-500 focus:outline-none"
              placeholder="輸入小人名字"
            />
            {villainName && (
              <button
                type="button"
                onClick={() => setVillainName("")}
                aria-label="清除輸入"
                className="text-slate-500 hover:text-slate-700 focus:outline-none px-1 cursor-pointer"
              >
                ✕
              </button>
            )}
          </div>

          <span className="text-xs text-slate-400 mt-1">
            只會顯示在這网页上, 一旦烧完就沒了, 且不會儲存
          </span>
        </div>

        <div>
          <label htmlFor="weapon-type" className="input-label">
            揀件架生
          </label>

          <div
            id="weapon-type"
            role="radiogroup"
            aria-label="揀件架生"
            className="grid grid-cols-2 md:grid-cols-4 gap-3 pt-1 px-1 pb-3 sm:pb-0"
          >
            {WEAPON_OPTIONS.map((weapon) => {
              const isSelected = selectedWeaponId === weapon.id;

              return (
                <button
                  key={weapon.id}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  onClick={() => setSelectedWeaponId(weapon.id)}
                  className={`snap-start shrink-0 w-full flex flex-col items-center p-2.5 rounded-xl border-2 border-slate-900 transition-all cursor-pointer select-none ${isSelected
                    ? 'bg-amber-300 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] -translate-y-0.5'
                    : 'bg-amber-50 hover:bg-amber-100 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)]'
                    }`}
                >
                  <div className="my-1 text-3xl">{weapon.icon}</div>

                  <span className="mt-1 font-extrabold text-slate-900 text-sm tracking-wide">
                    {weapon.name}
                  </span>

                  <span
                    className={`mt-1 text-[10px] font-semibold px-1.5 py-0.5 rounded-full border border-slate-900 ${isSelected ? 'bg-red-500 text-white' : 'bg-white text-slate-700'
                      }`}
                  >
                    {weapon.tag}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </main>
    </div>
  );
}