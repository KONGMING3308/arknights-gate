/**
 * 用途：第 3 天候选池 —— 申请人（10 人：8 正常 + 2 入侵者）。
 *       破绽阶梯：职业不符（申报说谎）。
 *       种族 / 出身 / 职业均来自 prts.wiki 官方数据。
 * 输入：无。输出：DAY3_POOL_APPLICANTS。
 * 依赖：@/types
 */
import type { Applicant } from '@/types'

export const DAY3_POOL_APPLICANTS: Applicant[] = [
  {
    id: 'rope-d3p', codeName: '暗索', portrait: 'rope.png',
    race: '卡特斯', origin: '雷姆必拓', occupation: '特种干员',
    kind: 'operator', day: 3, slot: 0,
    intent: '返舰报到', recommender: '杜宾',
    dialogue: [
      { question: '代号', answer: '暗索。顺便提醒你一句，你的工牌刚才差点滑出衣兜，放回桌上咯~' }, { question: '来意', answer: '外派任务收尾回来交差，放心，今天手脚老实得很。' },
      { question: '担保人', answer: '杜宾教官签的字。被她盯那么紧，哪敢漏带材料呀。' },
    ],
    passportNumber: 'RI-3001-600', dossierNumber: 'RI-3001-100', photoMatch: true,
  },
  {
    id: 'deepcolor-d3p', codeName: '深海色', portrait: 'deepcolor.png',
    race: '未公开', origin: '未公开', occupation: '辅助干员',
    kind: 'operator', day: 3, slot: 1,
    intent: '返舰述职', recommender: '闪灵',
    dialogue: [
      { question: '代号', answer: '请叫我深海色。只是个普通画家罢了，证件请便。' }, { question: '来意', answer: '在外头采风兼轮换期满，回来交几份观测草图。' },
      { question: '担保人', answer: '闪灵替我签的推荐表，底档里应该留着副本。' },
    ],
    passportNumber: 'RI-3002-607', dossierNumber: 'RI-3002-107', photoMatch: true,
  },
  {
    id: 'mayer-d3p', codeName: '梅尔', portrait: 'mayer.png',
    race: '阿纳缇', origin: '哥伦比亚', occupation: '辅助干员',
    kind: 'operator', day: 3, slot: 2,
    intent: '返舰交接', recommender: '银灰',
    dialogue: [
      { question: '代号', answer: '莱茵生命鲁特拉工作室，梅尔！没错，整个工作室就我一个人，厉害吧！' }, { question: '来意', answer: '外派测试咪波改进型刚回来，赶紧放行，我得抢在工程部下班前交提案！' },
      { question: '担保人', answer: '银灰作的保，他说这次投资的新零件挺有意思。' },
    ],
    passportNumber: 'RI-3003-114', dossierNumber: 'RI-3003-114', photoMatch: true,
  },
  {
    id: 'magallan-d3p', codeName: '麦哲伦', portrait: 'magallan.png',
    race: '黎博利', origin: '哥伦比亚', occupation: '辅助干员',
    kind: 'impostor', day: 3, slot: 3,
    intent: '归队报到', recommender: '嘉维尔',
    dialogue: [
      { question: '代号', answer: '莱茵生命科考专员麦哲伦！这窗口比上次来的时候擦得还亮堂呀！' }, { question: '来意', answer: '冰原那头的观测站收队了，对了，三号食堂今天还开着吧？我饿坏了！' },
      { question: '担保人', answer: '凯尔希医生签的担保。她一向最支持我们科考队跑外勤了！' },
    ],
    passportNumber: 'RI-3004-121', dossierNumber: 'RI-3004-121', photoMatch: true,
    dialogueConflict: '自称担保人是凯尔希，与证件上的嘉维尔不符',
  },
  {
    id: 'ifrit-d3p', codeName: '伊芙利特', portrait: 'ifrit.png',
    race: '萨卡兹', origin: '未公开', occupation: '术师干员',
    kind: 'operator', day: 3, slot: 4,
    intent: '返舰休整', recommender: '芙蓉',
    dialogue: [
      { question: '代号', answer: '伊芙利特！看什么看，证件拍在台子上了，再磨蹭我可要冒火了！' }, { question: '来意', answer: '跟着外勤队转完一圈回来交差，听说食堂今天加餐，快点放我进去！' },
      { question: '担保人', answer: '芙蓉签的字……切，害我吃了一路她塞的奇怪蔬菜干。' },
    ],
    passportNumber: 'RI-3005-128', dossierNumber: 'RI-3005-128', photoMatch: true,
  },
  {
    id: 'eyjafjalla-d3p', codeName: '艾雅法拉', portrait: 'eyjafjalla.png',
    race: '卡普里尼', origin: '莱塔尼亚', occupation: '术师干员',
    kind: 'impostor', day: 3, slot: 5,
    intent: '返舰报到', recommender: '临光',
    dialogue: [
      { question: '代号', answer: '前辈您好，我是艾雅法拉……抱歉，隔着玻璃声音有点闷，您能再说大声一点吗？' }, { question: '来意', answer: '火山观测点的样本采完了，回来交地质报告，顺便让小羊们歇歇脚。' },
      { question: '担保人', answer: '临光姐姐帮我做的担保，她怕我路上看漏了路标，特地送了一程。' },
    ],
    passportNumber: 'RI-3006-135', dossierNumber: 'RI-3006-135', photoMatch: true,
  },
  {
    id: 'skyfire-d3p', codeName: '天火', portrait: 'skyfire.png',
    race: '菲林', origin: '维多利亚', occupation: '术师干员',
    kind: 'operator', day: 3, slot: 6,
    intent: '返舰述职', recommender: '塞雷娅',
    dialogue: [
      { question: '代号', answer: '王者之杖所属，天火。例行盘查而已，请便，别把纸烤焦就行。' }, { question: '来意', answer: '外勤任务结束返舰休整，这身法袍沾满灰，得赶紧回去换掉。' },
      { question: '担保人', answer: '塞雷娅签的担保，本部终端里早就录进去了。' },
    ],
    passportNumber: 'RI-3007-142', dossierNumber: 'RI-3007-142', photoMatch: true,
  },
  {
    id: 'gitano-d3p', codeName: '远山', portrait: 'gitano.png',
    race: '埃拉菲亚', origin: '萨米', occupation: '狙击干员',
    kind: 'impostor', day: 3, slot: 7,
    intent: '归队报到', recommender: '凯尔希',
    dialogue: [
      { question: '代号', answer: '远山。命运的丝线今日又把我引回这扇窗口了，请查验吧。' }, { question: '来意', answer: '外勤轮换期满归舰，顺便把新画好的几张卜牌收进木匣里。' },
      { question: '担保人', answer: '凯尔希医生作的保，她的签字向来稳重得像磐石。' },
    ],
    passportNumber: 'RI-3008-149', dossierNumber: 'RI-3008-149', photoMatch: true,
  },
  {
    id: 'nightmare-d3p', codeName: '夜魔', portrait: 'nightmare.png',
    race: '菲林', origin: '维多利亚', occupation: '术师干员',
    kind: 'operator', day: 3, slot: 8,
    intent: '返舰补给', recommender: '阿米娅',
    dialogue: [
      { question: '代号', answer: '代号是夜魔……如果可以的话，叫我葛罗莉亚也行。证件在这里。' }, { question: '来意', answer: '前线轮替下来回舰休养几天，最近头有点沉，想早点回房间睡一觉。' },
      { question: '担保人', answer: '阿米娅亲自替我签的字，她还问了我一路上有没有不适。' },
    ],
    passportNumber: 'RI-3009-156', dossierNumber: 'RI-3009-156', photoMatch: true,
  },
  {
    id: 'saria-d3p', codeName: '塞雷娅', portrait: 'saria.png',
    race: '瓦伊凡', origin: '哥伦比亚', occupation: '重装干员',
    kind: 'operator', day: 3, slot: 9,
    intent: '返舰休整', recommender: '博士',
    dialogue: [
      { question: '代号', answer: '塞雷娅。按规定逐项核验，不必省略步骤。' }, { question: '来意', answer: '外派事务已处置完毕，回本部述职并提交书面记录。' },
      { question: '担保人', answer: '博士签署的担保函，已在你面前，请核对。' },
    ],
    passportNumber: 'RI-3010-163', dossierNumber: 'RI-3010-163', photoMatch: true,
  },
]
