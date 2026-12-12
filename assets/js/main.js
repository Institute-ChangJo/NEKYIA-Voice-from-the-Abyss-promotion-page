/* =========================================================
   NEKYIA — IMPALER CIC HUD interactions
   ========================================================= */
{
/* ---------- 설정: 여기만 고치면 됩니다 ---------- */
const CONFIG = {
  links: {
    devlog: "https://arca.live/b/creatres", // 아카라이브 개인 채널 (창작연구 채널)
    contact: "mailto:contact@example.com"   // TODO: 연락처
  },
  // open: true 인 기사만 일러스트·퍼스널 컬러로 공개
  knights: [
    { sign: "♈", en: "ARIES",       ko: "양자리",     open: true, color: "#ff3b3b", img: "assets/img/knight-aries.jpg",  alt: "대형 무장을 어깨에 멘 양자리 기사. 흑백 만화풍에 붉은 포인트.", say: ["양자리", "aries", "에리즈"] },
    { sign: "♉", en: "TAURUS",      ko: "황소자리" },
    { sign: "♊", en: "GEMINI",      ko: "쌍둥이자리", open: true, color: "#ffd400", img: "assets/img/knight-gemini.jpg", alt: "막대사탕과 무전기를 든 쌍둥이자리 기사. 회색 단발에 노란 브릿지.", say: ["쌍둥이", "gemini", "제미니"] },
    { sign: "♋", en: "CANCER",      ko: "게자리" },
    { sign: "♌", en: "LEO",         ko: "사자자리" },
    { sign: "♍", en: "VIRGO",       ko: "처녀자리",   open: true, color: "#8fc6ff", img: "assets/img/knight-virgo.jpg",  alt: "서류를 든 처녀자리 기사. 흰 정장에 긴 금발.", say: ["처녀", "virgo", "버고"] },
    { sign: "♎", en: "LIBRA",       ko: "천칭자리" },
    { sign: "♏", en: "SCORPIO",     ko: "전갈자리" },
    { sign: "♐", en: "SAGITTARIUS", ko: "궁수자리" },
    { sign: "♑", en: "CAPRICORN",   ko: "염소자리" },
    { sign: "♒", en: "AQUARIUS",    ko: "물병자리" },
    { sign: "♓", en: "PISCES",      ko: "물고기자리" }
  ],
  tapes: [
    "DESCENDING INTO NARAKA ◆ VOICE FROM THE ABYSS ◆ ",
    "SIGNAL INTEGRITY UNSTABLE ◆ DO NOT TRUST THE SCREEN ◆ ",
    "12 KNIGHTS ◆ 12 NEWKILO ◆ CALL THEIR NAMES ◆ ",
    "NOW IN IDEATION ◆ PRE-PRODUCTION 2027 ◆ "
  ]
};

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const sign = (s) => s + "︎";
const ORG = "#ff7a1a", ORG2 = "#ffb347", RED = "#ff2d1e", GRN = "#5effc4";

/* 캔버스 DPR 맞춤 */
function fit(c) {
  const d = Math.min(devicePixelRatio || 1, 2), r = c.getBoundingClientRect();
  c.width = Math.max(1, Math.round(r.width * d)); c.height = Math.max(1, Math.round(r.height * d));
  return d;
}

/* 하나의 rAF 루프에 그리기 함수 등록 */
const loops = new Set();
let lastT = 0;
function tick(t) {
  const dt = Math.min(50, t - lastT || 16); lastT = t;
  loops.forEach((f) => f(t, dt));
  requestAnimationFrame(tick);
}
requestAnimationFrame(tick);
function whenVisible(el, fn) {
  const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) loops.add(fn); else loops.delete(fn); });
  io.observe(el);
}

/* ---------- 링크 / 테이프 ---------- */
$$("[data-link]").forEach((a) => { const u = CONFIG.links[a.dataset.link]; if (u) a.href = u; });
$$(".tape__track").forEach((t, i) => { t.textContent = CONFIG.tapes[i % CONFIG.tapes.length].repeat(8); });

