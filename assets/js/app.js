/* ═══════════ ОЗВУЧКА ═══════════ */
const TTS = (() => {
  const synth = window.speechSynthesis;
  let voice = null, warned = false;
  function pick() {
    if (!synth) return;
    const vs = synth.getVoices().filter(v => /^de/i.test(v.lang));
    if (!vs.length) return;
    voice = vs.find(v => /Anna|Petra|Markus|Yannick|Helena|Google/i.test(v.name))
         || vs.find(v => v.localService) || vs[0];
  }
  if (synth) { pick(); synth.onvoiceschanged = pick; }
  function speak(text, btn, onend) {
    if (!synth) { toast('Браузер не поддерживает озвучку'); onend && onend(); return; }
    synth.cancel();
    if (!voice) pick();
    if (!voice && !warned) { warned = true; toast('Немецкий голос не найден в системе'); }
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'de-DE'; u.rate = 0.88;
    if (voice) u.voice = voice;
    if (btn) { document.querySelectorAll('.spk.on').forEach(b => b.classList.remove('on')); btn.classList.add('on'); }
    u.onend = u.onerror = () => { btn && btn.classList.remove('on'); onend && onend(); };
    synth.speak(u);
  }
  return { speak, stop: () => synth && synth.cancel() };
})();

const SPK = '<svg viewBox="0 0 24 24"><use href="#spk"/></svg>';
const say = it => (it.art ? `${it.art} ${it.w}` : it.w);

let toastT;
function toast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg; el.classList.add('show');
  clearTimeout(toastT); toastT = setTimeout(() => el.classList.remove('show'), 3000);
}

/* ═══════════ ВЕЧЕРНИЙ СВЕТ ═══════════ */
const root = document.documentElement;
const lampTxt = document.getElementById('lampTxt');
function applyTheme(t) {
  if (t === 'evening') root.dataset.theme = 'evening'; else delete root.dataset.theme;
  lampTxt.textContent = t === 'evening' ? 'день' : 'вечер';
  document.querySelector('meta[name=theme-color]').content = t === 'evening' ? '#241B16' : '#C4623D';
}
applyTheme(localStorage.getItem('zh-theme') || 'day');
document.getElementById('lamp').onclick = () => {
  const next = root.dataset.theme === 'evening' ? 'day' : 'evening';
  localStorage.setItem('zh-theme', next);
  applyTheme(next);
};

/* ═══════════ МАРШРУТ ═══════════ */
const ROUTE = [
  ['Комната', 'Семь мест, две формы вопроса. Wo? — Dativ, Wohin? — Akkusativ. Кошка показывает разницу нагляднее любой таблицы.'],
  ['Девять предлогов', 'in, an, auf, unter, über, vor, hinter, neben, zwischen — только они переключают падеж. Плюс слияния im, ins, am, ans.'],
  ['Пары глаголов', 'stehen — stellen, liegen — legen, hängen — hängen, sitzen — setzen. Левый всегда Dativ, правый всегда Akkusativ.'],
  ['Четыре ловушки', 'zu Hause и nach Hause, немецкий счёт этажей, оборот es gibt и глагол lüften, которого в русском просто нет.'],
  ['Лексика и речь', '114 слов и фраз по восьми темам, диалог просмотра квартиры на десять реплик и тренажёр на десять вопросов.']
];
document.getElementById('route').innerHTML = ROUTE.map(([t, d], i) => `
  <div class="rstep rv" style="--i:${i}"><div class="rstep__n">${i + 1}</div><div><b>${t}</b><p>${d}</p></div></div>`).join('');

/* ═══════════ КОМНАТА ═══════════ */
const R = {
  mode: 'wo', i: 0,
  cat: document.getElementById('cat'),
  de: document.getElementById('rDe'), ru: document.getElementById('rRu'),
  cs: document.getElementById('rCase'), spots: document.getElementById('spots'),
  spk: document.getElementById('rSpk')
};

R.spots.innerHTML = SPOTS.map((s, i) =>
  `<button data-i="${i}" class="${i ? '' : 'on'}">${s.prep} · ${s.dat.split(' ').pop()}</button>`).join('');

function sentence() {
  const s = SPOTS[R.i], wo = R.mode === 'wo';
  const phrase = wo ? s.dat : s.akk;
  const verb = wo ? s.woV : s.whV;
  const de = `Die Katze ${verb} ${phrase}.`;
  R.de.innerHTML = `Die Katze ${verb} <u>${phrase}</u>.`;
  R.ru.textContent = wo ? s.ruWo : s.ruWh;
  R.cs.textContent = wo ? 'Dativ · Wo?' : 'Akkusativ · Wohin?';
  R.cs.classList.toggle('akk', !wo);
  R.spk.dataset.say = de;
  return de;
}

