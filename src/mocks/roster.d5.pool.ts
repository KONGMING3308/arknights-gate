/**
 * 用途：第 5 天候选池 —— 申请人（10 人：8 正常 + 2 入侵者）。
 *       破绽阶梯：多重破绽。
 *       种族 / 出身 / 职业均来自 prts.wiki 官方数据。
 * 输入：无。输出：DAY5_POOL_APPLICANTS。
 * 依赖：@/types
 */
import type { Applicant } from '@/types'

export const DAY5_POOL_APPLICANTS: Applicant[] = [
  {
    id: 'greyy-d5p', codeName: '灰喉', portrait: 'greyy.png',
    race: '黎博利', origin: '未公开', occupation: '狙击干员',
    kind: 'operator', day: 5, slot: 0,
    intent: '返舰报到', recommender: '塞雷娅',
    dialogue: [
      { question: '代号', answer: '灰喉。材料全按顺序叠好了，请过目。' }, { question: '来意', answer: '这趟长期外派总算收尾，接下来一段时间都留在本舰待命。' },
      { question: '担保人', answer: '塞雷娅签的担保，她向来一视同仁，手续不会有差池。' },
    ],
    passportNumber: 'RI-5001-100', dossierNumber: 'RI-5001-100', photoMatch: true,
  },
  {
    id: 'ambriel-d5p', codeName: '安比尔', portrait: 'ambriel.png',
    race: '萨科塔', origin: '拉特兰', occupation: '狙击干员',
    kind: 'operator', day: 5, slot: 1,
    intent: '返舰述职', recommender: '嘉维尔',
    dialogue: [
      { question: '代号', answer: '拉特兰狙击手安比尔。走流程真麻烦啊……喏，刚拆的巧克力，分你一根？' }, { question: '来意', answer: '外勤轮换回来啦，报告在桌上，顺便看看税单有没有寄到本舰来……' },
      { question: '担保人', answer: '嘉维尔替我做的保。她说只要我别在医务室偷懒就行。' },
    ],
    passportNumber: 'RI-5002-107', dossierNumber: 'RI-5002-107', photoMatch: true,
  },
  {
    id: 'aosta-d5p', codeName: '奥斯塔', portrait: 'aosta.png',
    race: '鲁珀', origin: '叙拉古', occupation: '狙击干员',
    kind: 'operator', day: 5, slot: 2,
    intent: '返舰交接', recommender: '芙蓉',
    dialogue: [
      { question: '代号', answer: '奥斯塔，叙拉古来的。放心，证件干干净净，跟布洛卡那臭脾气可不一样。' }, { question: '来意', answer: '外勤收尾回来交差，顺道去缝纫间把裂开的外套袖口补一补。' },
      { question: '担保人', answer: '芙蓉签的担保。她人挺细心的，单子核过两遍才交给我。' },
    ],
    passportNumber: 'RI-5003-114', dossierNumber: 'RI-5003-114', photoMatch: true,
  },
  {
    id: 'whislash-d5p', codeName: '鞭刃', portrait: 'whislash.png',
    race: '库兰塔', origin: '卡西米尔', occupation: '近卫干员',
    kind: 'impostor', day: 5, slot: 3,
    intent: '归队报到', recommender: '临光',
    dialogue: [
      { question: '代号', answer: '卡西米尔前竞技骑士，鞭刃佐菲娅！值班辛苦了，可别听某些人胡乱叫我“姑母”啊。' }, { question: '来意', answer: '回舰继续带骑士格斗课，顺路买了两盒卡西米尔姜饼，一会儿分大家尝尝。' },
      { question: '担保人', answer: '临光签的担保。自家孩子办事我放心，字签得端端正正的。' },
    ],
    passportNumber: 'RI-5004-121', dossierNumber: 'RI-5004-903', photoMatch: false,
  },
  {
    id: 'blemishine-d5p', codeName: '瑕光', portrait: 'blemishine.png',
    race: '库兰塔', origin: '卡西米尔', occupation: '重装干员',
    kind: 'operator', day: 5, slot: 4,
    intent: '返舰休整', recommender: '塞雷娅',
    dialogue: [
      { question: '代号', answer: '卡西米尔骑士瑕光！叫我玛莉娅也行哦~证件我都仔细装进防尘袋啦！' }, { question: '来意', answer: '外勤补给一天，顺便去工程部修一下护盾轴承，明天一早还得出发。' },
      { question: '担保人', answer: '塞雷娅前辈签的担保，她的字写得超工整，您核对一下吧！' },
    ],
    passportNumber: 'RI-5005-128', dossierNumber: 'RI-5005-128', photoMatch: true,
  },
  {
    id: 'asbestos-d5p', codeName: '石棉', portrait: 'asbestos.png',
    race: '萨弗拉', origin: '雷姆必拓', occupation: '重装干员',
    kind: 'operator', day: 5, slot: 5,
    intent: '返舰报到', recommender: '凯尔希',
    dialogue: [
      { question: '代号', answer: '石棉。看什么看，一年有一半时间在外头探险，回自己宿舍还要盘查半天，啧。' }, { question: '来意', answer: '荒野考察收队回来交几块怪石头和报告，盖完章赶紧让我回去补觉。' },
      { question: '担保人', answer: '凯尔希签的字。工资和宿舍可是她亲口答应留着的。' },
    ],
    passportNumber: 'RI-5006-135', dossierNumber: 'RI-5006-135', photoMatch: true,
  },
  {
    id: 'elysium-d5p', codeName: '极境', portrait: 'elysium.png',
    race: '黎博利', origin: '伊比利亚', occupation: '先锋干员',
    kind: 'operator', day: 5, slot: 6,
    intent: '返舰述职', recommender: '阿米娅',
    dialogue: [
      { question: '代号', answer: '三号作战小队先锋通讯员极境！怎么样，真人比通讯频道里帅多了吧？' }, { question: '来意', answer: '刚收到调令回来换防上岗，顺便给这杆发信器换块新电池。' },
      { question: '担保人', answer: '阿米娅亲自批的调令和担保，通讯记录里都能查到回执！' },
    ],
    passportNumber: 'RI-5007-142', dossierNumber: 'RI-5007-142', photoMatch: true,
  },
  {
    id: 'rosa-d5p', codeName: '早露', portrait: 'rosa.png',
    race: '乌萨斯', origin: '乌萨斯', occupation: '狙击干员',
    kind: 'impostor', day: 5, slot: 7,
    intent: '归队报到', recommender: '艾尔文',
    dialogue: [
      { question: '代号', answer: '早露。劳烦值班干员按规程核验，我的名字印在通行证第二页。' }, { question: '来意', answer: '外派任务暂告一段，回舰报到。后勤部门待久了，出来透透气也好。' },
      { question: '担保人', answer: '艾尔文签的担保。他前阵子就在外务处，您终端里应该能检索到。' },
    ],
    passportNumber: 'RI-5008-149', dossierNumber: 'RI-5008-149', photoMatch: true,
  },
  {
    id: 'thorns-d5p', codeName: '棘刺', portrait: 'thorns.png',
    race: '阿戈尔', origin: '伊比利亚', occupation: '近卫干员',
    kind: 'operator', day: 5, slot: 8,
    intent: '返舰补给', recommender: '杜宾',
    dialogue: [
      { question: '代号', answer: '棘刺。嗯？不用盯着我卷起来的裤脚看，也别问头发为什么焦了一撮，实验常事。' }, { question: '来意', answer: '外勤采完几种有毒海产的提取样，回实验室提纯，麻烦快点核完。' },
      { question: '担保人', answer: '杜宾教官确认过并签了担保，文件都在夹层里。' },
    ],
    passportNumber: 'RI-5009-156', dossierNumber: 'RI-5009-156', photoMatch: true,
  },
  {
    id: 'grani-d5p', codeName: '格拉尼', portrait: 'grani.png',
    race: '库兰塔', origin: '维多利亚', occupation: '先锋干员',
    kind: 'operator', day: 5, slot: 9,
    intent: '返舰休整', recommender: '闪灵',
    dialogue: [
      { question: '代号', answer: '骑警格拉尼报到！跑了一上午真饿啊，办完手续食堂应该还有热饭吧？' }, { question: '来意', answer: '维多利亚那边的巡护轮换期满，回来补全入境登记。' },
      { question: '担保人', answer: '闪灵女士帮我做的保，她说手续齐全，按流程核对就行！' },
    ],
    passportNumber: 'RI-5010-163', dossierNumber: 'RI-5010-163', photoMatch: true,
  },
]
