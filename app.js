/* Глазомер — логика экранов */

/* ---------- шаги решения, заметка из статьи, шкала ошибки ---------- */
function renderSteps(el, steps, focus) {
  el.innerHTML = "";
  steps.forEach(([tx, f], i) => {
    const li = document.createElement("li");
    if (focus) { li.tabIndex = 0; li.setAttribute("role", "button"); li.classList.add("clickable"); }
    const p = document.createElement("p"); p.textContent = tx; li.appendChild(p);
    if (f) { const d = document.createElement("div"); d.className = "f"; d.textContent = f; li.appendChild(d); }
    if (focus) { const act = () => { [...el.children].forEach(c => c.classList.remove("active")); li.classList.add("active"); focus(i);
        const pic = el.closest(".solve, .body")?.querySelector(".explore");
        if (pic && innerWidth < 1100) { const r = pic.getBoundingClientRect(); if (r.top < 0 || r.bottom > innerHeight) pic.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "nearest" }); } };
      li.onclick = act; li.onkeydown = e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); act(); } }; }
    el.appendChild(li);
  });
  const note = el.parentElement && el.parentElement.querySelector(".steps-note"); if (note) note.hidden = !focus;
}
function renderArt(el, text) { el.innerHTML = ""; if (!text) return; const h = document.createElement("div"); h.className = "art-h"; h.textContent = t("fromArticle"); const p = document.createElement("p"); p.textContent = text; el.append(h, p); }
function errScale(el, X, X0, unit, iv) {
  el.innerHTML = ""; if (iv) { if (!Number.isFinite(iv.lo) || iv.lo <= 0) return; X = iv.X; } if (!Number.isFinite(X) || X <= 0 || !Number.isFinite(X0)) return;
  const w = 400, h = 70, M = 0.6, cx = w / 2, sx = v => cx + Math.max(-M, Math.min(M, v)) / M * (w / 2 - 14);
  const zc = THEME === "light" ? ["#dc2626", "#d97706", "#94a3b8", "#0284c7"] : ["#f87171", "#fbbf24", "#cbd5e1", "#38bdf8"];
  const zones = [[0.4, M, zc[0]], [0.2, 0.4, zc[1]], [0.1, 0.2, zc[2]], [0, 0.1, zc[3]]];
  let r = ""; zones.forEach(([a, b, c]) => { r += `<rect x="${sx(-b)}" y="28" width="${sx(-a) - sx(-b)}" height="8" fill="${c}"/><rect x="${sx(a)}" y="28" width="${sx(b) - sx(a)}" height="8" fill="${c}"/>`; });
  const lx = Math.log(X / X0), px = sx(lx), off = Math.abs(lx) > M, u = unit === "°" ? "°" : "", d = X0 < 1 ? 3 : X0 < 100 ? 2 : 1;
  const anchor = px < 60 ? "start" : px > w - 60 ? "end" : "middle", tx = px < 60 ? 2 : px > w - 60 ? w - 2 : px;
  const Z = STR.zones[LI()];
  el.innerHTML = `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${t("scaleAria")}">${r}
    <line x1="${cx}" x2="${cx}" y1="18" y2="46" stroke="${MINT}" stroke-width="2"/>
    <text x="${cx}" y="62" fill="${MINT}" font-size="12" text-anchor="middle">${t("exactW")} ${fmt(X0, d)}${u}</text>
    ${iv ? `<rect x="${sx(Math.log(iv.lo / X0))}" y="22" width="${Math.max(3, sx(Math.log(iv.hi / X0)) - sx(Math.log(iv.lo / X0)))}" height="20" rx="4" fill="${AMBER}" fill-opacity=".22" stroke="${AMBER}" stroke-width="2"/>
    <text x="${tx}" y="14" fill="${AMBER}" font-size="12" text-anchor="${anchor}">${t("you")} ${fmt(iv.lo, d + 1)} … ${fmt(iv.hi, d + 1)}${u}</text>` : `<circle cx="${px}" cy="32" r="6" fill="${BG}" stroke="${AMBER}" stroke-width="2.5"/>
    <text x="${tx}" y="14" fill="${AMBER}" font-size="12" text-anchor="${anchor}">${off && lx < 0 ? "← " : ""}${t("you")} ${fmt(X, d + 1)}${u}${off && lx > 0 ? " →" : ""}</text>`}</svg>
    <div class="scale-legend">${Z.map((z, i) => `<span><i style="background:${zc[3 - i]}"></i>${z}</span>`).join("")}</div>`;
}

/* ---------- попробовать сразу ---------- */
const hcv = $("hcv"); let tryT = 0.37, tryDone = false, tryStreak = 0, tryMark = null, tryCount = 0; const TRY_MAX = 3;
function tryDraw() {
  const g = prep(hcv, 150), y = 80, X = v => SEG.L + v * (SEG.R - SEG.L);
  glow(g, NEON, 10); g.strokeStyle = NEON; g.lineWidth = 2; g.beginPath(); g.moveTo(SEG.L, y); g.lineTo(SEG.R, y); g.stroke();
  [SEG.L, SEG.R].forEach(x => { g.beginPath(); g.moveTo(x, y - 10); g.lineTo(x, y + 10); g.stroke(); }); noGlow(g);
  txt(g, "0", SEG.L, y + 50, { size: 30 }); txt(g, "1", SEG.R, y + 50, { size: 30 });
  if (tryMark != null) { cross(g, X(tryMark), y, AMBER); dot(g, X(tryT), y, 9, MINT, 16); txt(g, fmt(tryT, 2), X(tryT), y - 28, { c: MINT, size: 30 }); }
}
function tryNew() { tryT = Math.round((0.05 + Math.random() * 0.9) * 100) / 100; tryDone = false; tryMark = null; $("tryNum").textContent = fmt(tryT, 2); $("tryRes").textContent = t("tryHint"); $("tryNext").hidden = true; tryDraw(); }
hcv.addEventListener("pointerdown", e => {
  if (tryDone) return; tryDone = true;
  const [x] = toCanvas(hcv, e), v = Math.max(0, Math.min(1, (x - SEG.L) / (SEG.R - SEG.L))), err = Math.abs(v - tryT);
  tryMark = v; tryDraw();
  const g = err < 0.02 ? "excellent" : err < 0.05 ? "good" : err < 0.1 ? "sat" : "bad";
  tryStreak = g === "excellent" ? tryStreak + 1 : 0;
  $("tryRes").innerHTML = `<span><strong class="${g}">${GEMO[g]} ${gName(g)}</strong> · ${t("youTapped")} ${fmt(v, 2)}, ${t("miss")} ${fmt(err, 2)}${tryStreak > 1 ? ` · ${t("streak")} ${tryStreak} 🔥` : ""}</span>`;
  tryCount++;
  // разминка: только 3 пробных задания, потом — переход к настоящим режимам
  if (tryCount >= TRY_MAX) { $("tryNext").hidden = true; $("tryDoneBox").hidden = false; }
  else { $("tryNext").hidden = false; $("tryNext").textContent = t("moreN", { i: tryCount + 1, n: TRY_MAX }); $("tryNext").focus({ preventScroll: true }); }
});
$("tryNext").onclick = tryNew;
$("tryAgain").onclick = () => { tryCount = 0; $("tryDoneBox").hidden = true; tryNew(); };

