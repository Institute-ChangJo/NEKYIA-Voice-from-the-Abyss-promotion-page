/* =========================================================
   NEKYIA promotion page — interactions
   ========================================================= */

/* ---------- 설정: 여기만 고치면 됩니다 ---------- */
const CONFIG = {
  links: {
    devlog: "https://arca.live/",        // TODO: 아카라이브 개인 채널 주소
    contact: "mailto:contact@example.com" // TODO: 연락처 (메일 주소 등)
  },
  // 기사 12인. open: true 인 기사만 일러스트·퍼스널 컬러로 공개됩니다.
  knights: [
    { sign: "♈", en: "ARIES",       ko: "양자리",     open: true,  color: "#e3262e", img: "assets/img/knight-aries.jpg",  alt: "대형 무장을 어깨에 멘 양자리 기사. 흑백 만화풍에 붉은 포인트." },
    { sign: "♉", en: "TAURUS",      ko: "황소자리" },
    { sign: "♊", en: "GEMINI",      ko: "쌍둥이자리", open: true,  color: "#f5d000", img: "assets/img/knight-gemini.jpg", alt: "막대사탕과 무전기를 든 쌍둥이자리 기사. 회색 단발에 노란 브릿지." },
    { sign: "♋", en: "CANCER",      ko: "게자리" },
    { sign: "♌", en: "LEO",         ko: "사자자리" },
    { sign: "♍", en: "VIRGO",       ko: "처녀자리",   open: true,  color: "#8fbfe8", img: "assets/img/knight-virgo.jpg",  alt: "서류를 든 처녀자리 기사. 흰 정장에 긴 금발." },
    { sign: "♎", en: "LIBRA",       ko: "천칭자리" },
    { sign: "♏", en: "SCORPIO",     ko: "전갈자리" },
    { sign: "♐", en: "SAGITTARIUS", ko: "궁수자리" },
    { sign: "♑", en: "CAPRICORN",   ko: "염소자리" },
    { sign: "♒", en: "AQUARIUS",    ko: "물병자리" },
    { sign: "♓", en: "PISCES",      ko: "물고기자리" }
  ],
  voiceLines: [
    "기장님, 어서 명령을—",
    "전 기체, 출격 대기.",
    "신호망 정상. 지휘 링크 연결.",
    "나라카 진입 심도, 갱신 중."
  ]
};

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- 링크 주입 ---------- */
document.querySelectorAll("[data-link]").forEach((a) => {
  const url = CONFIG.links[a.dataset.link];
  if (url) a.href = url;
});

/* ---------- 부트 시퀀스 ---------- */
(function boot() {
  const el = document.getElementById("boot");
  const log = document.getElementById("bootLog");
  if (!el) return;
  let seen = false;
  try { seen = sessionStorage.getItem("nekyia-boot") === "1"; } catch (e) {}
  if (reduceMotion || seen) { el.classList.add("is-done"); return; }

  const lines = [
    ["DRILL CORE PRESSURE", "ok"],
    ["NEWKILO HANGAR ×12", "ok"],
    ["SIGNAL RELAY NETWORK", "ok"],
    ["VOICE RECOGNITION", "ok"],
    ["NAVIGATION — NARAKA", "warn"]
  ];
  lines.forEach(([text, cls], i) => {
    setTimeout(() => {
      const li = document.createElement("li");
      li.textContent = text;
      li.className = cls;
      log.appendChild(li);
    }, 180 + i * 190);
  });
  const end = 180 + lines.length * 190 + 350;
  setTimeout(() => el.classList.add("is-done"), end);
  el.addEventListener("click", () => el.classList.add("is-done"));
  try { sessionStorage.setItem("nekyia-boot", "1"); } catch (e) {}
})();

