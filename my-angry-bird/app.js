/* ================================================================
   For Aishu ♥  —  everything you may want to change is right here.
   ================================================================ */
const US = {
  him: "Rithu",
  her: "Aishwariya",
  nicknames: "Aishu baby, angry bird, madam, cutie pie, sweet potato, penguin",

  // ---- dates (your local time) ----
  confessed: "2025-10-10T12:00:00",
  firstDate: "2025-10-31T12:00:00",
  firstKiss: "2025-11-21T19:00:00",

  // ---- anniversary: 10 October ----
  annivMonth: 10, // 1-12
  annivDay: 10,

  signature: "your Rithu baby — your favorite admirer",
};

/* ---------------- helpers ---------------- */
const $ = (id) => document.getElementById(id);
const D = (s) => new Date(s);
const DAY = 86400000;
const fmtDate = (d) =>
  d.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });

/* ---------------- background hearts ---------------- */
(function bgHearts() {
  const wrap = $("bgHearts");
  const glyphs = ["♥", "♡", "♥", "❥"];
  for (let i = 0; i < 14; i++) {
    const s = document.createElement("span");
    s.className = "bg-heart";
    s.textContent = glyphs[i % glyphs.length];
    s.style.left = Math.random() * 96 + "%";
    s.style.top = Math.random() * 96 + "%";
    s.style.fontSize = 10 + Math.random() * 26 + "px";
    s.style.animationDuration = 6 + Math.random() * 7 + "s";
    s.style.animationDelay = -Math.random() * 8 + "s";
    s.style.opacity = 0.18 + Math.random() * 0.3;
    wrap.appendChild(s);
  }
})();

/* ---------------- toast + confetti ---------------- */
let toastTimer;
function toast(msg) {
  const t = $("toast");
  t.textContent = msg;
  t.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => (t.hidden = true), 2600);
}

function heartBurst(x, y, count = 14) {
  for (let i = 0; i < count; i++) {
    const h = document.createElement("span");
    h.className = "confetti";
    h.textContent = Math.random() < 0.5 ? "♥" : "💗";
    const ang = Math.random() * Math.PI * 2;
    const dist = 60 + Math.random() * 150;
    h.style.left = x + "px";
    h.style.top = y + "px";
    h.style.setProperty("--dx", Math.cos(ang) * dist + "px");
    h.style.setProperty("--dy", Math.sin(ang) * dist - 40 + "px");
    h.style.setProperty("--rot", Math.random() * 360 - 180 + "deg");
    h.style.fontSize = 12 + Math.random() * 16 + "px";
    document.body.appendChild(h);
    setTimeout(() => h.remove(), 1000);
  }
}

/* ---------------- modal ---------------- */
function openSecret(pill, title, text) {
  $("modalPill").textContent = pill;
  $("modalTitle").textContent = title;
  $("modalText").textContent = text;
  $("modal").hidden = false;
}
function closeSecret() {
  $("modal").hidden = true;
}
$("modalClose").addEventListener("click", closeSecret);
$("modal").addEventListener("click", (e) => {
  if (e.target === $("modal")) closeSecret();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeSecret();
});

/* ---------------- HERO HEART: tap 5 times = secret #1 ---------------- */
(function heroHeart() {
  const btn = $("heroHeart");
  const hint = $("heartHint");
  let taps = 0;
  let found = false;

  btn.addEventListener("click", (e) => {
    taps++;
    const r = btn.getBoundingClientRect();
    heartBurst(r.left + r.width / 2, r.top + r.height / 2, 6);
    btn.animate(
      [{ transform: "scale(1)" }, { transform: "scale(1.18)" }, { transform: "scale(1)" }],
      { duration: 260, easing: "ease-out" }
    );
    if (taps >= 3 && taps < 5) hint.textContent = "oooh, keep going…";
    if (taps >= 5) {
      taps = 0;
      found = true;
      hint.textContent = "you found a secret ♥ tap again to see it";
      openSecret(
        "secret no. 1 · you found it",
        "If I could keep one thing…",
        "“If I could keep one thing from this year, it would be you. Not the songs, not the days, not the memories. Just you.” — your Rithu baby ♥"
      );
    }
  });
})();

/* ---------------- live counters ---------------- */
const dates = {
  confessed: D(US.confessed),
  firstDate: D(US.firstDate),
  firstKiss: D(US.firstKiss),
};