/* ---------- 부트 ---------- */
{
  const boot = $("#boot"), rows = $("#bootRows");
  let seen = false;
  try { seen = sessionStorage.getItem("nekyia-boot") === "1"; } catch (e) {}
  if (RM || seen) boot.classList.add("is-done");
  else {
    const list = [["DRILL CORE", "OK"], ["NEWKILO HANGAR ×12", "OK"], ["SIGNAL RELAY NET", "OK"], ["VOICE RECOGNITION", "OK"], ["NAVIGATION — NARAKA", "UNSTABLE"]];
    rows.innerHTML = list.map(([n]) => `<li><span>${n}</span><i></i><em></em></li>`).join("");
    const lis = $$("li", rows);
    list.forEach(([, s], i) => setTimeout(() => {
      lis[i].querySelector("i").style.setProperty("--p", s === "OK" ? 1 : 0.37);
      setTimeout(() => { lis[i].classList.add(s === "OK" ? "ok" : "ng"); lis[i].querySelector("em").textContent = s; }, 420);
    }, 150 + i * 240));
    const done = () => boot.classList.add("is-done");
    setTimeout(done, 150 + list.length * 240 + 900);
    boot.addEventListener("click", done);
    try { sessionStorage.setItem("nekyia-boot", "1"); } catch (e) {}
  }
}

/* ---------- 시계 / 눈금 / 스크롤 ---------- */
{
  const clock = $("#clock");
  const pad = (n) => String(n).padStart(2, "0");
  const upd = () => { const d = new Date(); clock.textContent = `${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`; };
  upd(); setInterval(upd, 1000);

  const scale = $("#rulerScale"), mark = $("#rulerMark"), val = $("#rulerVal"), depth = $("#depth");
  const N = 12; let html = "";
  for (let i = 0; i <= N * 5; i++) {
    const p = (i / (N * 5)) * 100, big = i % 5 === 0;
    html += `<span class="${big ? "big" : "sm"}" style="top:${p}%"></span>`;
    if (big) { const v = 8 - i / 5; html += `<em style="top:${p}%">${v > 0 ? "+" + v : v === 0 ? "±0" : v}</em>`; }
  }
  scale.innerHTML = html;

  const tabs = $$(".tabs a"), secs = tabs.map((a) => $(a.getAttribute("href")));
  function onScroll() {
    const max = document.documentElement.scrollHeight - innerHeight, p = max > 0 ? scrollY / max : 0;
    depth.textContent = String(Math.round(p * 9999)).padStart(4, "0"); // 연출용 수치
    mark.style.top = (p * 100) + "%";
    const v = Math.round((8 - p * 12) * 10) / 10; val.textContent = (v > 0 ? "+" : "") + v.toFixed(1);
    let cur = -1; secs.forEach((s, i) => { if (s && s.getBoundingClientRect().top < innerHeight * .4) cur = i; });
    tabs.forEach((a, i) => a.classList.toggle("is-active", i === cur));
  }
  addEventListener("scroll", onScroll, { passive: true }); onScroll();

  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } }), { threshold: .3 });
  $$(".reveal").forEach((el) => io.observe(el));
}

/* ---------- 히어로: 조준선 + 신호 막대 ---------- */
{
  const box = $(".pfile__img"), ret = $("#reticle");
  box.addEventListener("pointermove", (e) => { const r = box.getBoundingClientRect(); ret.style.left = (e.clientX - r.left) + "px"; ret.style.top = (e.clientY - r.top) + "px"; });
  const bars = $$(".sync i").reverse(), out = $("#syncVal");
  $(".sync span").textContent = "SIGNAL";
  let level = 0;
  const upd = () => {
    level += ((60 + Math.random() * 35) - level) * .3;
    const on = Math.round(level / 100 * bars.length);
    bars.forEach((b, i) => b.classList.toggle("on", i < on));
    out.textContent = level.toFixed(1) + "%";
  };
  upd(); setInterval(upd, RM ? 3000 : 450);
}

