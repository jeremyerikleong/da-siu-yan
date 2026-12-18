import type { Language } from '../types';

export const LANGUAGE_OPTIONS: { code: Language; label: string; speechLang: string }[] = [
    {
        code: 'yue',
        label: '粵',
        speechLang: 'zh-HK'
    },
    {
        code: 'zh',
        label: '中',
        speechLang: 'zh-CN'
    },
    {
        code: 'en',
        label: 'EN',
        speechLang: 'en-US'
    },
];

export const TRANSLATIONS = {
    M00001: {
        yue: '鵝頸橋線上打小人',
        zh: '鹅颈桥线上打小人',
        en: 'Online Da Siu Yan',
    },
    M00002: {
        yue: '第 {current}/{total} 步',
        zh: '第 {current}/{total} 步',
        en: 'Step {current}/{total}',
    },
    M00003: {
        yue: '請神',
        zh: '请神',
        en: 'Invite Deities',
    },
    M00004: {
        yue: '揀小人',
        zh: '选小人',
        en: 'Pick Villain',
    },
    M00005: {
        yue: '打小人',
        zh: '打小人',
        en: 'Hit Villain',
    },
    M00006: {
        yue: '弟子誠心誠意，請各位神明落嚟啦!',
        zh: '弟子诚心诚意，请各位神明下来吧！',
        en: 'Calling all gods—with all sincerity, please descend!',
    },
    M00007: {
        yue: '點擊上香，請神明降臨 ({count}/{max})',
        zh: '点击上香，请神明降临 ({count}/{max})',
        en: 'Tap to offer incense & invite deities ({count}/{max})',
    },
    M00008: {
        yue: '正在恭請神明...',
        zh: '正在恭请神明...',
        en: 'Inviting the deities...',
    },
    M00009: {
        yue: '再點 {remaining} 次即可開始',
        zh: '再点 {remaining} 次即可开始',
        en: 'Tap {remaining} more time(s) to begin',
    },
    M00010: {
        yue: '香爐',
        zh: '香炉',
        en: 'Incense Burner',
    },
    M00011: {
        yue: '揀個小人',
        zh: '选个小人',
        en: 'Pick a Villain',
    },
    M00012: {
        yue: '左右滑動選擇 →',
        zh: '左右滑动选择 →',
        en: 'Swipe to browse →',
    },
    M00013: {
        yue: '小人名字 (可選)',
        zh: '小人名字 (可选)',
        en: 'Villain Name (Optional)',
    },
    M00014: {
        yue: '輸入小人名字',
        zh: '输入小人名字',
        en: 'Enter villain name',
    },
    M00015: {
        yue: '清除輸入',
        zh: '清除输入',
        en: 'Clear input',
    },
    M00016: {
        yue: '只會顯示在這網頁上，一旦燒完就沒了，且不會儲存',
        zh: '只会显示在这网页上，一旦烧完就没了，且不会储存',
        en: 'Shown only on this page, gone after burning, never saved',
    },
    M00017: {
        yue: '揀件架生',
        zh: '选件武器',
        en: 'Pick a Weapon',
    },
    M00018: {
        yue: '寫好',
        zh: '写好',
        en: 'Confirm & Hit',
    },
    M00019: {
        yue: '小人',
        zh: '小人',
        en: 'Villain',
    },
    M00020: {
        yue: '是非精',
        zh: '是非精',
        en: 'Gossip'
    },
    M00021: {
        yue: '挑撥離間',
        zh: '挑拨离间',
        en: 'Stirring Drama'
    },
    M00022: {
        yue: '擦鞋精',
        zh: '擦鞋精',
        en: 'Bootlicker'
    },
    M00023: {
        yue: '阿諛奉承',
        zh: '阿谀奉承',
        en: 'Brown-Noser'
    },
    M00024: {
        yue: '八卦精',
        zh: '八卦精',
        en: 'Busybody'
    },
    M00025: {
        yue: '搬弄是非',
        zh: '搬弄是非',
        en: 'Rumormonger'
    },
    M00026: {
        yue: '衰老闆',
        zh: '衰老板',
        en: 'Bad Boss'
    },
    M00027: {
        yue: '壓榨刻薄',
        zh: '压榨刻薄',
        en: 'Toxic Boss'
    },
    M00028: {
        yue: '前度',
        zh: '前任',
        en: 'Ex'
    },
    M00029: {
        yue: '糾纏不清',
        zh: '纠缠不清',
        en: 'Clingy Ex'
    },
    M00030: {
        yue: '衰運',
        zh: '衰运',
        en: 'Bad Luck'
    },
    M00031: {
        yue: '霉運退散',
        zh: '霉运退散',
        en: 'Jinx'
    },
    M00032: {
        yue: '拖鞋',
        zh: '拖鞋',
        en: 'Slipper'
    },
    M00033: {
        yue: '經典必備',
        zh: '经典必备',
        en: 'Classic'
    },
    M00034: {
        yue: '高跟鞋',
        zh: '高跟鞋',
        en: 'High Heel'
    },
    M00035: {
        yue: '暴擊傷害',
        zh: '暴击伤害',
        en: 'Crit Hit'
    },
    M00036: {
        yue: '人字拖',
        zh: '人字拖',
        en: 'Flip-Flop'
    },
    M00037: {
        yue: '清脆響亮',
        zh: '清脆响亮',
        en: 'Crisp Slap'
    },
    M00038: {
        yue: '皮鞋',
        zh: '皮鞋',
        en: 'Dress Shoe'
    },
    M00039: {
        yue: '沉重打擊',
        zh: '沉重打击',
        en: 'Heavy Hit'
    },
} as const;

export type TranslationId = keyof typeof TRANSLATIONS;

export type TranslateFn = (
    id: TranslationId,
    params?: Record<string, string | number>
) => string;