function moveCat(hop) {
  const s = SPOTS[R.i];
  R.cat.style.transform = `translate(${s.x}px, ${s.y}px) scale(${s.s})`;
  if (hop) { R.cat.classList.remove('hop'); void R.cat.offsetWidth; R.cat.classList.add('hop'); }
}

R.spots.onclick = e => {
  const b = e.target.closest('button'); if (!b) return;
  R.i = +b.dataset.i;
  [...R.spots.children].forEach((x, k) => x.classList.toggle('on', k === R.i));
  moveCat(R.mode === 'wohin');
  const de = sentence();
  TTS.speak(de, R.spk);
};

document.querySelectorAll('.mode').forEach(b => b.onclick = () => {
  R.mode = b.dataset.mode;
  document.querySelectorAll('.mode').forEach(x => x.classList.toggle('on', x === b));
  sentence();
  if (R.mode === 'wohin') moveCat(true);
});

R.spk.onclick = () => TTS.speak(R.spk.dataset.say, R.spk);
moveCat(false); sentence();

/* ═══════════ ПРЕДЛОГИ ═══════════ */
/* мини-схемы: серый предмет = ориентир, оранжевая точка = объект */
const bx = (x, y, w, h, f = 'var(--woodL)') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2.5" fill="${f}"/>`;
const dt = (cx, cy) => `<circle cx="${cx}" cy="${cy}" r="4.4" fill="var(--terra)"/>`;
const sv = inner => `<svg viewBox="0 0 40 40">${inner}</svg>`;
const PIC = {
  'in':       sv(`<rect x="8" y="13" width="24" height="19" rx="3" fill="none" stroke="var(--woodL)" stroke-width="3.4"/>${dt(20, 23)}`),
  'an':       sv(`${bx(7, 5, 5, 30)}${dt(17.5, 20)}`),
  'auf':      sv(`${bx(8, 22, 24, 11)}${dt(20, 16)}`),
  'unter':    sv(`${bx(8, 12, 24, 11)}${dt(20, 30)}`),
  'über':     sv(`${bx(8, 23, 24, 11)}${dt(20, 10)}`),
  'vor':      sv(`${bx(11, 9, 22, 17, 'var(--woodD)')}${dt(13, 30)}`),
  'hinter':   sv(`${dt(27, 12)}${bx(8, 16, 24, 17)}`),
  'neben':    sv(`${bx(5, 13, 17, 19)}${dt(31, 23)}`),
  'zwischen': sv(`${bx(3, 13, 11, 19)}${bx(26, 13, 11, 19)}${dt(20, 23)}`)
};
document.getElementById('preps').innerHTML = PREPS.map((p, i) => `
  <div class="prep rv" style="--i:${i}" data-say="${p.de}">
    <div class="prep__ic">${PIC[p.de] || p.ic}</div><div><b>${p.de}</b><span>${p.ru}</span></div>
  </div>`).join('');

document.getElementById('merges').innerHTML = MERGES.map((m, i) => `
  <div class="merge rv" style="--i:${i}" data-say="${m.ex}">
    <span class="merge__f">${m.full}</span><span class="merge__a">→</span>
    <span class="merge__s">${m.short}</span>
    <span class="merge__c ${m.case === 'Akkusativ' ? 'akk' : ''}">${m.case}</span>
    <span class="merge__e"><b>${m.ex}</b><small>${m.ru}</small></span>
  </div>`).join('');

/* ═══════════ ПАРЫ ГЛАГОЛОВ ═══════════ */
document.getElementById('pairs').innerHTML = PAIRS.map((p, i) => `
  <div class="pair rv" style="--i:${i}">
    <div class="pair__top">
      <div class="pair__ic">${p.ic}</div>
      <div>
        <div class="pair__vs"><em>${p.wo}</em><s>/</s><strong>${p.wh}</strong></div>
        <div class="pair__ru">${p.ru}</div>
      </div>
    </div>
    <div class="pair__row">
      <div class="pair__side" data-say="${p.exWo}">
        <span class="tag">Wo? · Dativ</span><p>${p.exWo}</p><small>${p.ruWo}</small>
        <button class="spk" aria-label="Произнести">${SPK}</button>
      </div>
      <div class="pair__side pair__side--akk" data-say="${p.exWh}">
        <span class="tag">Wohin? · Akkusativ</span><p>${p.exWh}</p><small>${p.ruWh}</small>
        <button class="spk" aria-label="Произнести">${SPK}</button>
      </div>
    </div>
  </div>`).join('');

