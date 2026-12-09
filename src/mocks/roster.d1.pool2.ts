/**
 * 用途：第 1 天第二批候选池 —— 申请人（10 人：8 正常 + 2 入侵者）。
 *       破绽阶梯：印章（仿真假章 / 完全错误机构）。
 *       种族 / 出身 / 职业来自 prts.wiki 官方数据。
 * 输入：无。输出：DAY1_POOL2_APPLICANTS。
 * 依赖：@/types
 */
import type { Applicant } from '@/types'

export const DAY1_POOL2_APPLICANTS: Applicant[] = [
  {
    id: 'op_w-d1q', codeName: 'W', portrait: 'op_w.png',
    race: '萨卡兹', origin: '卡兹戴尔', occupation: '狙击干员',
    kind: 'operator', day: 1, slot: 0,
    intent: '返舰报到', recommender: '博士',
    dialogue: [
      { question: '代号', answer: 'W。怎么，隔着防弹玻璃还要查我的脸？真是有够敬业的。' }, { question: '来意', answer: '在外头逛了一圈，回来补点引信和炸药，顺便看看老熟人。' },
      { question: '担保人', answer: '博士亲自签的担保。不信？自己拨内线问去呀。' },
    ],
    passportNumber: 'RI-1001-200', dossierNumber: 'RI-1001-200', photoMatch: true,
  },
  {
    id: 'niyan-d1q', codeName: '泥岩', portrait: 'niyan.png',
    race: '萨卡兹', origin: '卡兹戴尔', occupation: '重装干员',
    kind: 'operator', day: 1, slot: 1,
    intent: '返舰报到', recommender: '杜宾',
    dialogue: [
      { question: '代号', answer: '泥岩。……抱歉，穿着全套护甲进闸口确实有点挤。' }, { question: '来意', answer: '轮换期满，回来交外勤报告，顺便给石像们找块安静地方。' },
      { question: '担保人', answer: '杜宾教官替我担保的。她要求严格，所以我提前核对过两遍。' },
    ],
    passportNumber: 'RI-1002-203', dossierNumber: 'RI-1002-203', photoMatch: true,
  },
  {
    id: 'wendi-d1q', codeName: '温蒂', portrait: 'wendi.png',
    race: '阿戈尔', origin: '伊比利亚', occupation: '特种干员',
    kind: 'operator', day: 1, slot: 2,
    intent: '返舰报到', recommender: '闪灵',
    dialogue: [
      { question: '代号', answer: '工程部的温蒂。证件已经用消毒巾擦过了，请放心拿。' }, { question: '来意', answer: '外派水质采样收尾，回来交数据，还得去看看净水滤芯。' },
      { question: '担保人', answer: '闪灵签的担保函，我确认过没有沾到油渍。' },
    ],
    passportNumber: 'RI-1003-206', dossierNumber: 'RI-1003-206', photoMatch: true,
  },
  {
    id: 'helage-d1q', codeName: '赫拉格', portrait: 'helage.png',
    race: '黎博利', origin: '乌萨斯', occupation: '近卫干员',
    kind: 'impostor', day: 1, slot: 3,
    intent: '归队报到', recommender: '银灰',
    dialogue: [
      { question: '代号', answer: '赫拉格。老规矩查就是了，我这把年纪也不赶这点工夫。' }, { question: '来意', answer: '在外头办了些私事，如今按约回舰复命，手续一并带齐了。' },
      { question: '担保人', answer: '银灰。他同我谈过几次合作，担保函是他那边递过来的。' },
    ],
    passportNumber: 'RI-1004-209', dossierNumber: 'RI-1004-209', photoMatch: true,
  },
  {
    id: 'senran-d1q', codeName: '森蚺', portrait: 'senran.png',
    race: '斐迪亚', origin: '萨尔贡', occupation: '重装干员',
    kind: 'operator', day: 1, slot: 4,
    intent: '返舰报到', recommender: '嘉维尔',
    dialogue: [
      { question: '代号', answer: '森蚺——其实叫我祖玛玛也行。这台闸口终端的散热风扇好像有点卡？' }, { question: '来意', answer: '外勤收队回来修装备，顺便向工程部请教几个机械结构问题。' },
      { question: '担保人', answer: '嘉维尔帮我做的保。她说只要别在走廊里搭帐篷就行。' },
    ],
    passportNumber: 'RI-1005-212', dossierNumber: 'RI-1005-212', photoMatch: true,
  },
  {
    id: 'kuiying-d1q', codeName: '傀影', portrait: 'kuiying.png',
    race: '菲林', origin: '维多利亚', occupation: '特种干员',
    kind: 'operator', day: 1, slot: 5,
    intent: '返舰报到', recommender: '芙蓉',
    dialogue: [
      { question: '代号', answer: '傀影。别盯着我身后的影子看，查完证件就放行吧。' }, { question: '来意', answer: '从维多利亚那头抽身回来，带了几份需要交接的口信。' },
      { question: '担保人', answer: '芙蓉签的字。她叮嘱我按时回舰复诊，我没忘。' },
    ],
    passportNumber: 'RI-1006-215', dossierNumber: 'RI-1006-215', photoMatch: true,
  },
  {
    id: 'baitie-d1q', codeName: '白铁', portrait: 'baitie.png',
    race: '菲林', origin: '维多利亚', occupation: '辅助干员',
    kind: 'operator', day: 1, slot: 6,
    intent: '返舰报到', recommender: '临光',
    dialogue: [
      { question: '代号', answer: '白铁。隔着玻璃看不清吧？要不我凑近点？' }, { question: '来意', answer: '外勤带回来两箱坏掉的零件，赶紧放我进去，工程部等着拆呢。' },
      { question: '担保人', answer: '临光担保的。她签字前还把我的工具箱挨个掂了一遍。' },
    ],
    passportNumber: 'RI-1007-218', dossierNumber: 'RI-1007-218', photoMatch: true,
  },
  {
    id: 'shuiyue-d1q', codeName: '水月', portrait: 'shuiyue.png',
    race: '阿戈尔', origin: '东国', occupation: '特种干员',
    kind: 'impostor', day: 1, slot: 7,
    intent: '归队报到', recommender: '塞雷娅',
    dialogue: [
      { question: '代号', answer: '水月，你好呀。刚才路过商业街差点看漫画看忘了时间。' }, { question: '来意', answer: '在外头逛了一圈回来报到，顺便带了些东国小点心。' },
      { question: '担保人', answer: '塞雷娅替我签的担保。嗯，她那字写得可真方正。' },
    ],
    passportNumber: 'RI-1008-221', dossierNumber: 'RI-1008-221', photoMatch: true,
  },
  {
    id: 'ling-d1q', codeName: '令', portrait: 'ling.png',
    race: '未公开', origin: '炎', occupation: '辅助干员',
    kind: 'operator', day: 1, slot: 8,
    intent: '返舰报到', recommender: '凯尔希',
    dialogue: [
      { question: '代号', answer: '令。这一路山高水远，倒叫阁下久等了。' }, { question: '来意', answer: '诗债未了，外务倒先歇了，回来小住几日，顺便讨杯清酒。' },
      { question: '担保人', answer: '凯尔希医生作的保，文书皆在她案头备过底。' },
    ],
    passportNumber: 'RI-1009-224', dossierNumber: 'RI-1009-224', photoMatch: true,
  },
  {
    id: 'xi-d1q', codeName: '夕', portrait: 'xi.png',
    race: '未公开', origin: '炎', occupation: '术师干员',
    kind: 'operator', day: 1, slot: 9,
    intent: '返舰报到', recommender: '阿米娅',
    dialogue: [
      { question: '代号', answer: '夕。……叫完名字就能进去了吗？这儿人太多，吵得慌。' }, { question: '来意', answer: '外头太晒，画都没法铺开，回来躲回画室清静两天。' },
      { question: '担保人', answer: '阿米娅签的字。她说不盖这个章门禁不放我进。' },
    ],
    passportNumber: 'RI-1010-227', dossierNumber: 'RI-1010-227', photoMatch: true,
  },
]