function nextAnniversary(now) {
  let y = now.getFullYear();
  let d = new Date(y, US.annivMonth - 1, US.annivDay, 0, 0, 0);
  if (d.getTime() <= now.getTime()) {
    d = new Date(y + 1, US.annivMonth - 1, US.annivDay, 0, 0, 0);
  }
  return d;
}

function tick() {
  const now = new Date();

  const dTogether = Math.floor((now - dates.confessed) / DAY);
  const dDate = Math.floor((now - dates.firstDate) / DAY);
  const dKiss = Math.floor((now - dates.firstKiss) / DAY);
  const anniv = nextAnniversary(now);
  const dAnniv = Math.ceil((anniv - now) / DAY);

  $("daysTogether").textContent = Math.max(0, dTogether).toLocaleString("en-IN");
  $("daysDate").textContent = Math.max(0, dDate).toLocaleString("en-IN");
  $("daysKiss").textContent = Math.max(0, dKiss).toLocaleString("en-IN");
  $("daysAnniv").textContent = Math.max(0, dAnniv).toLocaleString("en-IN");

  // live "together" ticker
  const diff = Math.max(0, now - dates.confessed);
  const days = Math.floor(diff / DAY);
  const hrs = Math.floor((diff % DAY) / 3600000);
  const mins = Math.floor((diff % 3600000) / 60000);
  const secs = Math.floor((diff % 60000) / 1000);
  $("liveTogether").textContent = `${days} days · ${hrs} hrs · ${mins} min · ${secs} sec together`;

  // countdown
  let left = Math.max(0, anniv - now);
  const cdD = Math.floor(left / DAY);
  const cdH = Math.floor((left % DAY) / 3600000);
  const cdM = Math.floor((left % 3600000) / 60000);
  const cdS = Math.floor((left % 60000) / 1000);
  $("cdD").textContent = cdD;
  $("cdH").textContent = String(cdH).padStart(2, "0");
  $("cdM").textContent = String(cdM).padStart(2, "0");
  $("cdS").textContent = String(cdS).padStart(2, "0");

  const years = anniv.getFullYear() - dates.confessed.getFullYear();
  const ord = years === 1 ? "1st" : years === 2 ? "2nd" : years === 3 ? "3rd" : years + "th";
  $("annivLabel").textContent = fmtDate(anniv) + " · our " + ord + " anniversary";

  const isAnnivToday =
    now.getMonth() === US.annivMonth - 1 &&
    now.getDate() === US.annivDay;
  $("cdNote").textContent = isAnnivToday
    ? "Happy anniversary, my Aishu baby ♥ Today is all ours."
    : "counting every second until I get to spoil you again ♥";
}
tick();
setInterval(tick, 1000);

/* ---------------- envelope / letter ---------------- */
(function envelope() {
  const btn = $("envelope");
  const paper = $("letterPaper");
  const wrap = $("envelopeWrap");
  const hint = $("envHint");
  btn.addEventListener("click", () => {
    const isOpen = !paper.hidden;
    paper.hidden = isOpen;
    wrap.classList.toggle("open", !isOpen);
    btn.setAttribute("aria-expanded", String(!isOpen));
    hint.textContent = isOpen ? "tap to open" : "tap the envelope to close it";
    if (!isOpen) {
      const r = paper.getBoundingClientRect();
      setTimeout(() => paper.scrollIntoView({ behavior: "smooth", block: "nearest" }), 120);
      heartBurst(r.left + r.width / 2, r.top + 30, 8);
    }
  });
})();

/* ---------------- hug button ---------------- */
$("hugBtn").addEventListener("click", (e) => {
  const r = e.currentTarget.getBoundingClientRect();
  heartBurst(r.left + r.width / 2, r.top, 16);
  toast("hug received 🫂 i miss you even more now.");
});