/* ---------- 01: 와이어프레임 구체 ---------- */
{
  const c = $("#sphere"), ctx = c.getContext("2d");
  let d = fit(c); new ResizeObserver(() => { d = fit(c); }).observe(c);
  let yaw = 0, pitch = -.35, drag = null, vel = .004;
  c.addEventListener("pointerdown", (e) => { drag = { x: e.clientX, y: e.clientY }; c.setPointerCapture(e.pointerId); });
  c.addEventListener("pointermove", (e) => { if (!drag) return; const dx = e.clientX - drag.x, dy = e.clientY - drag.y; yaw += dx * .01; pitch = Math.max(-1.3, Math.min(1.3, pitch + dy * .01)); vel = dx * .0008; drag = { x: e.clientX, y: e.clientY }; });
  const end = () => { drag = null; }; c.addEventListener("pointerup", end); c.addEventListener("pointercancel", end);

  function P(lat, lon, R) { // 회전 후 투영
    let x = R * Math.cos(lat) * Math.cos(lon), y = R * Math.sin(lat), z = R * Math.cos(lat) * Math.sin(lon);
    const cy = Math.cos(yaw), sy = Math.sin(yaw); [x, z] = [x * cy - z * sy, x * sy + z * cy];
    const cp = Math.cos(pitch), sp = Math.sin(pitch); [y, z] = [y * cp - z * sp, y * sp + z * cp];
    return [x, y, z];
  }
  function line(pts, w, col, R) {
    ctx.strokeStyle = col; ctx.lineWidth = w;
    for (let i = 1; i < pts.length; i++) {
      const a = pts[i - 1], b = pts[i], z = (a[2] + b[2]) / 2 / R;
      ctx.globalAlpha = .15 + .85 * Math.max(0, (z + 1) / 2) ** 1.5;
      ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke();
    }
  }
  const rad = Math.PI / 180;
  const scans = [$("#scanA"), $("#scanB"), $("#scanC")];
  const rnd = (n, l) => String(Math.random() * n | 0).padStart(l, "0");
  let acc = 0;
  function draw(t, dt) {
    if (!drag) { yaw += RM ? 0 : vel; vel += (.004 - vel) * .02; }
    const W = c.width, H = c.height, R = Math.min(W, H) * .36;
    if (R < 10) return;
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, W, H); ctx.translate(W / 2, H / 2);
    ctx.lineCap = "round";
    for (const [Rr, col, w] of [[R, ORG, 1.2 * d], [R * .55, ORG2, 1 * d]]) {
      for (let la = -75; la <= 75; la += 15) { const pts = []; for (let lo = 0; lo <= 360; lo += 10) pts.push(P(la * rad, lo * rad, Rr)); line(pts, w, col, Rr); }
      for (let lo = 0; lo < 360; lo += 20) { const pts = []; for (let la = -90; la <= 90; la += 10) pts.push(P(la * rad, lo * rad, Rr)); line(pts, w, col, Rr); }
    }
    for (const [la, w] of [[20, 5], [-35, 4]]) { const pts = []; for (let lo = 0; lo <= 360; lo += 6) pts.push(P(la * rad, lo * rad, R * 1.02)); line(pts, w * d, ORG2, R); }
    const s = P(-Math.PI / 2 + .25, 1, R);
    ctx.globalAlpha = s[2] > -R * .2 ? 1 : .35;
    ctx.fillStyle = RED; ctx.beginPath(); ctx.arc(s[0], s[1], (5 + Math.sin(t / 200) * 2) * d, 0, 7); ctx.fill();
    ctx.globalAlpha = 1;
    acc += dt; if (acc > 120) { acc = 0; scans.forEach((el) => { el.textContent = `${rnd(99, 2)}:${rnd(99, 2)}-${rnd(999, 3)}`; }); }
  }
  draw(0, 16); if (!RM) whenVisible(c, draw);
}

/* ---------- 02: 콘솔 탭 ---------- */
const layerHooks = {};
{
  const tabs = $$(".console__layers [role=tab]");
  function select(tab, focus) {
    tabs.forEach((t) => { const on = t === tab; t.setAttribute("aria-selected", on); t.tabIndex = on ? 0 : -1; $("#" + t.getAttribute("aria-controls")).hidden = !on; });
    if (focus) tab.focus();
    const id = tab.getAttribute("aria-controls"); if (layerHooks[id]) layerHooks[id]();
  }
  tabs.forEach((t, i) => {
    t.addEventListener("click", () => select(t));
    t.addEventListener("keydown", (e) => {
      const k = e.key; let j = null;
      if (k === "ArrowDown" || k === "ArrowRight") j = (i + 1) % tabs.length;
      if (k === "ArrowUp" || k === "ArrowLeft") j = (i - 1 + tabs.length) % tabs.length;
      if (k === "Home") j = 0;
      if (k === "End") j = tabs.length - 1;
      if (j !== null) { e.preventDefault(); select(tabs[j], true); }
    });
  });
}

