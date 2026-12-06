// 关卡定义（所有单元共用）。每个单元的题库在 units/ 文件夹里，一个单元一个文件。
// 题型：spell（听写拼写） choice（选择，可带朗读/短文） order（连词成句）

const MODULES = [
  {
    id: "spell",
    icon: "✏️",
    title: "单词听写",
    desc: "听发音，拼出单词",
    tip: "试卷里 goods、services、spend、drinks、sale 写错了，这里多练几遍！",
    perRound: 10,
  },
  {
    id: "verb",
    icon: "🧩",
    title: "动词选一选",
    desc: "want / need / pay / put / wait / save …",
    tip: "选词填空错得最多。记住固定搭配：pay for、put…in、wait for、save up。",
    perRound: 10,
  },
  {
    id: "question",
    icon: "❓",
    title: "问句我会写",
    desc: "看答句，排出正确的问句",
    tip: "根据答句写问句是最大的弱项。先看答句，再想问句的“骨架”。",
    perRound: 10,
  },
  {
    id: "listen",
    icon: "🎧",
    title: "听问句选答句",
    desc: "分清 be going to 和过去式",
    tip: "问句里有 going to 就答将来；有 did / yesterday 就答过去。",
    perRound: 10,
  },
  {
    id: "read",
    icon: "📖",
    title: "阅读小侦探",
    desc: "读短文，判断对错 / 选答案",
    tip: "做判断题时，一定回到短文里找到那一句再下结论。",
    perRound: 10,
  },
  {
    id: "dialog",
    icon: "💬",
    title: "补全对话",
    desc: "看上下文，选出合适的句子",
    tip: "看空格后面一句是怎么回答的，就知道空格里该问什么。",
    perRound: 8,
  },
  {
    id: "write",
    icon: "📝",
    title: "写作好句子",
    desc: "改错句 + 排好句，为作文打基础",
    tip: "作文要写够 6 句：有多少钱、想买什么、打算怎么做、价格怎样、建议。",
    perRound: 10,
  },
];


const UNITS = [];
