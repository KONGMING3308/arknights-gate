/**
 * 用途：第 5 天第二批候选池 —— 申请人（10 人：8 正常 + 2 入侵者）。
 *       破绽阶梯：多重破绽（编号+印章 / 照片+担保人）。
 *       种族 / 出身 / 职业来自 prts.wiki 官方数据。
 * 输入：无。输出：DAY5_POOL2_APPLICANTS。
 * 依赖：@/types
 */
import type { Applicant } from '@/types'

export const DAY5_POOL2_APPLICANTS: Applicant[] = [
  {
    id: 'cuoe-d5q', codeName: '嵯峨', portrait: 'cuoe.png',
    race: '佩洛', origin: '东国', occupation: '先锋干员',
    kind: 'operator', day: 5, slot: 0,
    intent: '返舰报到', recommender: '凯尔希',
    dialogue: [
      { question: '代号', answer: '小僧名唤嵯峨，是一名云游僧！咳咳，这种正式场合确实该端庄些……请问可以了吗？' }, { question: '来意', answer: '在外云游化缘兼外勤已毕，今日返舰报到，顺道想讨碗油豆腐纳豆拌饭！' },
      { question: '担保人', answer: '凯尔希施主替小僧作的保，初登本舰时便承蒙她照拂至今。' },
    ],
    passportNumber: 'RI-5001-200', dossierNumber: 'RI-5001-200', photoMatch: true,
  },
  {
    id: 'hongzhun-d5q', codeName: '红隼', portrait: 'hongzhun.png',
    race: '黎博利', origin: '萨尔贡', occupation: '先锋干员',
    kind: 'operator', day: 5, slot: 1,
    intent: '返舰报到', recommender: '阿米娅',
    dialogue: [
      { question: '代号', answer: '红隼。站在哪儿哪儿就是家，证件你照规矩翻，我晒会儿走廊的太阳。' }, { question: '来意', answer: '萨尔贡那趟护航轮换回来啦，交完材料今晚找几个能喝的喝一杯！' },
      { question: '担保人', answer: '阿米娅替我签的担保，她亲自过问过这趟返舰行程。' },
    ],
    passportNumber: 'RI-5002-203', dossierNumber: 'RI-5002-203', photoMatch: true,
  },
  {
    id: 'shuangye-d5q', codeName: '霜叶', portrait: 'shuangye.png',
    race: '沃尔珀', origin: '哥伦比亚', occupation: '近卫干员',
    kind: 'operator', day: 5, slot: 2,
    intent: '返舰报到', recommender: '博士',
    dialogue: [
      { question: '代号', answer: '霜叶，前佣兵。请稍微隔开一点距离，证件从窗口递进去了。' }, { question: '来意', answer: '外勤侦察收尾，回来交书面报告，顺便去耳机店修一下随身听。' },
      { question: '担保人', answer: '博士替我做的保。疗养舱那阵子多亏他照看，手续都是他签的。' },
    ],
    passportNumber: 'RI-5003-206', dossierNumber: 'RI-5003-206', photoMatch: true,
  },
  {
    id: 'estelle-d5q', codeName: '艾丝黛尔', portrait: 'estelle.png',
    race: '阿达克利斯', origin: '未公开', occupation: '近卫干员',
    kind: 'impostor', day: 5, slot: 3,
    intent: '归队报到', recommender: '杜宾',
    dialogue: [
      { question: '代号', answer: '您、您好，我是艾丝黛尔……对不起，我尽量低着头，不会把玻璃顶裂的……' }, { question: '来意', answer: '外勤结束了回来归队，对了，刚才在甲板外头好像没看见我的小鸟……' },
      { question: '担保人', answer: '芙蓉签的担保吧……医疗部的人一向都挺照顾我的，应该没错。' },
    ],
    passportNumber: 'RI-5004-209', dossierNumber: 'RI-5004-803', photoMatch: true,
  },
  {
    id: 'kafka-d5q', codeName: '卡夫卡', portrait: 'kafka.png',
    race: '黎博利', origin: '哥伦比亚', occupation: '特种干员',
    kind: 'operator', day: 5, slot: 4,
    intent: '返舰报到', recommender: '闪灵',
    dialogue: [
      { question: '代号', answer: '找卡夫卡？嘘，当我是个普通园艺师就行啦！放心，剪刀好好收在工具包里呢。' }, { question: '来意', answer: '外勤收队回来交差，顺便带了两盆少见的哥伦比亚盆栽苗。' },
      { question: '担保人', answer: '闪灵签的担保，她叮嘱我进闸口别耍小聪明，我可乖着呢。' },
    ],
    passportNumber: 'RI-5005-212', dossierNumber: 'RI-5005-212', photoMatch: true,
  },
  {
    id: 'paopao-d5q', codeName: '泡泡', portrait: 'paopao.png',
    race: '塞拉托', origin: '萨尔贡', occupation: '重装干员',
    kind: 'operator', day: 5, slot: 5,
    intent: '返舰报到', recommender: '银灰',
    dialogue: [
      { question: '代号', answer: '我叫泡泡！是部落里最弱的，但总有一天要练成第二强！不许盯着我头上的角发呆哦！' }, { question: '来意', answer: '外勤训练结束回来报到！今天我搬圆木都没喘气，快放我进去找训练场！' },
      { question: '担保人', answer: '银灰大叔签的担保！他说只要我守规矩，这笔账他认！' },
    ],
    passportNumber: 'RI-5006-215', dossierNumber: 'RI-5006-215', photoMatch: true,
  },
  {
    id: 'heguo-d5q', codeName: '褐果', portrait: 'heguo.png',
    race: '杜林', origin: '未公开', occupation: '医疗干员',
    kind: 'operator', day: 5, slot: 6,
    intent: '返舰报到', recommender: '嘉维尔',
    dialogue: [
      { question: '代号', answer: '医疗干员褐果。外面风浪不错，刚在甲板吹了会儿风才进来，证件请过目。' }, { question: '来意', answer: '外派巡诊轮换回舰，顺便带了些沿途拍的高山湖泊照片整理归档。' },
      { question: '担保人', answer: '嘉维尔女士替我担保的，手续齐全，您按流程核验即可。' },
    ],
    passportNumber: 'RI-5007-218', dossierNumber: 'RI-5007-218', photoMatch: true,
  },
  {
    id: 'yujinxiang-d5q', codeName: '郁金香', portrait: 'yujinxiang.png',
    race: '斐迪亚', origin: '伊比利亚', occupation: '先锋干员',
    kind: 'impostor', day: 5, slot: 7,
    intent: '归队报到', recommender: '艾尔文',
    dialogue: [
      { question: '代号', answer: '郁金香，先锋干员。表上都写清楚了，按规程核验吧。' }, { question: '来意', answer: '外勤轮换回舰归队，没什么需要补充的，看档案就行。' },
      { question: '担保人', answer: '艾尔文签的担保。他在外派联络组，档案库里查得到。' },
    ],
    passportNumber: 'RI-5008-221', dossierNumber: 'RI-5008-221', photoMatch: false,
  },
  {
    id: 'mila-d5q', codeName: '蜜蜡', portrait: 'mila.png',
    race: '卡普里尼', origin: '萨尔贡', occupation: '术师干员',
    kind: 'operator', day: 5, slot: 8,
    intent: '返舰报到', recommender: '临光',
    dialogue: [
      { question: '代号', answer: '……啊，抱歉走神了！我叫蜜蜡——蜜蜡、蜜蜡，嗯没记错，是家族新给我取的代号！' }, { question: '来意', answer: '沙漠那边的外勤收队回来述职，顺便给姐姐带了封家信。' },
      { question: '担保人', answer: '临光小姐替我担保的，她说进罗德岛照着规程递材料就没问题。' },
    ],
    passportNumber: 'RI-5009-224', dossierNumber: 'RI-5009-224', photoMatch: true,
  },
  {
    id: 'weifeng-d5q', codeName: '微风', portrait: 'weifeng.png',
    race: '沃尔珀', origin: '维多利亚', occupation: '医疗干员',
    kind: 'operator', day: 5, slot: 9,
    intent: '返舰报到', recommender: '塞雷娅',
    dialogue: [
      { question: '代号', answer: '多伦郡来的游学者微风，正式礼仪太繁琐就免了吧，证件递进去了。' }, { question: '来意', answer: '外勤医疗任务结束回舰，这箱配好的草药剂请帮我递轻一点。' },
      { question: '担保人', answer: '塞雷娅签的担保，签名就在推荐函最底下，清清楚楚。' },
    ],
    passportNumber: 'RI-5010-227', dossierNumber: 'RI-5010-227', photoMatch: true,
  },
]