/* ---------- состояние ---------- */
const S = { lv: {}, streak: {}, second: false, fmt: "num", retry: false, leaves: 0, seen: new Set(), mode: "learn", queue: [], i: 0, results: [], cur: null, def: null, answered: false, mark: null, timerId: null, tStart: 0, limit: 20, t0: 0, name: "", code: "", ex: null, lastR: null };
const CONTEST_TIME = CFG.contestTime, STORE = "glazomer-v4-history", DAYSTORE = "glazomer-v4-day";
let history = [];
try { history = JSON.parse(store.get(STORE) || store.get("glazomer-v3-history") || "[]"); } catch (e) {}
const saveHist = () => store.set(STORE, JSON.stringify(history));
const getDay = () => { try { const d = JSON.parse(store.get(DAYSTORE) || "null"); return d && d.date === todayKey() ? d : null; } catch (e) { return null; } };
const modeName = m => t(m === "contest" ? "modeContest" : m === "daily" ? "modeDay" : "modeLearn");
const nameOf = def => typeof def.name === "function" ? def.name() : def.name;
function show(id) { ["sHome", "sSetup", "sTask", "sFinal", "sTeacher", "sAbout", "sKids"].forEach(s => $(s).hidden = s !== id); $("quitBtn").hidden = id !== "sTask"; window.scrollTo(0, 0); }

/* ---------- настройка ---------- */
function openSetup(mode) {
  if (mode === "daily") return startDaily();
  S.mode = mode; const contest = mode === "contest";
  $("setupTitle").textContent = modeName(mode);
  $("setupLead").textContent = contest ? t("setupContest", { t: CONTEST_TIME }) : t("setupLearn");
  $("fName").hidden = !contest; $("fCode").hidden = !contest; $("chipOnce").hidden = contest;
  checkRetry(); updateEstimate(); show("sSetup"); if (contest) $("nameIn").focus();
}
const selTopics = () => [...$("topics").querySelectorAll("input:checked")].map(i => i.value).filter(v => S.mode === "learn" || v !== "once");
const selCount = () => +$("counts").querySelector("input:checked").value;
function updateEstimate() {
  const n = selCount(), tp = selTopics();
  $("setupWarn").hidden = tp.length > 0; $("goBtn").disabled = !tp.length;
  $("estimate").innerHTML = S.mode === "contest" ? t("estContest", { n, t: CONTEST_TIME, m: Math.ceil(n * (CONTEST_TIME + 5) / 60) }) : t("estLearn", { n });
}
const doneKey = () => `glazomer-done-${$("codeIn").value.trim().toUpperCase()}-${$("nameIn").value.trim().toLowerCase()}`;
function checkRetry() { $("retryWarn").hidden = !(S.mode === "contest" && $("codeIn").value.trim() && store.get(doneKey())); }
$("codeIn").addEventListener("input", checkRetry); $("nameIn").addEventListener("input", checkRetry);
$("topics").addEventListener("change", updateEstimate); $("counts").addEventListener("change", updateEstimate);

function buildQueue(n, topics) {
  const keys = Object.keys(RANDOM_TASKS).filter(k => topics.includes(RANDOM_TASKS[k].topic));
  const once = topics.includes("once") ? shuffle(ONCE_TASKS) : [];
  const onceMax = keys.length ? Math.min(once.length, Math.floor(n * CFG.onceShare)) : Math.min(once.length, n);
  const onceSlots = new Set(shuffle(Array.from({ length: n }, (_, i) => i)).slice(0, onceMax));
  const q = []; let bag = [];
  for (let i = 0; i < n; i++) {
    if (onceSlots.has(i) && once.length) { q.push(once.pop()); continue; }
    if (!keys.length) break;
    if (!bag.length) { bag = shuffle(keys); if (q.length && bag[0] === q[q.length - 1].key && bag.length > 1) bag.push(bag.shift()); }
    const k = bag.shift(); q.push({ ...RANDOM_TASKS[k], key: k });
  }
  return q;
}
function begin(queue) {
  S.queue = queue; S.i = 0; S.results = []; S.t0 = performance.now();
  $("pMode").textContent = S.mode === "contest" ? (S.name || modeName("contest")) : modeName(S.mode);
  $("dots").innerHTML = queue.map(() => "<i></i>").join("");
  show("sTask"); nextTask();
}
function start() {
  const topics = selTopics(); if (!topics.length) return;
  S.name = $("nameIn").value.trim(); S.code = $("codeIn").value.trim().toUpperCase();
  S.fmt = $("fmts").querySelector("input:checked").value; S.topics = topics; S.count = selCount(); S.startTs = Date.now(); S.retry = S.mode === "contest" && !!S.code && !!store.get(doneKey()); S.leaves = 0; S.seen = new Set(); S.lv = {}; S.streak = {};
  rand = S.mode === "contest" && S.code ? seeded(S.code) : Math.random;
  begin(buildQueue(selCount(), topics));
}
function startDaily() {
  S.mode = "daily"; const done = getDay();
  if (done) return showFinal(done.final, false);
  S.name = ""; S.code = ""; S.fmt = "num"; S.retry = false; S.leaves = 0; rand = seeded("DAY-" + todayKey());
  begin(buildQueue(5, ["eye", "mind"]));
}

