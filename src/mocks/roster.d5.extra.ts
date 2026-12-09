/**
 * 用途：第 5 天追加 Mock 剧本数据（2 名正常干员 + 1 名入侵者「变形者集群」）。
 *       · 末药、芙兰卡：零破绽正常入境者，证件与档案完全自洽。
 *       · 变形者集群：伪装成人的异常存在，kind='impostor'。
 *         破绽：passportNumber 格式不存在（RI-0000-000）；印章文字为「罗德岛人事部」
 *         但 stampType='missing'（根本没有章）；passportNumber ≠ dossierNumber；
 *         对话诡异但不直接暴露身份；attacksWhenRejected=true。
 * 输入：无。
 * 输出：DAY5_EXTRA_APPLICANTS / DAY5_EXTRA_PASSPORTS / DAY5_EXTRA_DOSSIERS。
 * 依赖：@/types
 */
import type { Applicant, Dossier, Passport } from '@/types'

export const DAY5_EXTRA_APPLICANTS: Applicant[] = [
  {
    id: 'myrtle-d5',
    codeName: '末药',
    portrait: 'myrtle.png',
    race: '沃尔珀',
    origin: '未公开',
    occupation: '医疗干员',
    kind: 'operator',
    day: 5,
    slot: 5,
    intent: '药草采集外勤结束，返舰制药',
    recommender: '嘉维尔',
    dialogue: [
      { question: '代号', answer: '那个……我是草药师末药。背篓里的草药有点味儿，没熏着您吧？' },
      { question: '来意', answer: '刚在荒野采完一批止血草，得趁药效没散赶紧回去熬制药丸。' },
      { question: '担保人', answer: '嘉维尔医生帮我签的担保和外勤单，她说回来立刻去药房找她。' },
    ],
    passportNumber: 'RI-4429-773',
    dossierNumber: 'RI-4429-773',
    photoMatch: true,
  },
  {
    id: 'franka-d5',
    codeName: '芙兰卡',
    portrait: 'franka.png',
    race: '沃尔珀',
    origin: '哥伦比亚',
    occupation: '近卫干员',
    kind: 'operator',
    day: 5,
    slot: 6,
    intent: '黑钢联合行动结束，返回罗德岛接受治疗',
    recommender: '博士',
    dialogue: [
      { question: '代号', answer: '防化干员芙兰卡~哎呀，审查官今天也是精神满满呢，没被雷蛇传染成闷葫芦吧？' },
      { question: '来意', answer: '哥伦比亚那趟联合行动收队啦，回来做例行矿石病监测，证件可全齐着呢。' },
      { question: '担保人', answer: '博士亲自签的字哟，不信的话现在就能拨内线找他核实嘛。' },
    ],
    passportNumber: 'RI-7781-335',
    dossierNumber: 'RI-7781-335',
    photoMatch: true,
  },
  {
    id: 'shapeshifter-d5',
    codeName: '变形者集群',
    portrait: 'shapeshifter.png',
    race: '未知',
    origin: '未知',
    occupation: '未知',
    kind: 'impostor',
    day: 5,
    slot: 7,
    intent: '申请入境登记',
    recommender: '——',
    dialogue: [
      { question: '代号', answer: '代号……你们一直都是这么称呼我的，不是吗？' },
      { question: '来意', answer: '我想进来，学一学怎么当一个真正的人。' },
      { question: '担保人', answer: '担保人？我记得很多人，见过很多张脸。真的，很多。' },
    ],
    passportNumber: 'RI-0000-000',
    dossierNumber: 'RI-0000-001',
    photoMatch: true,
    attacksWhenRejected: true,
  },
]

export const DAY5_EXTRA_PASSPORTS: Record<string, Passport> = {
  'myrtle-d5': {
    number: 'RI-4429-773',
    holderName: '末药',
    photo: 'myrtle.png',
    issueDate: '1095-07-14',
    expiryDate: '1096-07-13',
    route: '卡兹戴尔 → 罗德岛本舰',
    stampType: 'clear',
    sealText: '罗德岛人事部',
    sealId: 'standard',
  },
  'franka-d5': {
    number: 'RI-7781-335',
    holderName: '芙兰卡',
    photo: 'franka.png',
    issueDate: '1095-06-03',
    expiryDate: '1096-06-02',
    route: '哥伦比亚 → 罗德岛本舰',
    stampType: 'clear',
    sealText: '罗德岛人事部',
    sealId: 'standard',
  },
  'shapeshifter-d5': {
    number: 'RI-0000-000',
    holderName: '变形者集群',
    photo: 'shapeshifter.png',
    issueDate: '1096-01-01',
    expiryDate: '1097-01-01',
    route: '未知 → 罗德岛本舰',
    stampType: 'missing',
    sealText: '无',
    sealId: 'none',
  },
}

export const DAY5_EXTRA_DOSSIERS: Record<string, Dossier> = {
  末药: {
    codeName: '末药',
    number: 'RI-4429-773',
    occupation: '医疗干员',
    origin: '未公开',
    recommender: '嘉维尔',
    photo: 'myrtle.png',
    status: 'active',
    requiredSeal: '罗德岛人事部',
  },
  芙兰卡: {
    codeName: '芙兰卡',
    number: 'RI-7781-335',
    occupation: '近卫干员',
    origin: '哥伦比亚',
    recommender: '博士',
    photo: 'franka.png',
    status: 'active',
    requiredSeal: '罗德岛人事部',
  },
  变形者集群: {
    codeName: '变形者集群',
    number: 'RI-0000-001',
    occupation: '未知',
    origin: '未知',
    recommender: '——',
    photo: 'shapeshifter.png',
    status: 'active',
    requiredSeal: '罗德岛人事部',
  },
}
