// Unit 1 Amazing places：旅行见闻 · 一般过去时（was / were / went / saw / ate / took）
(function () {
// 课本 Appendix 4 Useful expressions（常用表达法）原句
const BOOK = [
  {"type": "order", "hint": "你周末过得怎么样？", "answer": "How was your weekend ?"},
  {"type": "order", "hint": "我去爬长城了。", "answer": "I climbed the Great Wall .", "exp": "climb 是规则动词，过去式加 ed：climbed。"},
  {"type": "order", "hint": "我上个星期六去参观“姜饼屋”了。", "answer": "I visited the Gingerbread House last Saturday .", "exp": "visit → visited。"},
  {"type": "order", "hint": "你暑假去哪儿了？", "answer": "Where did you go over the summer holidays ?", "exp": "over the summer holidays：在暑假期间。"},
  {"type": "order", "hint": "我和家人去西安了。", "answer": "I went to Xi'an with my family ."},
  {"type": "order", "hint": "你们在那儿做了些什么？", "answer": "What did you do there ?"},
  {"type": "order", "hint": "我们去看兵马俑了。", "answer": "We went to see the Terracotta Warriors .", "exp": "went to see …：去看了……"},
  {"type": "order", "hint": "你们还做什么了？", "answer": "What else did you do ?", "exp": "What else …? 还有什么……？else 紧跟在 What 后面。"},
  {"type": "order", "hint": "我还参观了故宫博物院。", "answer": "I also visited the Palace Museum .", "exp": "also 放在动词前面。（老师补充的答句）"},
  {"type": "choice", "q": "How was your weekend?", "options": ["It was great! I climbed the Great Wall.", "I'm going to climb the Great Wall.", "Yes, I did."], "answer": "It was great! I climbed the Great Wall.", "exp": "How was …? 用 It was … 回答，后面用过去式说做了什么。"},
  {"type": "choice", "q": "Where did you go over the summer holidays?", "options": ["I went to Xi'an with my family.", "We went to see the Terracotta Warriors.", "It was great!"], "answer": "I went to Xi'an with my family.", "exp": "Where 问地点：I went to + 地点。"},
  {"type": "choice", "q": "What did you do there?", "options": ["We went to see the Terracotta Warriors.", "I went there by train.", "Yes, we did."], "answer": "We went to see the Terracotta Warriors.", "exp": "What did you do? 回答做了什么事。"},
];

const SPELL = [
  { answer: ["was"], cn: "曾是；曾在（is / am 的过去式）", sentence: "The view was beautiful.", note: "am / is → was；are → were。" },
  { answer: ["climb"], cn: "爬；攀登", sentence: "We are going to climb the mountain.", note: "c-l-i-m-b，结尾的 b 不发音，但要写。" },
  { answer: ["kilometre"], cn: "千米；公里", sentence: "The bridge is fifty-five kilometres long.", note: "kilo（千）+ metre（米）。" },
  { answer: ["send"], cn: "寄；发送", sentence: "I'm going to send a postcard to my friend.", note: "s-e-n-d，过去式是 sent。" },
  { answer: ["went"], cn: "去（go 的过去式）", sentence: "I went to Beijing last summer.", note: "go → went，不是 goed。" },
  { answer: ["thousand"], cn: "一千", sentence: "There are eight thousand clay soldiers.", note: "thou-sand。数字后面不加 s：two thousand。" },
  { answer: ["clay"], cn: "黏土", sentence: "The soldiers are made of clay.", note: "c-l-a-y。" },
  { answer: ["saw"], cn: "看见（see 的过去式）", sentence: "We saw the Great Wall.", note: "see → saw，不是 seed。" },
  { answer: ["village"], cn: "村庄", sentence: "My grandpa lives in a small village.", note: "vil-lage，两个 l。" },
  { answer: ["ate"], cn: "吃（eat 的过去式）", sentence: "We ate noodles in a restaurant.", note: "eat → ate，不是 eated。" },
  { answer: ["dry"], cn: "干的；干燥的", sentence: "It was hot and dry there.", note: "d-r-y。" },
  { answer: ["took"], cn: "拍（照）；乘坐（take 的过去式）", sentence: "I took many photos.", note: "take → took，两个 o。" },
  { answer: ["view"], cn: "景色", sentence: "What a beautiful view!", note: "v-i-e-w。" },
  { answer: ["bamboo"], cn: "竹子", sentence: "Pandas eat bamboo.", note: "bam-boo，结尾两个 o。" },
  { answer: ["pumpkin"], cn: "南瓜", sentence: "We saw many big pumpkins in the village.", note: "pump-kin。" },
  { answer: ["restaurant"], cn: "餐馆", sentence: "We had dinner in a restaurant.", note: "res-tau-rant，中间是 tau。" },
  { answer: ["airport"], cn: "机场", sentence: "We went to the airport by taxi.", note: "air（空气）+ port（港口）。" },
  { answer: ["inspiring"], cn: "鼓舞人心的", sentence: "The museum is an inspiring place.", note: "in-spir-ing。" },
  { answer: ["amazing"], cn: "令人惊叹的", sentence: "The Great Wall is amazing!", note: "a-maz-ing。" },
  { answer: ["Paris"], cn: "巴黎", sentence: "The Eiffel Tower is in Paris.", note: "地名首字母大写：Paris。" },
];

const VERB = [
  { q: "Last summer, I ___ to Xi'an with my parents.", options: ["went", "go", "goes", "going"], answer: "went", exp: "last summer 是过去的时间，go 要变成过去式 went。" },
  { q: "We ___ the Terracotta Warriors there. They were amazing!", options: ["saw", "see", "sees", "seeing"], answer: "saw", exp: "过去看见：see → saw。" },
  { q: "I ___ many photos of the Great Wall yesterday.", options: ["took", "take", "takes", "taking"], answer: "took", exp: "take photos 拍照；yesterday 用过去式 took。" },
  { q: "We ___ some noodles in a small restaurant last night.", options: ["ate", "eat", "eats", "eating"], answer: "ate", exp: "last night 用过去式：eat → ate。" },
  { q: "The view ___ beautiful.", options: ["was", "were", "is", "are"], answer: "was", exp: "讲过去的旅行用过去式；the view 是单数，用 was。" },
  { q: "The mountains ___ very high.", options: ["were", "was", "is", "be"], answer: "were", exp: "mountains 是复数，过去式用 were。" },
  { q: "Did you ___ the mountain?", options: ["climb", "climbed", "climbs", "climbing"], answer: "climb", exp: "Did 后面的动词要用原形：Did you climb …?" },
  { q: "I ___ a postcard to my friend yesterday.", options: ["sent", "send", "sends", "sending"], answer: "sent", exp: "send 的过去式是 sent（d 变 t）。" },
  { q: "Where did you ___ last weekend?", options: ["go", "went", "goes", "going"], answer: "go", exp: "问句里已经有 did，后面用原形 go，不能再用 went。" },
  { q: "We didn't ___ any pandas there.", options: ["see", "saw", "sees", "seeing"], answer: "see", exp: "didn't 后面用动词原形：didn't see。" },
  { q: "There are about eight ___ clay soldiers.", options: ["thousand", "thousands", "thousand of", "thousands of"], answer: "thousand", exp: "前面有具体数字 eight 时，thousand 不加 s，也不加 of。" },
  { q: "It ___ sunny yesterday, so we climbed the hill.", options: ["was", "is", "were", "be"], answer: "was", exp: "yesterday 是过去；It 用 was。" },
  { q: "How ___ your trip to New Zealand?", options: ["was", "did", "were", "do"], answer: "was", exp: "问“旅行怎么样”：How was your trip? 答：It was great." },
  { q: "The bridge is fifty-five ___ long.", options: ["kilometres", "kilometre", "thousand", "views"], answer: "kilometres", exp: "55 千米，是复数，kilometre 要加 s。" },
  { q: "Pandas love eating ___.", options: ["bamboo", "pumpkin", "clay", "airport"], answer: "bamboo", exp: "熊猫爱吃竹子：bamboo。" },
  { q: "We ___ at the airport at eight o'clock yesterday morning.", options: ["were", "was", "are", "is"], answer: "were", exp: "We 是复数，过去式用 were。" },
];

const QUESTION = [
  { type: "order", hint: "— I went to Beijing.", answer: "Where did you go last summer ?", exp: "问去了哪里：Where did you go …? did 后面用原形 go。" },
  { type: "order", hint: "— I saw the Great Wall.", answer: "What did you see there ?", exp: "答句 saw（过去式）→ 问句 did … see。" },
  { type: "order", hint: "— It was amazing.", answer: "How was your trip ?", exp: "答句 It was … → 问句 How was …?" },
  { type: "order", hint: "— Yes, I did.", answer: "Did you climb the mountain ?", exp: "答 Yes, I did. → 问句 Did you …?" },
  { type: "order", hint: "— I ate Beijing duck.", answer: "What did you eat ?", exp: "ate 是 eat 的过去式，问句用 did + eat。" },
  { type: "order", hint: "— I went there by plane.", answer: "How did you go there ?", exp: "by plane 是方式，用 How 提问。" },
  { type: "order", hint: "— I went with my parents.", answer: "Who did you go with ?", exp: "问“和谁一起去”：Who did you go with?" },
  { type: "order", hint: "— Yes, it was.", answer: "Was the view beautiful ?", exp: "答 Yes, it was. → 问句以 Was 开头。" },
  { type: "order", hint: "— It's 55 kilometres long.", answer: "How long is the bridge ?", exp: "问长度：How long is …?" },
  { type: "order", hint: "— I went there last year.", answer: "When did you go to Paris ?", exp: "last year 是时间，用 When 提问。" },
  { type: "choice", q: "— ______?\n— I went to a small village.", options: ["Where did you go?", "Where did you went?", "Where do you went?"], answer: "Where did you go?", exp: "did 后面一定用原形 go。did 和 went 不能一起用。" },
  { type: "choice", q: "— ______?\n— Yes, it was. I loved it.", options: ["Was it fun?", "Did it fun?", "Is it fun?"], answer: "Was it fun?", exp: "答 Yes, it was. → 问 Was it …?" },
  { type: "choice", q: "— ______?\n— No, I didn't. I took a bus.", options: ["Did you go there by plane?", "Were you go there by plane?", "Do you went there by plane?"], answer: "Did you go there by plane?", exp: "答 No, I didn't. → 问 Did you + 动词原形 …?" },
  { type: "choice", q: "— ______?\n— I took many photos.", options: ["What did you do there?", "What do you did there?", "What were you do there?"], answer: "What did you do there?", exp: "问过去做了什么：What did you do?" },
];

const LISTEN = [
  { say: "Where did you go last weekend?", options: ["I went to a village.", "I'm going to a village."], answer: "I went to a village.", exp: "did … last weekend 是过去，答句用 went。" },
  { say: "How was the food?", options: ["It was delicious.", "It is a restaurant."], answer: "It was delicious.", exp: "How was …? 问“怎么样”，答 It was + 形容词。" },
  { say: "Did you take any photos?", options: ["Yes, I did.", "Yes, I was."], answer: "Yes, I did.", exp: "Did you …? → Yes, I did. / No, I didn't." },
  { say: "What did you see in Paris?", options: ["I saw the Eiffel Tower.", "I see the Eiffel Tower."], answer: "I saw the Eiffel Tower.", exp: "问句用 did，答句用过去式 saw。" },
  { say: "Was it cold there?", options: ["No, it wasn't.", "No, it didn't."], answer: "No, it wasn't.", exp: "Was it …? → Yes, it was. / No, it wasn't." },
  { say: "How did you go to the airport?", options: ["By taxi.", "Last Sunday."], answer: "By taxi.", exp: "How 问方式，答 By …；Last Sunday 是回答 When 的。" },
  { say: "Who took this photo?", options: ["My dad took it.", "It's a nice photo."], answer: "My dad took it.", exp: "Who 问“谁”，答句要说出人。" },
  { say: "What are you going to do tomorrow?", options: ["I'm going to climb a mountain.", "I climbed a mountain."], answer: "I'm going to climb a mountain.", exp: "tomorrow + going to 是将来，不用过去式。" },
  { say: "Were they at the museum yesterday?", options: ["Yes, they were.", "Yes, they did."], answer: "Yes, they were.", exp: "Were they …? → Yes, they were." },
  { say: "When did you go to Hong Kong?", options: ["Last winter.", "By train."], answer: "Last winter.", exp: "When 问时间。" },
];

const READING = [
  { title: "A Trip to Xi'an",
    text: "Last October, Chen Jie went to Xi'an with her parents. They went there by train. On the first day, they saw the Terracotta Warriors. There were thousands of clay soldiers. \"They are amazing!\" said Chen Jie. On the second day, they climbed a mountain. The view was beautiful, and Chen Jie took many photos. In the evening, they ate noodles in a small restaurant. The noodles were delicious. Chen Jie sent a postcard to her grandma.",
    qs: [
      { q: "Chen Jie went to Xi'an by plane.", answer: "F", exp: "原文：They went there by train." },
      { q: "They saw the Terracotta Warriors on the first day.", answer: "T", exp: "原文：On the first day, they saw the Terracotta Warriors." },
      { q: "They ate dumplings in the evening.", answer: "F", exp: "原文：they ate noodles。" },
      { q: "Chen Jie sent a postcard to her grandpa.", answer: "F", exp: "原文：to her grandma。注意细节！" },
      { q: "The view on the mountain was beautiful.", answer: "T", exp: "原文：The view was beautiful." },
      { q: "What did they do on the second day?", options: ["They climbed a mountain.", "They saw clay soldiers.", "They went home."], answer: "They climbed a mountain.", exp: "原文：On the second day, they climbed a mountain." },
    ] },
  { title: "Mike's Diary",
    text: "It was sunny on Saturday. Mike and his dad went to a small village by car. The village was sixty kilometres from the city. They saw a lot of bamboo and many big pumpkins there. They ate lunch at a farmer's house. In the afternoon, it was hot and dry, so they didn't climb the hill. They took photos of the village. \"What an inspiring place! I want to come again,\" said Mike.",
    qs: [
      { q: "It was sunny on Saturday.", answer: "T", exp: "原文第一句。" },
      { q: "Mike and his dad went to the village by bus.", answer: "F", exp: "原文：by car。" },
      { q: "The village was sixteen kilometres from the city.", answer: "F", exp: "原文是 sixty（60），不是 sixteen（16）。" },
      { q: "They saw pumpkins in the village.", answer: "T", exp: "原文：many big pumpkins。" },
      { q: "They climbed the hill in the afternoon.", answer: "F", exp: "原文：they didn't climb the hill." },
      { q: "Why didn't they climb the hill?", options: ["It was hot and dry.", "It was rainy.", "They were hungry."], answer: "It was hot and dry.", exp: "原文：it was hot and dry, so they didn't climb the hill." },
    ] },
];

const DIALOG = [
  { lines: ["A: Where did you go on your holiday?", "B: ______", "A: Wow! Did you see the Eiffel Tower?"], options: ["I went to Paris.", "I'm going to Paris.", "It was fun."], answer: "I went to Paris.", exp: "问去了哪儿，答 I went to …；下一句提到埃菲尔铁塔，所以是巴黎。" },
  { lines: ["A: ______", "B: It was great. I saw many amazing places."], options: ["How was your trip?", "Where did you go?", "Who did you go with?"], answer: "How was your trip?", exp: "答句 It was great. → 问 How was your trip?" },
  { lines: ["A: Did you climb the Great Wall?", "B: ______ It was very long!"], options: ["Yes, I did.", "No, I didn't.", "Yes, I was."], answer: "Yes, I did.", exp: "后面说“它很长”，说明爬了。Did you …? 用 Yes, I did. 回答。" },
  { lines: ["A: What did you eat there?", "B: ______", "A: Sounds yummy."], options: ["I ate roast duck.", "I eat roast duck.", "I saw a duck."], answer: "I ate roast duck.", exp: "问过去吃了什么，用过去式 ate。" },
  { lines: ["A: ______", "B: We went there by plane."], options: ["How did you go there?", "When did you go there?", "Where did you go?"], answer: "How did you go there?", exp: "答句 by plane 是方式 → How。" },
  { lines: ["A: Look at my photos.", "B: ______", "A: Thank you. I took them in New Zealand."], options: ["They are beautiful!", "I took them.", "Yes, I did."], answer: "They are beautiful!", exp: "对方说 Thank you，说明前一句是夸奖。" },
];

const WRITE = [
  { type: "choice", q: "哪一句是正确的？", options: ["I went to Beijing last summer.", "I go to Beijing last summer.", "I goed to Beijing last summer."], answer: "I went to Beijing last summer.", exp: "last summer 用过去式；go 的过去式是 went。" },
  { type: "choice", q: "哪一句是正确的？", options: ["We saw many clay soldiers.", "We seed many clay soldiers.", "We see many clay soldiers yesterday."], answer: "We saw many clay soldiers.", exp: "see 的过去式是 saw。" },
  { type: "choice", q: "哪一句是正确的？", options: ["The view was beautiful.", "The view were beautiful.", "The view beautiful."], answer: "The view was beautiful.", exp: "单数主语用 was；句子里不能没有动词。" },
  { type: "choice", q: "哪一句是正确的？", options: ["I didn't climb the mountain.", "I didn't climbed the mountain.", "I not climbed the mountain."], answer: "I didn't climb the mountain.", exp: "didn't + 动词原形。" },
  { type: "order", hint: "去年夏天，我和爸爸妈妈去了西安。", answer: "Last summer , I went to Xi'an with my parents .", exp: "时间 + I went to + 地点 + with + 人。" },
  { type: "order", hint: "我们看到了兵马俑。", answer: "We saw the Terracotta Warriors .", exp: "see → saw。" },
  { type: "order", hint: "我拍了很多照片。", answer: "I took many photos .", exp: "take photos → took photos。" },
  { type: "order", hint: "那是一次很棒的旅行。", answer: "It was an amazing trip .", exp: "amazing 以元音开头，用 an。" },
];

const MODEL_ESSAY = `Last summer, I went to Xi'an with my parents.
We went there by train.
We saw the Terracotta Warriors. They were amazing.
We ate delicious noodles in a small restaurant.
I took many photos.
It was a great trip. I want to go there again.`;

UNITS.push({
  id: "u1", name: "Unit 1", title: "Amazing places", desc: "旅行见闻 · 一般过去时",
  mods: {
    verb: { title: "过去式选一选", desc: "went / saw / ate / took / was / were", tip: "看到 last … / yesterday 用过去式；看到 did / didn't，后面用动词原形。" },
    listen: { tip: "问句用 did / was，答句也用过去式。" },
    write: { tip: "写旅行：去了哪儿 → 怎么去 → 看到什么 → 吃了什么 → 感觉怎样。动词都用过去式！" },
  },
  essayTopic: "My trip：写一次你的旅行（不少于 6 句）。",
  essayTips: ["① 去了哪儿：I went to …", "② 怎么去的：We went there by …", "③ 看到什么：We saw …", "④ 吃了什么：We ate …", "⑤ 做了什么：I took photos. / We climbed …", "⑥ 感觉怎样：It was amazing / great."],
  BOOK, IRREG: IRREGULAR, SPELL, VERB, QUESTION, LISTEN, READING, DIALOG, WRITE, MODEL_ESSAY,
});
})();