/* ═══════════ ОБЩАЯ ОЗВУЧКА ═══════════ */
document.addEventListener('click', e => {
  if (e.target.closest('.grid') || e.target.closest('.chat') || e.target.closest('#spots') || e.target.closest('#rSpk')) return;
  const host = e.target.closest('[data-say]'); if (!host) return;
  const btn = e.target.closest('.spk') || host.querySelector('.spk') || (host.classList.contains('spk') ? host : null);
  TTS.speak(host.dataset.say, btn);
});

/* ═══════════ СЛОВАРЬ ═══════════ */
const grid = document.getElementById('grid');
const catsEl = document.getElementById('cats');
const countEl = document.getElementById('count');
const emptyEl = document.getElementById('empty');
let F = { cat: 'all', art: 'all', q: '' };

catsEl.innerHTML = CATEGORIES.map((c, i) =>
  `<button data-cat="${c.id}" class="${i ? '' : 'on'}"><span>${c.ic}</span>${c.label}</button>`).join('');
catsEl.onclick = e => {
  const b = e.target.closest('button'); if (!b) return;
  F.cat = b.dataset.cat;
  [...catsEl.children].forEach(x => x.classList.toggle('on', x === b));
  render();
};
document.getElementById('arts').onclick = e => {
  const b = e.target.closest('button'); if (!b) return;
  F.art = b.dataset.art;
  [...b.parentElement.children].forEach(x => x.classList.toggle('on', x === b));
  render();
};
let sT;
document.getElementById('search').oninput = e => {
  clearTimeout(sT); sT = setTimeout(() => { F.q = e.target.value.trim().toLowerCase(); render(); }, 150);
};
const plural = n => {
  const a = n % 10, b = n % 100;
  if (a === 1 && b !== 11) return 'слово';
  if (a >= 2 && a <= 4 && (b < 10 || b >= 20)) return 'слова';
  return 'слов';
};
function render() {
  const list = VOCAB.filter(v => {
    if (F.cat !== 'all' && v.cat !== F.cat) return false;
    if (F.art !== 'all' && v.art !== F.art) return false;
    if (F.q) {
      const hay = `${v.w} ${v.ru} ${v.art || ''} ${v.pl} ${v.ex.join(' ')}`.toLowerCase();
      if (!hay.includes(F.q)) return false;
    }
    return true;
  });
  countEl.textContent = `${list.length} ${plural(list.length)}`;
  emptyEl.hidden = list.length > 0;
  grid.innerHTML = list.map((v, i) => {
    const wide = v.cat === 'phrase' || v.w.length > 15;
    return `
    <div class="card ${wide ? 'card--wide' : ''}" data-art="${v.art || 'none'}" style="--i:${Math.min(i, 40)}" data-i="${VOCAB.indexOf(v)}">
      <div class="card__in">
        <div class="face">
          <div class="card__ic">${v.ic}</div>
          ${v.art ? `<div class="card__art">${v.art}</div>` : ''}
          <div class="card__w">${v.w}</div>
          <div class="card__ru">${v.ru}</div>
          ${v.pl ? `<div class="card__pl">${v.pl}</div>` : ''}
          <button class="spk" aria-label="Произнести ${v.w}">${SPK}</button>
        </div>
        <div class="face face--b">
          <div class="card__ex">${v.ex[0]}<small>${v.ex[1]}</small></div>
          <div class="card__back">нажмите, чтобы вернуть</div>
          <button class="spk" aria-label="Произнести пример">${SPK}</button>
        </div>
      </div>
    </div>`;
  }).join('');
}
grid.onclick = e => {
  const card = e.target.closest('.card'); if (!card) return;
  const it = VOCAB[+card.dataset.i];
  const s = e.target.closest('.spk');
  if (s) { e.stopPropagation(); TTS.speak(card.classList.contains('flip') ? it.ex[0] : say(it), s); return; }
  card.classList.toggle('flip');
};
render();

/* ═══════════ ДИАЛОГ ═══════════ */
const chat = document.getElementById('chat');
chat.innerHTML = DIALOG.map(([who, name, de, ru], i) => `
  <div class="msg msg--${who}" style="--i:${i}" data-n="${i}">
    <div class="msg__who">${name}</div><div class="msg__de">${de}</div><div class="msg__ru">${ru}</div>
    <button class="spk" aria-label="Произнести">${SPK}</button>
  </div>`).join('');
