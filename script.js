/* ================= EDIT ME ================= */
const CONFIG = {
  name: "Dhabu",
  from: "Harsh",                // who is sending this
  dob: "2001-12-22",            // age is worked out from this (turning 25 on 22 Dec 2026)
  age: 0,
  reasons: [                    // one per balloon
    "You make me want to be a better person",
    "You're the first person I want to tell everything to",
    "Your laugh is my favourite sound",
    "The world is kinder with you in it",
    "Home isn't a place anymore. It's wherever you are"
  ],
  // Put photos in /photos and list them here. Missing files show a cute placeholder.
  photos: [
    { src: "photos/1.jpg", caption: "Where it all began" },
    { src: "photos/2.jpg", caption: "That one trip" },
    { src: "photos/3.jpg", caption: "Us being us" },
    { src: "photos/4.jpg", caption: "Pure chaos" },
    { src: "photos/5.jpg", caption: "My favourite day" },
    { src: "photos/6.jpg", caption: "Little moments" },
    { src: "photos/7.jpg", caption: "Always smiling" },
    { src: "photos/8.jpg", caption: "Many more to come" }
  ],
  letter:
`From the day you came into my life, everything quietly became better. You are my calm, my laughter, and the safest place my heart has ever known.

Thank you for loving me as I am, for staying through the hard days, and for making even the simplest moments feel like magic.

On your birthday, my wish is simple: that you feel every bit of the love you give so freely. You deserve all the happiness in the world, and I promise to spend my life trying to give you a little of it.

I love you, today and always.`,
  signoff: "Forever yours,\n",   // sender name is appended automatically
  endMessage: "Thank you for being you. I love you. Here's to another year of us. 💛",
  music: ""                     // e.g. "music/song.mp3" (optional)
};
/* =========================================== */

// age she is turning at her next/current birthday
(() => {
  const [y, m, d] = CONFIG.dob.split('-').map(Number), now = new Date();
  let age = now.getFullYear() - y;
  if (new Date(now.getFullYear(), m - 1, d + 1) <= now) age++;   // birthday already passed this year
  CONFIG.age = age;
})();

const $ = (s, r = document) => r.querySelector(s);
const sleep = ms => new Promise(r => setTimeout(r, ms));
const rand = (a, b) => a + Math.random() * (b - a);

document.querySelectorAll('[data-bind]').forEach(el => el.textContent = CONFIG[el.dataset.bind]);

/* ---------- stars ---------- */
(() => {
  const box = $('#stars');
  for (let i = 0; i < 60; i++) {
    const s = document.createElement('i');
    s.style.cssText = `left:${rand(0, 100)}%;top:${rand(0, 100)}%;animation-delay:${rand(0, 3)}s;transform:scale(${rand(.5, 1.2)})`;
    box.appendChild(s);
  }
})();

/* ---------- scene engine ---------- */
let current = 'intro', canAdvance = false, busy = false;
const wipe = document.getElementById('wipe');
async function go(id) {
  if (busy || !document.getElementById('s-' + id)) return;
  busy = true; canAdvance = false;
  wipe.style.visibility = 'visible';
  await wipe.animate(
    [{ clipPath: 'circle(0% at 50% 55%)' }, { clipPath: 'circle(150% at 50% 55%)' }],
    { duration: 520, easing: 'cubic-bezier(.6,0,.3,1)', fill: 'forwards' }).finished;
  document.querySelector('.scene.active')?.classList.remove('active');
  $('#s-' + id).classList.add('active');
  current = id;
  document.body.classList.toggle('theme-dusk', id !== 'intro');
  scenes[id]?.();
  await wipe.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 520, delay: 120, fill: 'forwards' }).finished;
  wipe.style.visibility = 'hidden'; wipe.getAnimations().forEach(x => x.cancel());
  busy = false;
}
document.addEventListener('click', e => {
  if (!canAdvance) return;
  if (e.target.closest('button,.balloon,.envelope')) return;
  const next = $('#s-' + current).dataset.next;
  if (next) go(next.replace(/^s-/, ''));
});

/* ---------- confetti ---------- */
function confetti(x, y, n = 26) {
  const colors = ['#ffc83d', '#ff5d8f', '#6ee7b7', '#60a5fa', '#ff9f4a', '#fff'];
  for (let i = 0; i < n; i++) {
    const c = document.createElement('div');
    c.className = 'confetti';
    c.style.cssText = `left:${x}px;top:${y}px;background:${colors[i % colors.length]}`;
    document.body.appendChild(c);
    const a = rand(0, Math.PI * 2), d = rand(50, 150);
    c.animate([
      { transform: 'translate(0,0) rotate(0)', opacity: 1 },
      { transform: `translate(${Math.cos(a) * d}px,${Math.sin(a) * d + 90}px) rotate(${rand(200, 700)}deg)`, opacity: 0 }
    ], { duration: rand(800, 1400), easing: 'cubic-bezier(.2,.7,.4,1)' }).onfinish = () => c.remove();
  }
}

