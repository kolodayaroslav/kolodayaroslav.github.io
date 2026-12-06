(() => {
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const MONTHS = ["січ", "лют", "бер", "кві", "тра", "чер", "лип", "сер", "вер", "жов", "лис", "гру"];
const fmt = (iso) => { const [y, m, d] = iso.split("-").map(Number); return `${d} ${MONTHS[m - 1]} ${y}`; };
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

// reveal-on-scroll (+ count-up for stats)
const io = new IntersectionObserver((entries) => {
  entries.forEach((en) => {
    if (!en.isIntersecting) return;
    en.target.classList.add("in");
    const n = en.target.querySelector("[data-count]"); if (n) countUp(n);
    io.unobserve(en.target);
  });
}, { threshold: 0.12 });

// ================= data prep =================
const machines = MACHINES.map(([name, id, date, xp]) => ({ name, date, xp, kind: "machine",
  link: `${HTB}/machine/${PROFILE.htbId}/${id}`, img: `${HTB}/machine/preview/${PROFILE.htbId}/${id}.png` }));
const challenges = CHALLENGES.map(([name, id, date, xp]) => ({ name, date, xp, kind: "challenge",
  link: `${HTB}/challenge/${PROFILE.htbId}/${id}`, img: `${HTB}/challenge/preview/${PROFILE.htbId}/${id}.png` }));
const byDateDesc = (a, b) => b.date.localeCompare(a.date);
machines.sort(byDateDesc); challenges.sort(byDateDesc);
const totalXP = [...machines, ...challenges].reduce((s, i) => s + i.xp, 0);

// ================= profile =================
$("#name").textContent = PROFILE.name;
$("#name").dataset.text = PROFILE.name;
$("#about").textContent = PROFILE.about;
$("#navNick").textContent = PROFILE.nickname.toLowerCase();
$("#footName").textContent = `${PROFILE.name} · ${PROFILE.nickname}`;
$("#year").textContent = new Date().getFullYear();
$("#links").innerHTML =
  `<a class="btn primary" href="#labs">Дивитись досягнення ↓</a>` +
  Object.entries(PROFILE.links).map(([k, v]) => {
    const url = typeof v === "string" ? v : v.url, note = typeof v === "string" ? "" : v.note;
    return `<a class="btn${note ? " btn-2l" : ""}" href="${esc(url)}" target="_blank" rel="noopener"><span>${esc(k)} ↗</span>${note ? `<small>${esc(note)}</small>` : ""}</a>`;
  }).join("");

// glitch
setInterval(() => {
  const h = $("#name"); h.classList.add("glitching");
  setTimeout(() => h.classList.remove("glitching"), 180);
}, 3800);

// rotating roles (typing)
(function roles() {
  const el = $("#role"); let r = 0, i = 0, del = false;
  (function tick() {
    const word = PROFILE.roles[r];
    el.textContent = word.slice(0, i);
    if (!del && i === word.length) { del = true; return setTimeout(tick, 1800); }
    if (del && i === 0) { del = false; r = (r + 1) % PROFILE.roles.length; }
    i += del ? -1 : 1;
    setTimeout(tick, del ? 35 : 70);
  })();
})();

// terminal
(function terminal() {
  const pad = (s, n) => s + " ".repeat(Math.max(1, n - s.length));
  const script = [
    ["cmd", "whoami"],
    ["out", `<span class="c">${esc(PROFILE.name)}</span> <span class="m">(${esc(PROFILE.nickname)})</span>`],
    ["cmd", "cat stats.txt"],
    ["out", `${pad("machines_pwned", 18)}<span class="a">${machines.length}</span>`],
    ["out", `${pad("challenges_owned", 18)}<span class="a">${challenges.length}</span>`],
    ["out", `${pad("academy_modules", 18)}<span class="a">${ACADEMY.length}</span>`],
    ["out", `${pad("cisco_certs", 18)}<span class="a">${CISCO.length}</span>`],
    ["out", `${pad("total_htb_xp", 18)}<span class="a">${totalXP}</span>`],
    ["cmd", "ls ./focus"],
    ["out", `<span class="c">pentest/  networking/  ctf/  blue-team/</span>`],
    ["cmd", "ping -c 1 mars.orbit"],
    ["out", `<span class="m">64 bytes from mars.orbit: time=</span><span class="a">1337 ms</span>`],
    ["cmd", "./hunt_next_box.sh"],
    ["out", `<span class="m">[*] last pwn:</span> ${esc(machines[0]?.name || "-")} <span class="m">· ${machines[0] ? fmt(machines[0].date) : ""}</span>`],
    ["out", `<span class="p">[+] ready. hacking in progress…</span>`],
  ];
  const body = $("#termBody");
  if (!body) return; // terminal removed from the page
  const prompt = `<span class="p">┌──(koloda㉿orbit)</span>\n<span class="p">└─$</span> `;
  let html = "";
  if (reduceMotion) {
    body.innerHTML = script.map(([t, s]) => t === "cmd" ? prompt + s : s).join("\n");
    return;
  }
  let li = 0;
  function next() {
    if (li >= script.length) { body.innerHTML = html + `\n<span class="p">└─$</span> <span class="caret">█</span>`; return; }
    const [type, text] = script[li++];
    if (type === "out") { html += text + "\n"; body.innerHTML = html; return setTimeout(next, 90); }
    html += prompt; let c = 0;
    (function type1() {
      body.innerHTML = html + text.slice(0, c) + `<span class="caret">█</span>`;
      if (c++ < text.length) return setTimeout(type1, 45 + Math.random() * 50);
      html += text + "\n"; setTimeout(next, 350);
    })();
  }
  setTimeout(next, 500);
})();

// ================= stats =================
const stats = [
  [machines.length, "Машин зламано", "var(--htb)"],
  [challenges.length, "Челенджів пройдено", "var(--amber)"],
  [ACADEMY.length, "Модулів HTB Academy", "var(--cyan)"],
  [CISCO.length, "Сертифікатів Cisco", "var(--cisco)"],
  [totalXP, "XP на HTB Labs", "var(--violet)"],
];
$("#stats").innerHTML = stats.map(([n, l, c]) =>
  `<div class="stat reveal" style="--c:${c}"><b data-count="${n}">0</b><span>${l}</span></div>`).join("");

function countUp(el) {
  const end = +el.dataset.count, dur = 1400, t0 = performance.now();
  (function f(t) {
    const p = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - p, 3);
    el.textContent = Math.round(end * e).toLocaleString("uk-UA");
    if (p < 1) requestAnimationFrame(f);
  })(t0);
}

// ================= HTB Labs =================
$("#cntM").textContent = machines.length;
$("#cntC").textContent = challenges.length;
function renderLabs(which) {
  const list = which === "machines" ? machines : challenges;
  const c = which === "machines" ? "var(--htb)" : "var(--amber)";
  $("#labGrid").innerHTML = list.map((i) => `
    <a class="card lab-card reveal" style="--c:${c}" href="${esc(i.link)}" target="_blank" rel="noopener">
      <div class="img"><img src="${esc(i.img)}" alt="${esc(i.name)} — досягнення HTB" loading="lazy"></div>
      <div class="info">
        <div><h3>${esc(i.name)}</h3><div class="date">${fmt(i.date)}</div></div>
        <span class="xp">+${i.xp} XP</span>
      </div>
    </a>`).join("");
  enhance($("#labGrid"));
}
$("#labTabs").addEventListener("click", (e) => {
  const b = e.target.closest("button"); if (!b) return;
  $$("#labTabs button").forEach((x) => x.classList.toggle("active", x === b));
  renderLabs(b.dataset.t);
});
renderLabs("machines");

// ================= Academy =================
$("#academyGrid").innerHTML = ACADEMY.map((a) => `
  <div class="card ac-card reveal">
    <div class="ac-visual">
      <img class="logo-img" src="${esc(a.logo)}" alt="${esc(a.module)}" loading="lazy">
      <img class="badge-img" src="${esc(a.badgeImg)}" alt="Бейдж ${esc(a.badge)}" loading="lazy">
    </div>
    <div>
      <h3>${esc(a.module)}</h3>
      <p class="ac-badge-name">${esc(a.badge)}</p>
      <div class="ac-links">
        <a href="${esc(a.moduleLink)}" target="_blank" rel="noopener">модуль ↗</a>
        <a href="${esc(a.badgeLink)}" target="_blank" rel="noopener">бейдж ↗</a>
        <span class="date">${fmt(a.date)}</span>
      </div>
    </div>
  </div>`).join("");

// ================= Cisco =================
$("#ciscoCount").textContent = CISCO.length;
let ciscoVisible = [];
const tracks = Object.entries(CISCO_TRACKS);
$("#ciscoTabs").innerHTML = `<button class="active" data-t="all">Усі <b>${CISCO.length}</b></button>` +
  tracks.map(([k, t]) => `<button data-t="${k}">${esc(t.name)} <b>${CISCO.filter((c) => c.track === k).length}</b></button>`).join("");

function renderCisco(filter) {
  ciscoVisible = [];
  $("#ciscoTracks").innerHTML = tracks.filter(([k]) => filter === "all" || filter === k).map(([k, t]) => {
    const certs = CISCO.filter((c) => c.track === k);
    if (!certs.length) return "";
    return `<div class="track">
      <div class="track-head reveal"><h3>${esc(t.name)}</h3><span class="count">${certs.length}</span><span>${esc(t.desc)}</span></div>
      <div class="grid cert-grid">${certs.map((c) => {
        const idx = ciscoVisible.push(c) - 1;
        return `<div class="card cert-card reveal" data-i="${idx}" tabindex="0" role="button" aria-label="Відкрити ${esc(c.title)}">
          <div class="img"><img src="${esc(c.img)}" alt="Сертифікат ${esc(c.title)}" loading="lazy"></div>
          <div class="info"><h4>${esc(c.title)}</h4><div class="date">${fmt(c.date)}</div></div>
        </div>`; }).join("")}</div>
    </div>`;
  }).join("");
  enhance($("#ciscoTracks"));
}
$("#ciscoTabs").addEventListener("click", (e) => {
  const b = e.target.closest("button"); if (!b) return;
  $$("#ciscoTabs button").forEach((x) => x.classList.toggle("active", x === b));
  renderCisco(b.dataset.t);
});
renderCisco("all");

// lightbox
let lbIndex = 0;
const lb = $("#lb");
function openLb(i) {
  lbIndex = (i + ciscoVisible.length) % ciscoVisible.length;
  const c = ciscoVisible[lbIndex];
  $("#lbImg").src = c.img; $("#lbImg").alt = c.title;
  $("#lbCap").innerHTML = `<b>${esc(c.title)}</b> · ${fmt(c.date)} · ${lbIndex + 1}/${ciscoVisible.length}`;
  lb.hidden = false; document.body.style.overflow = "hidden";
}
const closeLb = () => { lb.hidden = true; document.body.style.overflow = ""; };
$("#ciscoTracks").addEventListener("click", (e) => { const c = e.target.closest(".cert-card"); if (c) openLb(+c.dataset.i); });
$("#ciscoTracks").addEventListener("keydown", (e) => { const c = e.target.closest(".cert-card"); if (c && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); openLb(+c.dataset.i); } });
$("#lbClose").onclick = closeLb;
$("#lbPrev").onclick = () => openLb(lbIndex - 1);
$("#lbNext").onclick = () => openLb(lbIndex + 1);
lb.addEventListener("click", (e) => { if (e.target === lb || e.target.tagName === "FIGURE") closeLb(); });
document.addEventListener("keydown", (e) => {
  if (lb.hidden) return;
  if (e.key === "Escape") closeLb();
  if (e.key === "ArrowLeft") openLb(lbIndex - 1);
  if (e.key === "ArrowRight") openLb(lbIndex + 1);
});
let tx = null;
lb.addEventListener("touchstart", (e) => { tx = e.touches[0].clientX; }, { passive: true });
lb.addEventListener("touchend", (e) => {
  if (tx === null) return; const dx = e.changedTouches[0].clientX - tx; tx = null;
  if (Math.abs(dx) > 50) openLb(lbIndex + (dx < 0 ? 1 : -1));
});