/* ---------- одна задача ---------- */
function paintDots() { [...$("dots").children].forEach((d, i) => { d.className = i === S.i && i >= S.results.length ? "cur" : i < S.results.length ? (S.mode === "learn" ? S.results[i].g : "done") : ""; }); }
function nextTask() {
  if (S.i >= S.queue.length) return finish();
  const def = S.queue[S.i]; S.def = def; S.answered = false; S.mark = null; S.ex = null; S.second = false; $("retryBox").hidden = true;
  // уровень сложности: в обучении растёт после двух «отлично» подряд и снижается после «плохо»; в соревновании и задаче дня всегда 2
  S.curLv = def.topic === "once" ? 0 : S.mode === "learn" ? (S.lv[def.key] || 1) : 2;
  S.cur = def.gen(S.curLv || undefined);
  const isPoint = def.type === "point";
  $("pLbl").innerHTML = t("taskOf", { i: S.i + 1, n: S.queue.length }); paintDots();
  $("kind").textContent = nameOf(def) + (S.mode === "learn" && S.curLv ? ` · ${t("level")} ${S.curLv}` : "");
  $("task").innerHTML = S.cur.text + (S.cur.numbers ? `<div class="numbers">${S.cur.numbers.split(" ").map(v => `<span>${v}</span>`).join("")}</div>` : "");
  // пример перед первой задачей каждого вида (статья: объяснять примером лучше, чем текстом)
  const exb = $("exBox"); exb.hidden = true;
  if (S.mode === "learn" && def.example && !S.seen.has(def.key)) { S.seen.add(def.key); exb.hidden = false; def.example.draw(prep($("exCv"), def.example.h)); $("exTxt").textContent = def.example.text(); }
  const cv = $("cv"); cv.hidden = true; cv.classList.toggle("clickable", isPoint); cv.tabIndex = isPoint ? 0 : -1;
  cv.setAttribute("aria-label", isPoint ? t("kbHint") : "");
  if (S.cur.draw) S.cur.draw(prep(cv, S.cur.h));
  $("answerZone").hidden = false; $("feedback").hidden = true; $("accepted").hidden = true; $("xHost").innerHTML = "";
  const isInt = !isPoint && S.fmt === "int"; S.isInt = isInt;
  $("answerRow").hidden = isPoint || isInt; $("intRow").hidden = !isInt; $("clickSend").hidden = !isPoint; $("clickSend").disabled = true;
  $("unit").textContent = $("unit2").textContent = S.cur.unit || "";
  ["ans", "ansLo", "ansHi"].forEach(id => { $(id).value = ""; $(id).disabled = false; }); $("sendBtn").disabled = $("sendBtn2").disabled = false;
  $("hint").textContent = isPoint ? t("hintPoint") + " " + t("kbHint") : isInt ? t("hintInt") : t("hintNum");
  if (!isPoint) $(isInt ? "ansLo" : "ans").focus({ preventScroll: true });
  startTimer();
}
function startTimer() {
  cancelAnimationFrame(S.timerId);
  const timed = S.mode !== "learn";
  S.limit = timed ? CONTEST_TIME + (S.def.extraTime || 0) : 0; S.tStart = performance.now();
  $("timer").classList.toggle("free", !timed);
  const tick = now => {
    const el = (now - S.tStart) / 1000;
    if (timed) { const left = Math.max(0, S.limit - el); $("bar").style.transform = `scaleX(${left / S.limit})`; $("timer").classList.toggle("low", left < 5); $("tl").textContent = `${Math.ceil(left)} ${t("sec")}`; if (left <= 0) { submit(true); return; } }
    else { $("bar").style.transform = "scaleX(1)"; $("timer").classList.remove("low"); $("tl").textContent = t("thinking", { s: Math.floor(el) }); }
    S.timerId = requestAnimationFrame(tick);
  };
  S.timerId = requestAnimationFrame(tick);
}
// клавиатура для задач «нажмите на рисунке»
$("cv").addEventListener("keydown", e => {
  if (!S.cur || S.answered || S.def.type !== "point") return;
  const step = e.shiftKey ? 3 : 15, d = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, -step], ArrowDown: [0, step] }[e.key];
  if (d) { e.preventDefault(); const h = S.cur.h; S.mark = S.mark || [W / 2, h / 2]; S.mark = [Math.max(0, Math.min(W, S.mark[0] + d[0])), Math.max(0, Math.min(h, S.mark[1] + d[1]))]; S.cur.draw(prep($("cv"), h), S.mark); $("clickSend").disabled = false; }
  if (e.key === "Enter" && S.mark) { e.preventDefault(); submit(); }
});
// уход со страницы во время соревнования
document.addEventListener("visibilitychange", () => {
  if (document.hidden && !$("sTask").hidden && S.mode !== "learn" && S.cur && !S.answered) { S.leaves++; $("hint").textContent = t("leftWarn"); }
});
$("cv").addEventListener("pointerdown", e => {
  if (!S.cur || S.answered || S.def.type !== "point") return;
  S.mark = toCanvas($("cv"), e); S.cur.draw(prep($("cv"), S.cur.h), S.mark); $("clickSend").disabled = false;
});
/* Оценка ответа без привязки к экрану — ей же учитель пересчитывает баллы. ans: число | [x, y] | [от, до] | null */
function gradeOf(def, cur, ans, fmtMode) {
  if (def.type === "point") { if (!ans) return "bad"; const err = Math.hypot(ans[0] - cur.X0[0], ans[1] - cur.X0[1]) / W; return gradeBy(err, cur.th || CFG.point); }
  if (fmtMode === "int") { if (!ans) return "bad"; const [lo, hi] = ans; if (!(lo <= cur.X0 && cur.X0 <= hi)) return "miss"; return gradeBy(lo > 0 ? Math.log(hi / lo) : Infinity, CFG.interval); }
  if (!Number.isFinite(ans)) return "bad"; if (cur.impossible(ans)) return "bad"; return gradeBy(ans > 0 ? Math.abs(Math.log(ans / cur.X0)) : Infinity, cur.th || CFG.num);
}
function evaluate(timeUp) {
  const cur = S.cur;
  if (S.def.type === "point") {
    const [cx, cy] = cur.X0, err = S.mark ? Math.hypot(S.mark[0] - cx, S.mark[1] - cy) / W : Infinity;
    return { g: S.mark ? gradeBy(err, S.cur.th || CFG.point) : "bad", err, point: true, X: S.mark, note: S.mark ? "" : (timeUp ? "timeUp" : "noAnswer") };
  }
  if (S.isInt) {
    let lo = parseAnswer($("ansLo").value), hi = parseAnswer($("ansHi").value), X0 = cur.X0;
    if (!Number.isFinite(lo) || !Number.isFinite(hi)) return { g: "bad", err: Infinity, int: true, note: timeUp ? "timeUp" : "noAnswer" };
    if (lo > hi) [lo, hi] = [hi, lo];
    const inside = lo <= X0 && X0 <= hi, width = lo > 0 ? Math.log(hi / lo) : Infinity, mid = lo > 0 ? Math.sqrt(lo * hi) : (lo + hi) / 2;
    const g = inside ? gradeBy(width, CFG.interval) : "miss";
    return { g, int: true, lo, hi, inside, width, X: mid, err: mid > 0 ? Math.abs(Math.log(mid / X0)) : Infinity, note: "" };
  }
  const X = parseAnswer($("ans").value), X0 = cur.X0, err = Number.isFinite(X) && X > 0 ? Math.abs(Math.log(X / X0)) : Infinity;
  let g, note = "";
  if (!Number.isFinite(X)) { g = "bad"; note = timeUp ? "timeUp" : "noAnswer"; } else if (cur.impossible(X)) { g = "bad"; note = "impossible"; } else g = gradeBy(err, cur.th || CFG.num);
  return { g, err, X, X0, note };
}
// подписи чисел — считаются при показе, чтобы работала смена языка
function nums(r, cur) {
  if (r.point) return { X0s: L("точка", "чекит", "point"), Xs: r.X ? L("точка", "чекит", "point") : "—", absS: r.X ? `${pct(r.err)} ${L("поля", "талаа", "of field")}` : "—" };
  const d = cur.X0 < 1 ? 3 : cur.X0 < 100 ? 2 : 1;
  if (r.int) return { X0s: fmt(cur.X0, d) + (cur.unit === "°" ? "°" : ""), Xs: Number.isFinite(r.lo) ? `${fmt(r.lo, d + 1)} … ${fmt(r.hi, d + 1)}` : "—", absS: r.lo != null ? t(r.inside ? "inside" : "outside") : "—", relS: Number.isFinite(r.width) ? pct(r.width) : "—" };
  return { X0s: fmt(cur.X0, d) + (cur.unit === "°" ? "°" : ""), Xs: Number.isFinite(r.X) ? fmt(r.X, d + 1) : "—", absS: Number.isFinite(r.X) ? fmt(Math.abs(r.X - cur.X0), d + 1) : "—" };
}
function submit(timeUp = false) {
  if (!S.cur || S.answered) return;
  S.answered = true; cancelAnimationFrame(S.timerId);
  const secs = (performance.now() - S.tStart) / 1000;
  ["ans", "ansLo", "ansHi"].forEach(id => $(id).disabled = true); $("sendBtn").disabled = $("sendBtn2").disabled = true; $("clickSend").disabled = true;
  const r = evaluate(timeUp);
  // вторая попытка в обучении: если ответ далёкий — подсказка первого шага, ответ пока не показываем
  if (S.mode === "learn" && !S.second && !timeUp && !r.note && !["excellent", "good"].includes(r.g)) {
    S.second = true; S.firstG = r.g; S.answered = false;
    const [tx, f] = S.cur.steps[0];
    $("retryBox").hidden = false; $("retryMsg").textContent = `${t(r.g === "miss" ? "retryMiss" : "retryNo")} ${tx}`; const showF = f && !/[0-9]/.test(f); $("retryF").textContent = showF ? f : ""; $("retryF").hidden = !showF; // формулу с числами не показываем — она может выдать ответ
    ["ans", "ansLo", "ansHi"].forEach(id => $(id).disabled = false); $("sendBtn").disabled = $("sendBtn2").disabled = false; $("clickSend").disabled = !S.mark;
    if (S.def.type !== "point") { const el = $(S.isInt ? "ansLo" : "ans"); el.select(); el.focus({ preventScroll: true }); }
    startTimer(); return;
  }
  $("retryBox").hidden = true;
  if (S.mode === "learn" && S.curLv) { const k = S.def.key, st = (S.streak[k] || 0); if (r.g === "excellent" && !S.second) { S.streak[k] = st + 1; if (S.streak[k] >= 2 && S.curLv < 3) { S.lv[k] = S.curLv + 1; S.streak[k] = 0; S.lvUp = true; } } else { S.streak[k] = 0; if ((r.g === "bad" || r.g === "miss") && S.curLv > 1) S.lv[k] = S.curLv - 1; } }
  if (S.second) r.try2 = true;
  r.ans = r.point ? (S.mark ? [Math.round(S.mark[0]), Math.round(S.mark[1])] : null) : r.int ? (r.lo != null ? [r.lo, r.hi] : null) : (Number.isFinite(r.X) ? r.X : null);
  if (r.point && r.ans) r.g = gradeOf(S.def, S.cur, r.ans, "num"); // та же точность, что у учителя
  S.results.push({ key: S.def.key, def: S.def, cur: S.cur, secs, ...r });
  if (S.mode !== "learn") {
    $("accepted").hidden = false; $("accepted").textContent = t(timeUp ? "timeUp" : "accepted");
    $("answerZone").hidden = true; paintDots();
    setTimeout(() => { S.i++; nextTask(); }, 650);
    return;
  }
  const cv = $("cv");
  if (S.cur.draw && r.point) S.cur.draw(prep(cv, S.cur.h), S.mark, true); else if (S.cur.draw) S.cur.draw(prep(cv, S.cur.h), r.X);
  paintDots(); S.lastR = r;
  $("tl").textContent = t("answeredIn", { s: fmt(secs, 1) });
  renderFeedback();
  $("feedback").hidden = false; $("nextBtn").focus({ preventScroll: true });
  $("feedback").scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
}
function renderFeedback() {
  const r = S.lastR, cur = S.cur, n = nums(r, cur);
  $("grade").textContent = r.note ? t(r.note) : gName(r.g); $("grade").className = "grade " + r.g;
  $("congrats").textContent = (r.g === "excellent" ? t("congrats", { x: cur.term || "" }) : "") + (r.try2 ? " " + t("secondTry") : "") + (S.lvUp ? " " + t("levelUp") : ""); S.lvUp = false;
  $("rX0").textContent = n.X0s; $("rX").textContent = n.Xs; $("rAbs").textContent = n.absS; $("rRel").textContent = r.int ? n.relS : Number.isFinite(r.err) ? pct(r.err) : "—";
  $("lAbs").textContent = r.int ? t("hitW") : "|X − X₀|"; $("lRel").textContent = r.int ? t("widthW") : t("error");
  if (r.int) errScale($("scale"), null, cur.X0, cur.unit, r); else if (!r.point) errScale($("scale"), r.X, cur.X0, cur.unit); else $("scale").innerHTML = "";
  S.ex = cur.explore ? cur.explore($("xHost")) : null;
  renderSteps($("explain"), cur.steps, S.ex && S.ex.focus);
  renderArt($("art"), cur.art || ART()[S.def.key]);
  $("nextBtn").textContent = S.i + 1 < S.queue.length ? t("next") : t("final"); $("sameBtn").hidden = S.def.topic === "once";
}

