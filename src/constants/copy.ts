/**
 * 用途：所有用户可见文案集中管理（AGENT.md 要求）。
 * 输入：无。输出：文案常量。依赖：无。
 */

export const APP_TITLE = '这不是我的干员'
export const APP_SUBTITLE = 'RHODES ISLAND · BORDER INSPECTION'
export const APP_VERSION = 'v1.5'
export const ISSUER_LINE = 'RHODES ISLAND'

export const ACTION_LABEL = { approve: '批准入境', reject: '拒绝入境' } as const

export const QUESTION_LABEL = { codeName: '代号', intent: '来意', recommender: '担保人' } as const

export const HINT_LABEL = {
  master: '新手提示',
  on: '已开启',
  off: '已关闭',
  toggle: '新手提示',
}

export const SWEEP_COPY = {
  alert: '窗口外的手伸进来了',
  call: '呼叫 S.W.E.E.P.',
  tapHint: '连点呼叫',
  successTitle: '非法渗透者已由 S.W.E.E.P. 处决',
  successBody: '现场清理完毕。别发愣了，下一位还在等。',
  failTitle: 'S.W.E.E.P. 晚了一步',
  failBody: '防弹玻璃没撑住——安全度下降。',
}

export const TITLE_SCREEN = {
  start: '开始值班',
  continue: '继续值班',
  warning: '拦下自己人掉信任，放进冒牌货掉安全。哪边见底，你都得卷铺盖走人。',
}

/** 标题页背景通告，落款凯尔希 */
export const INTRO_NOTICE = {
  title: '关于加强入舰人员身份核验的内部通告',
  classification: 'HR · NOTICE 07',
  paragraphs: [
    '近三个月内，本舰各入口已截获多起变形者集群的渗透尝试。它们的拟态尚不彻底：通行证号错位、印章形制走样、签发与有效日期矛盾、照片失真，或是答不上熟悉的人事关系，留心核对都能查出端倪。',
    '即日起，凡返舰人员一律经人事部闸口复核。审查员须逐一比对证件、人事底档与当面问询，自行签发放行或拦截。',
    '错拦自己人，舰上干员不会再配合盘查；放进一个伪装者，整艘本舰都要跟着担责。手里的章，落下去之前想清楚。',
  ],
  department: '罗德岛人事部',
  signature: '凯尔希',
}

export const REVIEW_SCREEN = {
  loadingRoster: '正在调取今日候检名单…',
  loadingPassport: '正在读取通行证…',
  dayPrefix: '第',
  daySuffix: '日',
  slotPrefix: '候检',
  safety: '安全度',
  trust: '信任度',
  openDossier: '调取档案',
  dossierLoading: '正在检索人事底档…',
  dossierEmpty: '还没调档。先把通行证和派遣函看一遍，再调底档对号。',
  passport: '通行证',
  dossier: '人事档案',
  compare: '核验备忘',
  compareHint: '破绽不会自己亮红灯，自己逐项对着看。',
  dialogue: '窗口问询',
  asked: '已问',
  tabApplicant: '申请人',
  tabDocuments: '证件',
  tabDossier: '档案',
  fieldLabel: {
    number: '编号',
    holderName: '姓名',
    issueDate: '签发日期',
    expiryDate: '有效至',
    route: '路线',
    seal: '印章',
    occupation: '职业',
    origin: '出身',
    recommender: '担保人',
    status: '档案状态',
    photo: '照片',
  },
  stampType: {
    clear: '清晰',
    smudged: '模糊',
    missing: '缺失',
  },
  dossierStatus: {
    active: '在册',
    missing: '查无此人',
    revoked: '已注销',
  },
}

export const RESULT_TEXT = {
  approve: '批准入境',
  reject: '拒绝入境',
  correct: '判断正确',
  wrong: '判断失误',
}

export const DAY_END = {
  kicker: 'RHODES ISLAND · DAY',
  title: '今日值班结束',
  next: '进入下一天',
  final: '查看评级',
  noVisitor: '今天没有人来过。',
  summaryPrefix: '共处置',
  summaryMiddle: '人，判断正确',
  summarySuffix: '人。',
  safety: '安全度',
  trust: '信任度',
  safetyDelta: '安全度变化',
  trustDelta: '信任度变化',
  records: '今日处置记录',
}

export const ENDING = {
  kicker: 'RHODES ISLAND · INSPECTION CLOSED',
  title: '审查结束',
  restart: '重新值班',
  grade: '评级',
  safety: '最终安全度',
  trust: '最终信任度',
  summaryPrefix: '共处置',
  summaryMiddle: '人，判断正确',
  summarySuffix: '人。',
}

export const FAIL_TEXT = {
  safety: '安全度见底。伪装者混进了甲板，人事部已吊销你的值班权限。',
  trust: '信任度见底。外勤干员联名投诉闸口刁难，你被调离审查岗。',
}

export const FOOTER_TEXT = '同人作品 · 非商业 · 设定归鹰角网络所有'

export const PASSPORT_COPY = {
  photoMatch: '与本人相符',
  photoMismatch: '与本人不符',
  photoPending: '待人工核验',
  noStamp: '无入境章',
  todayPrefix: '今日',
  sealHint: '对照档案章样核验',
  smudged: '污损',
  entry: '入境',
  stampApprove: '已批准',
  stampReject: '已拒绝',
}

export const APPLICANT_COPY = {
  race: '种族',
  origin: '出身',
  occupation: '申报职业',
  idle: '人站在窗口外头。想问什么自己点，不问直接盖章也随你。',
  questionPrefix: '问：',
}

export const DISPATCH_COPY = {
  title: '派遣函 · DISPATCH',
  form: 'Form 07-B',
  target: '派遣对象',
  intent: '申报来意',
  recommender: '担保人',
  note: '须与通行证一并出示。担保人限于本舰在册干员。',
  sign: '人事部 · 签',
  invalid: '担保无效 · 本舰名录查无此人，此函作废',
}

export const STATION_COPY = { name: '入境审查台' }

export const ACTION_BAR_HINT = '落章前核对：编号 · 日期 · 印章 · 照片 · 担保人 · 口供'

export const ACTION_BAR_DELTA = { safety: '安全度', trust: '信任度' }

export const DOSSIER_COPY = {
  requiredSeal: '入境章要求',
  ruleNote: '通行证号须与底档一致 · 印章机构须为',
  sealSample: '标准入境章样张',
  sealSampleHint: '核对章面字样「罗德岛人事部」、双圈边框与中央纹样，任一走样即作伪。',
  hintPrefix: '新手提示：',
  hintReady: '调档后显示核验计数',
  hintCount: '已发现',
  hintUnit: '处破绽',
  hintFieldsPrefix: '（',
  hintFieldsSuffix: '）',
  hintOff: '新手提示已关，全凭眼力核对。',
  invalid: '终端报错：无法检索该人员的常规人事条目。',
  notePrefix: '人事备注：',
  currentApplicant: '当前申请人：',
}