/* ---------- L1: 음성 명령 콘솔 ---------- */
{
  const tac = $("#tac"), log = $("#log"), wave = $("#wave"), wctx = wave.getContext("2d");
  const units = CONFIG.knights.filter((k) => k.open);
  const ORDERS = [
    { id: "ADV", ko: "전방 돌파", say: ["돌파", "전진", "공격", "advance"] },
    { id: "DEF", ko: "임페일러 방어", say: ["방어", "수비", "지켜", "defend"] },
    { id: "RAL", ko: "집결", say: ["집결", "모여", "rally"] },
    { id: "RET", ko: "후퇴", say: ["후퇴", "물러", "retreat"] }
  ];
  const FORM = {
    HOME: [[38, 26], [38, 50], [38, 74]],
    ADV: [[78, 30], [86, 50], [78, 70]],
    DEF: [[30, 16], [40, 50], [30, 84]],
    RAL: [[56, 40], [62, 52], [56, 64]],
    RET: [[30, 34], [30, 50], [30, 66]]
  };
  const els = units.map((k, i) => {
    const u = document.createElement("div");
    u.className = "unit"; u.style.setProperty("--c", k.color);
    u.innerHTML = `<span>${k.en}</span>`;
    u.style.left = FORM.HOME[i][0] + "%"; u.style.top = FORM.HOME[i][1] + "%";
    tac.appendChild(u); return u;
  });

  const callBox = $("#callChips"), orderBox = $("#orderChips");
  callBox.innerHTML = units.map((k, i) => `<button type="button" class="chip" data-i="${i}" aria-pressed="false">${k.en} · ${k.ko}</button>`).join("") +
    `<button type="button" class="chip" data-i="all" aria-pressed="false">ALL · 전 기체</button>`;
  orderBox.innerHTML = ORDERS.map((o) => `<button type="button" class="chip order" data-o="${o.id}" aria-pressed="false">${o.ko}</button>`).join("");
  const pick = (box, el) => { const was = el.getAttribute("aria-pressed") === "true"; $$(".chip", box).forEach((c) => c.setAttribute("aria-pressed", c === el && !was)); };
  callBox.addEventListener("click", (e) => { const b = e.target.closest(".chip"); if (b) pick(callBox, b); });
  orderBox.addEventListener("click", (e) => { const b = e.target.closest(".chip"); if (b) pick(orderBox, b); });

  let level = .1;
  function say(text, cls) {
    const li = document.createElement("li"); if (cls) li.className = cls;
    li.innerHTML = text; log.prepend(li);
    while (log.children.length > 4) log.lastChild.remove();
  }
  function run(who, oid) {
    const o = ORDERS.find((x) => x.id === oid);
    const idx = who === "all" ? units.map((_, i) => i) : [who];
    const name = who === "all" ? "ALL" : units[who].en;
    level = 1;
    say(`<b>▶ CAPTAIN</b>${esc(name)} — ${esc(o.ko)}`);
    setTimeout(() => {
      idx.forEach((i) => {
        const [x, y] = FORM[oid][i]; els[i].style.left = x + "%"; els[i].style.top = y + "%";
        els[i].classList.remove("is-hit"); void els[i].offsetWidth; els[i].classList.add("is-hit");
      });
      say(`<b>◀ ${esc(name)}</b>명령 수신. 실행.`, "ok");
    }, 380);
  }
  $("#exec").addEventListener("click", () => {
    const c = $(".chip[aria-pressed=true]", callBox), o = $(".chip[aria-pressed=true]", orderBox);
    if (!c || !o) { say("<b>✕ ERROR</b>콜사인과 명령을 모두 지정하십시오", "ng"); return; }
    run(c.dataset.i === "all" ? "all" : +c.dataset.i, o.dataset.o);
  });

  // 음성 입력 (지원 브라우저에서만)
  const mic = $("#mic"), SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) { mic.disabled = true; mic.title = "이 브라우저에서는 음성 입력을 쓸 수 없습니다"; }
  else {
    let rec = null;
    mic.addEventListener("click", () => {
      if (rec) { rec.stop(); return; }
      try {
        rec = new SR(); rec.lang = "ko-KR"; rec.interimResults = false; rec.maxAlternatives = 1;
        rec.onstart = () => { mic.setAttribute("aria-pressed", "true"); say("<b>● LISTENING</b>기사 이름과 명령을 말하십시오 (예: 양자리, 전방 돌파)"); };
        rec.onresult = (e) => {
          const t = e.results[0][0].transcript.toLowerCase();
          say(`<b>▷ VOICE</b>"${esc(t)}"`);
          const who = /전원|전 기체|모두|all/.test(t) ? "all" : units.findIndex((k) => k.say.some((w) => t.includes(w)));
          const o = ORDERS.find((x) => x.say.some((w) => t.includes(w)));
          if (who === -1 || !o) say("<b>✕ REFUSED</b>콜사인 또는 명령을 인식하지 못했습니다", "ng");
          else run(who, o.id);
        };
        rec.onerror = (e) => {
          const denied = e.error === "not-allowed" || e.error === "service-not-allowed";
          say(denied ? "<b>✕ MIC</b>마이크 권한이 없어 음성 입력을 쓸 수 없습니다" : `<b>✕ MIC</b>${esc(e.error)}`, "ng");
        };
        rec.onend = () => { mic.setAttribute("aria-pressed", "false"); rec = null; };
        rec.start();
      } catch (err) { say("<b>✕ MIC</b>음성 입력을 시작할 수 없습니다", "ng"); rec = null; }
    });
  }

  // 파형
  fit(wave); new ResizeObserver(() => { fit(wave); }).observe(wave);
  function drawWave(t) {
    const listening = mic.getAttribute("aria-pressed") === "true";
    level += ((listening ? .7 + Math.random() * .3 : .08) - level) * .06;
    const W = wave.width, H = wave.height, n = 72, bw = W / n;
    wctx.clearRect(0, 0, W, H);
    for (let i = 0; i < n; i++) {
      const a = Math.max(.05, Math.abs(Math.sin(i * .4 + t / 160) * .6 + Math.sin(i * .13 - t / 300) * .4) * level + Math.random() * .08 * level);
      const h = a * H * .9;
      wctx.fillStyle = i % 9 === 0 ? GRN : ORG;
      wctx.fillRect(i * bw + bw * .2, (H - h) / 2, bw * .6, h);
    }
  }
  if (RM) drawWave(0); else whenVisible(wave, drawWave);
  say("<b>SYS</b>음성 지휘 대기 — 기사와 명령을 골라 EXECUTE");
}