/* ---------- итог ---------- */
let shareText = "", lastFinal = null, lastWithReview = false;
function finish() {
  cancelAnimationFrame(S.timerId);
  const n = S.results.length; if (!n) return goHome();
  const pts = S.results.reduce((s, r) => s + GPTS[r.g], 0), max = n * 3, share = Math.max(0, pts) / max;
  const fin = share >= 0.8 ? "excellent" : share >= 0.6 ? "good" : share >= 0.4 ? "sat" : "bad";
  const ok = S.results.filter(r => Number.isFinite(r.err)), avg = ok.length ? ok.reduce((s, r) => s + r.err, 0) / ok.length : NaN;
  const final = { mode: S.mode, name: S.name, code: S.code, pts, max, fin, n, avg: Number.isFinite(avg) ? avg : null,
    exc: S.results.filter(r => r.g === "excellent").length, emo: S.results.map(r => GEMO[r.g]).join(""), secs: Math.round((performance.now() - S.t0) / 1000), ts: Date.now(), retry: S.retry, leaves: S.leaves, fmt: S.fmt, tp: S.topics, k: S.count, t0: S.startTs, ans: S.results.map(r => r.ans ?? null) };
  const ints = S.results.filter(r => r.int && r.lo != null);
  if (ints.length) { const hits = ints.filter(r => r.inside); final.self = { n: ints.length, hits: hits.length, w: hits.length ? hits.reduce((s, r) => s + r.width, 0) / hits.length : null }; }
  if (S.mode === "contest" && S.code) { store.set(`glazomer-done-${S.code}-${S.name.toLowerCase()}`, "1"); }
  history.push({ id: Date.now(), ...final }); saveHist();
  if (S.mode === "daily") store.set(DAYSTORE, JSON.stringify({ date: todayKey(), final }));
  showFinal(final, true);
}
const fmtTime = s => s >= 60 ? `${Math.floor(s / 60)} ${L("мин", "мүн", "min")} ${s % 60} ${t("sec")}` : `${s} ${t("sec")}`;
const fmtDate = (ts, withTime) => new Date(ts).toLocaleString(LOCALE(), withTime ? { day: "numeric", month: "long", hour: "2-digit", minute: "2-digit" } : { day: "numeric", month: "long" });
function showFinal(f, withReview) {
  lastFinal = f; lastWithReview = withReview;
  const share = f.pts / f.max, day = fmtDate(Date.now(), false);
  $("finKind").textContent = f.mode === "contest" ? `${modeName("contest")}${f.name ? " · " + f.name : ""}` : f.mode === "daily" ? `${modeName("daily")} · ${day}` : modeName("learn");
  $("finGrade").textContent = gName(f.fin); $("finGrade").className = f.fin;
  $("finPts").textContent = f.pts; $("finOf").textContent = t("ofPts", { m: f.max, p: Math.round(share * 100) });
  $("finEmo").textContent = f.emo;
  $("finExc").textContent = t("outOf", { p: f.exc, m: f.n }); $("finAvg").textContent = pct(f.avg ?? NaN); $("finTime").textContent = fmtTime(f.secs ?? 0);
  $("finCode").textContent = f.mode === "daily" ? t("dayToday") : (f.code || t("random"));
  const review = $("review"); review.innerHTML = "";
  if (withReview) S.results.forEach((r, i) => {
    const n = nums(r, r.cur), li = document.createElement("li");
    li.innerHTML = `<details><summary><span class="n">${i + 1}</span><span class="t"></span><span class="e">${Number.isFinite(r.err) ? pct(r.err) : "—"}</span><span class="g ${r.g}">${GEMO[r.g]} ${r.note ? t(r.note) : gName(r.g)}</span></summary>
      <div class="body"><p class="rq"></p><ol class="steps"></ol><div class="art"></div><div class="xh"></div></div></details>`;
    li.querySelector(".t").innerHTML = `${nameOf(r.def)}<small>X₀ ${n.X0s} · ${t("yoursShort")} ${n.Xs}</small>`;
    li.querySelector(".rq").innerHTML = r.cur.text;
    const det = li.querySelector("details");
    renderSteps(li.querySelector(".steps"), r.cur.steps, null); renderArt(li.querySelector(".art"), r.cur.art || ART()[r.key]);
    det.addEventListener("toggle", () => { if (det.open && r.cur.explore && !det.dataset.done) { det.dataset.done = 1; const ex = r.cur.explore(li.querySelector(".xh")); if (ex && ex.focus) renderSteps(li.querySelector(".steps"), r.cur.steps, ex.focus); } });
    review.appendChild(li);
  });
  review.parentElement.hidden = !withReview;
  const title = f.mode === "daily" ? `${modeName("daily")} · ${day}` : t(f.mode === "contest" ? "shareTitleContest" : "shareTitleLearn");
  const flags = [f.retry ? t("retryMark") : null, f.leaves ? t("leftPage", { n: f.leaves }) : null].filter(Boolean).join(" · ");
  const code = "GZ2:" + btoa(unescape(encodeURIComponent(JSON.stringify({ c: f.code || "", n: f.name || "", p: f.pts, m: f.max, a: f.avg, l: f.leaves || 0, r: f.retry ? 1 : 0, ts: f.ts || Date.now(), t0: f.t0, tp: f.tp, k: f.k, f: f.fmt, ans: f.ans }))));
  shareText = [title, f.name || null, f.mode === "contest" && f.code ? `${t("variantW")} ${f.code}` : null, `${f.emo}  ${f.pts}/${f.max}`, `${t("avgErrCap")} ${pct(f.avg ?? NaN)}`, flags || null, SITE, f.mode === "contest" ? code : null].filter(Boolean).join("\n");
  $("finFlags").textContent = flags; $("finFlags").hidden = !flags;
  const sf = $("finSelf"); sf.hidden = !f.self;
  if (f.self) { const miss = 1 - f.self.hits / f.self.n; sf.innerHTML = `<div class="lbl">${t("selfH")}</div><p>${f.self.hits} / ${f.self.n} · ${t(miss > 0.3 ? "selfOver" : (miss === 0 && f.self.w > 0.6) ? "selfUnder" : "selfOk")}</p>`; }
  $("againBtn").hidden = f.mode === "daily" || (f.mode === "contest" && !!f.code); $("copied").hidden = true;
  show("sFinal");
}
$("shareBtn").onclick = async () => {
  try { if (navigator.share && matchMedia("(pointer: coarse)").matches) { await navigator.share({ text: shareText }); return; } await navigator.clipboard.writeText(shareText); }
  catch (e) { const ta = document.createElement("textarea"); ta.value = shareText; document.body.appendChild(ta); ta.select(); try { document.execCommand("copy"); } catch (e2) {} ta.remove(); }
  $("copied").hidden = false;
};

