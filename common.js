// 关卡定义（所有单元共用，单元可以用 mods 覆盖标题 / 说明 / 提示）。每个单元的题库在 units/ 文件夹里，一个单元一个文件。
// 题型：spell（听写拼写） choice（选择，可带朗读/短文） order（连词成句）

const MODULES = [
  {
    id: "spell",
    icon: "✏️",
    title: "单词听写",
    desc: "听发音，拼出单词",
    tip: "听不清可以点“慢速”。写错了没关系，照着正确拼写再写一遍就记住了。",
    perRound: 10,
  },
  {
    id: "verb",
    icon: "🧩",
    title: "词语选一选",
    desc: "选出正确的词填空",
    tip: "先把整句话读完，再看哪个词最合适。",
    perRound: 10,
  },
  {
    id: "question",
    icon: "❓",
    title: "问句我会写",
    desc: "看答句，排出正确的问句",
    tip: "先看答句，再想问句的“骨架”：疑问词 + 助动词 + 主语 + 动词。",
    perRound: 10,
  },
  {
    id: "listen",
    icon: "🎧",
    title: "听问句选答句",
    desc: "听问句，选出合适的答句",
    tip: "先听清问句开头：What / Where / How / Did / Is … 开头不同，答法不同。",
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
    tip: "写完检查：句子开头大写，句末有标点，每句都有动词。",
    perRound: 10,
  },
];


const UNITS = [];
