/**
 * 用途：第 2 天候选池 —— 申请人（10 人：8 正常 + 2 入侵者）。
 *       破绽阶梯：编号不符。
 *       种族 / 出身 / 职业均来自 prts.wiki 官方数据。
 * 输入：无。输出：DAY2_POOL_APPLICANTS。
 * 依赖：@/types
 */
import type { Applicant } from '@/types'

export const DAY2_POOL_APPLICANTS: Applicant[] = [
  {
    id: 'gummy-d2p', codeName: '古米', portrait: 'gummy.png',
    race: '乌萨斯', origin: '乌萨斯', occupation: '重装干员',
    kind: 'operator', day: 2, slot: 0,
    intent: '返舰报到', recommender: '博士',
    dialogue: [
      { question: '代号', answer: '古米！您辛苦啦，包里还揣着新烤的饼干，办完手续分您两块？' }, { question: '来意', answer: '换岗返舰啦，平底锅我都洗得锃亮，手续应该都齐了吧？' },
      { question: '担保人', answer: '博士签的字！昨晚连线时他还念叨着要喝罗宋汤呢。' },
    ],
    passportNumber: 'RI-2001-600', dossierNumber: 'RI-2001-100', photoMatch: true,
  },
  {
    id: 'sora-d2p', codeName: '空', portrait: 'sora.png',
    race: '因经纪公司要求不公开', origin: '因经纪公司要求不公开', occupation: '辅助干员',
    kind: 'operator', day: 2, slot: 1,
    intent: '返舰述职', recommender: '杜宾',
    dialogue: [
      { question: '代号', answer: '是空哦~咳，现在没在舞台上，按普通干员手续办就好啦。' }, { question: '来意', answer: '外勤巡演兼联络跑了一个月，终于回舰交差了，嗓子都哑了。' },
      { question: '担保人', answer: '杜宾教官签的推荐表，折在通行证里头呢。' },
    ],
    passportNumber: 'RI-2002-607', dossierNumber: 'RI-2002-107', photoMatch: true,
  },
  {
    id: 'istina-d2p', codeName: '真理', portrait: 'istina.png',
    race: '乌萨斯', origin: '乌萨斯', occupation: '辅助干员',
    kind: 'operator', day: 2, slot: 2,
    intent: '返舰交接', recommender: '闪灵',
    dialogue: [
      { question: '代号', answer: '真理。您不用放慢语速，按常规核验流程来就可以。' }, { question: '来意', answer: '外勤归队，回来补领一批基础装备，顺便还两本借阅到期的书。' },
      { question: '担保人', answer: '闪灵签的担保。本部公函的原件就在这儿，需要的话可留副本。' },
    ],
    passportNumber: 'RI-2003-114', dossierNumber: 'RI-2003-114', photoMatch: true,
  },
  {
    id: 'zima-d2p', codeName: '凛冬', portrait: 'zima.png',
    race: '乌萨斯', origin: '乌萨斯', occupation: '先锋干员',
    kind: 'impostor', day: 2, slot: 3,
    intent: '归队报到', recommender: '银灰',
    dialogue: [
      { question: '代号', answer: '凛冬，乌萨斯学生自治团的。看清了就盖章，别磨磨蹭蹭。' }, { question: '来意', answer: '在外头连轴转了两个月，回来歇口气，这破门禁比切城还啰嗦。' },
      { question: '担保人', answer: '银灰那边签的字。大人物都点头了，你还盘问个没完？' },
    ],
    passportNumber: 'RI-2004-121', dossierNumber: 'RI-2004-903', photoMatch: true,
  },
  {
    id: 'indra-d2p', codeName: '因陀罗', portrait: 'indra.png',
    race: '菲林', origin: '不明', occupation: '近卫干员',
    kind: 'operator', day: 2, slot: 4,
    intent: '返舰休整', recommender: '嘉维尔',
    dialogue: [
      { question: '代号', answer: '老子是因陀罗！别拿那种眼神打量，证件全在台面上了。' }, { question: '来意', answer: '外头那趟活干完了，赶紧放行，我拳头都痒了，得去训练室沙袋那儿泄泄火。' },
      { question: '担保人', answer: '嘉维尔作的保！那丫头手劲倒是不赖，跟她打交道痛快。' },
    ],
    passportNumber: 'RI-2005-128', dossierNumber: 'RI-2005-128', photoMatch: true,
  },
  {
    id: 'mousse-d2p', codeName: '慕斯', portrait: 'mousse.png',
    race: '菲林', origin: '维多利亚', occupation: '近卫干员',
    kind: 'operator', day: 2, slot: 5,
    intent: '返舰报到', recommender: '芙蓉',
    dialogue: [
      { question: '代号', answer: '那个……我叫慕斯。请、请别一直盯着我的手看……' }, { question: '来意', answer: '外勤调岗结束了，回来报到，顺道带了点维多利亚的茶点给小猫们。' },
      { question: '担保人', answer: '芙蓉签的担保。她一直很照顾我，您一查便知。' },
    ],
    passportNumber: 'RI-2006-135', dossierNumber: 'RI-2006-135', photoMatch: true,
  },
  {
    id: 'beehunter-d2p', codeName: '猎蜂', portrait: 'beehunter.png',
    race: '乌萨斯', origin: '乌萨斯', occupation: '近卫干员',
    kind: 'operator', day: 2, slot: 6,
    intent: '返舰述职', recommender: '临光',
    dialogue: [
      { question: '代号', answer: '哟，审查官！地下拳手猎蜂，文件都在你眼皮底下了。' }, { question: '来意', answer: '交接外勤任务赶着去吃午饭呢，麻烦手脚利索点！' },
      { question: '担保人', answer: '临光替我做的保。人家正经骑士签的字，放心查！' },
    ],
    passportNumber: 'RI-2007-142', dossierNumber: 'RI-2007-142', photoMatch: true,
  },
  {
    id: 'executor-d2p', codeName: '送葬人', portrait: 'executor.png',
    race: '萨科塔', origin: '拉特兰', occupation: '狙击干员',
    kind: 'impostor', day: 2, slot: 7,
    intent: '归队报到', recommender: '塞雷娅',
    dialogue: [
      { question: '代号', answer: '拉特兰公民，代号送葬人。证件与条约编号均已备齐，请核验。' }, { question: '来意', answer: '外派清理协议履行完毕，依规程返回罗德岛等待下一项指派。' },
      { question: '担保人', answer: '阿米娅。本次返舰许可由她直接签署，记录应在你们的终端里。' },
    ],
    passportNumber: 'RI-2008-907', dossierNumber: 'RI-2008-907', photoMatch: true,
    dialogueConflict: '自称担保人是阿米娅，与证件上的塞雷娅不符',
  },
  {
    id: 'projektred-d2p', codeName: '红', portrait: 'projektred.png',
    race: '鲁珀', origin: '未公开', occupation: '特种干员',
    kind: 'operator', day: 2, slot: 8,
    intent: '返舰补给', recommender: '凯尔希',
    dialogue: [
      { question: '代号', answer: '红。……这里没有狼的味道。' }, { question: '来意', answer: '归队。任务完成了。' },
      { question: '担保人', answer: '凯尔希。她让红回来。' },
    ],
    passportNumber: 'RI-2009-156', dossierNumber: 'RI-2009-156', photoMatch: true,
  },
  {
    id: 'gravel-d2p', codeName: '砾', portrait: 'gravel.png',
    race: '札拉克', origin: '卡西米尔', occupation: '特种干员',
    kind: 'operator', day: 2, slot: 9,
    intent: '返舰休整', recommender: '阿米娅',
    dialogue: [
      { question: '代号', answer: '卡西米尔骑士砾，好久不见呀，审查官今天也是这么一丝不苟呢~' }, { question: '来意', answer: '换防结束回来休整，怎么，不欢迎我早点回来吗？' },
      { question: '担保人', answer: '阿米娅批的条子，印泥都干透了，请过目吧。' },
    ],
    passportNumber: 'RI-2010-163', dossierNumber: 'RI-2010-163', photoMatch: true,
  },
]