/* ---------- 03: 기사 다이얼 (L2에서도 호출) ---------- */
const file = $("#kfile"), dial = $("#dial");
const segs = [];
function selectKnight(i) {
  const k = CONFIG.knights[i], no = String(i + 1).padStart(2, "0");
  segs.forEach((s, j) => s.classList.toggle("is-sel", j === i));
  $("#hubSign", dial).textContent = sign(k.sign); $("#hubNo", dial).textContent = "NO." + no;
  file.style.setProperty("--kc", k.open ? k.color : RED);
  file.innerHTML = `<div class="bar"><span>PERSONNEL FILE // NO.${no}</span><b>${k.open ? "RECORD OPEN" : "CLASSIFIED"}</b></div>` +
    (k.open
      ? `<div class="kfile__img"><img src="${k.img}" alt="${esc(k.alt)}"></div>`
      : `<div class="kfile__deny"><span class="hex">WARNING</span><span class="pill pill--red cond">ACCESS DENIED</span><p class="muted">기록 미해제 — 추후 공개</p></div>`) +
    `<div class="kfile__meta"><div><b>${k.en}</b><small>${k.ko}의 기사${k.open ? "" : " · 미공개"}</small></div><span class="sw" aria-hidden="true"></span></div>`;
}
{
  const C = 300, R1 = 150, R2 = 270, N = 12;
  const pt = (r, a) => [C + r * Math.cos(a), C + r * Math.sin(a)];
  let h = `<g class="spin"><circle class="ring d" cx="300" cy="300" r="292"/>`;
  for (let i = 0; i < 72; i++) { const a = i / 72 * Math.PI * 2, [x1, y1] = pt(278, a), [x2, y2] = pt(i % 6 ? 284 : 290, a); h += `<line class="tick" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>`; }
  h += `</g><circle class="ring" cx="300" cy="300" r="${R2 + 4}"/>`;
  CONFIG.knights.forEach((k, i) => {
    const a0 = (i - .5) / N * Math.PI * 2 - Math.PI / 2, a1 = (i + .5) / N * Math.PI * 2 - Math.PI / 2, am = (a0 + a1) / 2;
    const [ax, ay] = pt(R2, a0), [bx, by] = pt(R2, a1), [cx, cy] = pt(R1, a1), [dx, dy] = pt(R1, a0);
    const [sx, sy] = pt(238, am), [tx, ty] = pt(190, am);
    h += `<g class="seg${k.open ? " open" : ""}" data-i="${i}" tabindex="0" role="button" style="--kc:${k.color || ""}" aria-label="NO.${i + 1} ${k.en} ${k.ko}${k.open ? "" : " 기록 미해제"}">
      <path d="M${ax} ${ay}A${R2} ${R2} 0 0 1 ${bx} ${by}L${cx} ${cy}A${R1} ${R1} 0 0 0 ${dx} ${dy}Z"/>
      <text class="sg" x="${sx}" y="${sy + 8}" text-anchor="middle">${sign(k.sign)}</text>
      <text x="${tx}" y="${ty + 5}" text-anchor="middle">${k.open ? k.en : String(i + 1).padStart(2, "0")}</text></g>`;
  });
  h += `<g class="hub"><circle cx="300" cy="300" r="${R1 - 14}"/><text x="300" y="250">12 KNIGHTS</text><text class="big" id="hubSign" x="300" y="318"></text><text id="hubNo" x="300" y="356">NO.01</text></g>`;
  dial.innerHTML = h;
  segs.push(...$$(".seg", dial));
  dial.addEventListener("click", (e) => { const s = e.target.closest(".seg"); if (s) selectKnight(+s.dataset.i); });
  dial.addEventListener("keydown", (e) => {
    const s = e.target.closest(".seg"); if (!s) return; const i = +s.dataset.i;
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); selectKnight(i); }
    if (e.key === "ArrowRight" || e.key === "ArrowDown") { e.preventDefault(); segs[(i + 1) % N].focus(); selectKnight((i + 1) % N); }
    if (e.key === "ArrowLeft" || e.key === "ArrowUp") { e.preventDefault(); segs[(i + N - 1) % N].focus(); selectKnight((i + N - 1) % N); }
  });
  selectKnight(0);
}

