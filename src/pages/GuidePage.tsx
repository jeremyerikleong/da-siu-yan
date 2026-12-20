import type { GuidePageProps } from '../types';
import { GUIDE_STEPS } from '../constants';

export function GuidePage({ t, onBack, onStart }: GuidePageProps) {
    return (
        <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-1">
                <h2 className="text-2xl font-black tracking-wider text-slate-900">
                    {t('M00042') /* 點解要打？*/}
                </h2>
                <p className="text-sm font-bold text-slate-600">
                    {t('M00043') /* 幾個簡單步驟，喺線上完成趣味舒壓嘅打小人儀式.*/}
                </p>
            </div>

            <div className="flex flex-col gap-3">
                {GUIDE_STEPS.map((item) => (
                    <div
                        key={item.step}
                        className="flex gap-4 p-4 bg-white border-4 border-slate-900 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)]"
                    >
                        <span className="text-xl font-black text-red-600 shrink-0">
                            {item.step}
                        </span>
                        <div className="flex flex-col gap-1">
                            <h3 className="text-base font-black text-slate-900">
                                {t(item.titleKey)}
                            </h3>
                            <p className="text-sm font-medium text-slate-700 leading-relaxed">
                                {t(item.descKey)}
                            </p>
                        </div>
                    </div>
                ))}
            </div>

            <div className="flex flex-col gap-3 mt-2">
                <button
                    type="button"
                    onClick={onStart}
                    className="w-full py-3.5 px-6 bg-red-600 text-amber-50 text-lg font-black tracking-widest border-4 border-slate-900 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none transition-all cursor-pointer"
                >
                    {t('M00005') /* 開始打小人 */}
                </button>

                <button
                    type="button"
                    onClick={onBack}
                    className="w-full py-3 px-6 bg-amber-100 text-slate-900 text-base font-black tracking-wider border-4 border-slate-900 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none transition-all cursor-pointer"
                >
                    {t('M00044') /* 返回首頁 */}
                </button>
            </div>
        </div>
    );
}
