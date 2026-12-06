// ===== 工具 =====
const $ = (sel) => document.querySelector(sel);
const app = () => $("#app");
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const shuffle = (arr) => {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};
const norm = (s) => s.toLowerCase().replace(/[’']/g, "'").replace(/\s+/g, " ").trim();

// ===== 存档 =====
const STORE_KEY = "pep6-u4-practice-v1";
const store = (() => {
  let d;
  try { d = JSON.parse(localStorage.getItem(STORE_KEY)) || {}; } catch (e) { d = {}; }
  d.stars = d.stars || 0;
  d.wrong = d.wrong || {}; // key -> 次数
  d.best = d.best || {};   // module -> 最好正确率
  d.done = d.done || 0;    // 做过的题数
  if (!d.v2) { // 旧存档（只有第四单元）迁移到分单元格式
    const w = {}, b = {};
    Object.keys(d.wrong).forEach((k) => (w["u4|" + k] = d.wrong[k]));
    Object.keys(d.best).forEach((k) => (b["u4|" + k] = d.best[k]));
    d.wrong = w; d.best = b; d.v2 = true;
  }
  return d;
})();
const save = () => { try { localStorage.setItem(STORE_KEY, JSON.stringify(store)); } catch (e) {} };

// ===== 朗读 =====
let voice = null;
function pickVoice() {
  if (!("speechSynthesis" in window)) return;
  const vs = speechSynthesis.getVoices().filter((v) => /^en/i.test(v.lang));
  voice = vs.find((v) => /en[-_]US/i.test(v.lang) && /samantha|google|natural|aria|jenny/i.test(v.name))
    || vs.find((v) => /en[-_]US/i.test(v.lang))
    || vs.find((v) => /en[-_]GB/i.test(v.lang))
    || vs[0] || null;
}
if ("speechSynthesis" in window) {
  pickVoice();
  speechSynthesis.onvoiceschanged = pickVoice;
}
function speak(text, rate = 0.85) {
  if (!("speechSynthesis" in window)) { toast("这个浏览器不支持朗读，请用 Safari 或 Chrome 打开"); return; }
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text.replace(/_+/g, "blank"));
  u.lang = voice ? voice.lang : "en-US";
  if (voice) u.voice = voice;
  u.rate = rate;
  speechSynthesis.speak(u);
}
function toast(msg) {
  const t = document.createElement("div");
  t.className = "toast";
  t.textContent = msg;
  document.body.appendChild(t);
  setTimeout(() => t.remove(), 2200);
}

// ===== 单元 =====
let unit, BOOK, IRREG, SPELL, VERB, QUESTION, LISTEN, READING, DIALOG, WRITE, MODEL_ESSAY;
function setUnit(id) {
  unit = UNITS.find((u) => u.id === id) || UNITS[0];
  ({ BOOK = [], IRREG = [], SPELL = [], VERB = [], QUESTION = [], LISTEN = [], READING = [], DIALOG = [], WRITE = [], MODEL_ESSAY = "" } = unit);
  store.unit = unit.id;
  save();
}
const uk = (k) => `${unit.id}|${k}`;
const unitWrongKeys = () => Object.keys(store.wrong).filter((k) => k.startsWith(unit.id + "|"));
const modOf = (id) => ({ ...MODULES.find((m) => m.id === id), ...((unit.mods || {})[id] || {}) });
const unitModules = () => MODULES.filter((m) => itemsFor(m.id).length).map((m) => modOf(m.id));

// ===== 题目整理 =====
function itemsFor(mod) {
  switch (mod) {
    case "book": return BOOK.map((x, i) => x.type === "order"
      ? { key: uk(`book:${i}`), kind: "order", prompt: "看中文，排出课本里的句子：", hint: x.hint, answer: x.answer, exp: x.exp || "课本原句，读熟、记牢！" }
      : { key: uk(`book:${i}`), kind: "choice", prompt: x.prompt || "选出课本里的答句：", sentence: x.q, options: x.options, answer: x.answer, exp: x.exp || "课本原句，读熟、记牢！", readable: !!x.q && /^[\x00-\x7f—–’]+$/.test(x.q) });
    case "irreg": return IRREG.map(([base, past, cn], i) => ({ key: uk(`irreg:${i}`), kind: "spell", show: base, answer: past.split("|"), cn,
      sayAfter: `${base.replace(/ \/ /g, ", ")}, ${past.split("|")[0]}`, exp: base === past ? `${base} 的过去式和原形一样。` : `${base} → ${past.split("|").join(" / ")}` }));
    case "spell": return SPELL.map((x, i) => ({ key: uk(`spell:${i}`), kind: "spell", ...x, exp: x.note }));
    case "verb": return VERB.map((x, i) => ({ key: uk(`verb:${i}`), kind: "choice", prompt: "选出正确的词填空：", sentence: x.q, options: x.options, answer: x.answer, exp: x.exp, readable: true }));
    case "question": return QUESTION.map((x, i) => x.type === "order"
      ? { key: uk(`question:${i}`), kind: "order", prompt: "看答句，把问句排好：", hint: x.hint, answer: x.answer, exp: x.exp }
      : { key: uk(`question:${i}`), kind: "choice", prompt: "选出正确的问句：", sentence: x.q, options: x.options, answer: x.answer, exp: x.exp });
    case "listen": return LISTEN.map((x, i) => ({ key: uk(`listen:${i}`), kind: "choice", prompt: "听问句，选出最合适的答句：", say: x.say, options: x.options, answer: x.answer, exp: x.exp }));
    case "read": {
      const out = [];
      READING.forEach((p, pi) => p.qs.forEach((q, qi) => out.push({
        key: uk(`read:${pi}:${qi}`), kind: "choice", passage: p, pIndex: pi,
        prompt: q.options ? "根据短文选择：" : "根据短文判断对错：",
        sentence: q.q, options: q.options || ["T", "F"], tf: !q.options, answer: q.answer, exp: q.exp,
      })));
      return out;
    }
    case "dialog": return DIALOG.map((x, i) => ({ key: uk(`dialog:${i}`), kind: "choice", prompt: "选出合适的句子补全对话：", lines: x.lines, options: x.options, answer: x.answer, exp: x.exp }));
    case "write": return WRITE.map((x, i) => x.type === "order"
      ? { key: uk(`write:${i}`), kind: "order", prompt: "看中文，把英文句子排好：", hint: x.hint, answer: x.answer, exp: x.exp }
      : { key: uk(`write:${i}`), kind: "choice", prompt: x.q, options: x.options, answer: x.answer, exp: x.exp });
  }
  return [];
}
const ALL_ITEMS = () => MODULES.flatMap((m) => itemsFor(m.id));

function buildRound(modId) {
  if (modId === "review") {
    const keys = unitWrongKeys();
    return shuffle(ALL_ITEMS().filter((it) => keys.includes(it.key))).slice(0, 12);
  }
  const mod = modOf(modId);
  const items = itemsFor(modId);
  if (modId === "read") {
    // 随机两篇短文，题目按原顺序
    const ps = shuffle(READING.map((_, i) => i)).slice(0, 2).sort((x, y) => x - y);
    return ps.flatMap((pi) => items.filter((it) => it.pIndex === pi));
  }
  // 错题优先出现
  const wrongFirst = shuffle(items.filter((it) => store.wrong[it.key]));
  const rest = shuffle(items.filter((it) => !store.wrong[it.key]));
  return shuffle([...wrongFirst.slice(0, 4), ...rest].slice(0, mod.perRound));
}

// ===== 首页 =====
function renderHome() {
  speechSynthesis && speechSynthesis.cancel && speechSynthesis.cancel();
  const wrongN = unitWrongKeys().length;
  app().innerHTML = `
    <header class="top">
      <div>
        <h1>英语小勇士 · 专项特训</h1>
        <p class="sub">人教版 PEP 六年级上册</p>
      </div>
      <div class="stars">⭐ ${store.stars}</div>
    </header>
    <div class="units">
      ${UNITS.map((u) => `<button class="unit ${u.id === unit.id ? "on" : ""}" data-unit="${u.id}"><b>${esc(u.name)}</b><span>${esc(u.title)}</span></button>`).join("")}
    </div>
    <p class="hello"><b>${esc(unit.name)} · ${esc(unit.title)}</b>　${esc(unit.desc)}<br>今天练一个小关卡就很棒！每答对一题得 1 颗星 ⭐</p>
    <div class="grid">
      ${unitModules().map((m) => `
        <button class="card" data-mod="${m.id}">
          <span class="icon">${m.icon}</span>
          <span class="title">${esc(m.title)}</span>
          <span class="desc">${esc(m.desc)}</span>
          ${store.best[uk(m.id)] != null ? `<span class="best">最好成绩 ${store.best[uk(m.id)]}%</span>` : `<span class="best new">还没练过</span>`}
        </button>`).join("")}
      <button class="card review ${wrongN ? "" : "disabled"}" data-mod="review">
        <span class="icon">📒</span>
        <span class="title">错题本</span>
        <span class="desc">${wrongN ? `有 ${wrongN} 道题等你复习` : "暂时没有错题，真棒！"}</span>
      </button>
      ${MODEL_ESSAY ? `<button class="card essay" data-mod="essay">
        <span class="icon">🌟</span>
        <span class="title">作文范文</span>
        <span class="desc">看看这个单元的作文怎么写</span>
      </button>` : ""}
    </div>
    <footer class="foot">已练习 ${store.done} 题 · <button class="link" id="reset">清空记录</button></footer>
  `;
  app().querySelectorAll(".card").forEach((b) => b.addEventListener("click", () => {
    const id = b.dataset.mod;
    if (id === "essay") return renderEssay();
    if (id === "review" && !wrongN) return toast("没有错题啦，去练新题吧！");
    startRound(id);
  }));
  app().querySelectorAll("button.unit").forEach((b) => b.addEventListener("click", () => { setUnit(b.dataset.unit); renderHome(); }));
  $("#reset").addEventListener("click", () => {
    if (confirm("确定要清空星星和错题记录吗？")) {
      localStorage.removeItem(STORE_KEY);
      location.reload();
    }
  });
}

function renderEssay() {
  app().innerHTML = `
    <header class="top"><button class="back" id="home">‹ 返回</button><h2>作文范文</h2><span></span></header>
    <div class="panel">
      <p class="cn">题目：${esc(unit.essayTopic || "")}</p>
      <ol class="essay-list">
        ${MODEL_ESSAY.split("\n").map((l) => `<li><span>${esc(l)}</span> <button class="mini speak" data-say="${esc(l)}">🔊</button></li>`).join("")}
      </ol>
      <div class="exp">
        ${(unit.essayTips || []).length ? `<b>写作小公式：</b><br>${unit.essayTips.map(esc).join("<br>")}<br>` : ""}
        写完检查：句子开头大写，句末有句号，每句都有动词！
      </div>
      <button class="big" id="read-all">🔊 全文朗读</button>
    </div>`;
  $("#home").onclick = renderHome;
  $("#read-all").onclick = () => speak(MODEL_ESSAY.replace(/\n/g, " "), 0.8);
  app().querySelectorAll(".speak").forEach((b) => (b.onclick = () => speak(b.dataset.say)));
}

// ===== 答题 =====
let round = null;

function startRound(modId) {
  const items = buildRound(modId);
  if (!items.length) return renderHome();
  round = { modId, items, i: 0, correct: 0, wrongs: [] };
  renderItem();
}

function modTitle(id) {
  if (id === "review") return "📒 错题本";
  const m = modOf(id);
  return `${m.icon} ${m.title}`;
}

function renderItem() {
  const it = round.items[round.i];
  const total = round.items.length;
  const mod = round.modId === "review" ? null : modOf(round.modId);
  const showTip = round.i === 0 && mod;
  app().innerHTML = `
    <header class="top">
      <button class="back" id="home">‹ 返回</button>
      <h2>${modTitle(round.modId)} <small>${esc(unit.name)}</small></h2>
      <div class="stars">⭐ ${store.stars}</div>
    </header>
    <div class="bar"><div style="width:${(round.i / total) * 100}%"></div></div>
    <p class="count">第 ${round.i + 1} / ${total} 题</p>
    ${showTip ? `<div class="tip">💡 ${esc(mod.tip)}</div>` : ""}
    <div class="panel" id="q"></div>
    <div id="fb"></div>
  `;
  $("#home").onclick = () => { if (confirm("要退出这一轮吗？")) renderHome(); };
  if (it.kind === "spell") renderSpell(it);
  else if (it.kind === "order") renderOrder(it);
  else renderChoice(it);
}

function record(it, ok) {
  store.done++;
  if (ok) {
    store.stars++;
    round.correct++;
    if (store.wrong[it.key]) delete store.wrong[it.key];
  } else {
    store.wrong[it.key] = (store.wrong[it.key] || 0) + 1;
    round.wrongs.push(it);
  }
  save();
}

const PRAISE = ["太棒了！", "答对啦！", "真厉害！", "Great job!", "Excellent!", "继续加油！", "Well done!"];
function showFeedback(ok, it, extraHTML = "", { lock = false } = {}) {
  const fb = $("#fb");
  fb.innerHTML = `
    <div class="feedback ${ok ? "ok" : "bad"}">
      <div class="fb-title">${ok ? "✅ " + PRAISE[Math.floor(Math.random() * PRAISE.length)] : "❌ 没关系，看看讲解："}</div>
      ${extraHTML}
      ${it.exp ? `<div class="exp">📌 ${esc(it.exp)}</div>` : ""}
      <button class="big next" id="next" ${lock ? "disabled" : ""}>${round.i + 1 < round.items.length ? "下一题 ›" : "看成绩 ›"}</button>
    </div>`;
  $("#next").onclick = nextItem;
  if (!lock) setTimeout(() => fb.scrollIntoView({ behavior: "smooth", block: "nearest" }), 50);
}

function nextItem() {
  speechSynthesis && speechSynthesis.cancel && speechSynthesis.cancel();
  round.i++;
  if (round.i >= round.items.length) renderSummary();
  else renderItem();
}

// --- 选择题 ---
function renderChoice(it) {
  const q = $("#q");
  let html = `<p class="prompt">${esc(it.prompt)}</p>`;
  if (it.passage) {
    html += `<details class="passage" open><summary>📖 ${esc(it.passage.title)} <button class="mini" id="read-p">🔊 读短文</button></summary>
      <p>${esc(it.passage.text).replace(/\n/g, "<br>")}</p></details>`;
  }
  if (it.lines) {
    html += `<div class="dialog">${it.lines.map((l) => `<p>${esc(l).replace("______", '<span class="blank">______</span>')}</p>`).join("")}</div>`;
  }
  if (it.say) {
    html += `<div class="listen"><button class="big sound" id="play">🔊 再听一遍</button><button class="big sound slow" id="slow">🐢 慢速</button></div>
      <p class="hidden-q" id="hq">（答完后显示问句）</p>`;
  }
  if (it.sentence) {
    html += `<p class="sentence">${esc(it.sentence).replace(/\n/g, "<br>").replace(/_{3,}/, '<span class="blank" id="blank">______</span>')}
      ${it.readable ? `<button class="mini" id="read-s">🔊</button>` : ""}</p>`;
  }
  const opts = it.tf ? it.options : shuffle(it.options);
  html += `<div class="options ${it.tf ? "tf" : ""}">${opts.map((o) => `<button class="opt" data-v="${esc(o)}">${it.tf ? (o === "T" ? "✔ 对 (T)" : "✘ 错 (F)") : esc(o)}</button>`).join("")}</div>`;
  q.innerHTML = html;

  if (it.passage) $("#read-p").onclick = (e) => { e.preventDefault(); speak(it.passage.text.replace(/[①②③④]/g, ""), 0.8); };
  if (it.readable) $("#read-s").onclick = () => speak(it.sentence);
  if (it.say) {
    $("#play").onclick = () => speak(it.say);
    $("#slow").onclick = () => speak(it.say, 0.6);
    setTimeout(() => speak(it.say), 300);
  }
  let answered = false;
  q.querySelectorAll(".opt").forEach((b) => b.addEventListener("click", () => {
    if (answered) return;
    answered = true;
    const v = b.dataset.v;
    const ok = v === it.answer;
    q.querySelectorAll(".opt").forEach((x) => {
      x.disabled = true;
      if (x.dataset.v === it.answer) x.classList.add("right");
    });
    if (!ok) b.classList.add("wrong");
    if (it.say) $("#hq").innerHTML = `问句：<b>${esc(it.say)}</b>`;
    if (it.sentence && $("#blank") && !it.passage) {
      $("#blank").textContent = it.answer;
      $("#blank").classList.add("filled");
    }
    record(it, ok);
    let extra = "";
    if (!ok) extra = `<div class="ans">正确答案：<b>${it.tf ? (it.answer === "T" ? "对 (T)" : "错 (F)") : esc(it.answer)}</b></div>`;
    showFeedback(ok, it, extra);
  }));
}

// --- 连词成句 ---
function renderOrder(it) {
  const q = $("#q");
  let tokens = it.answer.split(" ");
  let endPunct = "";
  if (/^[?.!]$/.test(tokens[tokens.length - 1])) endPunct = tokens.pop();
  const target = tokens.join(" ");
  let pool = shuffle(tokens.map((t, i) => ({ t, id: i })));
  if (pool.map((x) => x.t).join(" ") === target && tokens.length > 1) pool = pool.reverse();
  let picked = [];

  q.innerHTML = `
    <p class="prompt">${esc(it.prompt)}</p>
    <p class="hint">${esc(it.hint)}</p>
    <div class="slot" id="slot"></div>
    <div class="pool" id="pool"></div>
    <div class="row"><button class="big ghost" id="clear">↺ 重排</button><button class="big" id="check">✔ 检查</button></div>`;

  function draw() {
    $("#slot").innerHTML = picked.length
      ? picked.map((x) => `<button class="tile in" data-id="${x.id}">${esc(x.t)}</button>`).join("") + `<span class="punct">${endPunct}</span>`
      : `<span class="placeholder">点下面的单词卡，按顺序排成句子 ${endPunct ? `（句末是 “${endPunct}”）` : ""}</span>`;
    $("#pool").innerHTML = pool.map((x) => `<button class="tile" data-id="${x.id}">${esc(x.t)}</button>`).join("");
    $("#slot").querySelectorAll(".tile").forEach((b) => (b.onclick = () => {
      if (done) return;
      const id = +b.dataset.id;
      const k = picked.findIndex((x) => x.id === id);
      pool.push(picked[k]); picked.splice(k, 1); draw();
    }));
    $("#pool").querySelectorAll(".tile").forEach((b) => (b.onclick = () => {
      if (done) return;
      const id = +b.dataset.id;
      const k = pool.findIndex((x) => x.id === id);
      picked.push(pool[k]); pool.splice(k, 1); draw();
    }));
  }
  let done = false;
  draw();
  $("#clear").onclick = () => { if (done) return; pool = pool.concat(picked); picked = []; draw(); };
  $("#check").onclick = () => {
    if (done) return;
    if (pool.length) return toast("还有单词卡没用完哦");
    done = true;
    const mine = picked.map((x) => x.t).join(" ");
    const ok = mine === target;
    record(it, ok);
    $("#slot").classList.add(ok ? "slot-ok" : "slot-bad");
    $("#check").disabled = true; $("#clear").disabled = true;
    const full = (target + endPunct).replace(/ ,/g, ",");
    const extra = `<div class="ans">${ok ? "" : "正确句子："}<b>${esc(full)}</b> <button class="mini" id="say-ans">🔊</button></div>`;
    showFeedback(ok, it, extra);
    $("#say-ans").onclick = () => speak(full);
    if (ok) speak(full);
  };
}

// --- 听写 ---
function renderSpell(it) {
  const q = $("#q");
  const word = it.answer[0];
  q.innerHTML = `
    ${it.show ? `<p class="prompt">写出这个动词的过去式：</p>
    <p class="verbshow"><b>${esc(it.show)}</b> → <span class="blank">?</span></p>` : `<p class="prompt">听一听，写出这个单词：</p>
    <div class="listen">
      <button class="big sound" id="play">🔊 读单词</button>
      <button class="big sound slow" id="slow">🐢 慢速</button>
      <button class="big sound ex" id="ex">📖 读例句</button>
    </div>`}
    <p class="cnword">中文意思：<b>${esc(it.cn)}</b></p>
    <p class="hint" id="hintline"></p>
    <input id="inp" class="spell" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="${it.show ? "在这里输入过去式" : "在这里输入单词"}" />
    <div class="row"><button class="big ghost" id="hint">💡 提示</button><button class="big" id="check">✔ 检查</button></div>`;
  const sayDone = () => speak(it.sayAfter || word, 0.8);
  if (!it.show) {
    $("#play").onclick = () => speak(word, 0.8);
    $("#slow").onclick = () => speak(word, 0.5);
    $("#ex").onclick = () => speak(it.sentence, 0.8);
    setTimeout(() => speak(word, 0.8), 300);
  }
  let hinted = 0, state = "answer";
  $("#hint").onclick = () => {
    if (state !== "answer") return;
    hinted++;
    const shown = word.split("").map((c, k) => (c === " " ? "&nbsp;&nbsp;" : k < hinted ? c : "_")).join(" ");
    $("#hintline").innerHTML = `${shown}（共 ${word.replace(/ /g, "").length} 个字母）`;
  };
  const inp = $("#inp");
  inp.addEventListener("keydown", (e) => { if (e.key === "Enter") $("#check").click(); });
  $("#check").onclick = () => {
    const v = norm(inp.value);
    if (!v) return toast("先写一写再检查哦");
    const ok = it.answer.some((a) => norm(a) === v);
    if (state === "answer") {
      // 用了提示也算对，但不加星
      if (ok && hinted) { store.done++; if (store.wrong[it.key]) delete store.wrong[it.key]; round.correct++; save(); }
      else record(it, ok);
      if (ok) {
        state = "done";
        inp.disabled = true; inp.classList.add("good");
        $("#check").disabled = true; $("#hint").disabled = true;
        showFeedback(true, it, `<div class="ans"><b>${esc(word)}</b> ${esc(it.cn)}${hinted ? "（用了提示，下次争取不用！）" : ""}</div>`);
        sayDone();
      } else {
        state = "copy";
        inp.value = ""; inp.classList.add("bad");
        inp.placeholder = "照着正确拼写，再写一遍";
        $("#hint").disabled = true;
        $("#check").textContent = "✔ 写好了";
        showFeedback(false, it,
          `<div class="ans">你写的：<s>${esc(v)}</s><br>正确拼写：<b class="bigword">${diffHTML(v, word)}</b></div>
           <div class="exp">✍️ 照着正确拼写再写一遍，写对了才能进入下一题。</div>`,
          { lock: true });
        inp.focus();
      }
    } else if (state === "copy") {
      if (ok) {
        state = "done";
        inp.disabled = true; inp.classList.remove("bad"); inp.classList.add("good");
        $("#check").disabled = true;
        $("#next").disabled = false;
        toast("写对了！记住它哦 👍");
        sayDone();
      } else {
        toast("还不对，再仔细看看红色的字母");
      }
    }
  };
  setTimeout(() => inp.focus(), 100);
}

// 把正确拼写中和孩子写的不一样的字母标红
function diffHTML(mine, word) {
  return word.split("").map((c, k) => (mine[k] === c ? esc(c) : `<span class="diff">${esc(c)}</span>`)).join("");
}

// ===== 成绩 =====
function renderSummary() {
  const total = round.items.length;
  const pct = Math.round((round.correct / total) * 100);
  if (round.modId !== "review") store.best[uk(round.modId)] = Math.max(store.best[uk(round.modId)] || 0, pct);
  save();
  const msg = pct === 100 ? "全对！你是英语小勇士！🏆" : pct >= 80 ? "非常棒！再练一轮争取全对！" : pct >= 60 ? "进步中！错题已经放进错题本了。" : "别灰心，多练几次一定行！💪";
  app().innerHTML = `
    <header class="top"><button class="back" id="home">‹ 首页</button><h2>${modTitle(round.modId)} <small>${esc(unit.name)}</small></h2><div class="stars">⭐ ${store.stars}</div></header>
    <div class="panel center">
      <div class="score">${round.correct} / ${total}</div>
      <div class="pct">${pct}%</div>
      <p class="msg">${msg}</p>
      ${round.wrongs.length ? `<div class="wrong-list"><b>这轮错了的题：</b>${round.wrongs.map((w) => `<div>• ${esc(w.kind === "spell" ? (w.show ? w.show + " → " : "") + w.answer[0] + "（" + w.cn + "）" : w.kind === "order" ? w.answer.replace(/ ([?.!,])/g, "$1") : w.say || (w.sentence || w.prompt).replace(/\n/g, " ") + " → " + (w.tf ? (w.answer === "T" ? "对" : "错") : w.answer))}</div>`).join("")}</div>` : ""}
      <div class="row">
        <button class="big" id="again">再来一轮</button>
        <button class="big ghost" id="home2">回首页</button>
      </div>
    </div>`;
  $("#home").onclick = renderHome;
  $("#home2").onclick = renderHome;
  $("#again").onclick = () => startRound(round.modId);
}

setUnit(store.unit || "u4");
renderHome();
