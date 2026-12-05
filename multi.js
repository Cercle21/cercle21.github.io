/* Blackjack multiplayer — shared table for up to 5 players.
   - Network: Firebase Realtime Database (config in firebase-config.js), or a local fake network
     (add ?fakedb to the URL) that links several tabs of the same browser, for testing.
   - The host's app runs the dealer: it owns the shoe and writes the whole table state to rooms/CODE/state.
     Other players only send their decisions to rooms/CODE/act/UID. If the host leaves, another player takes over:
     the state in the database is always complete, so the game simply continues. */
(() => {
const BJ = window.BJ;
const $ = (s, r = document) => r.querySelector(s);
const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const store = { get(k, d) { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} } };
const wait = ms => new Promise(r => setTimeout(r, ms));

/* ================= network ================= */
async function netFirebase(cfg) {
  const F = await import('./vendor/firebase-bj.min.js');
  const app = F.initializeApp(cfg), auth = F.getAuth(app), db = F.getDatabase(app);
  const user = await new Promise((res, rej) => { const off = F.onAuthStateChanged(auth, u => { if (u) { off(); res(u); } }); F.signInAnonymously(auth).catch(rej); });
  let offset = 0; F.onValue(F.ref(db, '.info/serverTimeOffset'), s => { offset = s.val() || 0; });
  const R = p => F.ref(db, p);
  return { uid: user.uid, now: () => Date.now() + offset,
    on: (p, cb) => F.onValue(R(p), s => cb(s.val())),
    set: (p, v) => F.set(R(p), v), update: (p, v) => F.update(R(p), v), remove: p => F.remove(R(p)),
    get: async p => (await F.get(R(p))).val(),
    txn: (p, fn) => F.runTransaction(R(p), fn),
    onDisc: (p, v) => F.onDisconnect(R(p)).set(v),
    connected: cb => F.onValue(R('.info/connected'), s => cb(!!s.val())) };
}
/* local test network: same API, data in localStorage, changes broadcast between tabs; mimics Firebase (no empty arrays/objects) */
function netFake() {
  /* one localStorage key per written path ("fk:" + path), so writers in different tabs never overwrite each other */
  let uid = sessionStorage.getItem('fk-uid'); if (!uid) { uid = 'u' + Math.random().toString(36).slice(2, 10); sessionStorage.setItem('fk-uid', uid); }
  const bc = new BroadcastChannel('fakedb'), L = [], disc = [];
  const clean = v => { if (v == null) return null; if (Array.isArray(v)) { const a = v.map(clean); return a.length ? a : null; } if (typeof v === 'object') { const o = {}; for (const k in v) { const c = clean(v[k]); if (c != null) o[k] = c; } return Object.keys(o).length ? o : null; } return v; };
  const norm = p => p.split('/').filter(Boolean).join('/');
  const keys = () => { const a = []; for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (k.startsWith('fk:')) a.push(k.slice(3)); } return a; };
  function getAt(p) {
    p = norm(p); let root;
    for (const k of keys().sort((a, b) => a.length - b.length)) {
      let v; try { v = JSON.parse(localStorage.getItem('fk:' + k)); } catch (e) { continue; }
      if (k === p) root = v;
      else if (p.startsWith(k + '/')) { let o = v; for (const s of p.slice(k.length + 1).split('/')) { if (o == null || typeof o !== 'object') { o = null; break; } o = o[s]; } if (o !== undefined) root = o; }
      else if (k.startsWith(p + '/')) { if (root == null || typeof root !== 'object') root = {}; const segs = k.slice(p.length + 1).split('/'); let o = root; for (let i = 0; i < segs.length - 1; i++) { if (o[segs[i]] == null || typeof o[segs[i]] !== 'object') o[segs[i]] = {}; o = o[segs[i]]; } o[segs[segs.length - 1]] = v; }
    }
    return clean(root === undefined ? null : root);
  }
  function setAt(p, v) {
    p = norm(p);
    for (const k of keys()) if (k.startsWith(p + '/')) localStorage.removeItem('fk:' + k);
    /* a value stored higher up that contains this path: split it so the new value wins */
    for (const k of keys()) if (p.startsWith(k + '/')) { const big = JSON.parse(localStorage.getItem('fk:' + k)); localStorage.removeItem('fk:' + k); if (big && typeof big === 'object') for (const c in big) localStorage.setItem('fk:' + k + '/' + c, JSON.stringify(big[c])); return setAt(p, v); }
    v = clean(v); if (v == null) localStorage.removeItem('fk:' + p); else localStorage.setItem('fk:' + p, JSON.stringify(v));
  }
  const notify = () => { for (const l of L) { const v = JSON.stringify(getAt(l.p)); if (v !== l.last) { l.last = v; l.cb(JSON.parse(v)); } } };
  bc.onmessage = notify; addEventListener('storage', notify);
  const done = () => { bc.postMessage(1); setTimeout(notify, 0); };
  addEventListener('pagehide', () => { disc.forEach(([p, v]) => setAt(p, v)); done(); });
  return { uid, now: () => Date.now(),
    on: (p, cb) => { const l = { p, cb, last: undefined }; L.push(l); setTimeout(notify, 0); return () => { const i = L.indexOf(l); if (i >= 0) L.splice(i, 1); }; },
    set: async (p, v) => { setAt(p, v); done(); }, update: async (p, o) => { for (const k in o) setAt(p + '/' + k, o[k]); done(); }, remove: async p => { setAt(p, null); done(); },
    get: async p => getAt(p),
    txn: async (p, fn) => { const r = fn(getAt(p)); if (r !== undefined) { setAt(p, r); done(); } return { committed: r !== undefined }; },
    onDisc: async (p, v) => { disc.push([p, v]); }, connected: cb => setTimeout(() => cb(true), 0) };
}
let net = null;
async function getNet() {
  if (net) return net;
  const fake = /[?&]fakedb/.test(location.search);
  if (fake) return (net = netFake());
  if (!('FB_CONFIG' in window)) await new Promise(res => { const s = document.createElement('script'); s.src = 'firebase-config.js'; s.onload = s.onerror = res; document.head.appendChild(s); });
  if (!window.FB_CONFIG) throw new Error('setup');
  return (net = await netFirebase(window.FB_CONFIG));
}

