// Unit 6 Energy, nature and us：节约能源 · should / can
(function () {
// 课本 Appendix 4 Useful expressions（常用表达法）原句
const BOOK = [
  {"type": "order", "hint": "关于它你知道些什么？", "answer": "What do you know about it ?"},
  {"type": "order", "hint": "流水可以发电。", "answer": "Running water can make electricity .", "exp": "make electricity：发电。"},
  {"type": "order", "hint": "关于水你还想了解些什么？", "answer": "What else do you want to know about water ?", "exp": "What else …? 还有什么……？"},
  {"type": "order", "hint": "水从哪儿来？", "answer": "Where does water come from ?", "exp": "does 后面用原形 come。"},
  {"type": "order", "hint": "风能、太阳能和水能是不同类型的绿色能源。", "answer": "Wind power , solar power and water power are types of green energy .", "exp": "三样东西并列：A, B and C。"},
  {"type": "order", "hint": "但是很多资源快要耗尽了。", "answer": "But many resources are running out .", "exp": "are running out：正在耗尽。"},
  {"type": "order", "hint": "我们该怎么办？", "answer": "What should we do ?"},
  {"type": "order", "hint": "我们怎样才能节约能源？", "answer": "How can we save energy ?"},
  {"type": "order", "hint": "我们可以快速淋浴。", "answer": "We can take quick showers ."},
  {"type": "order", "hint": "我们还可以使用 LED 照明。", "answer": "We can also use LED lighting .", "exp": "also 放在 can 后面、动词前面。"},
  {"type": "order", "hint": "我们应该少用空调。", "answer": "We should use air conditioners less .", "exp": "less 放在句末：少用。"},
  {"type": "choice", "q": "How can we save energy?", "options": ["We can take quick showers.", "Running water can make electricity.", "Many resources are running out."], "answer": "We can take quick showers.", "exp": "问“怎样节约”，回答 We can …"},
  {"type": "choice", "q": "哪些是绿色能源（green energy）？", "options": ["Wind power, solar power and water power.", "Air conditioners and showers.", "LED lighting and electricity."], "answer": "Wind power, solar power and water power.", "prompt": "根据课本选择：", "exp": "课本原句：Wind power, solar power and water power are types of green energy."},
  {"type": "choice", "q": "What do you know about water?", "options": ["Running water can make electricity.", "Where does water come from?", "What should we do?"], "answer": "Running water can make electricity.", "exp": "问“你知道什么”，要回答一个事实，不能再用问句回答。"},
];

const SPELL = [
  { answer: ["power"], cn: "能量；电力", sentence: "The sun gives us power.", note: "pow-er。" },
  { answer: ["electricity"], cn: "电", sentence: "We should save electricity.", note: "e-lec-tri-ci-ty，分五段记。" },
  { answer: ["solar"], cn: "太阳的", sentence: "Solar energy comes from the sun.", note: "so-lar，结尾是 ar。" },
  { answer: ["type"], cn: "类型", sentence: "There are many types of energy.", note: "t-y-p-e。" },
  { answer: ["energy"], cn: "能源；能量", sentence: "We use energy every day.", note: "en-er-gy。" },
  { answer: ["light"], cn: "照亮；灯", sentence: "Electricity can light our homes.", note: "l-i-g-h-t，gh 不发音。" },
  { answer: ["heat"], cn: "加热", sentence: "We use gas to heat water.", note: "h-ea-t。" },
  { answer: ["cool"], cn: "冷却；使变凉", sentence: "The air conditioner can cool the room.", note: "c-oo-l，两个 o。" },
  { answer: ["resource"], cn: "资源", sentence: "Water is an important resource.", note: "re-source，结尾是 ce。" },
  { answer: ["run out"], cn: "用完", sentence: "Some resources may run out.", note: "run + out，两个词。" },
  { answer: ["change"], cn: "改变", sentence: "Small changes can help the earth.", note: "ch-an-ge。" },
  { answer: ["quick"], cn: "迅速的", sentence: "Take a quick shower.", note: "qu-ick，q 后面跟 u。" },
  { answer: ["shower"], cn: "淋浴", sentence: "I take a shower every day.", note: "show + er。" },
  { answer: ["unplug"], cn: "拔掉插头", sentence: "Please unplug the TV.", note: "un + plug。" },
  { answer: ["difference"], cn: "差别；不同", sentence: "We can make a big difference.", note: "dif-fer-ence，两个 f。" },
  { answer: ["reduce"], cn: "减少", sentence: "We should reduce waste.", note: "re-duce，结尾是 ce。" },
  { answer: ["drive"], cn: "开车；驾驶", sentence: "My dad doesn't drive to work.", note: "d-r-i-v-e。" },
  { answer: ["reuse"], cn: "重复使用", sentence: "We can reuse old bottles.", note: "re（再）+ use（用）。" },
  { answer: ["market"], cn: "市场", sentence: "We walk to the market.", note: "mar-ket。" },
  { answer: ["bottle"], cn: "瓶子", sentence: "Don't throw away the bottle.", note: "bot-tle，两个 t。" },
  { answer: ["dirty"], cn: "脏的", sentence: "The river is dirty.", note: "d-ir-ty。" },
];

const VERB = [
  { q: "Some resources may run out. We ___ save energy.", options: ["should", "shouldn't", "can't", "aren't"], answer: "should", exp: "“应该”节约能源：should。" },
  { q: "Water is important. We ___ waste it.", options: ["shouldn't", "should", "can", "are"], answer: "shouldn't", exp: "“不应该”浪费：shouldn't。" },
  { q: "Please ___ the TV when you go to bed.", options: ["unplug", "reuse", "heat", "drive"], answer: "unplug", exp: "unplug the TV：拔掉电视插头。" },
  { q: "Take a ___ shower to save water.", options: ["quick", "dirty", "solar", "top"], answer: "quick", exp: "a quick shower：快速淋浴（洗快一点省水）。" },
  { q: "We can ___ old bottles to make toys.", options: ["reuse", "reduce", "unplug", "cool"], answer: "reuse", exp: "reuse：重复使用。reduce 是“减少”。" },
  { q: "___ energy comes from the sun.", options: ["Solar", "Dirty", "Quick", "Own"], answer: "Solar", exp: "solar energy：太阳能。" },
  { q: "Some resources will run ___ one day.", options: ["out", "up", "on", "off"], answer: "out", exp: "run out：用完。" },
  { q: "We use electricity to ___ our homes at night.", options: ["light", "cool", "drive", "reduce"], answer: "light", exp: "light 做动词：照亮。" },
  { q: "In summer, the air conditioner can ___ the room.", options: ["cool", "heat", "light", "change"], answer: "cool", exp: "夏天空调让房间变凉：cool。" },
  { q: "The market is near. We can walk. We don't need to ___.", options: ["drive", "run", "reuse", "heat"], answer: "drive", exp: "drive：开车。少开车可以节约能源。" },
  { q: "Small changes can make a big ___.", options: ["difference", "different", "resource", "market"], answer: "difference", exp: "make a difference：产生影响、带来不同。" },
  { q: "Bring your ___ bag when you go shopping.", options: ["own", "top", "side", "type"], answer: "own", exp: "your own bag：你自己的袋子。" },
  { q: "We should ___ waste and protect nature.", options: ["reduce", "reuse", "run", "light"], answer: "reduce", exp: "reduce waste：减少垃圾。" },
  { q: "You can write on both ___ of the paper.", options: ["sides", "side", "tops", "types"], answer: "sides", exp: "both sides：两面。both 后面用复数。" },
  { q: "Computers and TVs ___ on electricity.", options: ["run", "runs", "running", "ran"], answer: "run", exp: "run on electricity：靠电运转。主语是复数，用 run。" },
  { q: "We can ___ the bus to school to save energy.", options: ["take", "takes", "taking", "took"], answer: "take", exp: "can + 动词原形；take the bus：坐公交车。" },
];

const QUESTION = [
  { type: "order", hint: "— We should turn off the lights.", answer: "What should we do to save energy ?", exp: "What should we do to …? 为了……我们应该做什么？" },
  { type: "order", hint: "— We can take quick showers.", answer: "How can we save water ?", exp: "问“怎样才能”：How can we …?" },
  { type: "order", hint: "— No, we shouldn't.", answer: "Should we drive every day ?", exp: "答 No, we shouldn't. → 问 Should we …?" },
  { type: "order", hint: "— Yes, we can. Let's make a toy.", answer: "Can we reuse this bottle ?", exp: "答 Yes, we can. → 问 Can we …?" },
  { type: "order", hint: "— I can use both sides.", answer: "What can you do with old paper ?", exp: "What can you do with …? 你能用……做什么？" },
  { type: "order", hint: "— It comes from the sun.", answer: "Where does solar energy come from ?", exp: "does 后面用原形 come。" },
  { type: "order", hint: "— Yes, I did.", answer: "Did you unplug the computer ?", exp: "答 Yes, I did. → 问 Did you …?" },
  { type: "order", hint: "— I know solar energy and wind energy.", answer: "What types of energy do you know ?", exp: "What types of …? 哪些类型的……？" },
  { type: "order", hint: "— Because resources may run out.", answer: "Why should we save electricity ?", exp: "Because 回答 Why。" },
  { type: "order", hint: "— I go by bike.", answer: "How do you go to the market ?", exp: "by bike 是方式，用 How 提问。" },
  { type: "choice", q: "— ______?\n— We should take quick showers.", options: ["What should we do to save water?", "What should we doing to save water?", "What we should do to save water?"], answer: "What should we do to save water?", exp: "疑问词 + should + 主语 + 动词原形？" },
  { type: "choice", q: "— ______?\n— Yes, we can.", options: ["Can we reuse old bottles?", "Can we reusing old bottles?", "Do we can reuse old bottles?"], answer: "Can we reuse old bottles?", exp: "Can + 主语 + 动词原形？" },
  { type: "choice", q: "— ______?\n— No, you shouldn't.", options: ["Should I leave the lights on?", "Should I leaving the lights on?", "Am I should leave the lights on?"], answer: "Should I leave the lights on?", exp: "Should + 主语 + 动词原形？" },
  { type: "choice", q: "— ______?\n— It comes from the sun.", options: ["Where does solar energy come from?", "Where does solar energy comes from?", "Where is solar energy come from?"], answer: "Where does solar energy come from?", exp: "does 后面用原形 come，不加 s。" },
];

const LISTEN = [
  { say: "What should we do when we leave the room?", options: ["We should turn off the lights.", "We leave the room."], answer: "We should turn off the lights.", exp: "问“应该做什么”，用 We should … 回答。" },
  { say: "Can we reuse old bottles?", options: ["Yes, we can.", "Yes, we do."], answer: "Yes, we can.", exp: "Can we …? → Yes, we can." },
  { say: "Should we waste water?", options: ["No, we shouldn't.", "No, we don't."], answer: "No, we shouldn't.", exp: "Should we …? → No, we shouldn't." },
  { say: "How do you save energy at home?", options: ["I unplug the TV.", "I like energy."], answer: "I unplug the TV.", exp: "问“怎样节约”，回答具体做法。" },
  { say: "Where does solar energy come from?", options: ["From the sun.", "From the moon."], answer: "From the sun.", exp: "solar 是“太阳的”，太阳能来自太阳。" },
  { say: "Did you take a quick shower?", options: ["Yes, I did.", "Yes, I can."], answer: "Yes, I did.", exp: "Did you …? → Yes, I did." },
  { say: "Is the air conditioner on?", options: ["Yes, it is.", "Yes, it does."], answer: "Yes, it is.", exp: "Is …? → Yes, it is." },
  { say: "How does your dad go to work?", options: ["He takes the bus.", "He is a driver."], answer: "He takes the bus.", exp: "How … go 问出行方式。" },
  { say: "What are you going to do with the bottle?", options: ["I'm going to make a pencil box.", "I made a pencil box."], answer: "I'm going to make a pencil box.", exp: "going to 是将来的打算。" },
  { say: "Why should we save energy?", options: ["Because resources may run out.", "Because I'm tired."], answer: "Because resources may run out.", exp: "因为资源可能会用完。" },
];

const READING = [
  { title: "Energy Around Us",
    text: "We use energy every day. Electricity lights our homes. It heats water and cools rooms. Computers and TVs run on electricity, too. But some resources may run out one day. So we should save energy. What can we do? We can turn off the lights when we leave a room. We can unplug the TV. We can take quick showers. In summer, we shouldn't use the air conditioner all day. Small changes can make a big difference!",
    qs: [
      { q: "Electricity lights our homes.", answer: "T", exp: "原文：Electricity lights our homes." },
      { q: "TVs run on electricity.", answer: "T", exp: "原文：Computers and TVs run on electricity, too." },
      { q: "Resources will never run out.", answer: "F", exp: "原文：some resources may run out one day。" },
      { q: "We should use the air conditioner all day in summer.", answer: "F", exp: "原文：we shouldn't use the air conditioner all day。" },
      { q: "Small changes can make a big difference.", answer: "T", exp: "原文最后一句。" },
      { q: "Which is a good way to save energy?", options: ["Unplug the TV.", "Take long showers.", "Leave the lights on."], answer: "Unplug the TV.", exp: "原文：We can unplug the TV." },
    ] },
  { title: "Amy's Green Day",
    text: "Last Saturday was Amy's \"green day\". In the morning, she went to the market with her mum. They didn't drive. They walked there, and Amy took her own bag. At home, she washed vegetables and used the water again to water the flowers. In the afternoon, she made a pencil box with an old bottle. It was very useful. She also used both sides of her drawing paper. In the evening, she took a quick shower and unplugged the computer before bed. \"I can help the earth!\" Amy said.",
    qs: [
      { q: "Amy and her mum went to the market by car.", answer: "F", exp: "原文：They didn't drive. They walked there." },
      { q: "Amy took her own bag to the market.", answer: "T", exp: "原文：Amy took her own bag." },
      { q: "Amy used the water again to water the flowers.", answer: "T", exp: "原文：used the water again to water the flowers。" },
      { q: "Amy made a pencil box with an old box.", answer: "F", exp: "原文：with an old bottle（旧瓶子）。" },
      { q: "Amy took a quick shower in the evening.", answer: "T", exp: "原文：In the evening, she took a quick shower." },
      { q: "What did Amy do before bed?", options: ["She unplugged the computer.", "She watched TV.", "She went to the market."], answer: "She unplugged the computer.", exp: "原文：unplugged the computer before bed。" },
    ] },
];

const DIALOG = [
  { lines: ["A: The room is empty, but the lights are on.", "B: ______", "A: Good. We should save electricity."], options: ["Let me turn them off.", "Let me turn them on.", "I like the lights."], answer: "Let me turn them off.", exp: "没人的房间灯还亮着，应该关掉：turn off。" },
  { lines: ["A: ______", "B: We can take quick showers."], options: ["How can we save water?", "How can we save paper?", "Do you like showers?"], answer: "How can we save water?", exp: "洗澡快一点是节约用水。" },
  { lines: ["A: Don't throw away the bottle.", "B: Why?", "A: ______", "B: Good idea!"], options: ["We can reuse it. Let's make a vase.", "It's dirty.", "I don't like it."], answer: "We can reuse it. Let's make a vase.", exp: "别扔，因为可以重复使用。" },
  { lines: ["A: Should we drive to the market?", "B: ______", "A: OK. Let's walk."], options: ["No, we shouldn't. It's very near.", "Yes, we should. It's far.", "Yes, we can."], answer: "No, we shouldn't. It's very near.", exp: "下句说“那我们走路吧”，说明不开车。" },
  { lines: ["A: ______", "B: Sure. I always use both sides of the paper."], options: ["Do you save paper?", "Do you save water?", "Do you like drawing?"], answer: "Do you save paper?", exp: "纸的两面都用，是节约用纸。" },
  { lines: ["A: I made this toy car with old bottles.", "B: ______", "A: Thank you."], options: ["Wow! It's cool and useful.", "It's dirty.", "You shouldn't do that."], answer: "Wow! It's cool and useful.", exp: "对方说 Thank you，前一句是夸奖。" },
];

const WRITE = [
  { type: "choice", q: "哪一句是正确的？", options: ["We should save energy.", "We should saving energy.", "We should to save energy."], answer: "We should save energy.", exp: "should + 动词原形。" },
  { type: "choice", q: "哪一句是正确的？", options: ["We shouldn't waste water.", "We don't should waste water.", "We shouldn't wasting water."], answer: "We shouldn't waste water.", exp: "shouldn't + 动词原形。" },
  { type: "choice", q: "哪一句是正确的？", options: ["We can reuse old bottles.", "We can reusing old bottles.", "We can to reuse old bottles."], answer: "We can reuse old bottles.", exp: "can + 动词原形。" },
  { type: "choice", q: "哪一句是正确的？", options: ["Solar energy comes from the sun.", "Solar energy come from the sun.", "Solar energy is come from the sun."], answer: "Solar energy comes from the sun.", exp: "energy 是单数，动词 come 加 s。" },
  { type: "order", hint: "我们应该节约用电。", answer: "We should save electricity .", exp: "save electricity：节约用电。" },
  { type: "order", hint: "离开房间时请关灯。", answer: "Please turn off the lights when you leave the room .", exp: "turn off the lights：关灯。" },
  { type: "order", hint: "我们可以重复使用旧瓶子。", answer: "We can reuse old bottles .", exp: "can + reuse。" },
  { type: "order", hint: "小小的改变能带来很大的不同。", answer: "Small changes can make a big difference .", exp: "make a big difference：带来很大的不同。" },
];

const MODEL_ESSAY = `We use energy every day.
But some resources may run out, so we should save energy.
I turn off the lights when I leave my room.
I take quick showers to save water.
I reuse old bottles and use both sides of paper.
We shouldn't waste water or electricity.
Small changes can make a big difference!`;

UNITS.push({
  id: "u6", name: "Unit 6", title: "Energy, nature and us", desc: "节约能源 · should / can",
  mods: {
    verb: { desc: "should / can · 环保词汇", tip: "should / shouldn't / can 后面都用动词原形；注意 reuse（重复用）和 reduce（减少）。" },
    listen: { tip: "Should …? 用 should / shouldn't 回答；Can …? 用 can / can't 回答。" },
    write: { tip: "写环保建议：We should … / We shouldn't … / We can …" },
  },
  essayTopic: "Let's save energy：写写我们怎样节约能源（不少于 6 句）。",
  essayTips: ["① 开头：We use energy every day.", "② 为什么要节约：Some resources may run out.", "③ 我怎么做：I turn off … / I take … / I reuse …", "④ 不应该做：We shouldn't waste …", "⑤ 结尾：Small changes can make a big difference!"],
  BOOK, SPELL, VERB, QUESTION, LISTEN, READING, DIALOG, WRITE, MODEL_ESSAY,
});
})();
