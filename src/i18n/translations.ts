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
    M00040: {
        yue: '誠心奉神，打走是非與小人，為自己招來貴人與好運.',
        zh: '诚心奉神，打走是非与小人，为自己招来贵人与好运.',
        en: 'Offer incense sincerely, sweep away gossip and bad vibes, and invite good fortune.',
    },
    M00041: {
        yue: '使用指南',
        zh: '使用指南',
        en: 'Guide',
    },
    M00042: {
        yue: '點解要打？',
        zh: '怎么玩？',
        en: 'How It Works',
    },
    M00043: {
        yue: '幾個簡單步驟，喺線上完成趣味舒壓嘅打小人儀式.',
        zh: '几个简单步骤，在线上完成趣味舒压的打小人仪式.',
        en: 'Follow a few simple steps to complete a lighthearted stress-relief ritual online.',
    },
    M00044: {
        yue: '返回首頁',
        zh: '返回首页',
        en: 'Back to Home',
    },
    M00045: {
        yue: '請神',
        zh: '请神',
        en: 'Invite Deities',
    },
    M00046: {
        yue: '點香燭，奉請眾神明.',
        zh: '点香烛，奉请众神明。',
        en: 'Light incense and candles to invite the deities.',
    },
    M00047: {
        yue: '稟告',
        zh: '禀告',
        en: 'State Petition',
    },
    M00048: {
        yue: '喺「百解靈符」寫低事主姓名、出生日期時辰；要針對某個小人，就寫低對方資料或者用「是非精」等統稱.',
        zh: '在“百解灵符”写下事主姓名、出生日期时辰；要针对某个小人，就写下对方资料或用“是非精”等统称.',
        en: 'Write your name and birth details on the talisman; add the target’s details or use terms like “Gossip” for general grievances.',
    },
    M00049: {
        yue: '打小人',
        zh: '打小人',
        en: 'Hit the Villain',
    },
    M00050: {
        yue: '將小人紙放喺磚頭上，用舊鞋一路打一路唸口訣，由頭打到落腳，打到紙爛為止.',
        zh: '将小人纸放在砖头上，用旧鞋一路打一路念口诀，从头打到脚，打到纸烂为止.',
        en: 'Place the paper effigy on a brick and strike it from head to toe with a shoe while chanting until torn.',
    },
    M00051: {
        yue: '祭白虎',
        zh: '祭白虎',
        en: 'Appease White Tiger',
    },
    M00052: {
        yue: '驚蟄必做。用肥豬肉（或沾豬血）塞入黃色紙老虎個口，餵飽白虎，等佢唔再傷人.',
        zh: '惊蛰必做。用肥猪肉（或沾猪血）塞入黄色纸老虎口中，喂饱白虎，免其再伤人.',
        en: 'Essential on Jingzhe: feed the paper White Tiger fatty pork (or pork blood) so it stops causing harm.',
    },
    M00053: {
        yue: '化解',
        zh: '化解',
        en: 'Disperse Bad Luck',
    },
    M00054: {
        yue: '撒芝麻、豆或米，將是非同霉運撒走.',
        zh: '撒芝麻、豆或米，将是非与霉运撒走.',
        en: 'Scatter sesame seeds, beans, or rice to sweep away disputes and bad luck.',
    },
    M00055: {
        yue: '迎貴人',
        zh: '迎贵人',
        en: 'Welcome Benefactors',
    },
    M00056: {
        yue: '用紅色「貴人紙」祈求貴人扶持.',
        zh: '用红色“贵人纸”祈求贵人扶持.',
        en: 'Use red benefactor paper to pray for helpful patrons and support.',
    },
    M00057: {
        yue: '進寶',
        zh: '进宝',
        en: 'Burn Offerings',
    },
    M00058: {
        yue: '將小人紙、紙老虎、貴人紙同金銀衣紙一齊化寶.',
        zh: '将小人纸、纸老虎、贵人纸与金银衣纸一并化宝.',
        en: 'Burn the villain paper, White Tiger, benefactor paper, and spirit money together.',
    },
    M00059: {
        yue: '擲筊',
        zh: '掷筊',
        en: 'Cast Moon Blocks',
    },
    M00060: {
        yue: '擲兩塊筊杯，一陰一陽（聖杯）就代表儀式圓滿；有啲師傅話擲三次都唔係聖杯要由頭再打.',
        zh: '掷两块筊杯，一阴一阳（圣杯）代表仪式圆满；部分师傅称掷三次非圣杯需从头再打.',
        en: 'Cast the blocks; one flat and one curved face (shengbei) marks completion (some masters restart after three misses).',
    },
    M00061: {
        yue: '口诀全文',
        zh: '口诀全文',
        en: 'Full Chant',
    },
    M00062: {
        yue: '打你個小人頭，打到你有氣冇埞唞',
        zh: '打你个小人头，打到你有气没处喘',
        en: 'Hit your villain head, till you can barely catch a breath',
    },
    M00063: {
        yue: '打你個小人額，打到你一世冇發達',
        zh: '打你个小人额，打到你一世没发达',
        en: 'Hit your villain brow, till fortune never finds you',
    },
    M00064: {
        yue: '打你隻小人眼，打到你成日都撞板',
        zh: '打你只小人眼，打到你成日都撞板',
        en: 'Hit your villain eyes, till you trip at every turn',
    },
    M00065: {
        yue: '打你隻小人耳，打到你做人冇大志',
        zh: '打你只小人耳，打到你做人没大志',
        en: 'Hit your villain ears, till you lose all ambition',
    },
    M00066: {
        yue: '打你個小人口，打到你成日係咁嘔',
        zh: '打你个小人口，打到你成日一直呕',
        en: 'Hit your villain mouth, till you cannot stop retching',
    },
    M00067: {
        yue: '打你排小人牙，打到你有飯唔識扒',
        zh: '打你排小人牙，打到你有饭不会扒',
        en: 'Hit your villain teeth, till you cannot eat a meal',
    },
    M00068: {
        yue: '打你條小人頸，打到你瞓到唔知醒',
        zh: '打你条小人颈，打到你睡到不知醒',
        en: 'Hit your villain neck, till you sleep past waking',
    },
    M00069: {
        yue: '打你個小人肩，打到你跑馬係咁先',
        zh: '打你个小人肩，打到你跑马先走一步',
        en: 'Hit your villain shoulders, till you fall behind in the race',
    },
    M00070: {
        yue: '打你個小人心，打到你去見葉利欽',
        zh: '打你个小人心，打到你去见叶利钦',
        en: 'Hit your villain heart, till you go meet Yeltsin',
    },
    M00071: {
        yue: '打你個小人肚，打到你飲水嘔白泡',
        zh: '打你个小人肚，打到你喝水吐白沫',
        en: 'Hit your villain belly, till water makes you foam',
    },
    M00072: {
        yue: '打你條小人腸，打到你放屁特別響',
        zh: '打你条小人肠，打到你放屁特别响',
        en: 'Hit your villain guts, till every fart rings loud',
    },
    M00073: {
        yue: '打你條小人腰，打到你聽日發高燒',
        zh: '打你条小人腰，打到你明天发高烧',
        en: 'Hit your villain waist, till you catch a high fever tomorrow',
    },
    M00074: {
        yue: '打你隻小人手，打到你有嘢唔識偷',
        zh: '打你只小人手，打到你有东西不会偷',
        en: 'Hit your villain hands, till you cannot steal a thing',
    },
    M00075: {
        yue: '打你隻小人腳，打到你有鞋唔識著',
        zh: '打你只小人脚，打到你有鞋不会穿',
        en: 'Hit your villain feet, till you cannot put on your shoes',
    },
    M000076: {
        yue: '弟子稟告眾神明：小人 {villain} 個名已經寫低咗',
        zh: '弟子禀告众神明：小人 {villain} 的名字已经写下',
        en: 'I report to the deities: the villain {villain}\'s name has been written down',
    },
    M00077: {
        yue: '正在用「{weapon}」打',
        zh: '正在用“{weapon}”打',
        en: 'Hitting with "{weapon}"',
    },
    M00078: {
        yue: '稟告神明中...',
        zh: '禀告神明中...',
        en: 'Reporting to the deities...',
    },
    M00079: {
        yue: '準備中...',
        zh: '准备中...',
        en: 'Preparing...',
    },
    M00080: {
        yue: '點擊打擊（{step}/{totalSteps} · 總計 {totalHits} 下)',
        zh: '点击打击（{step}/{totalSteps} ·  总计 {totalHits} 下)',
        en: 'Tap to hit ({step}/{totalSteps} · {totalHits} total)',
    },
    M00081: {
        yue: '返回重選',
        zh: '返回重选',
        en: 'Choose Again',
    },
    M00082: {
        yue: '打小人完成!',
        zh: '打小人完成!',
        en: 'Ritual Complete!',
    },
    M00083: {
        yue: '已完成 {totalSteps} 句口訣（共 {totalHits} 下），要再打一輪還是進入下一步？',
        zh: '已完成 {totalSteps} 句口诀（共 {totalHits} 下），要再打一轮还是进入下一步？',
        en: 'All {totalSteps} chants finished ({totalHits} hits total). Hit again or move to the next step?',
    },
    M00084: {
        yue: '進入下一步',
        zh: '进入下一步',
        en: 'Next Step',
    },
    M00085: {
        yue: '再打一次',
        zh: '再打一次',
        en: 'Hit Again',
    },
    M00086: {
        yue: '打完',
        zh: '打完',
        en: 'Done hitting',
    },
    M00087: {
        yue: '確定要返回重選嗎？',
        zh: '确定要返回重选吗？',
        en: 'Go back to selection?',
    },
    M00088: {
        yue: '目前打擊進度將會重置，確定要返回上一頁嗎？',
        zh: '当前打击进度将会重置，确定要返回上一页吗？',
        en: 'Your current hitting progress will be reset. Return to the previous step?',
    },
    M00089: {
        yue: '確定返回',
        zh: '确定返回',
        en: 'Yes, Go Back',
    },
    M00090: {
        yue: '取消',
        zh: '取消',
        en: 'Cancel',
    },
    M00091: {
        yue: '跟婆婆一起念口訣...',
        zh: '跟婆婆一起念口诀...',
        en: 'Chant along with Grandma...',
    },
    M00092: {
        yue: '嗱，小人退散，貴人扶持',
        zh: '呐，小人退散，贵人扶持',
        en: 'Petty people be gone, benefactors come to me',
    },
    M00093: {
        yue: '白虎開口，要餵飽佢',
        zh: '白虎开口，要喂饱它',
        en: 'The White Tiger opens its mouth—feed it well',
    },
    M00094: {
        yue: '餵飽白虎，唔再傷人',
        zh: '喂饱白虎，不再伤人',
        en: 'Feed the White Tiger so it harms no more',
    },
    M00095: {
        yue: '點擊餵白虎',
        zh: '点击喂白虎',
        en: 'Tap to feed the White Tiger',
    },
    M00096: {
        yue: '祭白虎',
        zh: '祭白虎',
        en: 'Offering to the White Tiger'
    },
    M00097: {
        yue: '婆婆念着口诀',
        zh: '婆婆念着口诀',
        en: 'The old lady is chanting the invocation',
    },
    M00098: {
        yue: '撒豆驅邪',
        zh: '撒豆驱邪',
        en: 'Scatter Beans & Rice',
    },
    M00099: {
        yue: '點擊撒豆或米，驅走霉運',
        zh: '点击撒豆或米，驱走霉运',
        en: 'Tap to scatter beans or rice to ward off bad luck',
    },
    M00100: {
        yue: '撒走啲是非，趕走晒啲衰運先',
        zh: '撒走这些是非，赶走所有衰运先',
        en: 'Scatter away the gossip and drive out all the bad luck',
    },
    M00101: {
        yue: '祈福求貴人',
        zh: '祈福求贵人',
        en: 'Pray for Benefactors',
    },
    M00102: {
        yue: '點擊祈求貴人相助',
        zh: '点击祈求贵人相助',
        en: 'Tap to pray for benefactors',
    },
    M00103: {
        yue: '貴人扶持，步步高升',
        zh: '贵人扶持，步步高升',
        en: 'May benefactors support you and may you rise higher step by step',
    },
    M00104: {
        yue: '化寶燒衣',
        zh: '化宝烧衣',
        en: 'Burn Paper Offerings',
    },
    M00105: {
        yue: '點擊化寶，將小人紙化為灰燼',
        zh: '点击化宝，将小人纸化为灰烬',
        en: 'Tap to burn the villain paper into ashes',
    },
    M00106: {
        yue: '功德無量',
        zh: '功德无量',
        en: 'Boundless Merit',
    },
    M00107: {
        yue: '{villain} 已化為灰燼',
        zh: '{villain} 已化为灰烬',
        en: '{villain} has turned to ashes',
    },
} as const;

export type TranslationId = keyof typeof TRANSLATIONS;

export type TranslateFn = (
    id: TranslationId,
    params?: Record<string, string | number>
) => string;
