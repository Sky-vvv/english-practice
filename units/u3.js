// Unit 3 Healthy life：生病与健康 · should / shouldn't
(function () {
// 课本 Appendix 4 Useful expressions（常用表达法）原句
const BOOK = [
  {"type": "order", "hint": "你感觉怎么样？", "answer": "How do you feel ?"},
  {"type": "order", "hint": "我头痛还流鼻涕。", "answer": "My head hurts and I have a runny nose .", "exp": "My head hurts：我头疼。head 是单数，hurt 加 s。"},
  {"type": "order", "hint": "听到这个我很难过。", "answer": "I'm sorry to hear that ."},
  {"type": "order", "hint": "也许你应该去看医生。", "answer": "Maybe you should see a doctor .", "exp": "Maybe 放句首；should + 动词原形。"},
  {"type": "order", "hint": "我们怎样能过健康的生活？", "answer": "How can we live a healthy life ?", "exp": "live a healthy life：过健康的生活。"},
  {"type": "order", "hint": "我们需要吃健康的食物。", "answer": "We need to eat healthy food .", "exp": "need to + 动词原形。"},
  {"type": "order", "hint": "我们还应该运动。", "answer": "We should exercise too .", "exp": "too 放在句末。"},
  {"type": "order", "hint": "（保持）健康的饮食。", "answer": "Have a healthy diet ."},
  {"type": "order", "hint": "不要熬夜。", "answer": "Don't stay up late ."},
  {"type": "order", "hint": "想开心的事情。", "answer": "Think about happy things ."},
  {"type": "order", "hint": "加入俱乐部和团队。", "answer": "Join clubs and teams ."},
  {"type": "choice", "q": "How do you feel?", "options": ["I feel ill. My head hurts and I have a runny nose.", "I'm sorry to hear that.", "I'm a student."], "answer": "I feel ill. My head hurts and I have a runny nose.", "exp": "How do you feel? → I feel …"},
  {"type": "choice", "q": "I feel ill.", "options": ["I'm sorry to hear that. Maybe you should see a doctor.", "That's great!", "You're welcome."], "answer": "I'm sorry to hear that. Maybe you should see a doctor.", "prompt": "听到这句话，你应该怎么回答？", "exp": "听到别人不舒服，先表示关心，再给建议。"},
  {"type": "choice", "q": "How can we live a healthy life?", "options": ["We need to eat healthy food. We should exercise too.", "I feel ill.", "I'm sorry to hear that."], "answer": "We need to eat healthy food. We should exercise too.", "exp": "问“怎样过健康生活”，回答具体做法。"},
];

const SPELL = [
  { answer: ["cold"], cn: "感冒；冷的", sentence: "I have a cold.", note: "c-o-l-d。have a cold：感冒。" },
  { answer: ["ill"], cn: "生病的", sentence: "He is ill today.", note: "i-l-l，两个 l。" },
  { answer: ["head"], cn: "头", sentence: "My head hurts.", note: "h-e-a-d，中间是 ea。" },
  { answer: ["runny nose"], cn: "流鼻涕", sentence: "I have a runny nose.", note: "runny 两个 n；两个词中间空格。" },
  { answer: ["soon"], cn: "很快", sentence: "Get well soon!", note: "s-oo-n，两个 o。" },
  { answer: ["fever"], cn: "发烧", sentence: "She has a fever.", note: "fe-ver。" },
  { answer: ["cough"], cn: "咳嗽", sentence: "He has a bad cough.", note: "c-o-u-g-h，gh 读 /f/。" },
  { answer: ["discuss"], cn: "讨论", sentence: "Let's discuss how to stay healthy.", note: "dis-cuss，结尾两个 s。" },
  { answer: ["diet"], cn: "饮食", sentence: "A healthy diet is important.", note: "d-i-e-t。" },
  { answer: ["stay up"], cn: "熬夜", sentence: "You shouldn't stay up late.", note: "stay + up，两个词。" },
  { answer: ["cry"], cn: "哭", sentence: "Don't cry. You will feel better.", note: "c-r-y。" },
  { answer: ["another"], cn: "另一个；再一个", sentence: "Can I have another glass of water?", note: "an + other，连在一起写。" },
  { answer: ["call"], cn: "打电话", sentence: "You can call your friends.", note: "c-a-l-l，两个 l。" },
  { answer: ["email"], cn: "电子邮件", sentence: "I wrote an email to my teacher.", note: "e + mail。" },
  { answer: ["unhappy"], cn: "不开心的", sentence: "Why are you unhappy?", note: "un（不）+ happy。" },
  { answer: ["glass"], cn: "一杯；玻璃杯", sentence: "Drink a glass of warm water.", note: "g-l-a-s-s，两个 s。" },
  { answer: ["video"], cn: "视频", sentence: "Don't watch videos in bed.", note: "vid-e-o。" },
  { answer: ["better"], cn: "更好的；好些的", sentence: "I feel much better now.", note: "bet-ter，两个 t。" },
  { answer: ["healthy"], cn: "健康的", sentence: "We should have a healthy life.", note: "health + y。" },
  { answer: ["should"], cn: "应该", sentence: "You should see a doctor.", note: "sh-ou-ld，l 不发音但要写。" },
];

const VERB = [
  { q: "You have a fever. You ___ see a doctor.", options: ["should", "shouldn't", "can't", "don't"], answer: "should", exp: "发烧了“应该”看医生：should。" },
  { q: "You ___ stay up late. It's bad for you.", options: ["shouldn't", "should", "can", "are"], answer: "shouldn't", exp: "熬夜对身体不好，“不应该”：shouldn't。" },
  { q: "I have a ___ nose. I need some tissues.", options: ["runny", "run", "running", "ran"], answer: "runny", exp: "a runny nose：流鼻涕。" },
  { q: "What's the ___ with you? You don't look well.", options: ["matter", "ill", "cold", "diet"], answer: "matter", exp: "What's the matter (with you)? 你怎么了？" },
  { q: "Drink a ___ of warm water.", options: ["glass", "head", "piece", "diet"], answer: "glass", exp: "a glass of water：一杯水。" },
  { q: "He is ___. He can't go to school today.", options: ["ill", "cold", "fever", "cough"], answer: "ill", exp: "be ill：生病了。cold / fever / cough 前面要用 have a …" },
  { q: "I'm sorry you are ill. Get well ___!", options: ["soon", "another", "may", "better"], answer: "soon", exp: "Get well soon! 祝你早日康复！" },
  { q: "I took some medicine. I feel much ___ now.", options: ["better", "good", "well", "best"], answer: "better", exp: "feel much better：感觉好多了。much 后面用比较级 better。" },
  { q: "You should ___ more water.", options: ["drink", "drinks", "drinking", "drank"], answer: "drink", exp: "should + 动词原形。" },
  { q: "She ___ a cold.", options: ["has", "have", "is", "does"], answer: "has", exp: "have a cold 感冒；She 是三单，用 has。" },
  { q: "A healthy ___ has a lot of fruit and vegetables.", options: ["diet", "fever", "video", "email"], answer: "diet", exp: "a healthy diet：健康的饮食。" },
  { q: "Don't ___. Everything will be OK.", options: ["cry", "cries", "crying", "cried"], answer: "cry", exp: "Don't + 动词原形。" },
  { q: "If you feel unhappy, you can ___ your friends.", options: ["call", "cough", "cry", "add"], answer: "call", exp: "不开心时可以给朋友打电话：call。" },
  { q: "You ___ feel better after a good sleep.", options: ["may", "are", "do", "has"], answer: "may", exp: "may + 动词原形：也许会……" },
  { q: "Let's ___ how to stay healthy.", options: ["discuss", "discusses", "discussing", "discussed"], answer: "discuss", exp: "Let's + 动词原形。" },
  { q: "I'm still thirsty. Can I have ___ glass of water?", options: ["another", "other", "better", "soon"], answer: "another", exp: "another glass：再来一杯。" },
];

const QUESTION = [
  { type: "order", hint: "— I have a cold.", answer: "What's the matter with you ?", exp: "问“你怎么了”：What's the matter (with you)?" },
  { type: "order", hint: "— You should see a doctor.", answer: "What should I do ?", exp: "答句 You should … → 问 What should I do?" },
  { type: "order", hint: "— Yes, I do. I feel very hot.", answer: "Do you have a fever ?", exp: "答 Yes, I do. → 问 Do you …?" },
  { type: "order", hint: "— I feel better. Thank you.", answer: "How do you feel now ?", exp: "问感觉：How do you feel?" },
  { type: "order", hint: "— No, you shouldn't.", answer: "Should I stay up late ?", exp: "答 No, you shouldn't. → 问 Should I …?" },
  { type: "order", hint: "— Yes, he does.", answer: "Does he have a cough ?", exp: "Does + he + 动词原形 have（不能用 has）。" },
  { type: "order", hint: "— Because I'm ill.", answer: "Why are you unhappy ?", exp: "Because 回答 Why。" },
  { type: "order", hint: "— We should do more exercise.", answer: "What should we do to stay healthy ?", exp: "What should we do to …? 为了……我们应该做什么？" },
  { type: "order", hint: "— Sure. Talk to you then.", answer: "Can I call you this evening ?", exp: "Can I …? 我可以……吗？" },
  { type: "order", hint: "— He has a runny nose.", answer: "What's wrong with Mike ?", exp: "What's wrong with …? = What's the matter with …?" },
  { type: "choice", q: "— ______?\n— I have a fever.", options: ["What's the matter?", "What do you matter?", "How are you matter?"], answer: "What's the matter?", exp: "固定问法：What's the matter?" },
  { type: "choice", q: "— ______?\n— You should drink more water.", options: ["What should I do?", "What should I doing?", "What I should do?"], answer: "What should I do?", exp: "疑问词 + should + 主语 + 动词原形？" },
  { type: "choice", q: "— ______?\n— No, she doesn't. She has a cough.", options: ["Does she have a fever?", "Does she has a fever?", "Is she have a fever?"], answer: "Does she have a fever?", exp: "Does 后面用原形 have。" },
  { type: "choice", q: "— ______?\n— Yes, you should.", options: ["Should I go to bed early?", "Should I going to bed early?", "Do I should go to bed early?"], answer: "Should I go to bed early?", exp: "Should + 主语 + 动词原形？" },
];

const LISTEN = [
  { say: "What's the matter?", options: ["I have a cold.", "I'm twelve years old."], answer: "I have a cold.", exp: "What's the matter? 问“怎么了”，回答哪里不舒服。" },
  { say: "Do you have a fever?", options: ["No, I don't.", "No, I'm not."], answer: "No, I don't.", exp: "Do you …? → No, I don't." },
  { say: "What should I do?", options: ["You should see a doctor.", "You are ill."], answer: "You should see a doctor.", exp: "问“我该怎么办”，用 You should … 给建议。" },
  { say: "How do you feel now?", options: ["Much better, thanks.", "I'm a student."], answer: "Much better, thanks.", exp: "How do you feel? 问感觉。" },
  { say: "Should we stay up late?", options: ["No, we shouldn't.", "No, we don't."], answer: "No, we shouldn't.", exp: "Should …? → No, … shouldn't." },
  { say: "Does she have a cough?", options: ["Yes, she does.", "Yes, she is."], answer: "Yes, she does.", exp: "Does she …? → Yes, she does." },
  { say: "Why didn't you come to school yesterday?", options: ["I was ill.", "I'm going to school."], answer: "I was ill.", exp: "问昨天为什么没来，用过去式回答：I was ill." },
  { say: "Can I have another glass of water?", options: ["Sure. Here you are.", "Yes, I have."], answer: "Sure. Here you are.", exp: "别人要东西，给他时说 Here you are." },
  { say: "What's wrong with your head?", options: ["It hurts.", "It's big."], answer: "It hurts.", exp: "问头怎么了，答“疼”：It hurts." },
  { say: "What do you do when you feel unhappy?", options: ["I call my friends.", "I'm unhappy."], answer: "I call my friends.", exp: "问“不开心时你做什么”，回答做的事。" },
];

const READING = [
  { title: "Sarah Is Ill",
    text: "Sarah didn't go to school today. She woke up with a fever and a runny nose. Her head hurt, too. Her mum took her to see a doctor. The doctor said, \"You have a cold. You should drink more water and stay in bed. You shouldn't play outside.\" Sarah took some medicine and slept all afternoon. In the evening, her friend Amy called her. \"Get well soon!\" said Amy. Sarah felt much better.",
    qs: [
      { q: "Sarah went to school today.", answer: "F", exp: "原文：Sarah didn't go to school today." },
      { q: "Sarah had a fever and a runny nose.", answer: "T", exp: "原文：She woke up with a fever and a runny nose." },
      { q: "Sarah's dad took her to see a doctor.", answer: "F", exp: "原文：Her mum took her to see a doctor." },
      { q: "The doctor said Sarah should play outside.", answer: "F", exp: "原文：You shouldn't play outside." },
      { q: "Amy sent an email to Sarah in the evening.", answer: "F", exp: "原文：Amy called her.（打电话，不是发邮件。）" },
      { q: "What should Sarah do?", options: ["Drink more water and stay in bed.", "Play outside with Amy.", "Go to school."], answer: "Drink more water and stay in bed.", exp: "原文：You should drink more water and stay in bed." },
    ] },
  { title: "Binbin's Healthy Plan",
    text: "Dear Robin,\nI want to be healthy. Here is my plan. First, I'm going to have a healthy diet. I should eat more vegetables and fruit. I shouldn't eat too much candy. Second, I should go to bed before ten. I shouldn't stay up late. Third, I'm going to play football three times a week. When I feel unhappy, I can talk with my parents or call my friends. What do you think?\nYours,\nBinbin",
    qs: [
      { q: "Binbin wants to be healthy.", answer: "T", exp: "原文：I want to be healthy." },
      { q: "Binbin should eat more candy.", answer: "F", exp: "原文：I shouldn't eat too much candy." },
      { q: "Binbin should go to bed before ten.", answer: "T", exp: "原文：I should go to bed before ten." },
      { q: "Binbin is going to play football twice a week.", answer: "F", exp: "原文：three times a week（一周三次）。" },
      { q: "When Binbin feels unhappy, he can talk with his parents.", answer: "T", exp: "原文：I can talk with my parents or call my friends." },
      { q: "What is a healthy diet for Binbin?", options: ["More vegetables and fruit.", "More candy.", "More cola."], answer: "More vegetables and fruit.", exp: "原文：I should eat more vegetables and fruit." },
    ] },
];

const DIALOG = [
  { lines: ["A: You don't look well. What's the matter?", "B: ______", "A: You should see a doctor."], options: ["I have a fever and a cough.", "I'm fine, thank you.", "I'm going to school."], answer: "I have a fever and a cough.", exp: "问“怎么了”，回答哪里不舒服；对方才会建议看医生。" },
  { lines: ["A: I have a cold.", "B: ______", "A: OK. Thank you, doctor."], options: ["You should drink more water and have a good rest.", "You should play football now.", "Congratulations!"], answer: "You should drink more water and have a good rest.", exp: "医生给建议用 You should …" },
  { lines: ["A: ______", "B: No, you shouldn't. It's bad for your eyes."], options: ["Should I watch videos in bed?", "Should I drink more water?", "Do you have a cold?"], answer: "Should I watch videos in bed?", exp: "对眼睛不好的事 → 在床上看视频。" },
  { lines: ["A: I'm ill. I can't go to your party.", "B: ______"], options: ["I'm sorry to hear that. Get well soon!", "Congratulations!", "You're welcome."], answer: "I'm sorry to hear that. Get well soon!", exp: "听到别人生病，说 I'm sorry to hear that. Get well soon!" },
  { lines: ["A: How do you feel today?", "B: ______", "A: That's good."], options: ["I feel much better.", "I have a fever.", "I feel unhappy."], answer: "I feel much better.", exp: "对方说 That's good，说明好多了。" },
  { lines: ["A: I often stay up late.", "B: ______", "A: OK. I'll go to bed early tonight."], options: ["You shouldn't do that.", "Good idea!", "Me too. I like it."], answer: "You shouldn't do that.", exp: "熬夜不好，要劝他：You shouldn't do that." },
];

const WRITE = [
  { type: "choice", q: "哪一句是正确的？", options: ["You should drink more water.", "You should drinking more water.", "You should to drink more water."], answer: "You should drink more water.", exp: "should 后面直接接动词原形。" },
  { type: "choice", q: "哪一句是正确的？", options: ["He has a fever.", "He have a fever.", "He is a fever."], answer: "He has a fever.", exp: "He 是三单，用 has a fever。" },
  { type: "choice", q: "哪一句是正确的？", options: ["We shouldn't stay up late.", "We shouldn't staying up late.", "We don't should stay up late."], answer: "We shouldn't stay up late.", exp: "shouldn't + 动词原形。" },
  { type: "choice", q: "哪一句是正确的？", options: ["I feel better now.", "I feel more good now.", "I am feel better now."], answer: "I feel better now.", exp: "good 的比较级是 better；feel 前面不要再加 am。" },
  { type: "order", hint: "我们应该有健康的饮食。", answer: "We should have a healthy diet .", exp: "should + have。" },
  { type: "order", hint: "你应该多喝水。", answer: "You should drink more water .", exp: "drink more water：多喝水。" },
  { type: "order", hint: "我们不应该熬夜。", answer: "We shouldn't stay up late .", exp: "stay up late：熬夜到很晚。" },
  { type: "order", hint: "我每天做运动。", answer: "I do exercise every day .", exp: "do exercise：做运动。" },
];

const MODEL_ESSAY = `I want to have a healthy life.
I should have a healthy diet. I eat vegetables and fruit every day.
I shouldn't eat too much candy.
I go to bed early. I don't stay up late.
I play sports three times a week.
Let's be healthy together!`;

UNITS.push({
  id: "u3", name: "Unit 3", title: "Healthy life", desc: "生病与健康 · should / shouldn't",
  mods: {
    verb: { desc: "should / shouldn't · 生病怎么说", tip: "should / shouldn't / may 后面都用动词原形；感冒发烧用 have a cold / fever / cough。" },
    listen: { tip: "What's the matter? 问怎么了；Should …? 用 should / shouldn't 回答。" },
    write: { tip: "写健康生活：应该做什么用 should，不该做什么用 shouldn't。" },
  },
  essayTopic: "My healthy life：写写你怎样保持健康（不少于 6 句）。",
  essayTips: ["① 开头：I want to have a healthy life.", "② 饮食：I should eat more … / I shouldn't eat too much …", "③ 睡眠：I go to bed early. I don't stay up late.", "④ 运动：I play … … times a week.", "⑤ 结尾：Let's be healthy together!"],
  BOOK, SPELL, VERB, QUESTION, LISTEN, READING, DIALOG, WRITE, MODEL_ESSAY,
});
})();