/* ---------- 음성 파형 ---------- */
const voice = { level: 0.15, target: 0.15 };
(function wave() {
  const c = document.getElementById("wave");
  if (!c) return;
  const ctx = c.getContext("2d");
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  function size() {
    const r = c.getBoundingClientRect();
    c.width = Math.max(1, r.width * dpr);
    c.height = Math.max(1, r.height * dpr);
  }
  size();
  window.addEventListener("resize", size);

  const bars = 64;
  let t = 0;
  function draw() {
    t += 0.05;
    voice.level += (voice.target - voice.level) * 0.12;
    const w = c.width, h = c.height, bw = w / bars;
    ctx.clearRect(0, 0, w, h);
    for (let i = 0; i < bars; i++) {
      const n = Math.sin(i * 0.42 + t * 2.1) * 0.5 + Math.sin(i * 0.13 - t * 1.3) * 0.35 + Math.random() * 0.3;
      const amp = Math.max(0.04, Math.abs(n) * voice.level);
      const bh = amp * h * 0.9;
      ctx.fillStyle = i % 8 === 0 ? "rgba(255,176,0,.95)" : "rgba(236,235,230,.55)";
      ctx.fillRect(i * bw + bw * 0.25, (h - bh) / 2, bw * 0.5, bh);
    }
    if (!reduceMotion) requestAnimationFrame(draw);
  }
  draw();
})();

/* ---------- 음성 대사 타이핑 ---------- */
(function typing() {
  const out = document.getElementById("typed");
  if (!out) return;
  const lines = CONFIG.voiceLines;
  if (reduceMotion) { out.textContent = lines[0]; return; }
  let li = 0;
  function type(str, i = 0) {
    voice.target = 1;
    out.textContent = str.slice(0, i);
    if (i < str.length) return setTimeout(() => type(str, i + 1), 70 + Math.random() * 60);
    voice.target = 0.15;
    setTimeout(erase, 2600);
  }
  function erase() {
    const s = out.textContent;
    if (s.length) { out.textContent = s.slice(0, -1); return setTimeout(erase, 22); }
    li = (li + 1) % lines.length;
    setTimeout(() => type(lines[li]), 500);
  }
  setTimeout(() => type(lines[0]), 1800);
})();

/* ---------- 기사 명단 ---------- */
(function roster() {
  const root = document.getElementById("roster");
  if (!root) return;
  CONFIG.knights.forEach((k, i) => {
    const no = String(i + 1).padStart(2, "0");
    const el = document.createElement("article");
    el.className = "knight " + (k.open ? "knight--open" : "knight--locked");
    if (k.open) {
      el.style.setProperty("--knight", k.color);
      el.innerHTML = `
        <img src="${k.img}" alt="${k.alt || ""}" loading="lazy">
        <span class="knight__no mono">NO.${no}</span>
        <span class="knight__sign" aria-hidden="true">${k.sign}\uFE0E</span>
        <p class="knight__name mono">${k.en}<small>${k.ko}의 기사</small></p>`;
    } else {
      el.innerHTML = `
        <span class="knight__no mono">NO.${no}</span>
        <span class="knight__sign" aria-hidden="true">${k.sign}\uFE0E</span>
        <span class="knight__lock mono">CLASSIFIED</span>
        <p class="knight__name mono">${k.en}<small>${k.ko} · 기록 미해제</small></p>`;
    }
    root.appendChild(el);
  });
})();

/* ---------- 스크롤: 등장 / 심도 / 내비 ---------- */
(function scroll() {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); }
    });
  }, { threshold: 0.25 });
  document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

  const depth = document.getElementById("depth");
  const fill = document.getElementById("gaugeFill");
  const brief = document.getElementById("briefing");
  const navLinks = [...document.querySelectorAll(".topbar__nav a")];
  const sections = navLinks.map((a) => document.querySelector(a.getAttribute("href")));

  function onScroll() {
    const max = document.documentElement.scrollHeight - innerHeight;
    const p = max > 0 ? scrollY / max : 0;
    // 심도 표시는 연출용 — 실제 설정 수치가 아님
    depth.textContent = String(Math.round(p * 9999)).padStart(4, "0");

    if (brief && fill) {
      const r = brief.getBoundingClientRect();
      const bp = Math.min(1, Math.max(0, (innerHeight * 0.6 - r.top) / r.height));
      fill.style.height = (bp * 100).toFixed(1) + "%";
    }

    let current = -1;
    sections.forEach((s, i) => { if (s && s.getBoundingClientRect().top < innerHeight * 0.4) current = i; });
    navLinks.forEach((a, i) => a.classList.toggle("is-active", i === current));
  }
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();
})();
