// Unit 2 Getting together：聚会与活动 · 一般过去时（made / sang / wore / ran / won / began / woke）
(function () {
// 课本 Appendix 4 Useful expressions（常用表达法）原句
const BOOK = [
  {"type": "order", "hint": "你中秋假期过得怎么样？", "answer": "How was your Mid-Autumn Festival holiday ?"},
  {"type": "order", "hint": "你们去旅行了吗？", "answer": "Did you take a trip ?", "exp": "take a trip：去旅行。Did 后面用原形 take。"},
  {"type": "order", "hint": "你们吃月饼了吗？", "answer": "Did you eat mooncakes ?", "exp": "Did 后面用原形 eat。"},
  {"type": "order", "hint": "我和妈妈上周日去看了一场马拉松比赛。", "answer": "My mother and I went to a marathon on Sunday .", "exp": "别人放前面，自己放后面：My mother and I。"},
  {"type": "order", "hint": "你喜欢它哪一点？", "answer": "What did you like about it ?"},
  {"type": "order", "hint": "我喜欢看参赛者跑步。", "answer": "I liked watching the runners .", "exp": "like + 动词 ing：liked watching。"},
  {"type": "order", "hint": "你上周末做什么了？", "answer": "What did you do last weekend ?"},
  {"type": "choice", "q": "Did you take a trip?", "options": ["No, we didn't.", "No, we don't.", "No, we weren't."], "answer": "No, we didn't.", "exp": "Did you …? → Yes, we did. / No, we didn't."},
  {"type": "choice", "q": "Did you eat mooncakes?", "options": ["Yes, we did.", "Yes, we do.", "Yes, we were."], "answer": "Yes, we did.", "exp": "Did you …? → Yes, we did."},
  {"type": "choice", "q": "What did you like about it?", "options": ["I liked watching the runners.", "Yes, I liked it.", "It was on Sunday."], "answer": "I liked watching the runners.", "exp": "What 开头不能用 Yes / No 回答。"},
  {"type": "choice", "q": "How was your Mid-Autumn Festival holiday?", "options": ["It was great!", "It is the Mid-Autumn Festival.", "Yes, it was."], "answer": "It was great!", "exp": "How was …? → It was great!"},
];

const SPELL = [
  { answer: ["paste"], cn: "粘贴", sentence: "We paste red paper on the door.", note: "p-a-s-t-e，结尾有 e。" },
  { answer: ["dress"], cn: "连衣裙；穿衣服", sentence: "She wore a beautiful dress.", note: "d-r-e-s-s，两个 s。" },
  { answer: ["gala"], cn: "演出；庆典", sentence: "We watched the Spring Festival Gala.", note: "g-a-l-a。" },
  { answer: ["marathon"], cn: "马拉松", sentence: "My dad ran in the marathon.", note: "mar-a-thon。" },
  { answer: ["race"], cn: "赛跑；比赛", sentence: "John won the race.", note: "r-a-c-e。" },
  { answer: ["ran"], cn: "跑（run 的过去式）", sentence: "He ran very fast.", note: "run → ran，u 变 a。" },
  { answer: ["cheer"], cn: "欢呼；加油", sentence: "Let's cheer for our class!", note: "ch + eer，两个 e。" },
  { answer: ["writer"], cn: "作家", sentence: "I met a writer at the book fair.", note: "write + r，w 不发音但要写。" },
  { answer: ["made"], cn: "做（make 的过去式）", sentence: "We made dumplings together.", note: "make → made，不是 maked。" },
  { answer: ["sang"], cn: "唱（sing 的过去式）", sentence: "We sang songs at the party.", note: "sing → sang，i 变 a。" },
  { answer: ["wore"], cn: "穿；戴（wear 的过去式）", sentence: "I wore my new shoes yesterday.", note: "wear → wore。" },
  { answer: ["yesterday"], cn: "昨天", sentence: "I went to a book fair yesterday.", note: "yes-ter-day。" },
  { answer: ["notice"], cn: "通知", sentence: "Please read the notice.", note: "no-tice，结尾是 ce。" },
  { answer: ["woke"], cn: "醒来（wake 的过去式）", sentence: "I woke up at six this morning.", note: "wake → woke。" },
  { answer: ["later"], cn: "后来；随后", sentence: "Two hours later, the race began.", note: "late + r。" },
  { answer: ["judge"], cn: "裁判；评委", sentence: "Miss White was the judge.", note: "j-u-d-g-e，中间有个 d。" },
  { answer: ["began"], cn: "开始（begin 的过去式）", sentence: "The gala began at eight o'clock.", note: "begin → began，i 变 a。" },
  { answer: ["won"], cn: "赢（win 的过去式）", sentence: "Our class won the race.", note: "win → won，i 变 o。" },
  { answer: ["winner"], cn: "获胜者", sentence: "Sarah was the winner.", note: "win + n + er，两个 n。" },
  { answer: ["exciting"], cn: "令人兴奋的", sentence: "It was an exciting day.", note: "ex-cit-ing。" },
];

const VERB = [
  { q: "My family ___ dumplings together last night.", options: ["made", "make", "makes", "making"], answer: "made", exp: "last night 用过去式：make → made。" },
  { q: "We ___ songs at the school gala yesterday.", options: ["sang", "sing", "sings", "singing"], answer: "sang", exp: "sing → sang。" },
  { q: "She ___ a red dress to the party yesterday.", options: ["wore", "wear", "wears", "wearing"], answer: "wore", exp: "wear → wore。" },
  { q: "Dad ___ in the marathon last Sunday.", options: ["ran", "run", "runs", "running"], answer: "ran", exp: "run → ran。" },
  { q: "Our class ___ the race! We were so happy.", options: ["won", "win", "wins", "winning"], answer: "won", exp: "win → won。" },
  { q: "The gala ___ at seven o'clock last night.", options: ["began", "begin", "begins", "beginning"], answer: "began", exp: "begin → began。" },
  { q: "I ___ up at six yesterday morning.", options: ["woke", "wake", "wakes", "waking"], answer: "woke", exp: "wake up 醒来；过去式 woke up。" },
  { q: "I ___ a book about space at the book fair yesterday.", options: ["read", "reads", "readed", "reading"], answer: "read", exp: "read 的过去式还是 read（写法一样，读音变成 /red/）。" },
  { q: "We ___ for the runners. \"Come on! Come on!\"", options: ["cheered", "cheer", "cheers", "cheering"], answer: "cheered", exp: "cheer for … 为……加油；过去式直接加 ed。" },
  { q: "Did you ___ a costume to the party?", options: ["wear", "wore", "wears", "wearing"], answer: "wear", exp: "Did 后面用原形 wear。" },
  { q: "We ___ down together: Ten, nine, eight …", options: ["counted", "pasted", "cheered", "woke"], answer: "counted", exp: "count down 倒计时。" },
  { q: "Grandpa ___ red paper on the door before the Spring Festival.", options: ["pasted", "counted", "wore", "ran"], answer: "pasted", exp: "paste … on …：把……贴在……上。" },
  { q: "The race was very ___. Everyone cheered loudly.", options: ["exciting", "excite", "winner", "later"], answer: "exciting", exp: "形容事情“令人兴奋”用 exciting。" },
  { q: "He didn't ___ the race, but he was happy.", options: ["win", "won", "wins", "winning"], answer: "win", exp: "didn't + 动词原形。" },
  { q: "First we had dinner. Two hours ___, we watched the gala.", options: ["later", "ever", "yesterday", "as"], answer: "later", exp: "two hours later：两小时后。" },
  { q: "Who ___ the winner of the singing contest?", options: ["was", "were", "did", "do"], answer: "was", exp: "问“谁是获胜者”：Who was the winner?" },
];

const QUESTION = [
  { type: "order", hint: "— I went to a book fair.", answer: "What did you do yesterday ?", exp: "问过去做了什么：What did you do + 过去时间?" },
  { type: "order", hint: "— Yes, I did. It was great.", answer: "Did you watch the gala ?", exp: "答 Yes, I did. → 问 Did you …?" },
  { type: "order", hint: "— Zhang Peng won the race.", answer: "Who won the race ?", exp: "问“谁赢了”：Who won …? Who 做主语，不需要 did。" },
  { type: "order", hint: "— It began at eight o'clock.", answer: "When did the gala begin ?", exp: "did 后面用原形 begin。" },
  { type: "order", hint: "— I wore a blue dress.", answer: "What did you wear to the party ?", exp: "wore → did … wear。" },
  { type: "order", hint: "— Yes, he did. He ran very fast.", answer: "Did your dad run in the marathon ?", exp: "Did + 主语 + 动词原形 run。" },
  { type: "order", hint: "— It was in the school library.", answer: "Where was the book fair ?", exp: "答句 It was in … → 问 Where was …?" },
  { type: "order", hint: "— It was exciting.", answer: "How was the party ?", exp: "How was …? 问“……怎么样”。" },
  { type: "order", hint: "— We made dumplings.", answer: "What did you make with your family ?", exp: "made → did … make。" },
  { type: "order", hint: "— Miss White was the judge.", answer: "Who was the judge ?", exp: "Who was …? 问“谁是……”。" },
  { type: "choice", q: "— ______?\n— We sang and danced.", options: ["What did you do at the party?", "What did you did at the party?", "What do you do at the party yesterday?"], answer: "What did you do at the party?", exp: "did 后面用原形 do。" },
  { type: "choice", q: "— ______?\n— No, he didn't. He ran too slowly.", options: ["Did he win the race?", "Did he won the race?", "Was he win the race?"], answer: "Did he win the race?", exp: "Did + 主语 + 动词原形 win。" },
  { type: "choice", q: "— ______?\n— Yes, I did. I read two books.", options: ["Did you read any books?", "Were you read any books?", "Do you read any books yesterday?"], answer: "Did you read any books?", exp: "答 Yes, I did. → Did you …?" },
  { type: "choice", q: "— ______?\n— It began at 9:00.", options: ["When did the race begin?", "When did the race began?", "When was the race begin?"], answer: "When did the race begin?", exp: "did 和 began 不能一起用，did 后面用原形 begin。" },
];

const LISTEN = [
  { say: "What did you do last night?", options: ["I watched a gala with my family.", "I'm going to watch a gala."], answer: "I watched a gala with my family.", exp: "did … last night 是过去，用过去式 watched。" },
  { say: "Who won the race?", options: ["Sarah did.", "Yes, she did."], answer: "Sarah did.", exp: "Who 问“谁”，不能用 Yes / No 回答。" },
  { say: "Did you wake up early yesterday?", options: ["Yes, I did.", "Yes, I do."], answer: "Yes, I did.", exp: "Did you …? → Yes, I did." },
  { say: "What did she wear?", options: ["She wore a red dress.", "She wears a red dress."], answer: "She wore a red dress.", exp: "问句 did，答句用过去式 wore。" },
  { say: "Was the gala exciting?", options: ["Yes, it was.", "Yes, it did."], answer: "Yes, it was.", exp: "Was …? → Yes, it was." },
  { say: "When did the marathon begin?", options: ["At eight in the morning.", "In the park."], answer: "At eight in the morning.", exp: "When 问时间。" },
  { say: "Did they sing at the party?", options: ["No, they didn't.", "No, they weren't."], answer: "No, they didn't.", exp: "Did they …? → No, they didn't." },
  { say: "What are you going to do at the book fair?", options: ["I'm going to buy some books.", "I bought some books."], answer: "I'm going to buy some books.", exp: "going to 是将来的打算，不用过去式。" },
  { say: "Who made the dumplings?", options: ["My grandma made them.", "They are yummy."], answer: "My grandma made them.", exp: "Who 问“谁”，答句说出人。" },
  { say: "How was the book fair?", options: ["It was great.", "It was yesterday."], answer: "It was great.", exp: "How was …? 答感受：It was great / exciting." },
];

const READING = [
  { title: "Our Sports Day",
    text: "Our school had a sports day last Friday. It began at nine o'clock. I woke up early and wore my new sports shoes. First, there was a running race. John ran very fast and won the race. He was the winner! We cheered for him. Later, our teachers had a race, too. Mr Jones was the judge. In the afternoon, we sang songs together. It was an exciting day.",
    qs: [
      { q: "The sports day was last Friday.", answer: "T", exp: "原文第一句。" },
      { q: "The sports day began at ten o'clock.", answer: "F", exp: "原文：It began at nine o'clock." },
      { q: "John won the running race.", answer: "T", exp: "原文：John ran very fast and won the race." },
      { q: "Mr Jones ran in the teachers' race.", answer: "F", exp: "原文：Mr Jones was the judge.（他是裁判，没有跑。）" },
      { q: "They sang songs in the morning.", answer: "F", exp: "原文：In the afternoon, we sang songs together." },
      { q: "Who was the winner of the running race?", options: ["John", "Mr Jones", "The writer"], answer: "John", exp: "原文：John … won the race. He was the winner!" },
    ] },
  { title: "Getting Together for the Spring Festival",
    text: "Last Spring Festival, my family got together at my grandparents' home. In the morning, Grandpa and I pasted red paper on the door. Mum and Grandma made dumplings. I wore my new red sweater. In the evening, we ate a big dinner and watched the Spring Festival Gala on TV. At midnight, we counted down together: \"Five, four, three, two, one! Happy New Year!\" I was sleepy, but I was very happy.",
    qs: [
      { q: "The family got together at the uncle's home.", answer: "F", exp: "原文：at my grandparents' home。" },
      { q: "Grandpa and the writer pasted red paper on the door.", answer: "T", exp: "原文：Grandpa and I pasted red paper on the door." },
      { q: "Dad made the dumplings.", answer: "F", exp: "原文：Mum and Grandma made dumplings." },
      { q: "The writer wore a new red sweater.", answer: "T", exp: "原文：I wore my new red sweater." },
      { q: "They watched the gala in the evening.", answer: "T", exp: "原文：In the evening, we … watched the Spring Festival Gala." },
      { q: "What did they do at midnight?", options: ["They counted down together.", "They made dumplings.", "They went to bed."], answer: "They counted down together.", exp: "原文：At midnight, we counted down together." },
    ] },
];

const DIALOG = [
  { lines: ["A: What did you do last weekend?", "B: ______", "A: Cool! Did you buy any books?"], options: ["I went to a book fair.", "I'm going to a book fair.", "I like books."], answer: "I went to a book fair.", exp: "问过去做了什么，用过去式回答；下句问买书了吗，所以是去了书市。" },
  { lines: ["A: ______", "B: Yes, I did. I ran with my dad."], options: ["Did you run in the marathon?", "Do you like running?", "Are you going to run?"], answer: "Did you run in the marathon?", exp: "答 Yes, I did. → 问 Did you …?" },
  { lines: ["A: Who won the singing contest?", "B: ______", "A: Wow, she sings very well."], options: ["Amy won. She was the winner.", "Yes, she did.", "It was exciting."], answer: "Amy won. She was the winner.", exp: "Who 问“谁”，要回答人名。" },
  { lines: ["A: Did you watch the gala last night?", "B: ______", "A: What a pity! It was exciting."], options: ["No, I didn't. I went to bed early.", "Yes, I did. It was great.", "Yes, I do."], answer: "No, I didn't. I went to bed early.", exp: "对方说 What a pity!（真可惜），说明没看。" },
  { lines: ["A: ______", "B: I wore a panda costume."], options: ["What did you wear to the party?", "What did you do at the party?", "Who did you go with?"], answer: "What did you wear to the party?", exp: "答句 I wore … → 问 What did you wear?" },
  { lines: ["A: We won the race!", "B: ______"], options: ["Congratulations!", "I'm sorry to hear that.", "You're welcome."], answer: "Congratulations!", exp: "别人赢了比赛，说 Congratulations!（祝贺！）" },
];

const WRITE = [
  { type: "choice", q: "哪一句是正确的？", options: ["We made dumplings together.", "We maked dumplings together.", "We make dumplings together yesterday."], answer: "We made dumplings together.", exp: "make 的过去式是 made。" },
  { type: "choice", q: "哪一句是正确的？", options: ["She sang a song at the gala.", "She singed a song at the gala.", "She sing a song at the gala last night."], answer: "She sang a song at the gala.", exp: "sing 的过去式是 sang。" },
  { type: "choice", q: "哪一句是正确的？", options: ["He didn't win the race.", "He didn't won the race.", "He wasn't win the race."], answer: "He didn't win the race.", exp: "didn't + 动词原形。" },
  { type: "choice", q: "哪一句是正确的？", options: ["I woke up at six yesterday.", "I waked up at six yesterday.", "I wake up at six yesterday."], answer: "I woke up at six yesterday.", exp: "wake 的过去式是 woke。" },
  { type: "order", hint: "昨天我们学校有一场演出。", answer: "Our school had a gala yesterday .", exp: "have → had。" },
  { type: "order", hint: "我穿了一条漂亮的连衣裙。", answer: "I wore a beautiful dress .", exp: "wear → wore。" },
  { type: "order", hint: "我们一起唱歌跳舞。", answer: "We sang and danced together .", exp: "sing → sang；dance → danced。" },
  { type: "order", hint: "那是令人兴奋的一天。", answer: "It was an exciting day .", exp: "exciting 以元音开头，用 an。" },
];

const MODEL_ESSAY = `Last Saturday, my family got together at my grandma's home.
In the morning, we made dumplings together.
I wore my new dress.
In the afternoon, we sang songs and played games.
In the evening, we watched a gala on TV.
It was an exciting day. I was very happy.`;

UNITS.push({
  id: "u2", name: "Unit 2", title: "Getting together", desc: "聚会与活动 · 一般过去时",
  mods: {
    verb: { title: "过去式选一选", desc: "made / sang / wore / ran / won / began", tip: "这个单元有很多不规则过去式：make→made，sing→sang，wear→wore，run→ran，win→won，begin→began，wake→woke。" },
    listen: { tip: "问句用 did / was，答句也用过去式；Who 开头不能答 Yes / No。" },
    write: { tip: "写一次聚会或活动：什么时候 → 和谁 → 做了什么 → 感觉怎样。动词用过去式！" },
  },
  essayTopic: "写一次家庭聚会或学校活动（不少于 6 句）。",
  essayTips: ["① 时间和地点：Last Saturday, my family got together at …", "② 上午做了什么：In the morning, we made …", "③ 穿了什么：I wore …", "④ 下午 / 晚上：we sang … / we watched …", "⑤ 感受：It was an exciting day."],
  BOOK, IRREG: IRREGULAR, SPELL, VERB, QUESTION, LISTEN, READING, DIALOG, WRITE, MODEL_ESSAY,
});
})();