/* ---------- L2: 격납고 ---------- */
{
  const box = $("#hangar");
  box.innerHTML = CONFIG.knights.map((k, i) => {
    const no = String(i + 1).padStart(2, "0");
    return `<button type="button" class="bay${k.open ? " is-open" : ""}" data-k="${i}" style="--kc:${k.color || "#7a2c12"}" aria-label="NO.${no} ${k.en} ${k.open ? "기록 열람" : "기록 미해제"}">
      <span class="bay__cells"></span><span class="bay__no">${no} ${k.en}</span>
      <span class="bay__tip pill cond${k.open ? "" : " pill--red"}"${k.open ? ` style="color:${k.color}"` : ""}>${k.open ? k.en : "CLASSIFIED"}</span></button>`;
  }).join("");
  box.addEventListener("click", (e) => { const b = e.target.closest(".bay"); if (!b) return; selectKnight(+b.dataset.k); $("#knights").scrollIntoView({ behavior: RM ? "auto" : "smooth" }); });
}

/* ---------- L3: 신호망 ---------- */
{
  const svg = $("#net");
  const IMP = { x: 60, y: 170, r: 160 };
  const RELAYS = [{ x: 200, y: 110, on: true }, { x: 320, y: 190, on: true }, { x: 450, y: 140, on: true }];
  const R = 150;
  const UNITS = [{ x: 250, y: 40, n: "DRILL-A" }, { x: 360, y: 300, n: "TURRET-B" }, { x: 560, y: 200, n: "DRONE-C" }, { x: 130, y: 290, n: "PYLON-D" }];
  const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
  function solve() {
    const src = [{ ...IMP, from: null }];
    const linked = new Set();
    let grew = true;
    while (grew) {
      grew = false;
      RELAYS.forEach((r, i) => {
        if (!r.on || linked.has(i)) return;
        const s = src.find((q) => dist(q, r) <= q.r);
        if (s) { linked.add(i); src.push({ x: r.x, y: r.y, r: R, from: s }); grew = true; }
      });
    }
    const us = UNITS.map((u) => ({ ...u, s: src.filter((q) => dist(q, u) <= q.r).sort((a, b) => dist(a, u) - dist(b, u))[0] }));
    return { src, linked, us };
  }
  function render() {
    const { src, linked, us } = solve();
    let h = `<circle class="range" cx="${IMP.x}" cy="${IMP.y}" r="${IMP.r}"/>`;
    RELAYS.forEach((r, i) => { h += `<circle class="range${linked.has(i) ? "" : " off"}" cx="${r.x}" cy="${r.y}" r="${R}"/>`; });
    src.forEach((s) => { if (s.from) h += `<line class="link" x1="${s.from.x}" y1="${s.from.y}" x2="${s.x}" y2="${s.y}"/>`; });
    us.forEach((u) => { if (u.s) h += `<line class="link" x1="${u.s.x}" y1="${u.s.y}" x2="${u.x}" y2="${u.y}" style="stroke:${GRN};opacity:.6"/>`; });
    h += `<g class="imp"><polygon points="${IMP.x - 26},${IMP.y - 14} ${IMP.x + 18},${IMP.y - 14} ${IMP.x + 32},${IMP.y} ${IMP.x + 18},${IMP.y + 14} ${IMP.x - 26},${IMP.y + 14}"/><text class="lbl" x="${IMP.x - 26}" y="${IMP.y + 32}">IMPALER</text></g>`;
    RELAYS.forEach((r, i) => {
      h += `<g class="relay${r.on ? " on" : ""}" data-i="${i}" tabindex="0" role="button" aria-pressed="${r.on}" aria-label="신호기 ${i + 1} ${r.on ? "켜짐" : "꺼짐"}"><circle cx="${r.x}" cy="${r.y}" r="22" fill="transparent"/><rect x="${r.x - 11}" y="${r.y - 11}" width="22" height="22" transform="rotate(45 ${r.x} ${r.y})"/><text x="${r.x + 18}" y="${r.y - 12}">RELAY-${i + 1}${r.on ? "" : " OFF"}</text></g>`;
    });
    us.forEach((u) => {
      const lost = !u.s;
      h += `<g class="u${lost ? " lost" : ""}"><polygon points="${u.x},${u.y - 9} ${u.x + 9},${u.y + 7} ${u.x - 9},${u.y + 7}"/><text x="${u.x + 13}" y="${u.y + 5}">${u.n}</text></g>`;
      if (lost) { const lx = Math.min(u.x, 600 - 56); h += `<g class="dc"><rect x="${lx - 52}" y="${u.y + 12}" width="104" height="22" rx="5"/><text x="${lx}" y="${u.y + 28}" text-anchor="middle">DISCONNECT</text></g>`; }
    });
    const lostN = us.filter((u) => !u.s).length;
    h += `<text class="lbl" x="590" y="18" text-anchor="end" style="fill:${lostN ? RED : GRN}">${lostN ? `LOST ${lostN} UNIT — LAST ORDER ONLY` : "ALL UNITS LINKED"}</text>`;
    svg.innerHTML = h;
  }
  const toggle = (g) => { const i = +g.dataset.i; RELAYS[i].on = !RELAYS[i].on; render(); const n = $(`.relay[data-i="${i}"]`, svg); if (n) n.focus(); };
  svg.addEventListener("click", (e) => { const g = e.target.closest(".relay"); if (g) toggle(g); });
  svg.addEventListener("keydown", (e) => { const g = e.target.closest(".relay"); if (g && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); toggle(g); } });
  render();
}