/* ================= table engine (runs on the host only) ================= */
const RANKS = 'A23456789TJQK', SUITS = 'SHDC', DECKS = 6, MIN = 5, MAX = 500, TURN = 30000, BETWAIT = 20000, INSWAIT = 15000;
const val = c => { const r = c[0]; return r === 'A' ? 11 : 'TJQK'.includes(r) ? 10 : +r; };
function hvC(cs) { let t = 0, a = 0; for (const c of cs) { t += val(c); if (c[0] === 'A') a++; } while (t > 21 && a) { t -= 10; a--; } return { t, soft: a > 0 }; }
const isBJ = h => !h.split && h.c.length === 2 && hvC(h.c).t === 21;
function rint(n) { const a = new Uint32Array(1); crypto.getRandomValues(a); return a[0] % n; }
function norm(S) {
  S.dealer = S.dealer || []; S.seats = S.seats || {}; S.q = S.q || []; S.order = S.order || []; S.an = S.an || {}; S.shoe = S.shoe || '';
  for (const u in S.seats) { const p = S.seats[u]; p.u = u; p.hands = (p.hands || []).map(h => Object.assign(h, { c: h.c || [] })); p.bet = p.bet || 0; p.ins = p.ins || 0; }
  return S;
}
function Engine(code, getPlayers, isHost) {
  let S = null, lastJ = '', timer = null, acts = {}, offSince = {};
  const P = `rooms/${code}`;
  const ev = (t, s, k, u) => { S.ev = { n: ((S.ev && S.ev.n) || 0) + 1, t, s: s || null, k: k || null, u: u || null }; };
  function newShoe() {
    const a = []; for (let d = 0; d < DECKS; d++) for (const s of SUITS) for (const r of RANKS) a.push(r + s);
    for (let i = a.length - 1; i > 0; i--) { const j = rint(i + 1); [a[i], a[j]] = [a[j], a[i]]; }
    S.shoe = a.join(''); S.cutAt = Math.floor(a.length * (.22 + Math.random() * .06)); S.needShuffle = false; S.shoeId = (S.shoeId || 0) + 1;
  }
  function draw() { if (!S.shoe.length) newShoe(); const c = S.shoe.slice(-2); S.shoe = S.shoe.slice(0, -2); S.nid = (S.nid || 0) + 1; return c + '.' + S.nid; }
  const cutDue = () => !S.needShuffle && S.shoe.length / 2 <= S.cutAt;
  const seats = () => Object.values(S.seats).sort((a, b) => a.seat - b.seat);
  function syncSeats(now) {
    const pl = getPlayers() || {};
    for (const u in pl) { const q = pl[u]; if (!q || !q.on || S.seats[u]) continue;
      const used = new Set(seats().map(p => p.seat)); let seat = 0; while (used.has(seat)) seat++; if (seat > 4) continue;
      S.seats[u] = { u, name: String(q.name || 'Player').slice(0, 16), seat, bank: 1000, bet: 0, ready: false, hands: [], ins: 0 };
      if (S.phase !== 'lobby') ev(S.seats[u].name + ' joins the table', null, null, u); }
    for (const p of seats()) { const q = pl[p.u], on = !!(q && q.on); p.off = !on; if (q && q.name) p.name = String(q.name).slice(0, 16);
      if (on) delete offSince[p.u]; else { offSince[p.u] = offSince[p.u] || now;
        if (now - offSince[p.u] > 45000 && (S.phase === 'bet' || S.phase === 'lobby') && !p.ready) { ev(p.name + ' left the table'); delete S.seats[p.u]; } } }
  }
  function apply(u, a, v, now) {
    const p = S.seats[u]; if (!p) return;
    if (a === 'start' && S.phase === 'lobby') { S.phase = 'bet'; S.dl = null; ev('Place your bets', null); return; }
    if (a === 'eu' && (S.phase === 'lobby' || S.phase === 'bet') && !seats().some(x => x.ready)) { S.eu = !!v; return; }
    if (S.phase === 'bet') {
      if (a === 'bet') { const amt = Math.floor(+v || 0); if (amt >= MIN && amt <= MAX && amt <= p.bank) { p.bet = amt; p.ready = true; } }
      else if (a === 'unready') { p.ready = false; p.bet = 0; }
      else if (a === 'reload' && p.bank < MIN) p.bank = 1000;
      return;
    }
    if (a === 'ins' && S.phase === 'ins' && p.ins === -1) { const h = p.hands[0]; if (v && h && p.bank >= h.bet / 2) { p.ins = h.bet / 2; p.bank -= p.ins; } else p.ins = 0; return; }
    if (S.phase === 'play' && S.turn && S.turn.u === u && !S.pend) play(p, a, now);
  }
  function processActs(now) {
    for (const u in acts) { const x = acts[u]; if (!x || !(x.n > (S.an[u] || 0))) continue; S.an[u] = x.n; apply(u, x.a, x.v, now); }
  }
  function startDeal(now) {
    S.order = seats().filter(p => p.ready && p.bet >= MIN && !p.off).map(p => p.u);
    for (const p of seats()) { if (S.order.includes(p.u)) { p.bank -= p.bet; p.last = p.bet; p.hands = [{ c: [], bet: p.bet }]; } else { p.hands = []; p.ready = false; p.bet = 0; } p.ins = 0; p.net = null; }
    S.dealer = []; S.hole = false; S.peekT = null; S.turn = null; S.pend = false; S.dl = null;
    S.q = [...S.order.map(u => 'p:' + u), 'd', ...S.order.map(u => 'p:' + u), ...(S.eu ? [] : ['d'])];
    S.phase = 'deal'; S.nextAt = now + 350;
  }
  function dealNext(now) {
    if (cutDue()) { S.needShuffle = true; ev('Cut card!', 'Last hand before the shuffle', 'cut'); S.nextAt = now + 2100; return; }
    const t = S.q.shift(), c = draw();
    if (t === 'd') { S.dealer.push(c); if (S.dealer.length === 2 && !S.eu) S.hole = true; }
    else { const p = S.seats[t.slice(2)]; if (p && p.hands[0]) p.hands[0].c.push(c); }
    S.nextAt = now + 380;
  }
  function postDeal(now) {
    const up = S.dealer[0];
    if (up && up[0] === 'A') { let any = false; for (const u of S.order) { const p = S.seats[u]; if (!p) continue; if (p.bank >= p.hands[0].bet / 2) { p.ins = -1; any = true; } else p.ins = 0; }
      if (any) { S.phase = 'ins'; S.dl = now + INSWAIT; ev('Insurance?', 'The dealer shows an Ace'); return; } }
    peekOrPlay(now);
  }
  function peekOrPlay(now) {
    const up = S.dealer[0];
    if (!S.eu && up && (up[0] === 'A' || val(up) === 10)) { S.phase = 'peek'; S.peekT = now; S.nextAt = now + 1400; S.dl = null; ev('Dealer checks the hole card…'); return; }
    startPlay(now);
  }
  function afterPeek(now) {
    if (hvC(S.dealer).t === 21) { S.hole = false; return settle(now); }
    let lost = false; for (const u of S.order) { const p = S.seats[u]; if (p && p.ins > 0) { p.ins = 0; lost = true; } }
    if (lost) ev('No blackjack', 'Insurance lost'); startPlay(now);
  }
  function startPlay(now) {
    S.phase = 'play'; for (const u of S.order) { const p = S.seats[u]; if (p && p.hands[0] && isBJ(p.hands[0])) p.hands[0].done = true; }
    S.turn = null; advance(now);
  }
  function advance(now) {
    let i = S.turn ? S.order.indexOf(S.turn.u) : 0, h = S.turn ? S.turn.h : 0;
    for (; i < S.order.length; i++, h = 0) { const u = S.order[i], p = S.seats[u]; if (!p) continue;
      for (; h < p.hands.length; h++) { const hd = p.hands[h]; if (hd.done) continue;
        S.turn = { u, h }; S.dl = now + TURN; S.pend = hd.c.length < 2; if (S.pend) S.nextAt = now + 450; return; } }
    S.turn = null; S.pend = false; S.phase = 'dealer'; S.nextAt = now + 500; S.dl = null;
  }
  function play(p, a, now) {
    const h = p.hands[S.turn.h]; if (!h) return; const two = h.c.length === 2, t = hvC(h.c).t;
    const o = { hit: !h.sa, stand: true, double: two && p.bank >= h.bet && !h.sa && (!S.eu || (t >= 9 && t <= 11)),
      split: two && p.hands.length < 4 && p.bank >= h.bet && !h.sa && val(h.c[0]) === val(h.c[1]), surr: !S.eu && two && p.hands.length === 1 && !h.split };
    if (!o[a]) return;
    if (a === 'hit') { h.c.push(draw()); const nt = hvC(h.c).t; if (nt > 21) { h.res = 'bust'; h.done = true; ev(p.name + ' busts', null, null, p.u); } else if (nt === 21) h.done = true; }
    else if (a === 'stand') h.done = true;
    else if (a === 'double') { p.bank -= h.bet; h.bet *= 2; h.dbl = true; h.c.push(draw()); if (hvC(h.c).t > 21) h.res = 'bust'; h.done = true; ev(p.name + ' doubles', null, null, p.u); }
    else if (a === 'split') { p.bank -= h.bet; const c2 = h.c.pop(), aces = h.c[0][0] === 'A'; h.split = true; h.sa = aces;
      p.hands.splice(S.turn.h + 1, 0, { c: [c2], bet: h.bet, split: true, sa: aces }); h.c.push(draw()); if (aces || hvC(h.c).t === 21) h.done = true; ev(p.name + ' splits', null, null, p.u); }
    else if (a === 'surr') { h.res = 'sur'; h.done = true; ev(p.name + ' surrenders', null, null, p.u); }
    if (h.done) advance(now); else S.dl = now + TURN;
  }
  function dealerStep(now) {
    if (S.eu && S.dealer.length < 2) { S.dealer.push(draw()); S.nextAt = now + 750; return; }
    if (S.hole) { S.hole = false; S.nextAt = now + 800; return; }
    const d = hvC(S.dealer), dbj = S.dealer.length === 2 && d.t === 21;
    const live = S.order.some(u => S.seats[u] && S.seats[u].hands.some(h => h.res !== 'bust' && h.res !== 'sur' && !isBJ(h)));
    if (!dbj && live && d.t < 17) { S.dealer.push(draw()); S.nextAt = now + 650; return; }
    settle(now);
  }
  function settle(now) {
    const d = hvC(S.dealer).t, dbj = S.dealer.length === 2 && d === 21;
    for (const u of S.order) { const p = S.seats[u]; if (!p) continue; let ret = 0, st = 0;
      for (const h of p.hands) { let r = h.res;
        if (r !== 'bust' && r !== 'sur') { const pt = hvC(h.c).t, pbj = isBJ(h); r = pbj && !dbj ? 'bj' : dbj && !pbj ? 'lose' : pbj && dbj ? 'push' : d > 21 || pt > d ? 'win' : pt === d ? 'push' : 'lose'; }
        h.res = r; h.back = r === 'bj' ? h.bet * 2.5 : r === 'win' ? h.bet * 2 : r === 'push' ? h.bet : r === 'sur' ? h.bet / 2 : 0; h.done = true; ret += h.back; st += h.bet; }
      if (p.ins > 0) { if (dbj) ret += p.ins * 3; st += p.ins; p.ins = 0; }
      p.bank += ret; p.net = ret - st; }
    S.phase = 'done'; S.turn = null; S.hole = false; S.pend = false; S.nextAt = now + 6500; S.dl = null;
  }
  function newRound(now) {
    S.round = (S.round || 0) + 1; S.dealer = []; S.hole = false; S.peekT = null; S.order = []; S.turn = null; S.q = [];
    for (const p of seats()) { p.hands = []; p.ready = false; p.bet = 0; p.ins = 0; p.net = null; }
    if (S.needShuffle) newShoe();
    S.phase = 'bet'; S.dl = null;
  }
  function tick() {
    if (!S || !isHost()) return; const now = net.now();
    syncSeats(now); processActs(now);
    switch (S.phase) {
      case 'bet': { const act = seats().filter(p => !p.off), rd = act.filter(p => p.ready && p.bet >= MIN);
        if (rd.length) { if (!S.dl) S.dl = now + BETWAIT; if (rd.length === act.length || now >= S.dl) startDeal(now); } else S.dl = null; break; }
      case 'deal': if (now >= S.nextAt) { if (S.q.length) dealNext(now); else postDeal(now); } break;
      case 'ins': { const left = S.order.filter(u => S.seats[u] && S.seats[u].ins === -1 && !S.seats[u].off); if (!left.length || now >= S.dl) { for (const u of S.order) if (S.seats[u] && S.seats[u].ins === -1) S.seats[u].ins = 0; peekOrPlay(now); } break; }
      case 'peek': if (now >= S.nextAt) afterPeek(now); break;
      case 'play': { const p = S.turn && S.seats[S.turn.u], h = p && p.hands[S.turn.h];
        if (!p || !h) { advance(now); break; }
        if (S.pend) { if (now >= S.nextAt) { h.c.push(draw()); S.pend = false; S.dl = now + TURN; if (h.sa || hvC(h.c).t === 21) { h.done = true; advance(now); } } break; }
        if (p.off) S.dl = Math.min(S.dl, (offSince[p.u] || now) + 6000);
        if (now >= S.dl) { h.done = true; ev(p.name + ' stands (time out)'); advance(now); } break; }
      case 'dealer': if (now >= S.nextAt) dealerStep(now); break;
      case 'done': if (now >= S.nextAt) newRound(now); break;
    }
    const j = JSON.stringify(S); if (j !== lastJ) { lastJ = j; net.set(P + '/state', JSON.parse(j)); }
  }
  return {
    load(st) { S = norm(JSON.parse(JSON.stringify(st))); lastJ = JSON.stringify(S); },
    setActs(a) { acts = a || {}; },
    run() { if (!timer) timer = setInterval(tick, 220); },
    stop() { clearInterval(timer); timer = null; },
    get S() { return S; }
  };
}
function initialState(eu) { return { v: 1, phase: 'lobby', round: 0, eu: !!eu, shoe: '', shoeId: 0, nid: 0, dealer: [], seats: {}, an: {} }; }

