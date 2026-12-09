/**
 * 用途：第 4 天第二批候选池 —— 申请人（10 人：8 正常 + 2 入侵者）。
 *       破绽阶梯：档案状态（查无此人 / 已注销）。
 *       种族 / 出身 / 职业来自 prts.wiki 官方数据。
 * 输入：无。输出：DAY4_POOL2_APPLICANTS。
 * 依赖：@/types
 */
import type { Applicant } from '@/types'

export const DAY4_POOL2_APPLICANTS: Applicant[] = [
  {
    id: 'luotuo-d4q', codeName: '露托', portrait: 'luotuo.png',
    race: '札拉克', origin: '玻利瓦尔', occupation: '重装干员',
    kind: 'operator', day: 4, slot: 0,
    intent: '返舰报到', recommender: '临光',
    dialogue: [
      { question: '代号', answer: '露托。不过是个替战场收尾的人，名字你照纸上核就行。' }, { question: '来意', answer: '外派任务结束了，回舰报到。没什么事的话，我去训练室擦擦甲。' },
      { question: '担保人', answer: '临光签的担保。她见过我在阵前顶着的样子，信得过我。' },
    ],
    passportNumber: 'RI-4001-200', dossierNumber: 'RI-4001-200', photoMatch: true,
  },
  {
    id: 'dageda-d4q', codeName: '达格达', portrait: 'dageda.png',
    race: '菲林', origin: '维多利亚', occupation: '近卫干员',
    kind: 'operator', day: 4, slot: 1,
    intent: '返舰报到', recommender: '塞雷娅',
    dialogue: [
      { question: '代号', answer: '塔楼骑士伊莎贝尔·孟塔古——咳，照代号登记写达格达就行！别笑我这身打扮！' }, { question: '来意', answer: '轮换回舰交材料，顺便打磨一下钢爪，看有没有新的护卫差事。' },
      { question: '担保人', answer: '塞雷娅签的字。她的名号在册，您照规矩核验便是。' },
    ],
    passportNumber: 'RI-4002-203', dossierNumber: 'RI-4002-203', photoMatch: true,
  },
  {
    id: 'glaucus-d4q', codeName: '格劳克斯', portrait: 'glaucus.png',
    race: '未公开', origin: '阿戈尔地区', occupation: '辅助干员',
    kind: 'operator', day: 4, slot: 2,
    intent: '返舰报到', recommender: '凯尔希',
    dialogue: [
      { question: '代号', answer: '干员格劳克斯，阿戈尔地区出身。……请问核完证件我能直接回房间吗？' }, { question: '来意', answer: '电磁设备外场测试结束，回来述职，实验数据全备份好了。' },
      { question: '担保人', answer: '凯尔希医生担保的我。我的下肢复健和定期检查一直归她管。' },
    ],
    passportNumber: 'RI-4003-206', dossierNumber: 'RI-4003-206', photoMatch: true,
  },
  {
    id: 'weicao-d4q', codeName: '苇草', portrait: 'weicao.png',
    race: '德拉克', origin: '维多利亚', occupation: '先锋干员',
    kind: 'impostor', day: 4, slot: 3,
    intent: '归队报到', recommender: '阿米娅',
    dialogue: [
      { question: '代号', answer: '……叫我苇草就好。外面的夜风很静，我刚从维多利亚那边赶回来。' }, { question: '来意', answer: '外勤结束了，回来归队休整。火光和焦味……总算暂时离远了些。' },
      { question: '担保人', answer: '芙蓉替我签的担保。医疗部那边应该留着我的记录。' },
    ],
    passportNumber: 'RI-4004-209', dossierNumber: 'RI-4004-209', photoMatch: true,
  },
  {
    id: 'broca-d4q', codeName: '布洛卡', portrait: 'broca.png',
    race: '菲林', origin: '叙拉古', occupation: '近卫干员',
    kind: 'operator', day: 4, slot: 4,
    intent: '返舰报到', recommender: '博士',
    dialogue: [
      { question: '代号', answer: '叙拉古来的布洛卡。话不多，手续都在台面上了，别让我干多余的活。' }, { question: '来意', answer: '外勤收队回来交差，报告写得很短，反正该砸的都砸干净了。' },
      { question: '担保人', answer: '博士签的担保。虽然我看不惯大组织，但他的账我认。' },
    ],
    passportNumber: 'RI-4005-212', dossierNumber: 'RI-4005-212', photoMatch: true,
  },
  {
    id: 'jingzhe-d4q', codeName: '惊蛰', portrait: 'jingzhe.png',
    race: '麒麟', origin: '炎', occupation: '术师干员',
    kind: 'operator', day: 4, slot: 5,
    intent: '返舰报到', recommender: '杜宾',
    dialogue: [
      { question: '代号', answer: '惊蛰。本官同贵司签过搜查协议，莫要装作不认得——按章登记便是。' }, { question: '来意', answer: '炎国那边的卷宗暂且理清，返舰复命，顺道带了些官署茶点。' },
      { question: '担保人', answer: '杜宾教官作的保。军纪严明之人，签字断不会含糊。' },
    ],
    passportNumber: 'RI-4006-215', dossierNumber: 'RI-4006-215', photoMatch: true,
  },
  {
    id: 'zheguang-d4q', codeName: '折光', portrait: 'zheguang.png',
    race: '卡普里尼', origin: '莱塔尼亚', occupation: '术师干员',
    kind: 'operator', day: 4, slot: 6,
    intent: '返舰报到', recommender: '闪灵',
    dialogue: [
      { question: '代号', answer: '宝石鉴定师折光。左手还是右手的名片？开个玩笑，递进去的是正经通行证。' }, { question: '来意', answer: '轮换回舰交材料，顺便看看工程部有没有切碎什么不该切的高纯度原石。' },
      { question: '担保人', answer: '闪灵女士替我担保的。她做事滴水不漏，证件绝对齐整。' },
    ],
    passportNumber: 'RI-4007-218', dossierNumber: 'RI-4007-218', photoMatch: true,
  },
  {
    id: 'dianhu-d4q', codeName: '电弧', portrait: 'dianhu.png',
    race: '黎博利', origin: '乌萨斯', occupation: '辅助干员',
    kind: 'impostor', day: 4, slot: 7,
    intent: '归队报到', recommender: '银灰',
    dialogue: [
      { question: '代号', answer: '通讯与情报干员电弧。刚才走神差点撞门框，还好“小树”和“小轴”拽了我一把。' }, { question: '来意', answer: '乌萨斯那边外勤通讯节点调试完了，回舰报到交接日志。' },
      { question: '担保人', answer: '凯尔希医生签的担保函，我记得是跟授权口令一起批下来的。' },
    ],
    passportNumber: 'RI-4008-221', dossierNumber: 'RI-4008-221', photoMatch: true,
  },
  {
    id: 'yadao-d4q', codeName: '夜刀', portrait: 'yadao.png',
    race: '鬼', origin: '东国', occupation: '先锋干员',
    kind: 'operator', day: 4, slot: 8,
    intent: '返舰报到', recommender: '嘉维尔',
    dialogue: [
      { question: '代号', answer: '先锋干员夜刀。罗德岛的老面孔了，这副面具你应该见惯了吧。' }, { question: '来意', answer: '外勤带队任务结束回来述职，这批新人里有几个挺沉得住气的。' },
      { question: '担保人', answer: '嘉维尔签的担保。她的名字在册，随时可核。' },
    ],
    passportNumber: 'RI-4009-224', dossierNumber: 'RI-4009-224', photoMatch: true,
  },
  {
    id: 'surtr-d4q', codeName: '史尔特尔', portrait: 'surtr.png',
    race: '萨卡兹', origin: '不明', occupation: '近卫干员',
    kind: 'operator', day: 4, slot: 9,
    intent: '返舰报到', recommender: '芙蓉',
    dialogue: [
      { question: '代号', answer: '史尔特尔。多余的废话省了吧，别让我在这儿觉得无聊。' }, { question: '来意', answer: '外勤收队回来报到。食堂冷柜里还有冰淇淋吗？有的话快点盖章。' },
      { question: '担保人', answer: '芙蓉签的字。她啰嗦是啰嗦了点，手续倒没出过错。' },
    ],
    passportNumber: 'RI-4010-227', dossierNumber: 'RI-4010-227', photoMatch: true,
  },
]
