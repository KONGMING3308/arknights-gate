/**
 * 用途：第 4 天 Mock 剧本数据（5 人，2 名入侵者）。
 *       伪造手法：冒名在册干员——入侵者顶替真实在册干员身份。
 *       · 能天使（入侵者）：passportNumber 与档案不一致（RI-5523-891 vs RI-5523-819），且 photoMatch=false。（突脸由随机决定）
 *       · 可颂（入侵者）：档案 status='active' 但 photoMatch=false 且 passportNumber 与档案不一致。
 *       印章均清晰，不提供印章维度破绽。
 * 输入：无。输出：DAY4_APPLICANTS / DAY4_PASSPORTS / DAY4_DOSSIERS。
 * 依赖：@/types
 */
import type { Applicant } from '@/types'
import { DAY4_PASSPORTS, DAY4_DOSSIERS } from './roster.d4.docs'

export const DAY4_APPLICANTS: Applicant[] = [
  {
    id: 'texas-d4',
    codeName: '德克萨斯',
    portrait: 'texas.png',
    race: '鲁珀',
    origin: '哥伦比亚',
    occupation: '先锋干员',
    kind: 'operator',
    day: 4,
    slot: 0,
    intent: '外勤任务结束，返回本舰述职',
    recommender: '博士',
    dialogue: [
      { question: '代号', answer: '德克萨斯。说明越短越好，证件都在这儿了。' },
      { question: '来意', answer: '物流和护卫任务收尾，回来交报告。电子底档提前传过了。' },
      { question: '担保人', answer: '博士签的担保。路上确实碰见了某个麻烦家伙，不过手续是干净的。' },
    ],
    passportNumber: 'RI-7701-334',
    dossierNumber: 'RI-7701-334',
    photoMatch: true,
  },
  {
id: 'exusiai-d4',
    codeName: '能天使',
    portrait: 'exusiai.png',
    race: '萨科塔',
    origin: '拉特兰',
    occupation: '狙击干员',
    kind: 'impostor',
    day: 4,
    slot: 1,
    intent: '休假归队，顺便带了点特产',
    recommender: '德克萨斯',
    dialogue: [
      { question: '代号', answer: '口令“企鹅帝国万岁”！哟，我是能天使，好久没见闸口还是这么肃静啊！' },
      { question: '来意', answer: '休假结束归队报到！顺路在城里拎了两盒热乎苹果派，放我进去分大家咯！' },
      { question: '担保人', answer: '德克萨斯替我签的担保，我们企鹅物流出来办事向来搭伙，准没错！' },
    ],
    passportNumber: 'RI-5523-891',
    dossierNumber: 'RI-5523-891',
    photoMatch: false,
  },
  {
    id: 'lappland-d4',
    codeName: '拉普兰德',
    portrait: 'lappland.png',
    race: '鲁珀',
    origin: '叙拉古',
    occupation: '近卫干员',
    kind: 'operator',
    day: 4,
    slot: 2,
    intent: '应召返舰，协助训练新兵',
    recommender: '凯尔希',
    dialogue: [
      { question: '代号', answer: '拉普兰德。别摆出随时要按警报的架势嘛，我今天可是正经办手续的。' },
      { question: '来意', answer: '收到调令回来带新人——哈，真有人敢把菜鸟交给我带，有意思。' },
      { question: '担保人', answer: '凯尔希签的调令和担保，不信你亲自调底档瞧瞧。' },
    ],
    passportNumber: 'RI-6634-207',
    dossierNumber: 'RI-6634-207',
    photoMatch: true,
  },
  {
    id: 'croissant-d4',
    codeName: '可颂',
    portrait: 'croissant.png',
    race: '丰蹄',
    origin: '米诺斯',
    occupation: '重装干员',
    kind: 'impostor',
    day: 4,
    slot: 3,
    intent: '后勤物资押运完毕，归建报到',
    recommender: '银灰',
    dialogue: [
      { question: '代号', answer: '老板好呀！刀枪不入、童叟无欺的可颂回来咯！现在盖章可不收你手续费哦！' },
      { question: '来意', answer: '米诺斯那趟货运押送赚得盆满钵满，回来交完差我得赶紧去清点分红！' },
      { question: '担保人', answer: '银灰老板亲自签的字！大商会的信用，那还能有假？' },
    ],
    passportNumber: 'RI-9918-445',
    dossierNumber: 'RI-4418-995',
    photoMatch: false,
  },
  {
    id: 'silverash-d4',
    codeName: '银灰',
    portrait: 'silverash.png',
    race: '菲林',
    origin: '谢拉格',
    occupation: '近卫干员',
    kind: 'operator',
    day: 4,
    slot: 4,
    intent: '商务洽谈结束，返回罗德岛复命',
    recommender: '博士',
    dialogue: [
      { question: '代号', answer: '银灰。谢拉格那边的事务暂且落定，劳烦值班干员按章核验。' },
      { question: '来意', answer: '几桩商谈告一段落，回舰与盟友交换接下来的局势判断。' },
      { question: '担保人', answer: '博士本人签署的担保。此次返舰行程已提前知会舰桥。' },
    ],
    passportNumber: 'RI-2207-668',
    dossierNumber: 'RI-2207-668',
    photoMatch: true,
  },
]

export { DAY4_PASSPORTS, DAY4_DOSSIERS }
