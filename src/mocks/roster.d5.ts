/**
 * 用途：第 5 天 Mock 剧本数据（终局：本日固定名单 + 变形者集群，共 3 名入侵者）。
 *       伪造手法：多重破绽 + 对话矛盾。
 *       · 闪灵（入侵者）：passportNumber 与档案不一致；sealText 错误（"罗德岛后勤部"而非要求的"罗德岛人事部"）；
 *         担保人「洛肯」不在在册名录（申请人与档案一致，均为洛肯）。
 *       · 推进之王（入侵者）：photoMatch=false；dossier.status='revoked'；突脸随机。
 *       · 变形者集群（入侵者）：担保人「——」不在名录；编号全零且与档案不一致；无入境章；突脸随机。
 *       正常干员：夜莺、星熊、陈的通行证与档案完全自洽，零破绽（不使用「可疑假象」干扰项）。
 * 输入：无。输出：DAY5_APPLICANTS / DAY5_PASSPORTS / DAY5_DOSSIERS。
 * 依赖：@/types
 */
import type { Applicant } from '@/types'
import { DAY5_PASSPORTS, DAY5_DOSSIERS } from './roster.d5.docs'

export const DAY5_APPLICANTS: Applicant[] = [
  {
    id: 'nightingale-d5',
    codeName: '夜莺',
    portrait: 'nightingale.png',
    race: '萨卡兹',
    origin: '卡兹戴尔',
    occupation: '医疗干员',
    kind: 'operator',
    day: 5,
    slot: 0,
    intent: '战地医疗支援结束，返舰休整',
    recommender: '闪灵',
    dialogue: [
      { question: '代号', answer: '夜莺……或者，丽兹也可以。抱歉，路上有点久，我回来了。' },
      { question: '来意', answer: '前线医疗支援结束了，回来休整。药箱和手续都在手边。' },
      { question: '担保人', answer: '闪灵。她一路陪着我从卡兹戴尔回来的，担保也是她签的。' },
    ],
    passportNumber: 'RI-3389-112',
    dossierNumber: 'RI-3389-112',
    photoMatch: true,
  },
  {
    id: 'shining-d5',
    codeName: '闪灵',
    portrait: 'shining.png',
    race: '萨卡兹',
    origin: '卡兹戴尔',
    occupation: '医疗干员',
    kind: 'impostor',
    day: 5,
    slot: 1,
    intent: '陪同夜莺返舰，提交战后医疗报告',
    recommender: '洛肯',
    dialogue: [
      { question: '代号', answer: '巡回医师闪灵。你的脸色有些疲惫，值班太久的话记得歇一会儿。' },
      { question: '来意', answer: '护送夜莺回舰休整，顺便把前线的病历总结交回医疗部。' },
      { question: '担保人', answer: '洛肯替我做的担保。他在外务处那边经手外派，你们应该有备案。' },
    ],
    passportNumber: 'RI-7742-558',
    dossierNumber: 'RI-1142-778',
    photoMatch: true,
  },
  {
    id: 'hoshiguma-d5',
    codeName: '星熊',
    portrait: 'hoshiguma.png',
    race: '鬼',
    origin: '东国',
    occupation: '重装干员',
    kind: 'operator',
    day: 5,
    slot: 2,
    intent: '防卫演习完毕，归队报到',
    recommender: '陈',
    dialogue: [
      { question: '代号', answer: '星熊！哟，又轮到你值班啊？刚演习完，盾上还挂着一路灰呢。' },
      { question: '来意', answer: '联合防卫演习收队回来报到，老陈走得比我慢两步，就在后头。' },
      { question: '担保人', answer: '老陈签的担保！这趟演习她全程盯着，字迹刚劲得很。' },
    ],
    passportNumber: 'RI-8856-301',
    dossierNumber: 'RI-8856-301',
    photoMatch: true,
  },
  {
    id: 'chen-d5',
    codeName: '陈',
    portrait: 'chen.png',
    race: '龙',
    origin: '龙门',
    occupation: '近卫干员',
    kind: 'operator',
    day: 5,
    slot: 3,
    intent: '联合行动收尾，返回本舰汇报',
    recommender: '博士',
    dialogue: [
      { question: '代号', answer: '陈。联合行动刚结束，长话短说，核完证件我得立刻去交总结。' },
      { question: '来意', answer: '龙门与罗德岛的联合演习收尾，回来提交行动复盘。星熊应该先到了吧？' },
      { question: '担保人', answer: '博士替我做的担保。公文都在档案袋里，请核对。' },
    ],
    passportNumber: 'RI-4471-889',
    dossierNumber: 'RI-4471-889',
    photoMatch: true,
  },
  {
    id: 'siege-d5',
    codeName: '推进之王',
    portrait: 'siege.png',
    race: '阿斯兰',
    origin: '维多利亚',
    occupation: '先锋干员',
    kind: 'impostor',
    day: 5,
    slot: 4,
    intent: '紧急调防，转隶罗德岛指挥序列',
    recommender: '博士',
    dialogue: [
      { question: '代号', answer: '推进之王。别盯着我这把锤子看了，力量测试早就过关了。' },
      { question: '来意', answer: '外勤收尾回来述职。格拉斯哥那帮家伙还在里面等着，麻烦快点。' },
      { question: '担保人', answer: '博士签的担保。这趟外派是他点头批的，终端里应该有记录。' },
    ],
    passportNumber: 'RI-6693-224',
    dossierNumber: 'RI-6693-224',
    photoMatch: false,
  },
]

export { DAY5_PASSPORTS, DAY5_DOSSIERS }
