import type { Step } from '../types';
import type { TranslationId } from '../i18n/translations';

export const MAX_STICKS = 3;

export const TOTAL_STEPS = 8;
export const STEP_DATA: Record<Step, { number: number; labelId: TranslationId }> = {
    inviting: {
        number: 1,
        labelId: 'M00003' /* 請神 */
    },
    setting: {
        number: 2,
        labelId: 'M00004' /* 揀小人 */
    },
    hitting: {
        number: 3,
        labelId: 'M00005' /* 打小人 */
    },
};

export const GUIDE_STEPS: ReadonlyArray<{ step: string; titleKey: TranslationId; descKey: TranslationId; }> = [
    {
        step: '01',
        titleKey: 'M00045', /* 請神 */
        descKey: 'M00046' /* 點香燭，奉請眾神明 */
    },
    {
        step: '02',
        titleKey: 'M00047', /* 稟告 */
        descKey: 'M00048' /* 喺「百解靈符」寫低事主姓名、出生日期時辰；要針對某個小人，就寫低對方資料或者用「是非精」等統稱 */
    },
    {
        step: '03',
        titleKey: 'M00049', /* 打小人 */
        descKey: 'M00050' /* 將小人紙放喺磚頭上，用舊鞋一路打一路唸口訣，由頭打到落腳，打到紙爛為止 */
    },
    {
        step: '04',
        titleKey: 'M00051', /* 祭白虎 */
        descKey: 'M00052' /* 驚蟄必做。用肥豬肉（或沾豬血）塞入黃色紙老虎個口，餵飽白虎，等佢唔再傷人 */
    },
    {
        step: '05',
        titleKey: 'M00053', /* 化解 */
        descKey: 'M00054' /* 撒芝麻、豆或米，將是非同霉運撒走 */
    },
    {
        step: '06',
        titleKey: 'M00055', /* 迎貴人 */
        descKey: 'M00056' /* 用紅色「貴人紙」祈求貴人扶持 */
    },
    {
        step: '07',
        titleKey: 'M00057', /* 進寶 */
        descKey: 'M00058' /* 將小人紙、紙老虎、貴人紙同金銀衣紙一齊化寶 */
    },
    {
        step: '08',
        titleKey: 'M00059', /* 擲筊 */
        descKey: 'M00060' /* 擲兩塊筊杯，一陰一陽（聖杯）就代表儀式圓滿；有啲師傅話擲三次都唔係聖杯要由頭再打 */
    },
];

export const CHANT_KEYS: ReadonlyArray<TranslationId> = [
    'M00062' /* 打你個小人頭，打到你有氣冇埞唞 */,
    'M00063' /* 打你個小人額，打到你一世冇發達 */,
    'M00064' /* 打你隻小人眼，打到你成日都撞板 */,
    'M00065' /* 打你隻小人耳，打到你做人冇大志 */,
    'M00066' /* 打你個小人口，打到你成日係咁嘔 */,
    'M00067' /* 打你排小人牙，打到你有飯唔識扒 */,
    'M00068' /* 打你條小人頸，打到你瞓到唔知醒 */,
    'M00069' /* 打你個小人肩，打到你跑馬係咁先 */,
    'M00070' /* 打你個小人心，打到你去見葉利欽 */,
    'M00071' /* 打你個小人肚，打到你飲水嘔白泡 */,
    'M00072' /* 打你條小人腸，打到你放屁特別響 */,
    'M00073' /* 打你條小人腰，打到你聽日發高燒 */,
    'M00074' /* 打你隻小人手，打到你有嘢唔識偷 */,
    'M00075' /* 打你隻小人腳，打到你有鞋唔識著 */,
];

export const HIT_QUOTE_KEYS = [
    'M00062' /* 打你個小人頭，打到你有氣冇埞唞 */,
    'M00063' /* 打你個小人額，打到你一世冇發達 */,
    'M00064' /* 打你隻小人眼，打到你成日都撞板 */,
    'M00065' /* 打你隻小人耳，打到你做人冇大志 */,
    'M00066' /* 打你個小人口，打到你成日係咁嘔 */,
    'M00067' /* 打你排小人牙，打到你有飯唔識扒 */,
    'M00068' /* 打你條小人頸，打到你瞓到唔知醒 */,
    'M00069' /* 打你個小人肩，打到你跑馬係咁先 */,
    'M00070' /* 打你個小人心，打到你去見葉利欽 */,
    'M00071' /* 打你個小人肚，打到你飲水嘔白泡 */,
    'M00072' /* 打你條小人腸，打到你放屁特別響 */,
    'M00073' /* 打你條小人腰，打到你聽日發高燒 */,
    'M00074' /* 打你隻小人手，打到你有嘢唔識偷 */,
    'M00075' /*打你隻小人腳，打到你有鞋唔識著 */,
] as const;

export const TAPS_PER_CHANT = 2;