/* ---------------- blush lines ---------------- */
const LINES = [
  "You are the cutest angry bird I have ever seen. Even when you are mad, I still want to hug you.",
  "Aishu. Your name is my favorite word. I say it in my head more than I should.",
  "My madam. My penguin. My sweet potato. My whole heart.",
  "I don’t remember what I used to think about before you. Now it’s just you, all the time.",
  "If being a little obsessed with you is wrong, then I don’t want to be right.",
  "Your smile is my favorite notification.",
  "I am not a poet. But I know one thing: you make my whole day soft.",
  "You giggle and my brain stops working. Every single time.",
  "I miss you even when your chat is open.",
  "When I say “I love you”, I mean it as a promise, not a sentence.",
  "My favorite admirer is you. Sorry — your favorite admirer is me.",
  "One day we will drive around at night, play these songs, and I will still be staring at you.",
  "You make ordinary days feel like a special occasion, cutie pie.",
  "If you were a song, you would be the one I replay forever.",
  "I fall for you again every time you say my name.",
  // cheeky ones — blush with double meaning, only you and me 😏
  "I said I want to press you against the wall… of my heart. Relax, madam. 😏",
  "You like long talks. I like long everything with you. 😏",
  "I want to lock this page till midnight… and you too. So no one can steal you. 😏",
  "Eye contact, then a little lower… I mean your smile. What did you think, cutie pie? 😏",
  "I am not saying I want to ruin you. I am saying I want to keep you. Mostly. 😏",
  "My new year wish: love you more, and make sure you need a nap after. 🌙😏",
  "You said “come over” and I checked the time. Twice. 😏",
  "You are the only reason I like being told what to do. Yes, madam. 😏",
];
(function blush() {
  const card = $("lineCard");
  const text = $("lineText");
  let i = 0;
  $("nextLine").addEventListener("click", (e) => {
    let n;
    do { n = Math.floor(Math.random() * LINES.length); } while (n === i && LINES.length > 1);
    i = n;
    text.textContent = LINES[i];
    card.classList.remove("swap");
    void card.offsetWidth;
    card.classList.add("swap");
    const r = e.currentTarget.getBoundingClientRect();
    heartBurst(r.left + r.width / 2, r.top, 5);
  });
})();

/* ================================================================
   MOON
   ================================================================ */
function moonInfo(date) {
  const synodic = 29.530588853;
  const refNewMoon = Date.UTC(2000, 0, 6, 18, 14);
  const daysSince = (date.getTime() - refNewMoon) / DAY;
  let age = daysSince % synodic;
  if (age < 0) age += synodic;
  const p = age / synodic; // 0 = new, 0.5 = full
  const illum = (1 - Math.cos(2 * Math.PI * p)) / 2;

  let name;
  if (p < 0.03 || p > 0.97) name = "New Moon";
  else if (p < 0.22) name = "Waxing Crescent";
  else if (p < 0.28) name = "First Quarter";
  else if (p < 0.47) name = "Waxing Gibbous";
  else if (p < 0.53) name = "Full Moon";
  else if (p < 0.72) name = "Waning Gibbous";
  else if (p < 0.78) name = "Last Quarter";
  else name = "Waning Crescent";

  return { p, illum, name };
}

