{
const A = window.A;
const KEY = 'ergol.v1';
const DAY = 864e5;

const pad = n => String(n).padStart(2, '0');
const dayKey = (d = new Date()) => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
const dayNum = k => { const [y, m, d] = k.split('-').map(Number); return Math.round(new Date(y, m - 1, d).getTime() / DAY); };

function fresh() {
  return {
    v: 1, created: Date.now(), upd: 0, onb: false,
    profile: { math: 0, phys: 0, placement: null, start: 0, diff: 1 },
    xp: 0, rank: 0,
    streak: { cur: 0, best: 0, last: null },
    hist: {}, srs: {}, errs: [],
    done: { lessons: {}, problems: {}, sims: {}, units: {}, parts: {}, lab: {} },
    lab: { code: {} },
    mental: { best: {} }, exams: [], badges: {},
    daily: { day: null, xp: 0, cards: 0, ex: 0, bonus: false },
    settings: { goal: 50, cards: 10, ex: 5, kbd: false, focus: true },
    cnt: { cards: 0, ok: 0, ko: 0, mods: {}, tutor: 0, fastest: 0 }
  };
}

function migrate(s) {
  const f = fresh();
  const out = { ...f, ...s };
  for (const k of ['profile', 'streak', 'done', 'mental', 'daily', 'settings', 'cnt']) out[k] = { ...f[k], ...(s[k] || {}) };
  out.done = { ...f.done, ...(s.done || {}) };
  out.lab = { ...f.lab, ...(s.lab || {}) };
  return out;
}

function loadLocal() {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) return migrate(JSON.parse(raw));
  } catch (e) {}
  return fresh();
}

A.st = loadLocal();
const subs = [];
A.on = fn => subs.push(fn);
const emit = w => subs.forEach(fn => { try { fn(w); } catch (e) { console.error(e); } });

let tLocal = null;
A.save = () => {
  A.st.upd = Date.now();
  clearTimeout(tLocal);
  tLocal = setTimeout(() => {
    tLocal = null;
    try { localStorage.setItem(KEY, JSON.stringify(A.st)); } catch (e) {}
    Remote.push();
  }, 250);
  emit('save');
};
A.flush = () => {
  if (!tLocal) return;
  clearTimeout(tLocal);
  tLocal = null;
  try { localStorage.setItem(KEY, JSON.stringify(A.st)); } catch (e) {}
};
addEventListener('pagehide', A.flush);
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') A.flush(); });

const Remote = {
  ref: null, ready: false, busy: false, again: false, status: 'local', timer: null,
  async init() {
    if (!window.claude || !window.claude.use) return;
    try {
      const [db, user] = await Promise.all([window.claude.use('db'), window.claude.use('user')]);
      if (!db || !user) return;
      const id = await user.id();
      if (!id) return;
      this.ref = db.doc('data/users/' + id + '/state');
      this.status = 'sync';
      emit('remote');
      const to = new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), 10000));
      const snap = await Promise.race([this.ref.get(), to]);
      if (snap.exists) {
        const r = snap.data();
        const remote = r && r.json ? JSON.parse(r.json) : null;
        if (remote && (remote.upd || 0) > (A.st.upd || 0)) {
          A.st = migrate(remote);
          try { localStorage.setItem(KEY, JSON.stringify(A.st)); } catch (e) {}
          this.ready = true;
          this.status = 'cloud';
          emit('reload');
          return;
        }
      }
      this.ready = true;
      this.status = 'cloud';
      emit('remote');
      if (A.st.upd) this.push();
    } catch (e) {
      this.status = 'local';
      emit('remote');
    }
  },
  push() {
    if (!this.ready || !this.ref) return;
    clearTimeout(this.timer);
    this.timer = setTimeout(() => this.write(), 3000);
  },
  async write() {
    if (this.busy) { this.again = true; return; }
    this.busy = true;
    try { await this.ref.set({ json: JSON.stringify(A.st), upd: A.st.upd }); this.status = 'cloud'; }
    catch (e) { this.status = 'erreur'; }
    this.busy = false;
    emit('remote');
    if (this.again) { this.again = false; this.write(); }
  }
};
A.Remote = Remote;

A.level = (xp = A.st.xp) => {
  const lvl = Math.floor(Math.sqrt(xp / 50)) + 1;
  const cur = 50 * (lvl - 1) ** 2, next = 50 * lvl ** 2;
  return { lvl, cur, next, pct: (xp - cur) / (next - cur) };
};
A.RANKS = ['Débutant', 'Intermédiaire', 'Avancé', 'Expert'];
A.RANK_LVL = [0, 4, 8, 13];