/* ---------- 1. intro ---------- */
function buildTree() {
  const box = $('#treeHearts');
  const emojis = ['💖', '💗', '🧡', '💛', '🩷', '❤️'];
  const N = 110;
  for (let i = 0; i < N; i++) {
    // random point inside a heart curve
    let x, y;
    do { x = rand(-1.2, 1.2); y = rand(-1.2, 1.2); }
    while (Math.pow(x * x + y * y - 1, 3) - x * x * y * y * y > 0);
    const s = document.createElement('span');
    s.textContent = emojis[i % emojis.length];
    s.style.left = (50 + x * 33) + '%';
    s.style.top = (30 - y * 28) + '%';
    s.style.animationDelay = (1.2 + i * 0.022) + 's';
    box.appendChild(s);
  }
}
function fallingHearts() {
  const sc = $('#s-intro');
  const t = setInterval(() => {
    if (current !== 'intro') return clearInterval(t);
    const h = document.createElement('span');
    h.className = 'falling';
    h.textContent = ['💗', '💖', '🌸'][Math.floor(rand(0, 3))];
    h.style.cssText = `left:${rand(5, 95)}%;top:${rand(25, 50)}%;font-size:${rand(.7, 1.1)}rem;--dx:${rand(-60, 60)}px;animation-duration:${rand(5, 9)}s`;
    sc.appendChild(h);
    setTimeout(() => h.remove(), 9000);
  }, 700);
}
async function intro() {
  const sc = $('#s-intro');
  await sleep(1400);
  const wish = $('#bigWish');
  wish.innerHTML = '<span>Happy</span><span style="animation-delay:.4s">Birthday</span><span style="animation-delay:.8s">' + CONFIG.name + '!</span>';
  sc.classList.add('reveal'); wish.classList.add('show');
  $('#introHeart').style.opacity = 0;
  await sleep(2600);
  sc.classList.add('done');
  buildTree();
  $('#treeWrap').classList.add('grow');
  fallingHearts();
  await sleep(2800);
  $('.intro-bottom').classList.add('show');
  sc.classList.add('ready');
  canAdvance = true;
}

/* ---------- 2. cake ---------- */
let blown = false, micStop = null;
function blowOut() {
  if (blown || !$('#flame').classList.contains('lit')) return;
  blown = true; micStop && micStop();
  const flame = $('#flame'); flame.classList.remove('lit'); flame.classList.add('out');
  const r = $('#cake').getBoundingClientRect();
  confetti(r.left + r.width / 2, r.top + r.height * .2, 50);
  setTimeout(() => confetti(r.left + r.width * .2, r.top + r.height * .3, 30), 200);
  setTimeout(() => confetti(r.left + r.width * .8, r.top + r.height * .3, 30), 350);
  $('#cakeCaption').innerHTML = 'Your wish is on its way ✨<small>I hope it comes true 💛</small>';
  const hint = $('#cakeHint'); hint.textContent = 'tap anywhere to continue';
  setTimeout(() => { if (current === 'cake') canAdvance = true; }, 1600);
}
async function listenForBlow() {
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const an = ctx.createAnalyser(); an.fftSize = 512;
    ctx.createMediaStreamSource(stream).connect(an);
    const buf = new Uint8Array(an.fftSize); let loud = 0, alive = true;
    micStop = () => { alive = false; stream.getTracks().forEach(t => t.stop()); ctx.close(); micStop = null; };
    (function tick() {
      if (!alive) return;
      an.getByteTimeDomainData(buf);
      let s = 0; for (const v of buf) s += ((v - 128) / 128) ** 2;
      loud = Math.sqrt(s / buf.length) > .22 ? loud + 1 : 0;
      if (loud > 12) return blowOut();
      requestAnimationFrame(tick);
    })();
  } catch (e) { /* mic unavailable: tapping still works */ }
}
$('#cake').addEventListener('click', blowOut);
async function cake() {
  const cap = $('#cakeCaption'), flame = $('#flame'), hint = $('#cakeHint');
  const cakeEl = $('#cake');
  blown = false; micStop && micStop();
  cakeEl.querySelectorAll(':scope>div').forEach(d => { d.style.animation = 'none'; void d.offsetWidth; d.style.animation = ''; });
  flame.className = 'flame'; hint.classList.remove('show');
  cap.innerHTML = 'Baking something sweet…';
  await sleep(2200);
  if (current !== 'cake') return;
  flame.classList.add('lit');
  await sleep(900);
  cap.innerHTML = `Happy Birthday, ${CONFIG.name}!<small>Make a wish 🕯️</small>`;
  await sleep(1800);
  if (current !== 'cake' || blown) return;
  hint.textContent = 'tap the candle to blow it out 🌬️ (or really blow!)';
  hint.classList.add('show');
  listenForBlow();
}