/* ---------- главная: глазомер дня, история, график ---------- */
function renderHome() {
  const d = getDay();
  $("dayDesc").textContent = d ? t("dayDone") : t("dayP");
  $("dayEmo").hidden = !d; if (d) $("dayEmo").textContent = `${d.final.emo}  ${d.final.pts}/${d.final.max}`;
  $("dayGo").textContent = d ? t("seeResult") : t("start");
  const ul = $("hist"); ul.innerHTML = "";
  [...history].reverse().slice(0, 30).forEach(h => {
    const li = document.createElement("li"), when = h.ts ? fmtDate(h.ts, true) : (h.date || "");
    li.innerHTML = `<div class="nm"><span class="hn"></span><small>${h.emo || ""} · ${when}</small></div><div class="sc ${h.fin}">${t("outOf", { p: h.pts, m: h.max })}</div>`;
    li.querySelector(".hn").textContent = modeName(h.mode) + (h.name ? " · " + h.name : "");
    const b = document.createElement("button"); b.className = "del"; b.textContent = "×"; b.setAttribute("aria-label", t("delAria"));
    b.onclick = () => { history = history.filter(x => x.id !== h.id); saveHist(); renderHome(); };
    li.appendChild(b); ul.appendChild(li);
  });
  $("histEmpty").hidden = history.length > 0; $("clearBtn").hidden = !history.length;
  const last = history.slice(-12), sp = $("spark");
  if (last.length < 2) { sp.innerHTML = ""; return; }
  const w = 760, h = 90, xs = i => 10 + i * (w - 20) / (last.length - 1), ys = v => h - 12 - v * (h - 28);
  sp.innerHTML = `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${t("chartAria")}">
    <line x1="10" x2="${w - 10}" y1="${ys(.8)}" y2="${ys(.8)}" stroke="${DIM}" stroke-dasharray="4 6"/>
    <text x="${w - 10}" y="${ys(.8) - 6}" fill="${MUTED}" font-size="12" text-anchor="end">${t("chartLine")}</text>
    <polyline points="${last.map((r, i) => `${xs(i)},${ys(r.pts / r.max)}`).join(" ")}" fill="none" stroke="${NEON}" stroke-width="2"/>
    ${last.map((r, i) => `<circle cx="${xs(i)}" cy="${ys(r.pts / r.max)}" r="3.5" fill="${BG}" stroke="${NEON}" stroke-width="2"/>`).join("")}</svg>`;
}

/* ---------- язык и тема ---------- */
function rerender() {
  applyStatic();
  if (tryMark == null) { $("tryNum").textContent = fmt(tryT, 2); $("tryRes").textContent = t("tryHint"); } tryDraw();
  renderHome();
  if (!$("sSetup").hidden) openSetup(S.mode);
  if (!$("sTask").hidden && S.cur) { $("pLbl").innerHTML = t("taskOf", { i: S.i + 1, n: S.queue.length }); $("kind").textContent = nameOf(S.def); $("hint").textContent = S.def.type === "point" ? t("hintPoint") : t("hintNum");
    if (S.cur.draw) { if (S.answered && S.lastR) { if (S.lastR.point) S.cur.draw(prep($("cv"), S.cur.h), S.mark, true); else S.cur.draw(prep($("cv"), S.cur.h), S.lastR.X); } else S.cur.draw(prep($("cv"), S.cur.h), S.mark); }
    if (S.answered && S.mode === "learn") renderFeedback(); }
  if (!$("sFinal").hidden && lastFinal) showFinal(lastFinal, lastWithReview);
  if (!$("intro").hidden) introGo(IntroP.i);
}
function setLang(l) { LANG = l; store.set("glazomer-lang", l); rerender(); }
function setTheme(th) { document.documentElement.dataset.theme = th; setThemeColors(th); store.set("glazomer-theme", th); $("themeBtn").textContent = th === "light" ? "☾" : "☀"; rerender(); }
document.querySelectorAll(".langs button").forEach(b => b.onclick = () => setLang(b.dataset.lang));
$("themeBtn").onclick = () => setTheme(THEME === "light" ? "dark" : "light");