// ================= activity =================
const events = [
  ...machines.map((m) => ({ date: m.date, title: m.name, what: "машина зламана", tag: "MACHINE", c: "var(--htb)", link: m.link })),
  ...challenges.map((m) => ({ date: m.date, title: m.name, what: "челендж пройдено", tag: "CHALLENGE", c: "var(--amber)", link: m.link })),
  ...ACADEMY.map((a) => ({ date: a.date, title: a.module, what: "модуль Academy", tag: "ACADEMY", c: "var(--cyan)", link: a.moduleLink })),
  ...CISCO.map((c) => ({ date: c.date, title: c.title, what: "сертифікат Cisco", tag: "CISCO", c: "var(--cisco)", link: "#cisco" })),
].sort(byDateDesc);

(function heatmap() {
  const perDay = {};
  events.forEach((e) => { perDay[e.date] = (perDay[e.date] || 0) + 1; });
  const toISO = (d) => d.toISOString().slice(0, 10);
  const end = new Date(Date.UTC(...(events[0].date.split("-").map((n, i) => i === 1 ? n - 1 : +n))));
  const today = new Date(); const endD = new Date(Date.UTC(today.getFullYear(), today.getMonth(), today.getDate()));
  const last = endD > end ? endD : end;
  const firstEv = events[events.length - 1].date.split("-").map(Number);
  const start = new Date(Date.UTC(firstEv[0], firstEv[1] - 1, firstEv[2]));
  start.setUTCDate(start.getUTCDate() - ((start.getUTCDay() + 6) % 7) - 7); // Monday, one week earlier
  let html = "", d = new Date(start), lastMonth = -1;
  while (d <= last) {
    const m = d.getUTCMonth();
    html += `<div class="mlabel">${m !== lastMonth ? MONTHS[m] : ""}</div>`; lastMonth = m;
    for (let k = 0; k < 7; k++) {
      const iso = toISO(d), n = perDay[iso] || 0;
      const lvl = n === 0 ? "" : n < 2 ? "l1" : n < 4 ? "l2" : n < 8 ? "l3" : "l4";
      const future = d > last;
      html += `<div class="cell ${lvl}" ${future ? 'style="visibility:hidden"' : ""} title="${fmt(iso)}: ${n} досягн."></div>`;
      d.setUTCDate(d.getUTCDate() + 1);
    }
  }
  $("#heat").innerHTML = html;
  const wrap = $(".heat-wrap"); wrap.scrollLeft = wrap.scrollWidth;
})();