/* ---------- 3. balloons ---------- */
function balloons() {
  const field = $('#balloonField'), list = $('#reasons');
  const n = CONFIG.reasons.length;
  field.className = 'balloon-field'; field.innerHTML = ''; list.innerHTML = '';
  $('#moreReasons').classList.remove('show'); $('#balloonsNext').hidden = true;
  $('#balloonSub').textContent = `${n} balloons. Each one holds a reason you're loved. Pop them all 🎈`;
  const colors = ['#ffb6c8', '#7aa7ff', '#ffd23f', '#2fd6c1', '#ff8a4c', '#c084fc', '#ff5d8f'];
  const fw = Math.min(innerWidth - 32, 420);
  let left = n;
  CONFIG.reasons.forEach((text, i) => {
    const b = document.createElement('div');
    b.className = 'balloon';
    const cols = Math.min(n, 3), row = Math.floor(i / cols), col = i % cols;
    const slotW = fw / cols;
    b.style.cssText = `--c:${colors[i % colors.length]};--d:${rand(0, 1.5)}s;left:${col * slotW + rand(0, slotW * .2)}px;top:${row * 15 + (col % 2) * 7}dvh`;
    b.addEventListener('pointerdown', e => {
      e.preventDefault();
      if (b.classList.contains('popping')) return;
      b.classList.add('popping');
      confetti(e.clientX, e.clientY);
      setTimeout(() => b.remove(), 150);
      const li = document.createElement('li');
      li.innerHTML = `<small>Reason no. ${i + 1} ✨</small><p>${text}</p>`;
      list.appendChild(li);
      field.classList.add('compact');
      if (--left === 0) {
        setTimeout(() => {
          field.classList.add('gone');
          $('#moreReasons').classList.add('show');
          const btn = $('#balloonsNext'); btn.hidden = false;
        }, 500);
      }
    });
    field.appendChild(b);
  });
}
$('#balloonsNext').onclick = () => go('memories');

/* ---------- 4. memories ---------- */
let slide = 0;
function buildGallery() {
  const track = $('#track'), dots = $('#dots');
  track.innerHTML = ''; dots.innerHTML = '';
  CONFIG.photos.forEach((p, i) => {
    const s = document.createElement('div');
    s.className = 'slide';
    s.innerHTML = `<div class="polaroid" style="--r:${(i % 2 ? 1 : -1) * rand(1, 3)}deg"><div class="ph"><img alt="${p.caption}" src="${p.src}"></div><div class="cap">${p.caption}</div></div>`;
    s.querySelector('img').onerror = e => e.target.replaceWith(document.createTextNode(['📸', '💕', '🌸', '✨', '🎈', '🌈'][i % 6]));
    track.appendChild(s);
    dots.appendChild(document.createElement('b'));
  });
  show(0);
}
function heartBurst(x, y) {
  for (let i = 0; i < 9; i++) {
    const h = document.createElement('span');
    h.textContent = ['❤️','💖','💗','🩷'][i % 4];
    h.style.cssText = 'position:fixed;left:'+x+'px;top:'+y+'px;pointer-events:none;z-index:20;font-size:'+rand(14,26)+'px';
    document.body.appendChild(h);
    h.animate([{ transform: 'translate(-50%,-50%) scale(.4)', opacity: 1 }, { transform: 'translate(calc(-50% + '+rand(-70,70)+'px),'+rand(-150,-70)+'px) scale(1.2)', opacity: 0 }], { duration: rand(900,1500), easing: 'ease-out' }).onfinish = () => h.remove();
  }
}
function show(i) {
  const n = CONFIG.photos.length;
  slide = Math.max(0, Math.min(n - 1, i));
  $('#track').style.transform = `translateX(${-slide * 100}%)`;
  [...$('#dots').children].forEach((d, k) => d.classList.toggle('on', k === slide));
  [...$('#track').children].forEach((s, k) => s.classList.toggle('on', k === slide));
}
(() => {
  const g = $('#gallery'); let x0 = null;
  g.addEventListener('pointerdown', e => x0 = e.clientX);
  g.addEventListener('pointerup', e => {
    if (x0 === null) return;
    const dx = e.clientX - x0; x0 = null;
    if (Math.abs(dx) > 40) show(slide + (dx < 0 ? 1 : -1));
    else { heartBurst(e.clientX, e.clientY); if (e.target.closest('.polaroid')) return; show(slide + 1 >= CONFIG.photos.length ? 0 : slide + 1); }
  });
  g.addEventListener('pointercancel', () => x0 = null);
})();
let autoT;
function memories() {
  buildGallery();
  clearInterval(autoT);
  autoT = setInterval(() => {
    if (current !== 'memories') return clearInterval(autoT);
    show(slide + 1 >= CONFIG.photos.length ? 0 : slide + 1);
  }, 3500);
}
$('#memNext').onclick = () => go('letter');

