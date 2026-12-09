/**
 * 用途：第 3 天第二批候选池 —— 申请人（10 人：8 正常 + 2 入侵者）。
 *       破绽阶梯：照片不符。
 *       种族 / 出身 / 职业来自 prts.wiki 官方数据。
 * 输入：无。输出：DAY3_POOL2_APPLICANTS。
 * 依赖：@/types
 */
import type { Applicant } from '@/types'

export const DAY3_POOL2_APPLICANTS: Applicant[] = [
  {
    id: 'chengshan-d3q', codeName: '澄闪', portrait: 'chengshan.png',
    race: '菲林', origin: '维多利亚', occupation: '术师干员',
    kind: 'operator', day: 3, slot: 0,
    intent: '返舰报到', recommender: '嘉维尔',
    dialogue: [
      { question: '代号', answer: '您好，我是澄闪。那个……隔着玻璃应该不会有静电窜过去吧？' }, { question: '来意', answer: '外勤结束了回来报到，顺路在维多利亚镇上买了点甜面包分给大家。' },
      { question: '担保人', answer: '嘉维尔签的担保，她拍着我肩膀说路上别太拘谨，放开走就行。' },
    ],
    passportNumber: 'RI-3001-200', dossierNumber: 'RI-3001-200', photoMatch: true,
  },
  {
    id: 'linglan-d3q', codeName: '铃兰', portrait: 'linglan.png',
    race: '沃尔珀', origin: '东国', occupation: '辅助干员',
    kind: 'operator', day: 3, slot: 1,
    intent: '返舰报到', recommender: '芙蓉',
    dialogue: [
      { question: '代号', answer: '干员丽萨……啊不对，是干员铃兰！差点又顺嘴报了本名，对不起！' }, { question: '来意', answer: '轮换期满回舰报到，这些是外勤整理的笔记和材料，请您过目。' },
      { question: '担保人', answer: '芙蓉姐姐替我担保的，手续都是她手把手教我核对好的。' },
    ],
    passportNumber: 'RI-3002-203', dossierNumber: 'RI-3002-203', photoMatch: true,
  },
  {
    id: 'taojinniang-d3q', codeName: '桃金娘', portrait: 'taojinniang.png',
    race: '杜林', origin: '未公开', occupation: '先锋干员',
    kind: 'operator', day: 3, slot: 2,
    intent: '返舰报到', recommender: '临光',
    dialogue: [
      { question: '代号', answer: '杜林族大将军桃金娘来报到啦！喂，别低头往下看，我站在垫脚凳上呢！' }, { question: '来意', answer: '任务圆满收工回来述职，我这面小旗子都快挥出火星子了！' },
      { question: '担保人', answer: '临光替我做的保！大骑士说话算数，印章盖得可齐整了。' },
    ],
    passportNumber: 'RI-3003-206', dossierNumber: 'RI-3003-206', photoMatch: true,
  },
  {
    id: 'axiao-d3q', codeName: '阿消', portrait: 'axiao.png',
    race: '札拉克', origin: '龙门', occupation: '特种干员',
    kind: 'impostor', day: 3, slot: 3,
    intent: '归队报到', recommender: '塞雷娅',
    dialogue: [
      { question: '代号', answer: '龙门消防干员阿消报到！顺便检查过走廊灭火器压力表都在绿区！' }, { question: '来意', answer: '外勤灭火演练刚收尾，急着回舰补充高压水囊，麻烦快点核验！' },
      { question: '担保人', answer: '芙蓉签的担保！医疗部和消防安全一向配合得最紧密了！' },
    ],
    passportNumber: 'RI-3004-209', dossierNumber: 'RI-3004-209', photoMatch: false,
  },
  {
    id: 'kada-d3q', codeName: '卡达', portrait: 'kada.png',
    race: '札拉克', origin: '未公开', occupation: '术师干员',
    kind: 'operator', day: 3, slot: 4,
    intent: '返舰报到', recommender: '凯尔希',
    dialogue: [
      { question: '代号', answer: '嗨~这里是卡达的频道！放心放心，进闸口前我把镜头盖合上啦！' }, { question: '来意', answer: '外勤采风拍满三张存储卡，急着回宿舍剪片子呢，快放我进去吧！' },
      { question: '担保人', answer: '凯尔希医生签的字。她盯着我删掉两段涉密素材才肯盖章……' },
    ],
    passportNumber: 'RI-3005-212', dossierNumber: 'RI-3005-212', photoMatch: true,
  },
  {
    id: 'songguo-d3q', codeName: '松果', portrait: 'songguo.png',
    race: '黎博利', origin: '哥伦比亚', occupation: '狙击干员',
    kind: 'operator', day: 3, slot: 5,
    intent: '返舰报到', recommender: '阿米娅',
    dialogue: [
      { question: '代号', answer: '代号松果……您好。那个，请问窗口台面上有没有掉一颗我的备用螺钉？' }, { question: '来意', answer: '外勤回来报到。宿舍楼下有几块松动的地砖，一会儿我顺手拿射钉枪修一下。' },
      { question: '担保人', answer: '阿米娅小姐替我担保的，她说慢慢来不用慌。' },
    ],
    passportNumber: 'RI-3006-215', dossierNumber: 'RI-3006-215', photoMatch: true,
  },
  {
    id: 'xiyin-d3q', codeName: '稀音', portrait: 'xiyin.png',
    race: '皮洛萨', origin: '萨尔贡', occupation: '辅助干员',
    kind: 'operator', day: 3, slot: 6,
    intent: '返舰报到', recommender: '博士',
    dialogue: [
      { question: '代号', answer: '“摄影师稀音与辅助机器人镜头，向您致意。”……您好。' }, { question: '来意', answer: '外勤……轮换回来……底片和材料……镜头都收好了。' },
      { question: '担保人', answer: '“担保人是博士，签字页在夹层。”……是的，我核过。' },
    ],
    passportNumber: 'RI-3007-218', dossierNumber: 'RI-3007-218', photoMatch: true,
  },
  {
    id: 'kuai-d3q', codeName: '苦艾', portrait: 'kuai.png',
    race: '乌萨斯', origin: '乌萨斯', occupation: '术师干员',
    kind: 'impostor', day: 3, slot: 7,
    intent: '归队报到', recommender: '杜宾',
    dialogue: [
      { question: '代号', answer: '苦艾。……外头风冷，我刚从乌萨斯那条线撤下来，证件你拿去看吧。' }, { question: '来意', answer: '没别的事，外勤到期回来归队，顺便去补两颗提神糖。' },
      { question: '担保人', answer: '凯尔希医生签的字吧。我记得是医疗部那边一起转交过来的。' },
    ],
    passportNumber: 'RI-3008-221', dossierNumber: 'RI-3008-221', photoMatch: false,
  },
  {
    id: 'lainhard-d3q', codeName: '莱恩哈特', portrait: 'lainhard.png',
    race: '卡特斯', origin: '雷姆必拓', occupation: '术师干员',
    kind: 'operator', day: 3, slot: 8,
    intent: '返舰报到', recommender: '闪灵',
    dialogue: [
      { question: '代号', answer: '天灾信使莱恩哈特！要是没听过我名号也挺好，省得我又重讲一遍老故事。' }, { question: '来意', answer: '刚跑完雷姆必拓那边的外勤线回来述职，报告昨晚熬夜赶完了。' },
      { question: '担保人', answer: '闪灵帮我做的保，人家靠谱得很，字迹清清楚楚。' },
    ],
    passportNumber: 'RI-3009-224', dossierNumber: 'RI-3009-224', photoMatch: true,
  },
  {
    id: 'duanya-d3q', codeName: '断崖', portrait: 'duanya.png',
    race: '卡特斯', origin: '雷姆必拓', occupation: '近卫干员',
    kind: 'operator', day: 3, slot: 9,
    intent: '返舰报到', recommender: '银灰',
    dialogue: [
      { question: '代号', answer: '天灾信使护卫，断崖。按规矩办事，查完就放行。' }, { question: '来意', answer: '外勤收队回本部结账，别耽误我去财务那边领佣金。' },
      { question: '担保人', answer: '银灰签的担保。雇主信得过我，你照章核验就是。' },
    ],
    passportNumber: 'RI-3010-227', dossierNumber: 'RI-3010-227', photoMatch: true,
  },
]