(function feed() {
  const LIMIT = 8; let all = false;
  const render = () => {
    const list = all ? events : events.slice(0, LIMIT);
    $("#feed").innerHTML = list.map((e) => `
      <a class="feed-item" style="--c:${e.c}" href="${esc(e.link)}" ${e.link.startsWith("#") ? "" : 'target="_blank" rel="noopener"'}>
        <span class="d">${fmt(e.date)}</span><span class="k"></span>
        <span class="t">${esc(e.title)} <em>— ${e.what}</em></span><span class="tag">${e.tag}</span>
      </a>`).join("") +
      (events.length > LIMIT ? `<button class="btn feed-more" id="feedMore">${all ? "згорнути ↑" : `показати все (${events.length}) ↓`}</button>` : "");
    const b = $("#feedMore"); if (b) b.onclick = () => { all = !all; render(); };
  };
  render();
})();

// ================= interactions =================
function enhance(root) {
  $$(".reveal:not(.in)", root).forEach((el, i) => { el.style.transitionDelay = `${Math.min(i, 8) * 50}ms`; io.observe(el); });
  if (reduceMotion || matchMedia("(hover: none)").matches) return;
  $$(".card", root).forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const r = card.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
      card.style.setProperty("--x", x + "px"); card.style.setProperty("--y", y + "px");
      const rx = ((y / r.height) - .5) * -6, ry = ((x / r.width) - .5) * 6;
      card.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-4px)`;
      card.style.transitionDelay = "0ms";
    });
    card.addEventListener("mouseleave", () => { card.style.transform = ""; });
  });
}
enhance(document);

// nav state + progress + spotlight
const sections = $$("section[id]");
function onScroll() {
  const h = document.documentElement, p = h.scrollTop / (h.scrollHeight - h.clientHeight);
  $("#progress").style.width = (p * 100) + "%";
  $("#nav").classList.toggle("scrolled", h.scrollTop > 10);
  let cur = "";
  sections.forEach((s) => { if (s.getBoundingClientRect().top < 120) cur = s.id; });
  $$(".nav-links a").forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + cur));
}
addEventListener("scroll", onScroll, { passive: true }); onScroll();
addEventListener("pointermove", (e) => {
  document.body.style.setProperty("--mx", e.clientX + "px");
  document.body.style.setProperty("--my", e.clientY + "px");
}, { passive: true });

// starfield: twinkling stars with parallax + shooting stars
(function stars() {
  const cv = $("#stars"), ctx = cv.getContext("2d");
  const dpr = Math.min(devicePixelRatio || 1, 2);
  let w, h, list = [], shooting = [];
  const TINTS = ["#ffffff", "#cfe8ff", "#e4d9ff", "#a5f3fc"];
  function size() {
    w = innerWidth; h = innerHeight;
    cv.width = w * dpr; cv.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const n = Math.round((w * h) / 2600);
    list = Array.from({ length: n }, () => {
      const z = Math.random();               // depth: 0 far … 1 near
      return { x: Math.random() * w, y: Math.random() * h, z, r: .3 + z * 1.4,
        tw: Math.random() * Math.PI * 2, sp: .6 + Math.random() * 1.8, c: TINTS[(Math.random() * TINTS.length) | 0] };
    });
  }
  size(); addEventListener("resize", size);
  let mx = 0, my = 0;
  addEventListener("pointermove", (e) => { mx = e.clientX / w - .5; my = e.clientY / h - .5; }, { passive: true });
  function draw(t) {
    requestAnimationFrame(draw);
    if (document.hidden) return;
    ctx.clearRect(0, 0, w, h);
    const sc = scrollY;
    for (const s of list) {
      const px = reduceMotion ? 0 : mx * s.z * 18, py = reduceMotion ? 0 : my * s.z * 18;
      let y = (s.y - sc * s.z * .15 + py) % h; if (y < 0) y += h;
      const a = reduceMotion ? .8 : .45 + .55 * Math.abs(Math.sin(t / 1000 * s.sp + s.tw));
      ctx.globalAlpha = a * (.4 + s.z * .6);
      ctx.fillStyle = s.c;
      ctx.beginPath(); ctx.arc(s.x + px, y, s.r, 0, 7); ctx.fill();
      if (s.r > 1.45) { // little glow cross on brightest stars
        ctx.globalAlpha = a * .25; ctx.fillRect(s.x + px - s.r * 3, y - .4, s.r * 6, .8); ctx.fillRect(s.x + px - .4, y - s.r * 3, .8, s.r * 6);
      }
    }
    if (!reduceMotion && Math.random() < .006 && shooting.length < 2) {
      shooting.push({ x: Math.random() * w * .8 + w * .2, y: Math.random() * h * .4, vx: -(7 + Math.random() * 5), vy: 3 + Math.random() * 2, life: 1 });
    }
    shooting = shooting.filter((s) => s.life > 0);
    for (const s of shooting) {
      const g = ctx.createLinearGradient(s.x, s.y, s.x - s.vx * 12, s.y - s.vy * 12);
      g.addColorStop(0, `rgba(255,255,255,${s.life})`); g.addColorStop(1, "rgba(167,139,250,0)");
      ctx.globalAlpha = 1; ctx.strokeStyle = g; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(s.x, s.y); ctx.lineTo(s.x - s.vx * 12, s.y - s.vy * 12); ctx.stroke();
      s.x += s.vx; s.y += s.vy; s.life -= .018;
    }
    ctx.globalAlpha = 1;
  }
  requestAnimationFrame(draw);
})();

// rain of digits + English letters (transparent trails so stars stay visible)
(function rain() {
  if (reduceMotion) return;
  const cv = $("#matrix"), ctx = cv.getContext("2d");
  const chars = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ0101".split("");
  const fs = 16; let cols, drops, speeds, w, h;
  function size() {
    w = cv.width = innerWidth; h = cv.height = innerHeight;
    cols = Math.ceil(w / fs);
    drops = Array.from({ length: cols }, () => Math.random() * h / fs); // start already on screen
    speeds = Array.from({ length: cols }, () => .5 + Math.random() * .8);
  }
  size(); addEventListener("resize", size);
  let last = 0;
  (function draw(t) {
    requestAnimationFrame(draw);
    if (t - last < 50 || document.hidden) return; last = t;
    ctx.globalCompositeOperation = "destination-out";
    ctx.fillStyle = "rgba(0,0,0,.07)"; ctx.fillRect(0, 0, w, h);
    ctx.globalCompositeOperation = "source-over";
    ctx.font = `600 ${fs}px JetBrains Mono, monospace`;
    for (let i = 0; i < cols; i++) {
      if (i % 2) continue; // sparser columns = cleaner look
      const y = drops[i] * fs;
      const r = Math.random();
      ctx.fillStyle = r > .97 ? "#ffffff" : (i % 6 === 0 ? "#a78bfa" : i % 10 === 0 ? "#ff6ad5" : "#4cc9f0");
      ctx.fillText(chars[(Math.random() * chars.length) | 0], i * fs, y);
      if (y > h && Math.random() > .9) drops[i] = Math.random() * -8;
      drops[i] += speeds[i];
    }
  })(0);
})();
})();