function drawMoon(canvas, phaseP) {
  const size = 240;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = size * dpr;
  canvas.height = size * dpr;
  const ctx = canvas.getContext("2d");
  ctx.scale(dpr, dpr);

  const c = size / 2;
  const R = 100;

  // base moon
  const g = ctx.createRadialGradient(c - 22, c - 24, R * 0.08, c, c, R);
  g.addColorStop(0, "#fffdf3");
  g.addColorStop(0.55, "#f6e8c2");
  g.addColorStop(1, "#e2cda0");
  ctx.beginPath();
  ctx.arc(c, c, R, 0, Math.PI * 2);
  ctx.fillStyle = g;
  ctx.fill();

  // craters
  const craters = [
    [-0.30, -0.20, 0.11], [-0.06, -0.34, 0.06], [0.18, -0.08, 0.075],
    [-0.13, 0.13, 0.09], [0.17, 0.31, 0.065], [-0.36, 0.29, 0.05],
    [0.36, 0.17, 0.04], [-0.52, 0.02, 0.03], [0.05, 0.48, 0.035],
  ];
  ctx.save();
  ctx.beginPath();
  ctx.arc(c, c, R, 0, Math.PI * 2);
  ctx.clip();
  for (const [dx, dy, rr] of craters) {
    const cx = c + dx * R;
    const cy = c + dy * R;
    const cr = rr * R;
    const cg = ctx.createRadialGradient(cx - cr * 0.3, cy - cr * 0.3, cr * 0.1, cx, cy, cr);
    cg.addColorStop(0, "rgba(190, 165, 115, 0.55)");
    cg.addColorStop(0.7, "rgba(205, 183, 135, 0.30)");
    cg.addColorStop(1, "rgba(225, 205, 160, 0)");
    ctx.beginPath();
    ctx.arc(cx, cy, cr, 0, Math.PI * 2);
    ctx.fillStyle = cg;
    ctx.fill();
  }
  ctx.restore();

  // soft dark side (per pixel)
  const W = canvas.width, H = canvas.height;
  const img = ctx.getImageData(0, 0, W, H);
  const data = img.data;
  const cx = W / 2, cy = H / 2, Rpx = R * dpr;
  const cosT = Math.cos(2 * Math.PI * phaseP);
  const waxing = phaseP <= 0.5;
  const shadow = [72, 46, 58]; // warm dark plum

  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      const dx = (x + 0.5 - cx) / Rpx;
      const dy = (y + 0.5 - cy) / Rpx;
      if (dx * dx + dy * dy > 1) continue;
      const m = waxing ? dx : -dx;
      let f = (m - cosT) / 0.035 + 0.5; // soft terminator
      f = f < 0 ? 0 : f > 1 ? 1 : f;   // 1 = lit
      if (f >= 1) continue;
      const i = (y * W + x) * 4;
      const a = (1 - f) * 0.86;
      data[i]     = data[i]     * (1 - a) + shadow[0] * a;
      data[i + 1] = data[i + 1] * (1 - a) + shadow[1] * a;
      data[i + 2] = data[i + 2] * (1 - a) + shadow[2] * a;
    }
  }
  ctx.putImageData(img, 0, 0);

  // outline ring on top
  ctx.beginPath();
  ctx.arc(c, c, R - 1.2, 0, Math.PI * 2);
  ctx.lineWidth = 2.4;
  ctx.strokeStyle = "#9c1a50";
  ctx.stroke();
}

let moonTaps = 0;
(function moon() {
  const canvas = $("moonCanvas");
  const dateMoon = moonInfo(dates.firstDate);
  const kissMoon = moonInfo(dates.firstKiss);

  drawMoon(canvas, dateMoon.p);
  $("moonDate").textContent = `${fmtDate(dates.firstDate)}. Yes, I looked it up.`;
  $("moonPhase").textContent = "• " + dateMoon.name;
  $("moonKiss").textContent =
    `And on our first kiss night (${fmtDate(dates.firstKiss)}, 7 pm), the moon was a ${kissMoon.name.toLowerCase()} — like it was smiling at us.`;

  // secret #2: tap the moon 3 times
  canvas.addEventListener("click", (e) => {
    moonTaps++;
    const r = canvas.getBoundingClientRect();
    heartBurst(r.left + r.width / 2, r.top + r.height / 2, 5);
    if (moonTaps >= 3) {
      moonTaps = 0;
      heartBurst(r.left + r.width / 2, r.top + r.height / 2, 16);
      $("moonHint").textContent = "the moon told you its secret ♥";
      openSecret(
        "secret no. 2 · the moon remembers",
        "21 November 2025, around 7 pm",
        "The moon saw our first kiss that night. It was a quiet " +
          kissMoon.name.toLowerCase() +
          ", hanging there like it was keeping our little secret. I think it still is. — your Rithu baby ♥"
      );
    }
  });
})();

/* ================================================================
   SONGS
   ================================================================ */
const SONGS_A = [
  { title: "Harvey", artist: "Her’s" },
  { title: "Lover Girl", artist: "you’re my lover girl ♥" },
  { title: "Snowman", artist: "Sia" },
];

const SONGS_B = [
  { time: "00:01", title: "earrings", artist: "Malcolm Todd" },
  { time: "02:30", title: "see you again", artist: "Tyler, The Creator" },
  { time: "05:32", title: "sweet boy", artist: "Malcolm Todd" },
  { time: "08:31", title: "end of beginning", artist: "Djo" },
  { time: "11:11", title: "self aware", artist: "Temper City" },
];

function playOnYouTube(title, artist) {
  const q = encodeURIComponent(`${title} ${artist} song`);
  window.open(`https://www.youtube.com/results?search_query=${q}`, "_blank", "noopener");
}

