/**
 * 用途：提供第 3 天额外正常干员的剧本数据。
 * 输入：无。
 * 输出：导出第 3 天额外的 Applicant 列表、Passport 字典与 Dossier 字典。
 * 依赖：@/types
 */

import type { Applicant, Dossier, Passport } from '@/types'

export const DAY3_EXTRA_APPLICANTS: Applicant[] = [
  {
    id: 'hemmer-d3',
    codeName: '赫默',
    portrait: 'hemmer.png',
    race: '黎博利',
    origin: '哥伦比亚',
    occupation: '医疗干员',
    kind: 'operator',
    day: 3,
    slot: 4,
    intent: '医疗设备校准与维护',
    recommender: '凯尔希',
    dialogue: [
      { question: '代号', answer: '奥利维亚·赫默，医疗部。抱歉，刚从实验室那边赶过来，有点困。' },
      { question: '来意', answer: '外勤医疗无人机需要定期校准，我来交维护申请和测试数据。' },
      { question: '担保人', answer: '凯尔希医生批的计划和担保，签名在派遣函右下角。' },
    ],
    passportNumber: 'RI-1301-007',
    dossierNumber: 'RI-1301-007',
    photoMatch: true,
  },
  {
    id: 'nearl-d3',
    codeName: '临光',
    portrait: 'nearl.png',
    race: '库兰塔',
    origin: '卡西米尔',
    occupation: '重装干员',
    kind: 'operator',
    day: 3,
    slot: 5,
    intent: '骑士装备检修与战术复盘',
    recommender: '闪灵',
    dialogue: [
      { question: '代号', answer: '玛嘉烈·临光。劳烦值班干员逐项核验，不必通融。' },
      { question: '来意', answer: '盾牌和护甲需要回工程部检修，顺便回去参与下一轮战术合练。' },
      { question: '担保人', answer: '闪灵签的担保函，她叮嘱我趁任务间隙把装备整备好。' },
    ],
    passportNumber: 'RI-1302-008',
    dossierNumber: 'RI-1302-008',
    photoMatch: true,
  },
  {
    id: 'closure-d3',
    codeName: '可露希尔',
    portrait: 'closure.png',
    race: '萨卡兹',
    origin: '卡兹戴尔',
    occupation: '先锋干员',
    kind: 'operator',
    day: 3,
    slot: 6,
    intent: '工程部采购审批与系统升级',
    recommender: '博士',
    dialogue: [
      { question: '代号', answer: '可露希尔！采购部兼工程部总负责——喂，怎么连我也拦呀，刷脸不行吗？' },
      { question: '来意', answer: '去哥伦比亚谈完几笔采购订单刚回来，手里还攥着指挥系统升级报价呢。' },
      { question: '担保人', answer: '博士签的字！这单子可省了不少龙门币，赶紧放我进去报账！' },
    ],
    passportNumber: 'RI-1303-009',
    dossierNumber: 'RI-1303-009',
    photoMatch: true,
  },
]

export const DAY3_EXTRA_PASSPORTS: Record<string, Passport> = {
  'hemmer-d3': {
    number: 'RI-1301-007',
    holderName: '赫默',
    photo: 'hemmer.png',
    issueDate: '1095-10-10',
    expiryDate: '1096-10-09',
    route: '哥伦比亚 → 罗德岛本舰',
    stampType: 'clear',
    sealText: '罗德岛人事部',
    sealId: 'standard',
  },
  'nearl-d3': {
    number: 'RI-1302-008',
    holderName: '临光',
    photo: 'nearl.png',
    issueDate: '1095-10-15',
    expiryDate: '1096-10-14',
    route: '卡西米尔 → 罗德岛本舰',
    stampType: 'clear',
    sealText: '罗德岛人事部',
    sealId: 'standard',
  },
  'closure-d3': {
    number: 'RI-1303-009',
    holderName: '可露希尔',
    photo: 'closure.png',
    issueDate: '1095-10-20',
    expiryDate: '1096-10-19',
    route: '卡兹戴尔 → 罗德岛本舰',
    stampType: 'clear',
    sealText: '罗德岛人事部',
    sealId: 'standard',
  },
}

export const DAY3_EXTRA_DOSSIERS: Record<string, Dossier> = {
  赫默: {
    codeName: '赫默',
    number: 'RI-1301-007',
    occupation: '医疗干员',
    origin: '哥伦比亚',
    recommender: '凯尔希',
    photo: 'hemmer.png',
    status: 'active',
    requiredSeal: '罗德岛人事部',
  },
  临光: {
    codeName: '临光',
    number: 'RI-1302-008',
    occupation: '重装干员',
    origin: '卡西米尔',
    recommender: '闪灵',
    photo: 'nearl.png',
    status: 'active',
    requiredSeal: '罗德岛人事部',
  },
  可露希尔: {
    codeName: '可露希尔',
    number: 'RI-1303-009',
    occupation: '先锋干员',
    origin: '卡兹戴尔',
    recommender: '博士',
    photo: 'closure.png',
    status: 'active',
    requiredSeal: '罗德岛人事部',
  },
}
