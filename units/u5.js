// Unit 5 Exploring space：探索太空 · There is / There are
(function () {
// 课本 Appendix 4 Useful expressions（常用表达法）原句
const BOOK = [
  {"type": "order", "hint": "你能在天空中看到什么？", "answer": "What can you see in the sky ?"},
  {"type": "order", "hint": "我们能看到太阳和云。", "answer": "We can see the Sun and clouds .", "exp": "课本里太阳写作 the Sun（首字母大写）。"},
  {"type": "order", "hint": "在晚上，我们能看到月亮和星星。", "answer": "At night , we can see the Moon and the stars .", "exp": "at night：在晚上。课本里月亮写作 the Moon。"},
  {"type": "order", "hint": "火星上有水吗？", "answer": "Is there any water on Mars ?", "exp": "water 不可数，用 Is there any …?"},
  {"type": "order", "hint": "那里还有土壤。", "answer": "There is soil too .", "exp": "soil 不可数，用 There is。"},
  {"type": "order", "hint": "那儿有外星生物吗？", "answer": "Are there any aliens ?", "exp": "aliens 是复数，用 Are there any …?"},
  {"type": "order", "hint": "据说那里没有生物。", "answer": "They say there aren't any living things .", "exp": "They say …：据说……"},
  {"type": "order", "hint": "中国在火星上放置了探测器。", "answer": "China put a rover on Mars .", "exp": "put 的过去式还是 put。"},
  {"type": "order", "hint": "中国航天员很早就起床。", "answer": "The taikonauts get up early in the morning ."},
  {"type": "choice", "q": "Is there any water on Mars?", "options": ["Yes, there is. There is soil too.", "Yes, there are.", "Yes, it is."], "answer": "Yes, there is. There is soil too.", "exp": "Is there …? → Yes, there is."},
  {"type": "choice", "q": "Are there any aliens?", "options": ["I don't think so.", "Yes, there is.", "No, it isn't."], "answer": "I don't think so.", "exp": "I don't think so. 我不这样认为。"},
  {"type": "choice", "q": "What can you see in the sky at night?", "options": ["We can see the Moon and the stars.", "We can see the Sun and clouds.", "There is soil too."], "answer": "We can see the Moon and the stars.", "exp": "晚上能看到月亮和星星。"},
];

const SPELL = [
  { answer: ["planet"], cn: "行星", sentence: "The Earth is a planet.", note: "plan + et。" },
  { answer: ["earth"], cn: "地球", sentence: "We live on the Earth.", note: "e-a-r-t-h，开头是 ear。" },
  { answer: ["sky"], cn: "天空", sentence: "There are many stars in the sky.", note: "s-k-y。" },
  { answer: ["daytime"], cn: "白天", sentence: "We can see the Sun in the daytime.", note: "day + time，连在一起写。" },
  { answer: ["cloud"], cn: "云", sentence: "There is a big cloud in the sky.", note: "c-l-ou-d。" },
  { answer: ["moon"], cn: "月亮", sentence: "The Moon is bright tonight.", note: "m-oo-n，两个 o。" },
  { answer: ["star"], cn: "星星；恒星", sentence: "The Sun is a star.", note: "s-t-a-r。" },
  { answer: ["space"], cn: "太空", sentence: "I want to go into space.", note: "s-p-a-c-e，结尾是 ce。" },
  { answer: ["space station"], cn: "空间站", sentence: "Taikonauts work in the space station.", note: "space + station，两个词。" },
  { answer: ["ocean"], cn: "海洋", sentence: "There are many fish in the ocean.", note: "o-c-e-a-n。" },
  { answer: ["satellite"], cn: "人造卫星", sentence: "A satellite goes around the Earth.", note: "sat-el-lite，中间两个 l。" },
  { answer: ["soil"], cn: "土壤", sentence: "Plants grow in the soil.", note: "s-oi-l。" },
  { answer: ["alien"], cn: "外星生物", sentence: "Are there any aliens in outer space?", note: "a-li-en。" },
  { answer: ["sunrise"], cn: "日出", sentence: "We watched the sunrise this morning.", note: "sun + rise。" },
  { answer: ["sunset"], cn: "日落", sentence: "The sunset is beautiful.", note: "sun + set。" },
  { answer: ["telescope"], cn: "望远镜", sentence: "I look at the stars with a telescope.", note: "tele + scope（microscope 是显微镜）。" },
  { answer: ["astronaut"], cn: "宇航员", sentence: "I want to be an astronaut.", note: "as-tro-naut，结尾是 naut。" },
  { answer: ["spaceship"], cn: "宇宙飞船", sentence: "The spaceship flew into space.", note: "space + ship，连在一起写。" },
  { answer: ["month"], cn: "月份", sentence: "There are twelve months in a year.", note: "m-o-n-th。" },
  { answer: ["question"], cn: "问题", sentence: "I have a question about Mars.", note: "ques-tion。" },
  { answer: ["Mars"], cn: "火星", sentence: "There is a rover on Mars.", note: "星球名首字母大写：Mars。" },
];

const VERB = [
  { q: "There ___ a moon in the sky tonight.", options: ["is", "are", "have", "be"], answer: "is", exp: "a moon 是单数，用 There is。" },
  { q: "There ___ many stars in the sky.", options: ["are", "is", "has", "be"], answer: "are", exp: "many stars 是复数，用 There are。" },
  { q: "___ there any water on Mars?", options: ["Is", "Are", "Do", "Has"], answer: "Is", exp: "water 不可数，用 Is there …?" },
  { q: "___ there any aliens in the story?", options: ["Are", "Is", "Do", "Have"], answer: "Are", exp: "aliens 是复数，用 Are there …?" },
  { q: "There ___ any clouds today. The sky is blue.", options: ["aren't", "isn't", "don't", "haven't"], answer: "aren't", exp: "clouds 是复数，否定用 There aren't any …" },
  { q: "How many planets ___ there?", options: ["are", "is", "do", "have"], answer: "are", exp: "How many + 复数名词 + are there?" },
  { q: "There is ___ old telescope on the desk.", options: ["an", "a", "some", "any"], answer: "an", exp: "old 以元音开头，用 an。" },
  { q: "There are ___ astronauts in the space station.", options: ["some", "any", "a", "an"], answer: "some", exp: "肯定句用 some；否定句和疑问句用 any。" },
  { q: "There aren't ___ trees on the Moon.", options: ["any", "some", "a", "an"], answer: "any", exp: "否定句用 any。" },
  { q: "The Earth is a ___. It goes around the Sun.", options: ["planet", "star", "cloud", "satellite"], answer: "planet", exp: "地球是行星 planet；太阳是恒星 star。" },
  { q: "Taikonauts live and work in the space ___.", options: ["station", "ship", "sky", "soil"], answer: "station", exp: "space station：空间站。" },
  { q: "We can see the Sun in the ___.", options: ["daytime", "sunset", "month", "ocean"], answer: "daytime", exp: "in the daytime：在白天。" },
  { q: "We use a ___ to look at the stars.", options: ["telescope", "microscope", "spaceship", "marble"], answer: "telescope", exp: "telescope 望远镜看远处；microscope 显微镜看很小的东西。" },
  { q: "The spaceship flew ___ space.", options: ["into", "on", "at", "of"], answer: "into", exp: "fly into space：飞进太空。" },
  { q: "The ___ goes around the Earth. We can see it at night.", options: ["Moon", "Sun", "sky", "cloud"], answer: "Moon", exp: "月亮绕着地球转。" },
  { q: "I go to the science museum three ___ a month.", options: ["times", "time", "months", "questions"], answer: "times", exp: "three times a month：一个月三次。time 表示“次数”时可以加 s。" },
];

const QUESTION = [
  { type: "order", hint: "— Yes, there is.", answer: "Is there a telescope in your room ?", exp: "答 Yes, there is. → 问 Is there a …?" },
  { type: "order", hint: "— No, there aren't.", answer: "Are there any clouds in the sky ?", exp: "答 No, there aren't. → 问 Are there any …?" },
  { type: "order", hint: "— There are three.", answer: "How many astronauts are there ?", exp: "问数量：How many + 复数 + are there?" },
  { type: "order", hint: "— I can see the Moon and stars.", answer: "What can you see in the sky ?", exp: "答 I can see … → 问 What can you see …?" },
  { type: "order", hint: "— There is a spaceship.", answer: "What is there in the picture ?", exp: "问“有什么”：What is there …?（不管答案单复数都用 is）" },
  { type: "order", hint: "— Yes, I do. I love space.", answer: "Do you want to be an astronaut ?", exp: "答 Yes, I do. → 问 Do you …? astronaut 前用 an。" },
  { type: "order", hint: "— No, they can't.", answer: "Can people live on Mars now ?", exp: "答 No, they can't. → 问 Can people …?" },
  { type: "order", hint: "— They work in the space station.", answer: "Where do the taikonauts work ?", exp: "in the space station 是地点，用 Where 提问。" },
  { type: "order", hint: "— It looks like a blue marble.", answer: "What does the Earth look like ?", exp: "问“看起来像什么”：What does … look like?" },
  { type: "order", hint: "— In the early morning.", answer: "When can we see the sunrise ?", exp: "问时间用 When。" },
  { type: "choice", q: "— ______?\n— Yes, there is.", options: ["Is there a moon tonight?", "Are there a moon tonight?", "Does there a moon tonight?"], answer: "Is there a moon tonight?", exp: "a moon 是单数，用 Is there。" },
  { type: "choice", q: "— ______?\n— There are eight.", options: ["How many planets are there?", "How many planet are there?", "How much planets is there?"], answer: "How many planets are there?", exp: "How many 后面用复数 planets，再接 are there。" },
  { type: "choice", q: "— ______?\n— No, there aren't any.", options: ["Are there any people on Mars?", "Is there any people on Mars?", "Are there some people on Mars?"], answer: "Are there any people on Mars?", exp: "people 是复数，用 Are there；疑问句用 any。" },
  { type: "choice", q: "— ______?\n— I can see many stars.", options: ["What can you see with the telescope?", "What can you seeing with the telescope?", "What you can see with the telescope?"], answer: "What can you see with the telescope?", exp: "疑问词 + can + 主语 + 动词原形？" },
];

const LISTEN = [
  { say: "Is there a space station in the picture?", options: ["Yes, there is.", "Yes, it is."], answer: "Yes, there is.", exp: "Is there …? → Yes, there is. / No, there isn't." },
  { say: "Are there any clouds today?", options: ["No, there aren't.", "No, they aren't."], answer: "No, there aren't.", exp: "Are there …? → No, there aren't." },
  { say: "How many astronauts are there?", options: ["There are three.", "They are astronauts."], answer: "There are three.", exp: "How many 问数量。" },
  { say: "What can you see at night?", options: ["I can see the Moon and stars.", "I can see the Sun."], answer: "I can see the Moon and stars.", exp: "at night 晚上能看到月亮和星星。" },
  { say: "What's that in the sky?", options: ["It's a satellite.", "There are satellites."], answer: "It's a satellite.", exp: "What's that? → It's a …" },
  { say: "Do you want to go into space?", options: ["Yes, I do.", "Yes, I am."], answer: "Yes, I do.", exp: "Do you …? → Yes, I do." },
  { say: "Where is the rover?", options: ["It's on Mars.", "It's a rover."], answer: "It's on Mars.", exp: "Where 问地点。" },
  { say: "What does the Earth look like?", options: ["It looks like a blue marble.", "It likes blue."], answer: "It looks like a blue marble.", exp: "look like：看起来像。" },
  { say: "Can you see the sunset from your window?", options: ["Yes, I can.", "Yes, I do."], answer: "Yes, I can.", exp: "Can you …? → Yes, I can." },
  { say: "How many times did you visit the space museum?", options: ["Two times.", "At two o'clock."], answer: "Two times.", exp: "How many times 问“多少次”。" },
];

const READING = [
  { title: "A Day in the Space Station",
    text: "Hello! I'm a taikonaut. I live and work in China's space station. There are three taikonauts here. Life in space is different. There is no up or down, so we can fly in the station! We can't wash our faces with running water. We clean our faces with a wet cloth. From the window, we can see the Earth. It looks like a blue marble. We can see many sunrises and sunsets in one day. It's amazing!",
    qs: [
      { q: "There are three taikonauts in the space station.", answer: "T", exp: "原文：There are three taikonauts here." },
      { q: "They wash their faces with running water.", answer: "F", exp: "原文：We can't wash our faces with running water." },
      { q: "The Earth looks like a blue marble.", answer: "T", exp: "原文：It looks like a blue marble." },
      { q: "They can see only one sunrise in one day.", answer: "F", exp: "原文：many sunrises and sunsets in one day。" },
      { q: "They can fly in the station.", answer: "T", exp: "原文：we can fly in the station!" },
      { q: "What do they use to clean their faces?", options: ["A wet cloth.", "Running water.", "Toothpaste."], answer: "A wet cloth.", exp: "原文：We clean our faces with a wet cloth." },
    ] },
  { title: "Zhang Peng's Space Dream",
    text: "Zhang Peng loves space. There is a telescope in his room. At night, he looks at the sky with it. He can see the Moon and many stars. Last month, he went to a space museum with his dad. There was a big spaceship and a Mars rover in the museum. He asked a lot of questions. \"Are there any aliens in outer space?\" \"Is there any soil on Mars?\" His dad said, \"Good questions! Study hard and find the answers.\" Zhang Peng is going to be an astronaut one day.",
    qs: [
      { q: "There is a telescope in Zhang Peng's room.", answer: "T", exp: "原文：There is a telescope in his room." },
      { q: "Zhang Peng looks at the sky in the daytime.", answer: "F", exp: "原文：At night, he looks at the sky." },
      { q: "He went to the space museum last week.", answer: "F", exp: "原文：Last month（上个月）。" },
      { q: "There was a Mars rover in the museum.", answer: "T", exp: "原文：a big spaceship and a Mars rover。" },
      { q: "He went to the museum with his mum.", answer: "F", exp: "原文：with his dad。" },
      { q: "What is Zhang Peng going to be?", options: ["An astronaut.", "A teacher.", "A writer."], answer: "An astronaut.", exp: "原文最后一句。" },
    ] },
];

const DIALOG = [
  { lines: ["A: Look at the sky!", "B: ______", "A: Yes. It's so bright tonight."], options: ["Wow! There is a big moon.", "There aren't any stars.", "It's a telescope."], answer: "Wow! There is a big moon.", exp: "下句说“今晚真亮”，说的是月亮。" },
  { lines: ["A: ______", "B: There are eight. The Earth is one of them."], options: ["How many planets are there?", "What is a planet?", "Is the Earth a planet?"], answer: "How many planets are there?", exp: "答句是数量 → How many …?" },
  { lines: ["A: What do you want to be?", "B: ______", "A: Cool! You can go into space."], options: ["I want to be an astronaut.", "I want a telescope.", "I am a student."], answer: "I want to be an astronaut.", exp: "能进入太空的是宇航员。" },
  { lines: ["A: Are there any people on the Moon now?", "B: ______"], options: ["No, there aren't.", "No, there isn't.", "Yes, it is."], answer: "No, there aren't.", exp: "Are there …? → No, there aren't." },
  { lines: ["A: ______", "B: Sure. Here you are.", "A: Wow, I can see the stars clearly."], options: ["Can I use your telescope?", "Is there a telescope?", "Do you like stars?"], answer: "Can I use your telescope?", exp: "对方说“给你”，说明是在借东西。" },
  { lines: ["A: What's that?", "B: ______", "A: Does it go around the Earth?", "B: Yes, it does."], options: ["It's a satellite.", "It's the Sun.", "They are stars."], answer: "It's a satellite.", exp: "绕着地球转的是卫星。" },
];

const WRITE = [
  { type: "choice", q: "哪一句是正确的？", options: ["There are many stars in the sky.", "There is many stars in the sky.", "There have many stars in the sky."], answer: "There are many stars in the sky.", exp: "表示“某处有”用 There be，不用 have；复数用 are。" },
  { type: "choice", q: "哪一句是正确的？", options: ["There is a moon in the sky.", "There are a moon in the sky.", "There has a moon in the sky."], answer: "There is a moon in the sky.", exp: "单数用 There is。" },
  { type: "choice", q: "哪一句是正确的？", options: ["There aren't any trees on the Moon.", "There aren't some trees on the Moon.", "There isn't any trees on the Moon."], answer: "There aren't any trees on the Moon.", exp: "复数否定：There aren't any …" },
  { type: "choice", q: "哪一句是正确的？", options: ["I want to be an astronaut.", "I want be an astronaut.", "I want to be a astronaut."], answer: "I want to be an astronaut.", exp: "want to be；astronaut 以元音开头，用 an。" },
  { type: "order", hint: "天空中有很多星星。", answer: "There are many stars in the sky .", exp: "There are + 复数 + 地点。" },
  { type: "order", hint: "我的房间里有一架望远镜。", answer: "There is a telescope in my room .", exp: "There is + 单数 + 地点。" },
  { type: "order", hint: "地球看起来像一颗蓝色的弹珠。", answer: "The Earth looks like a blue marble .", exp: "look like：看起来像。" },
  { type: "order", hint: "我想有一天进入太空。", answer: "I want to go into space one day .", exp: "go into space：进入太空。" },
];

const MODEL_ESSAY = `I love space.
There is a telescope in my room.
At night, I can see the Moon and many stars.
The Earth is our home. It looks like a blue marble from space.
There are taikonauts in China's space station.
I want to be an astronaut and go into space one day.`;

UNITS.push({
  id: "u5", name: "Unit 5", title: "Exploring space", desc: "探索太空 · There is / There are",
  mods: {
    verb: { desc: "There is / There are · 太空词汇", tip: "单数和不可数用 There is，复数用 There are；否定句、疑问句用 any。" },
    listen: { tip: "Is there …? 用 there is / isn't 回答；Are there …? 用 there are / aren't 回答。" },
    write: { tip: "介绍太空或你的房间，多用 There is … / There are … 句型。" },
  },
  essayTopic: "I love space：写写你知道的太空和你的梦想（不少于 6 句）。",
  essayTips: ["① 开头：I love space.", "② 有什么：There is … / There are …", "③ 能看见什么：I can see …", "④ 介绍地球：The Earth is … It looks like …", "⑤ 梦想：I want to be … / I want to …"],
  BOOK, SPELL, VERB, QUESTION, LISTEN, READING, DIALOG, WRITE, MODEL_ESSAY,
});
})();
