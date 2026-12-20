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