(function songs() {
  const list = $("tracklist");
  SONGS_A.forEach((song, idx) => {
    const btn = document.createElement("button");
    btn.className = "track";
    btn.type = "button";
    btn.innerHTML = `
      <span class="track-num">${String(idx + 1).padStart(2, "0")}</span>
      <span class="vinyl" aria-hidden="true"></span>
      <span class="track-info">
        <span class="track-title">${song.title}</span>
        <span class="track-artist">${song.artist}</span>
      </span>
      <span class="play-btn" aria-hidden="true"></span>`;
    btn.setAttribute("aria-label", `Play ${song.title} on YouTube`);
    btn.addEventListener("click", () => {
      document.querySelectorAll(".track.playing").forEach((t) => t.classList.remove("playing"));
      btn.classList.add("playing");
      setTimeout(() => btn.classList.remove("playing"), 5000);
      playOnYouTube(song.title, song.artist.replace("you’re my lover girl ♥", ""));
    });
    list.appendChild(btn);
  });

  const mini = $("miniList");
  SONGS_B.forEach((song) => {
    const btn = document.createElement("button");
    btn.className = "mini-track";
    btn.type = "button";
    btn.innerHTML = `
      <span class="mini-time">${song.time}</span>
      <span class="mini-name"><b>${song.title}</b> — ${song.artist}</span>
      <span class="mini-go">play ▸</span>`;
    btn.setAttribute("aria-label", `Play ${song.title} by ${song.artist} on YouTube`);
    btn.addEventListener("click", () => playOnYouTube(song.title, song.artist));
    mini.appendChild(btn);
  });
})();

/* ================================================================
   COMPATIBILITY CALCULATOR
   ================================================================ */
(function compat() {
  const herEl = $("nameHer");
  const youEl = $("nameYou");
  const result = $("compatResult");
  const scoreEl = $("compatScore");
  const barEl = $("compatBar");
  const msgEl = $("compatMsg");

  function hash(str) {
    let h = 0;
    for (let i = 0; i < str.length; i++) {
      h = (h * 31 + str.charCodeAt(i)) >>> 0;
    }
    return h;
  }

  function calculate() {
    const her = (herEl.value || "Aishwariya").trim();
    const you = (youEl.value || "Rithu").trim();
    if (!you) {
      msgEl.textContent = "hey, enter your name first ♥";
      result.hidden = false;
      scoreEl.textContent = "…";
      barEl.style.width = "0%";
      return;
    }

    const pair = [her.toLowerCase(), you.toLowerCase()].sort().join("+");
    const isUs =
      pair === ["aishwariya", "rithu"].sort().join("+") ||
      pair === ["aishu", "rithu"].sort().join("+");

    // always a very high score — the calculator likes them together, okay?
    const score = isUs ? 99.9 : 96 + (hash(pair) % 39) / 10;

    result.hidden = false;
    scoreEl.textContent = "…";
    barEl.style.width = "0%";

    setTimeout(() => {
      scoreEl.textContent = score.toFixed(1) + "%";
      barEl.style.width = score + "%";
    }, 80);

    if (score >= 99.9) {
      msgEl.textContent =
        "99.9%? Honestly, this calculator is biased. It knows you are my Aishu. Real answer: 100%, always. ♥";
    } else if (score >= 99) {
      msgEl.textContent =
        `${score.toFixed(1)}% — soulmates. I already knew that, but it is nice to see it in numbers. ♥`;
    } else {
      msgEl.textContent =
        `${score.toFixed(1)}%? The calculator clearly forgot that you are my angry bird. Real answer: 100%. ♥`;
    }
  }

  $("calcBtn").addEventListener("click", calculate);
  [herEl, youEl].forEach((el) =>
    el.addEventListener("keydown", (e) => {
      if (e.key === "Enter") calculate();
    })
  );
})();

/* ---------------- FOOTER HEART: secret #3 ---------------- */
(function footHeart() {
  const btn = $("footHeart");
  btn.addEventListener("click", (e) => {
    btn.classList.add("found");
    const r = btn.getBoundingClientRect();
    heartBurst(r.left + r.width / 2, r.top + 10, 18);
    openSecret(
      "secret no. 3 · one last thing",
      "I still get butterflies",
      "I still get butterflies when your name pops up on my phone. Every single time. Even now, while writing this. — your Rithu baby, your favorite admirer ♥"
    );
  });
})();

/* ---------------- console love note ---------------- */
console.log(
  "%cFor my Aishu baby ♥ — if you are reading this, I love you even more. — Rithu",
  "font-size:16px; color:#c2265d; font-weight:bold; padding:6px;"
);