/* ---------- L4: 레이더 + 정보 공격 ---------- */
{
  const wrap = $(".radar"), c = $("#radar"), ctx = c.getContext("2d");
  const contactsEl = $("#contacts"), sigEl = $("#sig"), alertEl = $("#alert");
  let d = 1;
  const real = [{ a: .8, r: .55 }, { a: 2.6, r: .75 }, { a: 4.4, r: .38 }];
  let ghosts = [], corrupt = false, sweep = 0;
  const hits = new Map();
  function draw(t, dt) {
    if (c.width < 10) d = fit(c);
    const W = c.width, H = c.height, R = Math.min(W, H) / 2 - 6 * d;
    if (R < 10) return;
    sweep = (sweep + dt * .0018) % (Math.PI * 2);
    ctx.setTransform(1, 0, 0, 1, W / 2, H / 2); ctx.clearRect(-W, -H, W * 2, H * 2);
    ctx.strokeStyle = corrupt ? RED : ORG; ctx.lineWidth = 1.2 * d; ctx.globalAlpha = .55;
    for (let i = 1; i <= 4; i++) { ctx.beginPath(); ctx.arc(0, 0, R * i / 4, 0, 7); ctx.stroke(); }
    ctx.beginPath(); ctx.moveTo(-R, 0); ctx.lineTo(R, 0); ctx.moveTo(0, -R); ctx.lineTo(0, R); ctx.stroke();
    for (let i = 0; i < 72; i++) { const a = i / 72 * Math.PI * 2, l = (i % 6 ? 6 : 12) * d; ctx.beginPath(); ctx.moveTo(Math.cos(a) * R, Math.sin(a) * R); ctx.lineTo(Math.cos(a) * (R - l), Math.sin(a) * (R - l)); ctx.stroke(); }
    if (ctx.createConicGradient) {
      const g = ctx.createConicGradient(sweep - .6, 0, 0);
      g.addColorStop(0, "rgba(0,0,0,0)"); g.addColorStop(.095, corrupt ? "rgba(255,45,30,.45)" : "rgba(255,122,26,.45)"); g.addColorStop(.096, "rgba(0,0,0,0)");
      ctx.fillStyle = g; ctx.globalAlpha = 1; ctx.beginPath(); ctx.arc(0, 0, R, 0, 7); ctx.fill();
    }
    ctx.globalAlpha = 1; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(sweep) * R, Math.sin(sweep) * R); ctx.stroke();
    (corrupt ? real.concat(ghosts) : real).forEach((p) => {
      const diff = ((sweep - p.a) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2);
      if (diff < .08) hits.set(p, 1);
      const a = Math.max(0, (hits.get(p) || 0) - dt * .0006); hits.set(p, a);
      const j = corrupt ? (Math.random() - .5) * 6 * d : 0;
      ctx.globalAlpha = .25 + a * .75; ctx.fillStyle = p.ghost ? RED : GRN;
      ctx.beginPath(); ctx.arc(Math.cos(p.a) * p.r * R + j, Math.sin(p.a) * p.r * R + j, (p.ghost ? 5 : 4) * d, 0, 7); ctx.fill();
    });
    ctx.globalAlpha = 1;
  }
  new ResizeObserver(() => { d = fit(c); draw(0, 16); }).observe(c);
  whenVisible(c, draw);

  let busy = false;
  $("#attack").addEventListener("click", () => {
    if (busy) return; busy = true; corrupt = true; wrap.classList.add("is-corrupt");
    ghosts = Array.from({ length: 9 }, () => ({ a: Math.random() * 6.28, r: .2 + Math.random() * .75, ghost: true }));
    const labels = ["REFUSED", "DISCONNECT", "ERROR", "DISCONNECT"].map((t, i) => {
      const el = document.createElement("span"); el.className = "radar__lbl pill pill--red cond"; el.textContent = t;
      el.style.left = (8 + Math.random() * 50) + "%"; el.style.top = (10 + i * 21) + "%"; wrap.appendChild(el); return el;
    });
    let n = 0;
    const scr = setInterval(() => { contactsEl.textContent = 3 + (Math.random() * 14 | 0); sigEl.textContent = (20 + Math.random() * 30 | 0) + "%"; if (++n > 40) clearInterval(scr); }, 100);
    if (!RM) { alertEl.hidden = false; document.body.classList.add("is-corrupt"); }
    setTimeout(() => { alertEl.hidden = true; document.body.classList.remove("is-corrupt"); }, 1500);
    setTimeout(() => {
      corrupt = false; ghosts = []; labels.forEach((l) => l.remove()); wrap.classList.remove("is-corrupt");
      clearInterval(scr); contactsEl.textContent = "3"; sigEl.textContent = "100%"; busy = false;
    }, 4200);
  });
  layerHooks.L4 = () => { d = fit(c); };
}

