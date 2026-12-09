/**
 * 用途：第 2 天第二批候选池 —— 申请人（10 人：8 正常 + 2 入侵者）。
 *       破绽阶梯：编号不符。
 *       种族 / 出身 / 职业来自 prts.wiki 官方数据。
 * 输入：无。输出：DAY2_POOL2_APPLICANTS。
 * 依赖：@/types
 */
import type { Applicant } from '@/types'

export const DAY2_POOL2_APPLICANTS: Applicant[] = [
  {
    id: 'chongyue-d2q', codeName: '重岳', portrait: 'chongyue.png',
    race: '未公开', origin: '炎', occupation: '近卫干员',
    kind: 'operator', day: 2, slot: 0,
    intent: '返舰报到', recommender: '闪灵',
    dialogue: [
      { question: '代号', answer: '在下重岳。劳烦阁下按章查验，不必因我多礼。' }, { question: '来意', answer: '在外游历演武数月，今日返舰歇脚，顺道把几路拳理记下来。' },
      { question: '担保人', answer: '闪灵女士代为作保，她沉稳周全，手续定无疏漏。' },
    ],
    passportNumber: 'RI-2001-200', dossierNumber: 'RI-2001-200', photoMatch: true,
  },
  {
    id: 'nian-d2q', codeName: '年', portrait: 'nian.png',
    race: '未公开', origin: '炎', occupation: '重装干员',
    kind: 'operator', day: 2, slot: 1,
    intent: '返舰报到', recommender: '银灰',
    dialogue: [
      { question: '代号', answer: '年！喂，别摆出那副公事公办的脸嘛，我这次真带证件了！' }, { question: '来意', answer: '在外面淘了几块成色不错的怪铁，回来找炉子熔了打个新玩意儿。' },
      { question: '担保人', answer: '银灰签的字。啧，那家伙规矩真多，求了半天才肯盖章。' },
    ],
    passportNumber: 'RI-2002-203', dossierNumber: 'RI-2002-203', photoMatch: true,
  },
  {
    id: 'yanke-d2q', codeName: '炎客', portrait: 'yanke.png',
    race: '萨卡兹', origin: '卡兹戴尔', occupation: '近卫干员',
    kind: 'operator', day: 2, slot: 2,
    intent: '返舰报到', recommender: '嘉维尔',
    dialogue: [
      { question: '代号', answer: '炎客。刀已入鞘，不必把手按在警报器上。' }, { question: '来意', answer: '外面的差事结了，回舰看看我窗台上那盆花枯没枯。' },
      { question: '担保人', answer: '嘉维尔作的保。她嘴上不饶人，办事倒干脆。' },
    ],
    passportNumber: 'RI-2003-206', dossierNumber: 'RI-2003-206', photoMatch: true,
  },
  {
    id: 'a-d2q', codeName: '阿', portrait: 'a.png',
    race: '菲林', origin: '龙门', occupation: '特种干员',
    kind: 'impostor', day: 2, slot: 3,
    intent: '归队报到', recommender: '芙蓉',
    dialogue: [
      { question: '代号', answer: '阿，对，就是“阿”的阿。别紧张嘛，今天没带榴莲糖进来。' }, { question: '来意', answer: '事务所在外头的活办完了，回来拿几瓶试剂，手续都在这儿呢。' },
      { question: '担保人', answer: '芙蓉签的担保。啧，医疗部那帮人写个字都跟开处方似的。' },
    ],
    passportNumber: 'RI-2004-209', dossierNumber: 'RI-2004-803', photoMatch: true,
  },
  {
    id: 'hou-d2q', codeName: '吽', portrait: 'hou.png',
    race: '佩洛', origin: '龙门', occupation: '重装干员',
    kind: 'operator', day: 2, slot: 4,
    intent: '返舰报到', recommender: '临光',
    dialogue: [
      { question: '代号', answer: '您好，我是吽，鲤氏侦探事务所的。窗口这门锁要是松了回头叫我修。' }, { question: '来意', answer: '外勤安保收队，回来休整待命，顺便盯着点别让事务所那几个惹事。' },
      { question: '担保人', answer: '临光女士替我做的保，人家办事敞亮，手续早递上来了。' },
    ],
    passportNumber: 'RI-2005-212', dossierNumber: 'RI-2005-212', photoMatch: true,
  },
  {
    id: 'keebo-d2q', codeName: '刻俄柏', portrait: 'keebo.png',
    race: '佩洛', origin: '玻利瓦尔', occupation: '术师干员',
    kind: 'operator', day: 2, slot: 5,
    intent: '返舰报到', recommender: '塞雷娅',
    dialogue: [
      { question: '代号', answer: '我叫刻俄柏！也可以叫小刻！咦，这上面写着字，是让我念出来吗？' }, { question: '来意', answer: '在外头走累啦，好饿好饿，听说今天食堂有蜜饼，快让我进去嘛！' },
      { question: '担保人', answer: '塞雷娅帮我签的！她还叮嘱我绝对不能把通行证弄丢，我攥了一路呢！' },
    ],
    passportNumber: 'RI-2006-215', dossierNumber: 'RI-2006-215', photoMatch: true,
  },
  {
    id: 'fiammetta-d2q', codeName: '菲亚梅塔', portrait: 'fiammetta.png',
    race: '黎博利', origin: '拉特兰', occupation: '狙击干员',
    kind: 'operator', day: 2, slot: 6,
    intent: '返舰报到', recommender: '凯尔希',
    dialogue: [
      { question: '代号', answer: '菲亚梅塔。别提那些老头子起的外号，照证件上的代号登记就行。' }, { question: '来意', answer: '拉特兰那边公干暂告一段，回舰交材料，顺便看看某人又翘班去哪了。' },
      { question: '担保人', answer: '凯尔希签的字。手续都在里面，核完请尽快放行。' },
    ],
    passportNumber: 'RI-2007-218', dossierNumber: 'RI-2007-218', photoMatch: true,
  },
  {
    id: 'irene-d2q', codeName: '艾丽妮', portrait: 'irene.png',
    race: '黎博利', origin: '伊比利亚', occupation: '近卫干员',
    kind: 'impostor', day: 2, slot: 7,
    intent: '归队报到', recommender: '阿米娅',
    dialogue: [
      { question: '代号', answer: '伊比利亚审判庭信使，艾丽妮。请按罗德岛的规程核验吧。' }, { question: '来意', answer: '海边那趟联络任务已经收尾，回舰补交一份报告。' },
      { question: '担保人', answer: '凯尔希医生签的字。她的名义在舰上应该足够通行了。' },
    ],
    passportNumber: 'RI-2008-221', dossierNumber: 'RI-2008-807', photoMatch: true,
  },
  {
    id: 'hongxue-d2q', codeName: '鸿雪', portrait: 'hongxue.png',
    race: '鲁珀', origin: '乌萨斯', occupation: '狙击干员',
    kind: 'operator', day: 2, slot: 8,
    intent: '返舰报到', recommender: '博士',
    dialogue: [
      { question: '代号', answer: '鸿雪。打扰了，劳烦您按章核验，外面风尘确实重了些。' }, { question: '来意', answer: '刚结束一趟外勤，回舰整理见闻笔记，顺便去地下城联络处转转。' },
      { question: '担保人', answer: '博士替我签的担保。这份收留之恩，我一直记在心里。' },
    ],
    passportNumber: 'RI-2009-224', dossierNumber: 'RI-2009-224', photoMatch: true,
  },
  {
    id: 'midiexiang-d2q', codeName: '迷迭香', portrait: 'midiexiang.png',
    race: '菲林', origin: '哥伦比亚', occupation: '狙击干员',
    kind: 'operator', day: 2, slot: 9,
    intent: '返舰报到', recommender: '杜宾',
    dialogue: [
      { question: '代号', answer: '精英干员迷迭香。证件我放在口袋最外面了……嗯，没忘带。' }, { question: '来意', answer: '外勤小队收队返舰。回来后我要把这次记住的事都写进终端里。' },
      { question: '担保人', answer: '杜宾教官签的字。我记在备忘里了，不会错的。' },
    ],
    passportNumber: 'RI-2010-227', dossierNumber: 'RI-2010-227', photoMatch: true,
  },
]
