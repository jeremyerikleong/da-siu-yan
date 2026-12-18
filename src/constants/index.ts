import type { Step } from '../types';

export const MAX_STICKS = 3;
export const INVITE_TEXT = '弟子誠心誠意，請各位神明落嚟啦';

export const TOTAL_STEPS = 8;
export const STEP_DATA: Record<Step, { number: number; label: string }> = {
    inviting: {
        number: 1,
        label: '请神'
    },
    setting: {
        number: 2,
        label: '揀小人'
    },
    hitting: {
        number: 3,
        label: '打小人'
    },
};