function touchDay() {
  const k = dayKey();
  const d = A.st.daily;
  if (d.day !== k) Object.assign(d, { day: k, xp: 0, cards: 0, ex: 0, bonus: false });
  if (!A.st.hist[k]) A.st.hist[k] = { xp: 0, ok: 0, ko: 0 };
  const s = A.st.streak;
  if (s.last !== k) {
    const gap = s.last ? dayNum(k) - dayNum(s.last) : null;
    s.cur = gap === 1 ? s.cur + 1 : 1;
    s.last = k;
    s.best = Math.max(s.best, s.cur);
  }
  return k;
}

A.award = (xp, mod, ok, kind) => {
  const k = touchDay();
  const before = A.level().lvl;
  const h = A.st.hist[k];
  if (ok === true) { h.ok++; A.st.cnt.ok++; }
  if (ok === false) { h.ko++; A.st.cnt.ko++; }
  if (mod) {
    const m = A.st.cnt.mods[mod] || (A.st.cnt.mods[mod] = { ok: 0, ko: 0 });
    if (ok === true) m.ok++;
    if (ok === false) m.ko++;
  }
  if (kind === 'card') { A.st.daily.cards++; A.st.cnt.cards++; }
  if (kind === 'ex' && ok === true) A.st.daily.ex++;
  xp = Math.round(xp || 0);
  A.st.xp += xp; h.xp += xp; A.st.daily.xp += xp;
  const d = A.st.daily, g = A.st.settings;
  if (!d.bonus && d.xp >= g.goal && d.cards >= g.cards && d.ex >= g.ex) {
    d.bonus = true; A.st.xp += 25; h.xp += 25;
    A.ui && A.ui.toast('Objectifs du jour atteints : +25 XP', 'ok');
  }
  const after = A.level().lvl;
  if (after > before) A.ui && A.ui.toast('Niveau ' + after + ' atteint', 'lvl');
  A.checkBadges();
  A.save();
  return xp;
};

A.checkBadges = () => {
  if (!A.BADGES) return;
  for (const b of A.BADGES) {
    if (A.st.badges[b.id]) continue;
    let ok = false;
    try { ok = b.test(A.st); } catch (e) {}
    if (ok) {
      A.st.badges[b.id] = Date.now();
      A.ui && A.ui.toast('Badge obtenu : ' + b.n, 'badge');
    }
  }
};

A.srs = id => A.st.srs[id] || (A.st.srs[id] = { e: 2.5, i: 0, n: 0, due: 0, ok: 0, ko: 0, l: 0, last: 0 });
A.grade = (id, q) => {
  const s = A.srs(id);
  const now = Date.now();
  if (q >= 3) {
    s.ok++;
    s.n++;
    s.i = s.n === 1 ? 1 : s.n === 2 ? 3 : Math.round(s.i * s.e);
    s.due = now + s.i * DAY;
  } else {
    s.ko++;
    if (s.n > 0) s.l++;
    s.n = 0;
    s.i = 0;
    s.due = now + 10 * 60 * 1000;
  }
  s.e = Math.max(1.3, s.e + 0.1 - (5 - q) * (0.08 + (5 - q) * 0.02));
  s.last = now;
  A.save();
};
A.seen = id => { const s = A.srs(id); if (!s.last) { s.last = Date.now(); s.due = Date.now(); A.save(); } };
A.mastery = id => {
  const s = A.st.srs[id];
  if (!s || !(s.ok + s.ko)) return 0;
  const acc = s.ok / (s.ok + s.ko);
  return Math.round(100 * (0.6 * Math.min(1, s.i / 21) + 0.4 * acc));
};
A.difficulty = id => {
  const s = A.st.srs[id];
  if (!s || !(s.ok + s.ko)) return -1;
  return (s.ko + s.l * 2) / (s.ok + s.ko + 1) + (2.5 - s.e);
};
A.dueList = () => {
  const now = Date.now();
  return Object.entries(A.st.srs).filter(([id, s]) => A.FX[id] && s.ok + s.ko > 0 && s.due <= now).map(([id]) => id);
};

A.logErr = e => {
  A.st.errs.unshift({ t: Date.now(), ...e });
  if (A.st.errs.length > 150) A.st.errs.length = 150;
  A.save();
};

A.streakNow = () => {
  const s = A.st.streak;
  return s.last && dayNum(dayKey()) - dayNum(s.last) <= 1 ? s.cur : 0;
};
A.today = () => {
  const d = A.st.daily;
  return d.day === dayKey() ? d : { day: dayKey(), xp: 0, cards: 0, ex: 0, bonus: false };
};
A.dayKey = dayKey;
A.dayNum = dayNum;
A.fresh = fresh;
A.migrate = migrate;
A.resetAll = () => {
  A.st = fresh();
  try { localStorage.setItem(KEY, JSON.stringify(A.st)); } catch (e) {}
  A.save();
  emit('reload');
};
A.importState = obj => {
  A.st = migrate(obj);
  A.save();
  emit('reload');
};
A.storageOk = (() => { try { localStorage.setItem(KEY + '.t', '1'); localStorage.removeItem(KEY + '.t'); return true; } catch (e) { return false; } })();
}
