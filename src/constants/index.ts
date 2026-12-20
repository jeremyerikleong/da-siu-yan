import type { Step } from '../types';
import type { TranslationId } from '../i18n/translations';

export const MAX_STICKS = 3;
export const INVITE_TEXT = '弟子誠心誠意，請各位神明落嚟啦';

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