/* ---------- L5: 함 안에서의 하루 ---------- */
{
  const box = $("#cycle");
  const STEPS = [["COMBAT", "전투 종료"], ["WALK", "임페일러 내부를 걷는다"], ["CREW", "크루를 만난다"], ["INTERVIEW", "기사와 면담"], ["LOG", "탐사일지를 쓴다"], ["SLEEP", "잠들고, 다시 아래로"]];
  box.innerHTML = STEPS.map(([e, k], i) => `<button type="button" class="step" data-i="${i}"><b>${e}</b><small>${k}</small></button>`).join("") + `<div class="cycle__bar"><i></i></div>`;
  const steps = $$(".step", box), bar = $(".cycle__bar i", box);
  let cur = 0, timer = null;
  const set = (i) => { cur = i; steps.forEach((s, j) => s.classList.toggle("is-on", j === i)); bar.style.width = ((i + 1) / STEPS.length * 100) + "%"; };
  const start = () => { clearInterval(timer); if (!RM) timer = setInterval(() => set((cur + 1) % STEPS.length), 2200); };
  box.addEventListener("click", (e) => { const s = e.target.closest(".step"); if (s) { set(+s.dataset.i); start(); } });
  set(0);
  layerHooks.L5 = start;
}

/* ---------- L6: 깊이 막대 ---------- */
{
  const box = $("#depthbars");
  const stops = [[255, 210, 58], [255, 122, 26], [224, 37, 141], [47, 107, 255]];
  const mix = (t) => { const s = t * (stops.length - 1), i = Math.min(stops.length - 2, s | 0), f = s - i; return `rgb(${stops[i].map((v, k) => Math.round(v + (stops[i + 1][k] - v) * f)).join(",")})`; };
  const N = 12;
  box.innerHTML = Array.from({ length: N }, (_, i) => {
    const t = i / (N - 1), x = 3 + i * 6.4, w = 16 + (i % 3) * 5;
    return `<span class="dbar" data-i="${i}" style="--x:${x}%;--w:${w}%;--c1:${mix(Math.max(0, t - .08))};--c2:${mix(t)}"><em>${i === 0 ? "±0" : "-" + i}</em><i></i></span>`;
  }).join("") + `<span class="readout2 pill cond" id="dread">SHALLOW — 친절하게</span>`;
  const out = $("#dread", box);
  const lab = (i) => i < 4 ? ["SHALLOW — 친절하게", ""] : i < 8 ? ["MIDDLE — 점점 깊이", ""] : ["DEEP — 하드코어하게", "pill--red"];
  box.addEventListener("pointerover", (e) => { const b = e.target.closest(".dbar"); if (!b) return; const [t, c] = lab(+b.dataset.i); out.textContent = t; out.className = "readout2 pill cond " + c; });
}
}
