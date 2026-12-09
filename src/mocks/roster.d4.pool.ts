/**
 * 用途：第 4 天候选池 —— 申请人（10 人：8 正常 + 2 入侵者）。
 *       破绽阶梯：档案状态（查无此人 / 已注销）。
 *       种族 / 出身 / 职业均来自 prts.wiki 官方数据。
 * 输入：无。输出：DAY4_POOL_APPLICANTS。
 * 依赖：@/types
 */
import type { Applicant } from '@/types'

export const DAY4_POOL_APPLICANTS: Applicant[] = [
  {
    id: 'astesia-d4p', codeName: '星极', portrait: 'astesia.png',
    race: '黎博利', origin: '哥伦比亚', occupation: '近卫干员',
    kind: 'operator', day: 4, slot: 0,
    intent: '返舰报到', recommender: '闪灵',
    dialogue: [
      { question: '代号', answer: '星象学者星极，以近卫干员身份报到。材料都在台面上，请慢慢看。' }, { question: '来意', answer: '外派观测期满，回来补全返舰登记，顺便校准一下天球仪。' },
      { question: '担保人', answer: '闪灵签的担保，她向来细心，流程不会漏项。' },
    ],
    passportNumber: 'RI-4001-600', dossierNumber: 'RI-4001-100', photoMatch: true,
  },
  {
    id: 'swire-d4p', codeName: '诗怀雅', portrait: 'swire.png',
    race: '菲林', origin: '龙门', occupation: '近卫干员',
    kind: 'operator', day: 4, slot: 1,
    intent: '返舰述职', recommender: '银灰',
    dialogue: [
      { question: '代号', answer: '龙门高级警司诗怀雅！别愣着啦，证件函件一样不少，本小姐亲自递过来的。' }, { question: '来意', answer: '轮换期满回舰当训练顾问，交完材料我得去看看那帮新人偷没偷懒。' },
      { question: '担保人', answer: '银灰作的保。商业伙伴之间签个担保，手到擒来嘛。' },
    ],
    passportNumber: 'RI-4002-607', dossierNumber: 'RI-4002-107', photoMatch: true,
  },
  {
    id: 'meteorite-d4p', codeName: '陨星', portrait: 'meteorite.png',
    race: '萨卡兹', origin: '卡兹戴尔', occupation: '狙击干员',
    kind: 'operator', day: 4, slot: 2,
    intent: '返舰交接', recommender: '嘉维尔',
    dialogue: [
      { question: '代号', answer: '自由佣兵陨星。怎么，查个萨卡兹干员需要多看两遍吗？尽管查。' }, { question: '来意', answer: '侦察任务结束，回舰提交敌情简报，顺便检修一下弩炮。' },
      { question: '担保人', answer: '嘉维尔替我签的担保，前线一起扛过炮火的交情。' },
    ],
    passportNumber: 'RI-4003-114', dossierNumber: 'RI-4003-114', photoMatch: true,
  },
  {
    id: 'shirayuki-d4p', codeName: '白雪', portrait: 'shirayuki.png',
    race: '阿纳缇', origin: '东国', occupation: '狙击干员',
    kind: 'impostor', day: 4, slot: 3,
    intent: '归队报到', recommender: '芙蓉',
    dialogue: [
      { question: '代号', answer: '白雪。依例前来报到，后面还有同僚候检，请从速。' }, { question: '来意', answer: '外派警戒任务结束，返舰听候下一项差遣。' },
      { question: '担保人', answer: '嘉维尔。她在医疗部当值，若有疑虑可径直问她。' },
    ],
    passportNumber: 'RI-4004-121', dossierNumber: 'RI-4004-121', photoMatch: true,
    dialogueConflict: '自称担保人是嘉维尔，与证件上的芙蓉不符',
  },
  {
    id: 'adnachiel-d4p', codeName: '安德切尔', portrait: 'adnachiel.png',
    race: '萨科塔', origin: '拉特兰', occupation: '狙击干员',
    kind: 'operator', day: 4, slot: 4,
    intent: '返舰休整', recommender: '临光',
    dialogue: [
      { question: '代号', answer: '拉特兰出身，狙击干员安德切尔。您慢慢核对材料，我在外头等就好。' }, { question: '来意', answer: '外勤补给三天，顺便把弩弦换根新的，过两天还得再出发。' },
      { question: '担保人', answer: '临光前辈替我担保的，她的在册记录终端里一查便知。' },
    ],
    passportNumber: 'RI-4005-128', dossierNumber: 'RI-4005-128', photoMatch: true,
  },
  {
    id: 'steward-d4p', codeName: '史都华德', portrait: 'steward.png',
    race: '沃尔珀', origin: '谢拉格', occupation: '术师干员',
    kind: 'operator', day: 4, slot: 5,
    intent: '返舰报到', recommender: '塞雷娅',
    dialogue: [
      { question: '代号', answer: '术师史都华德，请多关照。我不赶时间，您可以逐条细看。' }, { question: '来意', answer: '外勤收队回来休整，这趟路程颠得够呛，想早点回宿舍泡杯热茶。' },
      { question: '担保人', answer: '塞雷娅签的担保，推荐信签名页夹在最末一页。' },
    ],
    passportNumber: 'RI-4006-135', dossierNumber: 'RI-4006-135', photoMatch: true,
  },
  {
    id: 'popukar-d4p', codeName: '泡普卡', portrait: 'popukar.png',
    race: '卡特斯', origin: '雷姆必拓', occupation: '近卫干员',
    kind: 'operator', day: 4, slot: 6,
    intent: '返舰述职', recommender: '凯尔希',
    dialogue: [
      { question: '代号', answer: '行动预备组 A6，泡普卡……那个，今天我没把电锯拿出来，很乖的。' }, { question: '来意', answer: '调岗回来报到，包里还装着刚烤好的小饼干，值班累的话可以吃一点……' },
      { question: '担保人', answer: '凯尔希医生签的字！白纸黑字写得端端正正呢。' },
    ],
    passportNumber: 'RI-4007-142', dossierNumber: 'RI-4007-142', photoMatch: true,
  },
  {
    id: 'midnight-d4p', codeName: '月见夜', portrait: 'midnight.png',
    race: '萨卡兹', origin: '东国', occupation: '近卫干员',
    kind: 'impostor', day: 4, slot: 7,
    intent: '归队报到', recommender: '阿米娅',
    dialogue: [
      { question: '代号', answer: '晚上好，尊贵的审查官——代号月见夜，随时恭候您的核验。' }, { question: '来意', answer: '外勤收尾回来处理一点私人事务，不会给本舰添麻烦的。' },
      { question: '担保人', answer: '阿米娅小姐签的担保。我的行程她都清楚，您尽管查。' },
    ],
    passportNumber: 'RI-4008-149', dossierNumber: 'RI-4008-149', photoMatch: true,
  },
  {
    id: 'provence-d4p', codeName: '普罗旺斯', portrait: 'provence.png',
    race: '鲁珀', origin: '叙拉古', occupation: '狙击干员',
    kind: 'operator', day: 4, slot: 8,
    intent: '返舰补给', recommender: '博士',
    dialogue: [
      { question: '代号', answer: '普罗旺斯，天灾信使~怎么啦，你眼睛一直在往我尾巴上瞟哦？' }, { question: '来意', answer: '刚跑完一片天灾活跃区回来交监测数据，尾巴都沾满沙子了，得回去梳半天。' },
      { question: '担保人', answer: '博士签的担保，本部终端里已经建好档了，调出来看吧~' },
    ],
    passportNumber: 'RI-4009-156', dossierNumber: 'RI-4009-156', photoMatch: true,
  },
  {
    id: 'firewatch-d4p', codeName: '守林人', portrait: 'firewatch.png',
    race: '埃拉菲亚', origin: '未公开', occupation: '狙击干员',
    kind: 'operator', day: 4, slot: 9,
    intent: '返舰休整', recommender: '杜宾',
    dialogue: [
      { question: '代号', answer: '狙击手守林人。……窗口旁边那棵盆栽，刚才动了一下。不是风。' }, { question: '来意', answer: '外勤侦察收队，交完报告就回角落待命。' },
      { question: '担保人', answer: '杜宾教官开的担保函，我贴身带回来了。' },
    ],
    passportNumber: 'RI-4010-163', dossierNumber: 'RI-4010-163', photoMatch: true,
  },
]