/* ---------- навигация ---------- */
document.querySelectorAll("[data-go]").forEach(b => b.onclick = () => { if (b.dataset.go === "sHome") return goHome(); show(b.dataset.go); if (b.dataset.go === "sKids") hotNew(); });
function goHome() { cancelAnimationFrame(S.timerId); renderHome(); show("sHome"); }
document.querySelectorAll(".mode").forEach(b => b.onclick = () => openSetup(b.dataset.mode));
document.querySelectorAll("[data-mode-go]").forEach(b => b.onclick = () => openSetup(b.dataset.modeGo));
$("backBtn").onclick = goHome;
$("homeBtn").onclick = () => { if (!$("sTask").hidden && !confirm(t("confirmLeave"))) return; goHome(); };
$("quitBtn").onclick = () => { if (!S.results.length) return goHome(); if (confirm(t("confirmFinish"))) finish(); };
$("goBtn").onclick = start;
$("againBtn").onclick = () => openSetup(S.mode);
$("nextBtn").onclick = () => { S.i++; nextTask(); };
// ещё одна задача того же вида (только обучение): новые случайные данные
$("sameBtn").onclick = () => { S.queue.splice(S.i + 1, 0, { ...S.def }); $("dots").insertAdjacentHTML("beforeend", "<i></i>"); S.i++; nextTask(); };
$("sendBtn2").onclick = () => submit();
["ansLo", "ansHi"].forEach(id => $(id).addEventListener("keydown", e => { if (e.key === "Enter") { e.preventDefault(); if (id === "ansLo") $("ansHi").focus(); else submit(); } }));

/* ---------- учитель: таблица результатов из сообщений учеников ---------- */
let teacherRows = [];
function parseResults(text) {
  const seen = new Set(), rows = [];
  (text.match(/GZ[12]:[A-Za-z0-9+/=]+/g) || []).forEach(tok => { try { const o = JSON.parse(decodeURIComponent(escape(atob(tok.slice(4))))); const k = o.n + "|" + o.c + "|" + o.ts; if (!seen.has(k)) { seen.add(k); rows.push(regrade(o)); } } catch (e) {} });
  // несколько попыток одного ученика с одним кодом: в зачёт идёт первая
  const first = {}; rows.slice().sort((a, b) => a.ts - b.ts).forEach(o => { const k = (o.n || "").trim().toLowerCase() + "|" + o.c; if (first[k]) { o.dup = true; first[k].multi = (first[k].multi || 1) + 1; } else first[k] = o; });
  return rows.sort((a, b) => (a.dup - b.dup) || b.p - a.p || (a.a ?? 9) - (b.a ?? 9));
}
// учитель заново генерирует те же задачи по коду варианта и сам оценивает присланные ответы
function regrade(o) {
  if (!o.c || !Array.isArray(o.ans) || !o.tp || !o.k) { o.unverified = true; return o; }
  const saved = rand;
  try { rand = seeded(o.c); const q = buildQueue(o.k, o.tp); let p = 0;
    q.forEach((def, i) => { const cur = def.gen(2); p += GPTS[gradeOf(def, cur, o.ans[i] ?? null, o.f)]; });
    if (p !== o.p) { o.claimed = o.p; o.p = p; o.forged = true; }
  } catch (e) { o.unverified = true; } finally { rand = saved; }
  return o;
}
function renderTeacher() {
  teacherRows = parseResults($("teacherIn").value);
  $("teacherFound").textContent = t("found", { n: teacherRows.length });
  const tb = $("teacherTable"); tb.hidden = !teacherRows.length;
  tb.innerHTML = `<thead><tr><th>${t("colPlace")}</th><th>${t("colName")}</th><th>${t("variantW")}</th><th>${t("colPts")}</th><th>${t("colAvg")}</th><th>${t("colFlags")}</th></tr></thead><tbody></tbody>`;
  let place = 0;
  teacherRows.forEach((o, i) => { const tr = document.createElement("tr"); if (!o.dup) place++;
    [o.dup ? "—" : place, o.n || t("noName"), o.c || "—", `${o.p}/${o.m}`, pct(o.a ?? NaN), [o.forged ? t("forged", { c: o.claimed }) : "", o.unverified ? t("unverified") : "", o.multi ? t("attempts", { n: o.multi }) : "", o.dup ? t("notCounted") : "", o.r ? t("retryMark") : "", o.l ? t("leftPage", { n: o.l }) : ""].filter(Boolean).join(", ")].forEach(v => { const td = document.createElement("td"); td.textContent = v; tr.appendChild(td); });
    if (o.r || o.l || o.forged || o.multi || o.unverified) tr.classList.add("flag"); if (o.dup) tr.classList.add("dup"); tb.tBodies[0].appendChild(tr); });
  $("copyTable").hidden = !teacherRows.length;
}
$("teacherBtn").onclick = () => { show("sTeacher"); $("teacherIn").focus(); };
$("teacherIn").addEventListener("input", renderTeacher);
$("teacherBack").onclick = () => openSetup("contest");
$("copyTable").onclick = async () => { const txt = teacherRows.map((o, i) => [i + 1, o.n, o.c, `${o.p}/${o.m}`, pct(o.a ?? NaN), o.r ? t("retryMark") : "", o.l || ""].join("\t")).join("\n");
  try { await navigator.clipboard.writeText(txt); } catch (e) {} $("copyTable").textContent = t("copied"); setTimeout(() => $("copyTable").textContent = t("copyTable"), 1800); };

/* ---------- история: сохранить в файл / загрузить ---------- */
$("exportBtn").onclick = () => { const blob = new Blob([JSON.stringify({ app: "glazomer", v: 1, history }, null, 1)], { type: "application/json" }); const u = URL.createObjectURL(blob), aEl = document.createElement("a"); aEl.href = u; aEl.download = `glazomer-${todayKey()}.json`; document.body.appendChild(aEl); aEl.click(); aEl.remove(); setTimeout(() => URL.revokeObjectURL(u), 2000); };
$("importBtn").onclick = () => $("importFile").click();
$("importFile").onchange = async e => { const f = e.target.files[0]; if (!f) return; try { const o = JSON.parse(await f.text()); if (o.app !== "glazomer" || !Array.isArray(o.history)) throw 0; const ids = new Set(history.map(h => h.id)); const add = o.history.filter(h => h && h.id && !ids.has(h.id)); history = history.concat(add).sort((a, b) => a.id - b.id); saveHist(); renderHome(); $("importMsg").textContent = t("imported", { n: add.length }); } catch (er) { $("importMsg").textContent = t("importBad"); } $("importMsg").hidden = false; e.target.value = ""; };
$("sendBtn").onclick = () => submit();
$("clickSend").onclick = () => submit();
$("ans").addEventListener("keydown", e => { if (e.key === "Enter") { e.preventDefault(); submit(); } });
$("clearBtn").onclick = () => { if (confirm(t("confirmClear"))) { history = []; saveHist(); renderHome(); } };

/* =========================================================
   Интро: короткий ролик о статье (7 сцен, ~32 с). Тап справа — дальше, слева — назад.
   ========================================================= */