/* ================= client ================= */
let room = null; // { code, meta, players, S, eng, unsub:[] }
const CODECH = 'ABCDEFGHJKLMNPQRSTUVWXYZ';
const inviteURL = code => location.origin + location.pathname + '?room=' + code + (/[?&]fakedb/.test(location.search) ? '&fakedb' : '');
async function createRoom(name, eu, pub) {
  let code; for (let k = 0; k < 8; k++) { code = Array.from({ length: 4 }, () => CODECH[rint(CODECH.length)]).join(''); if (!(await net.get(`rooms/${code}/meta`))) break; }
  const S = initialState(eu);
  { const a = []; for (let d = 0; d < DECKS; d++) for (const s of SUITS) for (const r of RANKS) a.push(r + s); for (let i = a.length - 1; i > 0; i--) { const j = rint(i + 1); [a[i], a[j]] = [a[j], a[i]]; } S.shoe = a.join(''); S.cutAt = Math.floor(a.length * (.22 + Math.random() * .06)); S.shoeId = 1; }
  await net.set(`rooms/${code}/meta`, { host: net.uid, created: net.now(), v: 1, pub: pub ? true : null });
  await net.set(`rooms/${code}/state`, S);
  return joinRoom(code, name);
}
async function joinRoom(code, name) {
  if (pubUnsub) { try { pubUnsub(); } catch (e) {} pubUnsub = null; }
  code = code.toUpperCase().replace(/[^A-Z]/g, '').slice(0, 4);
  const meta = await net.get(`rooms/${code}/meta`); if (!meta) throw new Error('notfound');
  const st = await net.get(`rooms/${code}/state`); const nSeats = st && st.seats ? Object.keys(st.seats).length : 0;
  if (nSeats >= 5 && !(st.seats && st.seats[net.uid])) throw new Error('full');
  store.set('bj-mp-name', name);
  const me = `rooms/${code}/players/${net.uid}`;
  await net.set(me, { name, on: true, t: net.now() }); net.onDisc(me + '/on', false);
  room = { code, meta, players: {}, S: null, eng: null, unsub: [], hostOffSince: null, entered: false, lastSend: 0 };
  room.unsub.push(net.connected(c => { if (c && room) { net.update(me, { on: true, name }); net.onDisc(me + '/on', false); } }));
  room.unsub.push(net.on(`rooms/${code}/meta`, m => { if (!room || !m) return; room.meta = m; hostCheck(); }));
  room.unsub.push(net.on(`rooms/${code}/players`, p => { if (!room) return; room.players = p || {}; hostCheck(); renderLobby(); }));
  room.unsub.push(net.on(`rooms/${code}/act`, a => { if (room && room.eng) room.eng.setActs(a); }));
  room.unsub.push(net.on(`rooms/${code}/state`, s => { if (!room || !s) return; room.S = norm(s); onState(); }));
  history.replaceState(null, '', inviteURL(code));
  showLobby();
  return room;
}
const isHost = () => room && room.meta && room.meta.host === net.uid;
/* ---- public tables: the host keeps a small entry in pub/CODE up to date (heartbeat) ---- */
const PUBTTL = 70000;
function pubBeat() {
  if (!room || !room.meta || !room.meta.pub || !isHost()) return;
  const S = room.S || {}, seats = Object.values(S.seats || {}), hp = (S.seats || {})[net.uid];
  const n = seats.length; room.pubN = n;
  if (!room.pubDisc) { room.pubDisc = true; Promise.resolve(net.onDisc(`pub/${room.code}`, null)).catch(() => {}); }
  Promise.resolve(net.set(`pub/${room.code}`, { eu: !!S.eu, n, h: String((hp && hp.name) || store.get('bj-mp-name', '') || 'Player').slice(0, 16), t: net.now() })).catch(() => {});
}
function pubHost() {
  if (room && room.meta && room.meta.pub && isHost()) { if (!room.pubTimer) { room.pubTimer = setInterval(pubBeat, 20000); pubBeat(); } }
  else if (room && room.pubTimer) { clearInterval(room.pubTimer); room.pubTimer = null; room.pubDisc = false; }
}
function hostCheck() {
  if (!room || !room.meta) return;
  pubHost();
  if (isHost()) { if (!room.eng) { room.eng = Engine(room.code, () => room.players, isHost); if (room.S) room.eng.load(room.S); } room.eng.run(); return; }
  if (room.eng) { room.eng.stop(); room.eng = null; }
  const h = room.meta.host, hp = room.players[h], now = net.now();
  if (hp && hp.on) { room.hostOffSince = null; return; }
  room.hostOffSince = room.hostOffSince || now;
  if (now - room.hostOffSince < 6000) { setTimeout(hostCheck, 6500 - (now - room.hostOffSince)); return; }
  /* the online player with the lowest seat becomes the new host */
  const S = room.S || {}, online = Object.keys(room.players).filter(u => room.players[u].on);
  const rank = u => (S.seats && S.seats[u] ? S.seats[u].seat : 9);
  online.sort((a, b) => rank(a) - rank(b) || (a < b ? -1 : 1));
  if (online[0] === net.uid) net.txn(`rooms/${room.code}/meta/host`, cur => cur === h ? net.uid : undefined);
}
function send(o) { if (!room) return; const n = Math.max(net.now(), room.lastSend + 1); room.lastSend = n; net.set(`rooms/${room.code}/act/${net.uid}`, { n, a: o.a, v: o.v === undefined ? null : o.v }); }
function onState() {
  const S = room.S;
  if (room.eng && !room.eng.S) room.eng.load(S);
  if (room.meta && room.meta.pub && isHost()) {
    const n = Object.keys(S.seats || {}).length;
    if (n !== room.pubN) pubBeat();
    if (S.phase === 'lobby' && n && !room.autoStart) { room.autoStart = true; send({ a: 'start' }); }
  }
  if (S.phase === 'lobby') { renderLobby(); return; }
  if (!room.entered) { room.entered = true; hideUI(); BJ.mpEnter({ uid: net.uid, code: room.code, now: () => net.now(), send, leave }); }
  BJ.mpSync(S);
}
async function leave() {
  if (room) { if (room.pubTimer) clearInterval(room.pubTimer); if (room.meta && room.meta.pub && isHost()) { try { await net.remove(`pub/${room.code}`); } catch (e) {} }
    try { await net.set(`rooms/${room.code}/players/${net.uid}/on`, false); } catch (e) {} if (room.eng) room.eng.stop(); room.unsub.forEach(f => { try { f && f(); } catch (e) {} }); }
  room = null; location.replace(location.pathname + (/[?&]fakedb/.test(location.search) ? '?fakedb' : ''));
}