/* ---------- 5. letter ---------- */
let typing = null;
function letter() {
  $('#envelope').className = 'envelope';
  $('#envHint').hidden = false; $('#letter').hidden = true;
  $('#paper').classList.remove('done'); $('#letterNext').hidden = true;
  document.querySelectorAll('#s-letter > .title, #s-letter > .subtitle').forEach(e => e.hidden = false);
}
async function openEnvelope() {
  const env = $('#envelope');
  if (env.classList.contains('open')) return;
  env.classList.add('open');
  $('#envHint').hidden = true;
  confetti(innerWidth / 2, innerHeight / 2.2, 30);
  await sleep(1300);
  env.classList.add('gone');
  document.querySelectorAll('#s-letter > .title, #s-letter > .subtitle').forEach(e => e.hidden = true);
  $('#letter').hidden = false;
  typeLetter();
}
$('#envelope').addEventListener('click', openEnvelope);
$('#envelope').addEventListener('keydown', e => (e.key === 'Enter' || e.key === ' ') && openEnvelope());

function typeLetter() {
  const body = $('#letterBody'), sign = $('#letterSign'), paper = $('#paper');
  const full = CONFIG.letter;
  const finish = () => {
    clearInterval(typing);
    body.textContent = full;
    sign.textContent = CONFIG.signoff + CONFIG.from;
    paper.classList.add('done');
    $('#letterNext').hidden = false;
  };
  body.textContent = ''; sign.textContent = '';
  let i = 0;
  typing = setInterval(() => {
    body.textContent = full.slice(0, ++i);
    if (paper.scrollHeight > paper.clientHeight) paper.scrollTop = paper.scrollHeight;
    if (i >= full.length) finish();
  }, 38);
  $('#skipType').onclick = finish;
}
$('#letterNext').onclick = () => go('wish');

/* ---------- 5b. wish lantern ---------- */
function wish() {
  $('#wishBox').hidden = false; $('#wishNext').hidden = true; $('#wishText').value = '';
  $('#wishDone').hidden = true;
}
$('#wishSend').onclick = () => {
  const t = $('#wishText').value.trim();
  if (!t) { $('#wishText').animate([{ translate: '-6px' }, { translate: '6px' }, { translate: '0' }], { duration: 250 }); return; }
  try { localStorage.setItem('dhabu-wish', t); } catch (e) {}
  $('#wishBox').hidden = true;
  const l = document.createElement('div');
  l.className = 'lantern';
  l.innerHTML = '<div class="lamp">🏮</div><p></p>';
  l.querySelector('p').textContent = t;
  document.body.appendChild(l);
  l.animate([
    { transform: 'translate(-50%,0) scale(1)', opacity: 0 },
    { transform: 'translate(-50%,-10dvh) scale(1.1)', opacity: 1, offset: .15 },
    { transform: 'translate(calc(-50% + 30px),-85dvh) scale(.35)', opacity: 0 }
  ], { duration: 7500, easing: 'ease-in' }).onfinish = () => l.remove();
  for (let k = 0; k < 6; k++) setTimeout(() => confetti(innerWidth / 2, innerHeight * .6, 8), k * 500);
  setTimeout(() => { $('#wishDone').hidden = false; }, 1200);
  setTimeout(() => { $('#wishNext').hidden = false; }, 3500);
};
$('#wishNext').onclick = () => go('end');

/* ---------- 6. finale ---------- */
function end() {
  $('#endMsg').textContent = CONFIG.endMessage;
  let k = 0;
  const t = setInterval(() => {
    if (current !== 'end' || ++k > 14) return clearInterval(t);
    confetti(rand(40, innerWidth - 40), rand(60, innerHeight / 2), 22);
  }, 450);
}
$('#replay').onclick = () => location.reload();

const scenes = { cake, balloons, memories, letter, wish, end };

/* ---------- music (optional) ---------- */
if (CONFIG.music) {
  const a = new Audio(CONFIG.music); a.loop = true;
  const btn = $('#musicBtn'); btn.hidden = false;
  btn.onclick = () => a.paused ? (a.play(), btn.classList.remove('off')) : (a.pause(), btn.classList.add('off'));
  document.addEventListener('click', () => a.paused && !btn.classList.contains('off') && a.play().catch(() => {}), { once: true });
}

intro();
