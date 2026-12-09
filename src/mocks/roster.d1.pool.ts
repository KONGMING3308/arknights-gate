/**
 * 用途：第 1 天候选池 —— 申请人（10 人：8 正常 + 2 入侵者）。
 *       破绽阶梯：印章（污损 / 机构不符）。
 *       种族 / 出身 / 职业均来自 prts.wiki 官方数据。
 * 输入：无。输出：DAY1_POOL_APPLICANTS。
 * 依赖：@/types
 */
import type { Applicant } from '@/types'

export const DAY1_POOL_APPLICANTS: Applicant[] = [
  {
    id: 'skadi-d1p', codeName: '斯卡蒂', portrait: 'skadi.png',
    race: '未公开', origin: '阿戈尔', occupation: '近卫干员',
    kind: 'operator', day: 1, slot: 0,
    intent: '返舰报到', recommender: '阿米娅',
    dialogue: [
      { question: '代号', answer: '斯卡蒂。不用离我太近，隔着玻璃核对就行。' }, { question: '来意', answer: '外勤告一段落，回舰交个差。办完我就回宿舍。' },
      { question: '担保人', answer: '阿米娅签过字了，纸都在你手边。' },
    ],
    passportNumber: 'RI-1001-600', dossierNumber: 'RI-1001-100', photoMatch: true,
  },
  {
    id: 'specter-d1p', codeName: '幽灵鲨', portrait: 'specter.png',
    race: '未公开', origin: '阿戈尔', occupation: '近卫干员',
    kind: 'operator', day: 1, slot: 1,
    intent: '返舰述职', recommender: '博士',
    dialogue: [
      { question: '代号', answer: '幽灵鲨。怎么，这扇窗里的人今天看着格外认真呢。' }, { question: '来意', answer: '外勤收队回来做定期复查，顺道把手续补了。' },
      { question: '担保人', answer: '博士早就打过招呼了，您核对便是，不必拘谨。' },
    ],
    passportNumber: 'RI-1002-607', dossierNumber: 'RI-1002-107', photoMatch: true,
  },
  {
    id: 'platinum-d1p', codeName: '白金', portrait: 'platinum.png',
    race: '库兰塔', origin: '卡西米尔', occupation: '狙击干员',
    kind: 'operator', day: 1, slot: 2,
    intent: '返舰交接', recommender: '杜宾',
    dialogue: [
      { question: '代号', answer: '白金。照片拍得还行吧？别盯着我看，赶紧核号。' }, { question: '来意', answer: '活儿干完了，回来歇两天。卡西米尔那边风大得要命。' },
      { question: '担保人', answer: '杜宾教官。推荐表折在夹层里，自己翻。' },
    ],
    passportNumber: 'RI-1003-114', dossierNumber: 'RI-1003-114', photoMatch: true,
  },
  {
    id: 'bluepoison-d1p', codeName: '蓝毒', portrait: 'bluepoison.png',
    race: '安努拉', origin: '未公开', occupation: '狙击干员',
    kind: 'impostor', day: 1, slot: 3,
    intent: '归队报到', recommender: '闪灵',
    dialogue: [
      { question: '代号', answer: '蓝毒。不用紧张，我没带毒剂进闸口，手续都在这里了。' }, { question: '来意', answer: '野外采样刚收尾，回来交报告，顺便烤点新配方的甜点。' },
      { question: '担保人', answer: '闪灵医生帮我签的字，档案袋里应该留了底。' },
    ],
    passportNumber: 'RI-1004-121', dossierNumber: 'RI-1004-121', photoMatch: true,
  },
  {
    id: 'ptilopsis-d1p', codeName: '白面鸮', portrait: 'ptilopsis.png',
    race: '黎博利', origin: '哥伦比亚', occupation: '医疗干员',
    kind: 'operator', day: 1, slot: 4,
    intent: '返舰休整', recommender: '银灰',
    dialogue: [
      { question: '代号', answer: '白面鸮，前莱茵生命数据维护员。证件已提交，等待校验指令。' }, { question: '来意', answer: '例行返舰报备。无异常状态，请求接入本舰区域。' },
      { question: '担保人', answer: '担保人条目：银灰。备案信息已同步，可检索核验。' },
    ],
    passportNumber: 'RI-1005-128', dossierNumber: 'RI-1005-128', photoMatch: true,
  },
  {
    id: 'liskarm-d1p', codeName: '雷蛇', portrait: 'liskarm.png',
    race: '瓦伊凡', origin: '瓦伊凡', occupation: '重装干员',
    kind: 'operator', day: 1, slot: 5,
    intent: '返舰报到', recommender: '嘉维尔',
    dialogue: [
      { question: '代号', answer: '重装干员雷蛇，黑钢国际派遣。请按规程核验。' }, { question: '来意', answer: '前线驻防换班返舰，回来补齐弹药和护具检修。' },
      { question: '担保人', answer: '嘉维尔开的担保函。她签字向来龙飞凤舞，不过印是准的。' },
    ],
    passportNumber: 'RI-1006-135', dossierNumber: 'RI-1006-135', photoMatch: true,
  },
  {
    id: 'pramanix-d1p', codeName: '初雪', portrait: 'pramanix.png',
    race: '菲林', origin: '谢拉格', occupation: '辅助干员',
    kind: 'operator', day: 1, slot: 6,
    intent: '返舰述职', recommender: '芙蓉',
    dialogue: [
      { question: '代号', answer: '初雪。嘘，我可不是溜出来的——这次是正经走完流程回来的。' }, { question: '来意', answer: '谢拉格那边的仪式暂告一段，回舰交接几份文书，顺便喘口气。' },
      { question: '担保人', answer: '芙蓉替我做的担保，手续都是她盯着办齐的。' },
    ],
    passportNumber: 'RI-1007-142', dossierNumber: 'RI-1007-142', photoMatch: true,
  },
  {
    id: 'cliffheart-d1p', codeName: '崖心', portrait: 'cliffheart.png',
    race: '菲林', origin: '谢拉格', occupation: '特种干员',
    kind: 'impostor', day: 1, slot: 7,
    intent: '归队报到', recommender: '临光',
    dialogue: [
      { question: '代号', answer: '崖心！这闸口新换了灯吧？亮得眼睛都快睁不开了。' }, { question: '来意', answer: '刚从外头攀完岩顺道回舰报到，对了，行李今天不用开箱吧？' },
      { question: '担保人', answer: '银灰。我哥替我打过招呼了，留了位置的。' },
    ],
    passportNumber: 'RI-1008-149', dossierNumber: 'RI-1008-149', photoMatch: true,
    dialogueConflict: '自称担保人是银灰，与证件上的临光不符',
  },
  {
    id: 'matterhorn-d1p', codeName: '角峰', portrait: 'matterhorn.png',
    race: '丰蹄', origin: '谢拉格', occupation: '重装干员',
    kind: 'operator', day: 1, slot: 8,
    intent: '返舰补给', recommender: '塞雷娅',
    dialogue: [
      { question: '代号', answer: '雪境护卫角峰，向您致礼。赶了三天路，风尘仆仆的见谅。' }, { question: '来意', answer: '外派任务收队返舰，交完述职报告打算先去食堂做顿热饭。' },
      { question: '担保人', answer: '塞雷娅签的担保，公函和印章都在里面，请查验。' },
    ],
    passportNumber: 'RI-1009-156', dossierNumber: 'RI-1009-156', photoMatch: true,
  },
  {
    id: 'cuora-d1p', codeName: '蛇屠箱', portrait: 'cuora.png',
    race: '匹特拉姆', origin: '未公开', occupation: '重装干员',
    kind: 'operator', day: 1, slot: 9,
    intent: '返舰休整', recommender: '凯尔希',
    dialogue: [
      { question: '代号', answer: '蛇屠箱！本垒打那个蛇屠箱！唔，证件应该没拿反吧？' }, { question: '来意', answer: '外派回来啦，兜里还揣着新捡的球，办完手续我就回宿舍！' },
      { question: '担保人', answer: '凯尔希医生签的字！她说只要把纸交给你就能进去了。' },
    ],
    passportNumber: 'RI-1010-163', dossierNumber: 'RI-1010-163', photoMatch: true,
  },
]