/* ================= lobby UI ================= */
const css = `
.mpx{position:fixed;inset:0;z-index:8;background:radial-gradient(120% 80% at 50% 0%,#0f5a33 0%,#073a1f 55%,#04240f 100%);color:#f1ead6;font:400 15px/1.5 Inter,system-ui,sans-serif;display:flex;flex-direction:column}
.mpx *{box-sizing:border-box}
.mpx-h{display:flex;align-items:center;gap:8px;padding:calc(10px + env(safe-area-inset-top)) 12px 10px;border-bottom:1px solid rgba(227,194,122,.28);background:rgba(3,20,10,.55)}
.mpx-h h1{flex:1;margin:0;font:700 18px "Libre Baskerville",Georgia,serif;color:#f6dc95}
.mpx-ib{width:44px;height:44px;border:0;border-radius:12px;background:rgba(255,255,255,.06);color:#f6dc95;font:600 20px Inter,sans-serif;cursor:pointer}
.mpx-b{flex:1;overflow-y:auto;padding:18px 16px calc(28px + env(safe-area-inset-bottom))}.mpx-w{max-width:520px;margin:0 auto}
.mpx h2{font:700 21px/1.25 "Libre Baskerville",Georgia,serif;color:#f6dc95;margin:0 0 8px}
.mpx p{margin:0 0 12px;color:rgba(241,234,214,.85)}
.mpx .card{border:1px solid rgba(227,194,122,.35);border-radius:16px;background:rgba(3,20,10,.45);padding:16px;margin-bottom:14px}
.mpx label{display:block;font:700 12px Inter,sans-serif;letter-spacing:.08em;text-transform:uppercase;color:#e3c27a;margin:0 0 6px}
.mpx input{width:100%;height:50px;border-radius:12px;border:1px solid rgba(227,194,122,.5);background:rgba(0,0,0,.3);color:#fff;font:600 17px Inter,sans-serif;padding:0 14px;outline:none}
.mpx input:focus{border-color:#f6dc95}
.mpx input.code{text-transform:uppercase;letter-spacing:.35em;text-align:center;font:700 22px Inter,sans-serif}
.mpx .btn{display:block;width:100%;min-height:50px;border:0;border-radius:14px;background:linear-gradient(180deg,#f6dc95,#d6a849 55%,#b9862f);color:#2a1806;font:700 16px Inter,sans-serif;cursor:pointer;margin-top:10px}
.mpx .btn.ghost{background:rgba(255,255,255,.07);color:#f6dc95;border:1px solid rgba(227,194,122,.45)}
.mpx .btn.wa{background:#25d366;color:#05260f}
.mpx .btn:disabled{opacity:.4}
.mpx .seg{display:grid;grid-template-columns:1fr 1fr;gap:4px;padding:4px;border-radius:12px;background:rgba(0,0,0,.3);border:1px solid rgba(227,194,122,.35);margin-top:10px}
.mpx .seg button{min-height:40px;border:0;border-radius:9px;background:transparent;color:#e9dcc0;font:600 14px Inter,sans-serif;cursor:pointer}.mpx .seg button.on{background:#e3c27a;color:#23160a}
.mpx .big{font:700 46px "Libre Baskerville",Georgia,serif;letter-spacing:.18em;color:#fff;text-align:center;margin:4px 0}
.mpx .pl{display:flex;align-items:center;gap:10px;padding:10px 12px;border-radius:12px;background:rgba(0,0,0,.25);margin-top:8px}
.mpx .pl i{width:10px;height:10px;border-radius:50%;background:#2fa860;flex:none}.mpx .pl i.off{background:#777}
.mpx .pl b{flex:1;color:#fff}.mpx .pl small{color:#e3c27a;font-weight:600}
.mpx .err{color:#ffb4a8;font-weight:600;margin-top:8px;min-height:1.4em}
.mpx .row2{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.mpx .sm{width:auto;min-height:40px;margin:0;padding:0 18px;flex:none}
.mpx .pub b small{display:block;color:rgba(241,234,214,.7);font-weight:500}
.mpx .empty{font-size:14px;color:rgba(241,234,214,.7);margin:12px 0 0}
.mpx code{background:rgba(0,0,0,.35);padding:2px 6px;border-radius:6px}
`;
let ui = null, pubUnsub = null, pubList = {}, pubTick = 0;
function shell(title, back) {
  if (!ui) { const st = el('style'); st.textContent = css; document.head.appendChild(st); ui = el('div', 'mpx'); document.body.appendChild(ui); }
  ui.style.display = 'flex';
  ui.innerHTML = `<div class="mpx-h"><h1>${title}</h1><button class="mpx-ib" id="mpX" aria-label="Close">✕</button></div><div class="mpx-b"><div class="mpx-w" id="mpB"></div></div>`;
  $('#mpX', ui).onclick = () => { if (room) leave(); else hideUI(); };
  return $('#mpB', ui);
}
function hideUI() { if (ui) ui.style.display = 'none'; }
async function open() {
  const B = shell('Multiplayer');
  const code0 = (new URLSearchParams(location.search).get('room') || '').toUpperCase();
  B.innerHTML = `<p>Play at the same table as your friends: one dealer, up to 5 players, each with their own hand.</p><div class="err" id="err"></div>`;
  try { await getNet(); }
  catch (e) {
    B.innerHTML = `<div class="card"><h2>One-time setup needed</h2><p>Multiplayer uses a free Firebase database. It has not been connected to this game yet.</p><p>Ask Claude to finish the Firebase setup — it takes about five minutes on a computer.</p></div>`;
    return;
  }
  const name0 = store.get('bj-mp-name', '');
  B.innerHTML = `<p>Play at the same table as your friends: one dealer, up to 5 players, each with their own hand.</p>
   <div class="card"><label for="nm">Your name</label><input id="nm" maxlength="16" autocomplete="nickname" placeholder="e.g. Sébastien" value="${esc(name0)}"></div>
   <div class="card"><h2>Public tables</h2><p>Sit down with blackjack players from anywhere. Public tables start on their own and you can join between two hands.</p><button class="btn" id="qp">Quick play</button><div id="publ"></div></div>
   <div class="card"><h2>Join a table</h2><label for="cd">Table code</label><input id="cd" class="code" maxlength="4" placeholder="ABCD" value="${esc(code0)}" autocapitalize="characters"><button class="btn" id="jn">Join the table</button></div>
   <div class="card"><h2>Private table</h2><p>Only friends with the code or the link can join. You will be the host: share the code or the WhatsApp link.</p><div class="seg"><button data-e="0" class="${BJ.eu ? '' : 'on'}">American</button><button data-e="1" class="${BJ.eu ? 'on' : ''}">European</button></div><button class="btn ${code0 ? 'ghost' : ''}" id="cr">Create a table</button></div>
   <div class="err" id="err"></div>`;
  let eu = BJ.eu;
  B.querySelectorAll('.seg button').forEach(b => b.onclick = () => { eu = b.dataset.e === '1'; B.querySelectorAll('.seg button').forEach(x => x.classList.toggle('on', x === b)); });
  const nm = () => { const v = $('#nm', B).value.trim(); if (!v) { $('#err', B).textContent = 'Enter your name first.'; $('#nm', B).focus(); } return v; };
  const busy = on => B.querySelectorAll('.btn').forEach(b => b.disabled = on);
  $('#jn', B).onclick = async () => { const n = nm(); if (!n) return; const c = $('#cd', B).value.trim().toUpperCase(); if (c.length !== 4) { $('#err', B).textContent = 'The code has 4 letters.'; return; }
    busy(true); try { await joinRoom(c, n); } catch (e) { busy(false); $('#err', B).textContent = e.message === 'notfound' ? 'No table with this code.' : e.message === 'full' ? 'This table is full (5 players).' : 'Connection problem — try again.'; } };
  const drawPub = () => {
    const L = $('#publ', B); if (!L || !document.body.contains(L)) return;
    const now = net.now(), list = Object.entries(pubList || {}).filter(([c, v]) => v && v.t > now - PUBTTL && (v.n | 0) < 5 && (v.n | 0) > 0).sort((a, b) => (b[1].n | 0) - (a[1].n | 0)).slice(0, 8);
    L.innerHTML = list.length ? list.map(([c, v]) => `<div class="pl pub"><i></i><b>${esc(c)} · ${v.eu ? 'European' : 'American'}<small>${v.n | 0}/5 player${(v.n | 0) > 1 ? 's' : ''} · host ${esc(v.h || '')}</small></b><button class="btn ghost sm" data-c="${esc(c)}">Join</button></div>`).join('')
      : '<p class="empty">No public table is open right now. Quick play opens one, and other players can sit down with you.</p>';
    L.querySelectorAll('[data-c]').forEach(b => b.onclick = async () => { const n = nm(); if (!n) return; busy(true); try { await joinRoom(b.dataset.c, n); } catch (e) { busy(false); $('#err', B).textContent = e.message === 'full' ? 'This table just filled up. Try another one.' : e.message === 'notfound' ? 'This table has just closed.' : 'Connection problem — try again.'; } });
  };
  if (pubUnsub) { try { pubUnsub(); } catch (e) {} }
  pubUnsub = net.on('pub', v => { pubList = v || {}; drawPub(); });
  clearInterval(pubTick); pubTick = setInterval(() => { if (!document.body.contains(B)) { clearInterval(pubTick); return; } drawPub(); }, 10000);
  $('#qp', B).onclick = async () => { const n = nm(); if (!n) return; busy(true);
    const now = net.now(), list = Object.entries(pubList || {}).filter(([c, v]) => v && v.t > now - PUBTTL && (v.n | 0) < 5 && (v.n | 0) > 0).sort((a, b) => (b[1].n | 0) - (a[1].n | 0));
    for (const [c] of list) { try { await joinRoom(c, n); return; } catch (e) {} }
    try { await createRoom(n, BJ.eu, true); } catch (e) { busy(false); $('#err', B).textContent = 'Connection problem — try again.'; } };
  $('#cr', B).onclick = async () => { const n = nm(); if (!n) return; busy(true); try { await createRoom(n, eu); } catch (e) { busy(false); $('#err', B).textContent = 'Connection problem — try again.'; } };
  if (code0 && name0) $('#jn', B).focus(); else if (!name0) $('#nm', B).focus();
}
function showLobby() { shell('Table ' + room.code); renderLobby(); }
function renderLobby() {
  if (!room || room.entered || !ui || ui.style.display === 'none') return;
  const B = $('#mpB', ui); if (!B) return;
  const S = room.S || {}, seats = Object.values(S.seats || {}).sort((a, b) => a.seat - b.seat), url = inviteURL(room.code), host = isHost();
  const msg = `Join my table at Cercle 21 (blackjack)! Code ${room.code} — ${url}`;
  B.innerHTML = `<div class="card" style="text-align:center"><label>Table code</label><div class="big">${room.code}</div><p style="margin:0">${S.eu ? 'European' : 'American'} rules · up to 5 players</p></div>
   <div class="card"><h2>Invite your friends</h2><a class="btn wa" style="display:grid;place-items:center;text-decoration:none" href="https://wa.me/?text=${encodeURIComponent(msg)}" target="_blank" rel="noopener">Invite on WhatsApp</a>
   <div class="row2">${navigator.share ? '<button class="btn ghost" id="sh">Share…</button>' : ''}<button class="btn ghost" id="cp" ${navigator.share ? '' : 'style="grid-column:1/-1"'}>Copy the link</button></div></div>
   <div class="card"><h2>At the table</h2><div id="pls">${seats.length ? seats.map(p => `<div class="pl"><i class="${p.off ? 'off' : ''}"></i><b>${esc(p.name)}${p.u === net.uid ? ' (you)' : ''}</b><small>${room.meta && room.meta.host === p.u ? 'Host' : 'Seat ' + (p.seat + 1)}</small></div>`).join('') : '<p>Connecting…</p>'}</div></div>
   ${host ? `<button class="btn" id="go" ${seats.length ? '' : 'disabled'}>Start the game</button><p style="text-align:center;font-size:13px;margin-top:8px">Friends can also join later, between two hands.</p>` : '<p style="text-align:center">Waiting for the host to start the game…</p>'}
   <button class="btn ghost" id="lv">Leave</button>`;
  const sh = $('#sh', B); if (sh) sh.onclick = () => navigator.share({ title: 'Cercle 21', text: msg, url }).catch(() => {});
  $('#cp', B).onclick = async () => { try { await navigator.clipboard.writeText(url); $('#cp', B).textContent = 'Link copied ✓'; } catch (e) { prompt('Copy this link:', url); } };
  const go = $('#go', B); if (go) go.onclick = () => send({ a: 'start' });
  $('#lv', B).onclick = leave;
}

window.Multi = { open, joinRoom, leave, net: getNet, get room() { return room; } };
/* opened from an invitation link */
if (/[?&]room=/.test(location.search)) open();
})();