const ease = t => t < 0 ? 0 : t > 1 ? 1 : 1 - Math.pow(1 - t, 3);
const seg = (t, a, b) => ease((t - a) / (b - a));
const INTRO = [
  { dur: 5200, get cap() { return L("1996 год. Математик Павел Панков пишет статью о том, как учить без лишних формул и обозначений.", "1996-жыл. Математик Павел Панков ашыкча формулаларсыз жана белгилерсиз кантип окутуу жөнүндө макала жазат.", "1996. Mathematician Pavel Pankov writes an article on teaching without unnecessary formulas and notation."); },
    draw(g, t) {
      const H = 383, a = seg(t, 0, .35);
      g.globalAlpha = a; g.fillStyle = THEME === "light" ? "#eef3f8" : "#05090f"; g.strokeStyle = tint(.5); g.lineWidth = 1.5;
      const x0 = 190, y0 = 30 + (1 - a) * 20, w = 300, h = 320;
      g.fillRect(x0, y0, w, h); g.strokeRect(x0, y0, w, h);
      txt(g, "INDEPENDENT LEARNING", x0 + w / 2, y0 + 46, { size: 21, c: WHITE, w: 600 });
      txt(g, "for OPEN SOCIETY", x0 + w / 2, y0 + 74, { size: 21, c: WHITE, w: 600 });
      txt(g, "P. S. Pankov", x0 + w / 2, y0 + 104, { size: 18, c: NEON });
      for (let i = 0; i < 12; i++) { const p = seg(t, .25 + i * .04, .45 + i * .04), lw = (i % 4 === 3 ? 110 : 170) * p;
        g.fillStyle = DIM; g.fillRect(x0 + 30, y0 + 130 + i * 14, lw * 1.35, 3); }
      g.globalAlpha = 1;
      const b = seg(t, .55, .8); g.globalAlpha = b;
      txt(g, "1996", 95, 190, { size: 54, c: NEON, w: 300 }); txt(g, L("Бишкек", "Бишкек", "Bishkek"), 95, 230, { size: 25 });
      txt(g, L("Сорос-", "Сорос-", "Soros"), 590, 180, { size: 25 }); txt(g, L("Кыргызстан", "Кыргызстан", "Kyrgyzstan"), 590, 214, { size: 25 });
      g.globalAlpha = 1;
    } },
  { dur: 5200, get cap() { return L("Его гипотеза: многое полезное знание уже есть у нас в голове — пусть и в приближённой форме.", "Анын гипотезасы: пайдалуу билимдин көбү биздин башыбызда мурунтан эле бар — болжолдуу түрдө болсо да.", "His hypothesis: much useful knowledge is already in our heads — even if only approximately."); },
    draw(g, t) {
      const cx = 340, cy = 190;
      for (let i = 0; i < 70; i++) {
        const ang = i * 2.399, r0 = 60 + (i * 37 % 140), p = seg(t, i / 140, .55 + i / 140);
        const r = r0 * (1 - p) + (46 + (i % 5) * 3) * p, x = cx + r * Math.cos(ang + t * 1.2), y = cy + r * Math.sin(ang + t * 1.2) * .9;
        dot(g, x, y, 2.6, i % 3 ? NEON : WHITE, 8);
      }
      const q = seg(t, .55, .85);
      glow(g, NEON, 24 * q); g.strokeStyle = tint(q); g.lineWidth = 2; g.beginPath(); g.arc(cx, cy, 62, 0, 7); g.stroke(); noGlow(g);
      g.globalAlpha = q; txt(g, "≈", cx, cy + 16, { size: 52, c: WHITE, w: 300 }); g.globalAlpha = 1;
    } },
  { dur: 6500, get cap() { return L("Пример из статьи: какую часть куба занимает вписанный шар? Инженеры отвечают «половина», студенты — от 2/3 до 9/10.", "Макаладагы мисал: кубга сызылган шар анын канча бөлүгүн ээлейт? Инженерлер «жарымын» дешет, студенттер — 2/3төн 9/10го чейин.", "An example from the article: what part of a cube does an inscribed ball fill? Engineers say “half”, students say 2/3 to 9/10."); },
    draw(g, t) {
      const cx = 230, cy = 190, S = 120 * seg(t, 0, .25);
      g.strokeStyle = WHITE; g.lineWidth = 1.5; g.strokeRect(cx - S, cy - S, 2 * S, 2 * S);
      const k = S * .35; g.strokeStyle = "rgba(233,243,255,.35)"; g.beginPath(); g.moveTo(cx - S, cy - S); g.lineTo(cx - S + k, cy - S - k * .7); g.lineTo(cx + S + k, cy - S - k * .7); g.lineTo(cx + S, cy - S); g.moveTo(cx + S + k, cy - S - k * .7); g.lineTo(cx + S + k, cy + S - k * .7); g.lineTo(cx + S, cy + S); g.stroke();
      const r = S * seg(t, .12, .35);
      const gr = g.createRadialGradient(cx - r * .35, cy - r * .35, r * .1, cx, cy, r || 1); gr.addColorStop(0, tint(.55)); gr.addColorStop(1, tint(.08));
      g.fillStyle = gr; glow(g, NEON, 14); g.beginPath(); g.arc(cx, cy, r, 0, 7); g.fill(); g.strokeStyle = NEON; g.lineWidth = 2; g.stroke(); noGlow(g);
      const rows = [[[L("инженеры", "инженерлер", "engineers"), "½", WHITE, .38], [L("студенты", "студенттер", "students"), "⅔ … ⁹⁄₁₀", AMBER, .52], [L("точно", "так", "exact"), "π/6 ≈ " + fmt(0.52, 2), MINT, .7]]];
      rows.forEach(([l, v, c, s], i) => { const a = seg(t, s, s + .1); g.globalAlpha = a; txt(g, l, 410, 110 + i * 95, { size: 25, align: "left" }); txt(g, v, 410, 152 + i * 95, { size: 42, c, align: "left", w: i === 2 ? 500 : 300 }); g.globalAlpha = 1; });
    } },
  { dur: 5000, get cap() { return L("Условие строгое, а ответ — на глаз. 20–30 секунд хватает, чтобы понять задачу, но не чтобы посчитать.", "Шарты так, ал эми жооп — көз менен. 20–30 секунд маселени түшүнүүгө жетет, бирок эсептөөгө жетпейт.", "The condition is strict, the answer is by eye. 20–30 seconds is enough to understand, but not to calculate."); },
    draw(g, t) {
      const cx = 340, cy = 185, R = 110, left = 20 * (1 - seg(t, .1, .95));
      g.strokeStyle = tint(.15); g.lineWidth = 8; g.beginPath(); g.arc(cx, cy, R, 0, 7); g.stroke();
      glow(g, left < 5 ? RED : NEON, 16); g.strokeStyle = left < 5 ? RED : NEON; g.lineWidth = 8; g.beginPath(); g.arc(cx, cy, R, -Math.PI / 2, -Math.PI / 2 + 2 * Math.PI * left / 20); g.stroke(); noGlow(g);
      txt(g, Math.ceil(left), cx, cy + 22, { size: 64, c: WHITE, w: 300 }); txt(g, L("секунд", "секунд", "seconds"), cx, cy + 52, { size: 22 });
      [L("калькулятор", "калькулятор", "calculator"), L("бумага", "кагаз", "paper"), L("справочник", "маалымдама", "reference")].forEach((s, i) => { const a = seg(t, .2 + i * .1, .3 + i * .1); g.globalAlpha = a;
        const x = [110, 575, 110][i], y = [110, 200, 290][i]; txt(g, s, x, y, { size: 25, c: MUTED }); g.strokeStyle = RED; g.lineWidth = 2; const w = s.length * 13; g.beginPath(); g.moveTo(x - w / 2, y - 6); g.lineTo(x + w / 2, y - 6); g.stroke(); g.globalAlpha = 1; });
    } },
  { dur: 5200, get cap() { return L("Разница с точным ответом показывает, насколько точно работает воображение. До 10% — «отлично».", "Так жооп менен айырма элестетүү канчалык так иштегенин көрсөтөт. 10%га чейин — «эң жакшы».", "The gap from the exact answer shows how accurately imagination works. Under 10% is “excellent”."); },
    draw(g, t) {
      const L = 60, R = 620, y = 200, cx = 340, sx = v => cx + v / .6 * (R - cx);
      [[.4, .6, RED], [.2, .4, AMBER], [.1, .2, (THEME === "light" ? "#94a3b8" : "#cbd5e1")], [0, .1, NEON]].forEach(([a, b, c]) => { g.fillStyle = c; g.fillRect(sx(a), y - 6, sx(b) - sx(a), 12); g.fillRect(sx(-b), y - 6, sx(-a) - sx(-b), 12); });
      [[L("отлично", "эң жакшы", "excellent"), NEON], [L("хорошо", "жакшы", "good"), (THEME === "light" ? "#94a3b8" : "#cbd5e1")], [L("удовл.", "канааттан.", "fair"), AMBER], [L("плохо", "начар", "poor"), RED]].forEach(([s, c], i) => { const x = 95 + i * 150; g.fillStyle = c; g.fillRect(x - 46, y + 82, 12, 12); txt(g, s, x - 28, y + 94, { size: 22, c: MUTED, align: "left" }); });
      g.strokeStyle = MINT; g.lineWidth = 3; g.beginPath(); g.moveTo(cx, y - 26); g.lineTo(cx, y + 18); g.stroke(); txt(g, "X₀", cx, y - 34, { size: 28, c: MINT });
      const p = seg(t, .1, .8), v = .52 * (1 - p) * Math.cos(p * 9) * .9 + .04 * p;
      glow(g, AMBER, 14); g.fillStyle = BG; g.strokeStyle = AMBER; g.lineWidth = 3; g.beginPath(); g.arc(sx(v), y, 10, 0, 7); g.fill(); g.stroke(); noGlow(g);
      txt(g, "X", sx(v), y + 40, { size: 25, c: AMBER });
      g.globalAlpha = seg(t, .75, .9); txt(g, "|ln(X / X₀)|", cx, 110, { size: 42, c: WHITE, w: 300 }); g.globalAlpha = 1;
    } },
  { dur: 5000, get cap() { return L("Впервые такие задачи дали на XXI Всесоюзной математической олимпиаде во Фрунзе — нынешнем Бишкеке — в 1987 году.", "Мындай маселелер биринчи жолу 1987-жылы Фрунзеде — азыркы Бишкекте — XXI Бүткүл союздук математикалык олимпиадада берилген.", "Such problems were first given at the 21st USSR Mathematical Olympiad in Frunze — today's Bishkek — in 1987."); },
    draw(g, t) {
      const a = seg(t, 0, .3); g.globalAlpha = a;
      glow(g, NEON, 20); txt(g, "1987", 340, 200, { size: 110, c: NEON, w: 200 }); noGlow(g);
      g.globalAlpha = seg(t, .35, .6); txt(g, L("Фрунзе", "Фрунзе", "Frunze"), 250, 270, { size: 34, c: MUTED });
      txt(g, "→", 340, 270, { size: 34, c: MUTED }); txt(g, L("Бишкек", "Бишкек", "Bishkek"), 430, 270, { size: 34, c: WHITE }); g.globalAlpha = 1;
    } },
  { dur: 5000, get cap() { return L("Этот сайт превращает идеи статьи в тренажёр. Теперь — ваша очередь.", "Бул сайт макаланын идеяларын машыктыргычка айлантат. Эми — сиздин кезегиңиз.", "This site turns the article's ideas into a trainer. Now it's your turn."); }, last: true,
    draw(g, t) {
      const L = 90, R = 590, y = 200, X = v => L + v * (R - L);
      glow(g, NEON, 10); g.strokeStyle = NEON; g.lineWidth = 2.5; g.beginPath(); g.moveTo(L, y); g.lineTo(R, y); g.stroke();
      [L, R].forEach(x => { g.beginPath(); g.moveTo(x, y - 14); g.lineTo(x, y + 14); g.stroke(); }); noGlow(g);
      txt(g, "0", L, y + 48, { size: 36 }); txt(g, "1", R, y + 48, { size: 36 });
      const p = seg(t, .15, .7); dot(g, X(.62 * p + .1 * (1 - p)), y, 10, WHITE, 20);
      g.globalAlpha = seg(t, .2, .4); txt(g, L("Где 0,62?", "0,62 кайда?", "Where is 0.62?"), 340, 120, { size: 48, c: WHITE, w: 300 }); g.globalAlpha = 1;
    } },
];
const IntroP = { i: 0, t0: 0, raf: 0, paused: false, el: null };
function introOpen() {
  const ov = $("intro"); ov.hidden = false; document.body.style.overflow = "hidden";
  $("introBars").innerHTML = INTRO.map(() => "<i><b></b></i>").join("");
  introGo(0);
}
function introClose() {
  cancelAnimationFrame(IntroP.raf); $("intro").hidden = true; document.body.style.overflow = "";
  try { localStorage.setItem("glazomer-intro-seen", "1"); } catch (e) {}
}
function introGo(i) {
  if (i >= INTRO.length) return introClose();
  IntroP.i = Math.max(0, i); IntroP.t0 = performance.now();
  const sc = INTRO[IntroP.i];
  $("introCap").textContent = sc.cap; $("introCap").classList.remove("in"); void $("introCap").offsetWidth; $("introCap").classList.add("in");
  $("introStart").hidden = !sc.last;
  [...$("introBars").children].forEach((b, k) => b.firstChild.style.width = k < IntroP.i ? "100%" : "0%");
  cancelAnimationFrame(IntroP.raf);
  const tick = now => {
    const sc = INTRO[IntroP.i], t = reduced ? 1 : Math.min(1, (now - IntroP.t0) / sc.dur);
    const g = prepIntro(); sc.draw(g, t);
    $("introBars").children[IntroP.i].firstChild.style.width = (t * 100) + "%";
    if (t >= 1 && !sc.last && !reduced) { introGo(IntroP.i + 1); return; }
    if (t < 1) IntroP.raf = requestAnimationFrame(tick);
  };
  IntroP.raf = requestAnimationFrame(tick);
}
function prepIntro() {
  const el = $("introCv"), dpr = window.devicePixelRatio || 1, H = 383;
  if (el.width !== W * dpr) { el.width = W * dpr; el.height = H * dpr; }
  const g = el.getContext("2d"); g.setTransform(dpr, 0, 0, dpr, 0, 0); g.fillStyle = BG; g.fillRect(0, 0, W, H); g.lineCap = "round"; g.lineJoin = "round"; return g;
}
$("introCv").addEventListener("click", e => { const r = e.currentTarget.getBoundingClientRect(); introGo(IntroP.i + (e.clientX - r.left < r.width / 3 ? -1 : 1)); });
$("introSkip").onclick = introClose;
$("introStart").onclick = introClose;
$("introAgain").onclick = introOpen;
$("introBtn").onclick = introOpen;
document.addEventListener("keydown", e => { if ($("intro").hidden) return; if (e.key === "Escape") introClose(); if (e.key === "ArrowRight") introGo(IntroP.i + 1); if (e.key === "ArrowLeft") introGo(IntroP.i - 1); });
let introSeen = false; try { introSeen = !!localStorage.getItem("glazomer-intro-seen"); } catch (e) {}
// первый заход: сначала язык, потом интро на этом языке
const langChosen = !!store.get("glazomer-lang");
document.querySelectorAll("#langPick button").forEach(b => b.onclick = () => { $("langPick").hidden = true; document.body.style.overflow = ""; setLang(b.dataset.lang); if (!introSeen) introOpen(); });
if (!langChosen) { $("langPick").hidden = false; document.body.style.overflow = "hidden"; document.querySelector(`#langPick button[data-lang=${LANG}]`)?.focus(); }
else if (!introSeen) introOpen();

/* ---------- старт ---------- */
setTheme(store.get("glazomer-theme") || "dark");
tryNew(); hotNew();
if ("serviceWorker" in navigator && location.protocol === "https:") navigator.serviceWorker.register("sw.js").catch(() => {});
