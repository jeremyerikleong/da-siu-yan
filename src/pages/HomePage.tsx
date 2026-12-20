import type { HomePageProps } from '../types';

export function HomePage({ t, onStart, onGuide }: HomePageProps) {
    return (
        <div className="flex flex-col items-center text-center gap-6 py-8">
            <div className="flex flex-col gap-3">
                <span className="text-6xl" aria-hidden="true">🥿</span>
                <h2 className="text-3xl font-black tracking-wider text-slate-900">
                    {t('M00001' /* 鵝頸橋線上打小人 */)}
                </h2>
                <p className="text-sm font-bold text-slate-600 max-w-xs mx-auto leading-relaxed">
                    {t('M00040' /* 誠心奉神，打走是非與小人，為自己招來貴人與好運. */)}
                </p>
            </div>

            <div className="w-full flex flex-col gap-4 mt-4">
                <button
                    type="button"
                    onClick={onStart}
                    className="w-full py-4 px-6 bg-red-600 text-amber-50 text-xl font-black tracking-widest border-4 border-slate-900 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none transition-all cursor-pointer"
                >
                    {t('M00005') /* 打小人 */}
                </button>

                <button
                    type="button"
                    onClick={onGuide}
                    className="w-full py-3.5 px-6 bg-white text-slate-900 text-lg font-black tracking-wider border-4 border-slate-900 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none transition-all cursor-pointer"
                >
                    {t('M00041') /* 使用指南 */}
                </button>
            </div>
        </div>
    );
}