chat.onclick = e => {
  const m = e.target.closest('.msg'); if (!m) return;
  TTS.speak(DIALOG[+m.dataset.n][2], m.querySelector('.spk'));
};
document.getElementById('playAll').onclick = function () {
  const btn = this;
  if (btn.dataset.on) {
    TTS.stop(); btn.dataset.on = ''; btn.textContent = '▶ Проиграть целиком';
    chat.querySelectorAll('.live').forEach(x => x.classList.remove('live')); return;
  }
  btn.dataset.on = '1'; btn.textContent = '■ Остановить';
  let i = 0;
  const next = () => {
    chat.querySelectorAll('.live').forEach(x => x.classList.remove('live'));
    if (!btn.dataset.on || i >= DIALOG.length) { btn.dataset.on = ''; btn.textContent = '▶ Проиграть целиком'; return; }
    const m = chat.children[i];
    m.classList.add('live');
    m.scrollIntoView({ behavior: 'smooth', block: 'center' });
    TTS.speak(DIALOG[i][2], null, () => { i++; setTimeout(next, 320); });
  };
  next();
};

/* ═══════════ ТЕСТ ═══════════ */
let qi = 0, score = 0, lock = false;
const Q = {
  q: document.getElementById('qQ'), o: document.getElementById('qOpts'), n: document.getElementById('qNum'),
  f: document.getElementById('qFill'), h: document.getElementById('qHint'),
  box: document.getElementById('quiz'), res: document.getElementById('result')
};
function drawQ() {
  const it = QUIZ[qi]; lock = false;
  Q.n.textContent = `${qi + 1} / ${QUIZ.length}`;
  Q.f.style.width = (qi / QUIZ.length * 100) + '%';
  Q.q.textContent = it.q;
  Q.h.classList.remove('show'); Q.h.textContent = it.hint;
  Q.o.innerHTML = it.opts.map((o, i) => `<button data-i="${i}">${o}</button>`).join('');
}
Q.o.onclick = e => {
  const b = e.target.closest('button'); if (!b || lock) return;
  lock = true;
  const it = QUIZ[qi], ok = +b.dataset.i === it.a;
  if (ok) { score++; b.classList.add('ok'); } else { b.classList.add('no'); Q.o.children[it.a].classList.add('ok'); }
  if (it.q.includes('___')) TTS.speak(it.q.replace('___', it.opts[it.a]));
  Q.h.classList.add('show');
  setTimeout(() => { qi++; qi < QUIZ.length ? drawQ() : finish(); }, ok ? 1200 : 2300);
};
function finish() {
  Q.f.style.width = '100%'; Q.box.hidden = true; Q.res.hidden = false;
  document.getElementById('qScore').textContent = score;
  document.getElementById('qText').textContent =
    score === QUIZ.length ? 'Безупречно. Wo и Wohin вы больше не перепутаете.' :
    score >= 8 ? 'Хороший результат. Логику падежей вы поняли — осталась автоматизация.' :
    score >= 5 ? 'Основа есть. Вернитесь в комнату и прогоните все семь мест в обоих режимах.' :
    'Пока рано. Начните заново с блока «Комната»: там разница видна глазами, а не правилом.';
}
document.getElementById('qAgain').onclick = () => { qi = 0; score = 0; Q.res.hidden = true; Q.box.hidden = false; drawQ(); };
drawQ();

/* ═══════════ REVEAL / СЧЁТЧИКИ / ПРОГРЕСС ═══════════ */
const io = new IntersectionObserver(es => es.forEach(en => {
  if (!en.isIntersecting) return;
  en.target.classList.add('in'); io.unobserve(en.target);
}), { threshold: .12, rootMargin: '0px 0px -40px 0px' });
document.querySelectorAll('.rv, .st, .lead, .note, .room, .quiz, .trap, .mug')
  .forEach(el => { el.classList.add('rv'); io.observe(el); });

const cio = new IntersectionObserver(es => es.forEach(en => {
  if (!en.isIntersecting) return;
  const el = en.target, to = +el.dataset.count;
  let n = 0; const step = Math.max(1, Math.round(to / 26));
  const t = setInterval(() => { n += step; if (n >= to) { n = to; clearInterval(t); } el.textContent = n; }, 26);
  cio.unobserve(el);
}), { threshold: .6 });
document.querySelectorAll('[data-count]').forEach(el => cio.observe(el));

const bar = document.getElementById('progress');
const links = [...document.querySelectorAll('.nav a')];
const secs = links.map(a => document.querySelector(a.getAttribute('href')));
let ticking = false;
addEventListener('scroll', () => {
  if (ticking) return; ticking = true;
  requestAnimationFrame(() => {
    const y = scrollY, h = document.documentElement.scrollHeight - innerHeight;
    bar.style.width = (h > 0 ? y / h * 100 : 0) + '%';
    let act = -1;
    secs.forEach((s, i) => { if (s && s.getBoundingClientRect().top < innerHeight * .4) act = i; });
    links.forEach((a, i) => a.classList.toggle('on', i === act));
    ticking = false;
  });
}, { passive: true });
