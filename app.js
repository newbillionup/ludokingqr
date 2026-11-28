/* LudoKar Mini App — Profil · Turnir · Sazlamalar + Oyın (iOS glass · Montserrat) */
(() => {
  'use strict';
  const tg = window.Telegram && window.Telegram.WebApp && window.Telegram.WebApp.initData ? window.Telegram.WebApp : null;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const sleep = ms => new Promise(r => setTimeout(r, ms));

  // ---------------- Avtorizaciya ----------------
  let AUTH = tg ? tg.initData : '';
  if (!AUTH) {
    let dev = sessionStorage.getItem('dev_auth');
    if (!dev) {
      const n = new URLSearchParams(location.search).get('dev') || ('Mehman' + Math.floor(Math.random() * 900 + 100));
      dev = `dev:${Math.floor(Math.random() * 1e9) + 1000}:${encodeURIComponent(n)}`;
      sessionStorage.setItem('dev_auth', dev);
    }
    AUTH = dev;
  }
  if (tg) {
    tg.ready(); tg.expand();
    try { tg.setHeaderColor('#06060b'); tg.setBackgroundColor('#06060b'); } catch (e) { /* */ }
    try { tg.disableVerticalSwipes && tg.disableVerticalSwipes(); } catch (e) { /* */ }
  }

  // ---------------- Halat ----------------
  const S = {
    me: null, lang: 'kaa', tab: 'profile', room: null, prevRoomKey: '',
    ws: null, clockOffset: 0, tours: [], news: [], bot: null, appShort: '',
    disp: {}, queue: Promise.resolve(), allBadges: false, rx: 0, ry: 0,
  };
  const t = (k, v) => {
    const pick = d => k.split('.').reduce((o, p) => (o ? o[p] : undefined), d);
    let s = pick(window.I18N[S.lang] || window.I18N.kaa);
    if (s === undefined) s = pick(window.I18N.kaa);
    if (s === undefined) return k;
    if (v) for (const x in v) s = s.replace('{' + x + '}', v[x]);
    return s;
  };

  async function api(path, body) {
    const r = await fetch('/api' + path, { method: body ? 'POST' : 'GET', headers: { 'Content-Type': 'application/json', 'X-Init-Data': AUTH }, body: body ? JSON.stringify(body) : undefined });
    const j = await r.json().catch(() => ({ error: 'network' }));
    if (!r.ok && !j.error) j.error = 'http_' + r.status;
    return j;
  }

  // ---------------- UI kómekshiler ----------------
  function toast(msg, type) {
    const el = document.createElement('div');
    el.className = 'toast' + (type === 'err' ? ' err' : '');
    el.textContent = msg;
    $('#toast-root').appendChild(el);
    setTimeout(() => { el.style.transition = 'all .3s'; el.style.opacity = '0'; el.style.transform = 'translateY(-14px)'; }, 2300);
    setTimeout(() => el.remove(), 2700);
  }
  function haptic(kind = 'light') {
    if (!tg || !tg.HapticFeedback) return;
    try {
      if (['success', 'error', 'warning'].includes(kind)) tg.HapticFeedback.notificationOccurred(kind);
      else if (kind === 'select') tg.HapticFeedback.selectionChanged();
      else tg.HapticFeedback.impactOccurred(kind);
    } catch (e) { /* */ }
  }
  let sheetClose = null;
  function sheet(html, onMount, onClose) {
    closeSheet(true);
    const root = $('#sheet-root');
    root.innerHTML = `<div class="sheet-back"></div><div class="sheet"><div class="grab"></div>${html}</div>`;
    root.firstChild.onclick = () => closeSheet();
    sheetClose = onClose || null;
    if (onMount) onMount(root.lastChild);
    setBackButton();
  }
  function closeSheet(instant) {
    const root = $('#sheet-root');
    if (!root.firstChild) return;
    const cb = sheetClose; sheetClose = null;
    if (instant) root.innerHTML = '';
    else {
      root.firstChild.classList.add('closing'); root.lastChild.classList.add('closing');
      setTimeout(() => { if (root.querySelector('.closing')) root.innerHTML = ''; }, 280);
    }
    if (cb) cb();
    setTimeout(setBackButton, 300);
  }
  function errText(code) {
    const known = ['room_not_found', 'room_full', 'room_started', 'only_host', 'need_2', 'team_need_4', 'banned', 'not_in_tournament', 'reg_closed', 'full', 'disqualified'];
    return known.includes(code) ? t(code) : code;
  }
  function avatar(u, cls = '') {
    const name = ((u && u.name) || '?').trim() || '?';
    const hue = [...String((u && u.id) || name)].reduce((a, c) => a * 31 + c.charCodeAt(0), 7) % 360;
    const bg = `background:linear-gradient(140deg,hsl(${hue} 80% 60%),hsl(${(hue + 60) % 360} 75% 42%))`;
    const letter = esc(name[0].toUpperCase());
    if (u && u.avatar) return `<div class="avatar ${cls}" style="${bg}"><span>${letter}</span><img src="${esc(u.avatar)}" alt="" onerror="this.remove()"></div>`;
    return `<div class="avatar ${cls}" style="${bg}"><span>${letter}</span></div>`;
  }
  const fmtDate = ts => { const d = new Date(ts); return d.toLocaleDateString('ru-RU', { day: '2-digit', month: '2-digit' }) + ' ' + d.toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' }); };
  const now = () => Date.now() + S.clockOffset;

  // ---------------- Ses ----------------
  let actx = null;
  function beep(type) {
    try {
      actx = actx || new (window.AudioContext || window.webkitAudioContext)();
      const T0 = actx.currentTime;
      const tone = (f, d, delay = 0, wave = 'sine', vol = 0.12) => {
        const o = actx.createOscillator(), g = actx.createGain();
        o.type = wave; o.frequency.setValueAtTime(f, T0 + delay);
        g.gain.setValueAtTime(0.0001, T0 + delay); g.gain.exponentialRampToValueAtTime(vol, T0 + delay + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, T0 + delay + d);
        o.connect(g).connect(actx.destination); o.start(T0 + delay); o.stop(T0 + delay + d + 0.02);
      };
      if (type === 'dice') { for (let i = 0; i < 6; i++) tone(160 + Math.random() * 320, 0.05, i * 0.08, 'triangle', 0.08); }
      else if (type === 'step') tone(680, 0.06, 0, 'sine', 0.06);
      else if (type === 'capture') { tone(520, 0.12, 0, 'square', 0.05); tone(250, 0.25, 0.1, 'square', 0.05); }
      else if (type === 'home') { tone(784, 0.15); tone(1046, 0.25, 0.12); }
      else if (type === 'turn') { tone(880, 0.1, 0, 'sine', 0.07); tone(1174, 0.14, 0.09, 'sine', 0.07); }
      else if (type === 'win') { [523, 659, 784, 1046].forEach((f, i) => tone(f, 0.3, i * 0.12, 'triangle', 0.1)); }
      else if (type === 'lose') { [392, 330, 262].forEach((f, i) => tone(f, 0.3, i * 0.15, 'sine', 0.08)); }
      else if (type === 'pop') tone(1200, 0.05, 0, 'sine', 0.05);
    } catch (e) { /* */ }
  }

  // ---------------- Taxta geometriyası ----------------
  const COLORS = ['red', 'green', 'yellow', 'blue'];
  const START = { red: 0, green: 13, yellow: 26, blue: 39 };
  const TRACK = [];
  const seg = (r, c, dr, dc, n) => { for (let i = 0; i < n; i++) TRACK.push([r + dr * i, c + dc * i]); };
  seg(6, 1, 0, 1, 5); seg(5, 6, -1, 0, 6); TRACK.push([0, 7]); seg(0, 8, 1, 0, 6); seg(6, 9, 0, 1, 6); TRACK.push([7, 14]);
  seg(8, 14, 0, -1, 6); seg(9, 8, 1, 0, 6); TRACK.push([14, 7]); seg(14, 6, -1, 0, 6); seg(8, 5, 0, -1, 6); TRACK.push([7, 0]); TRACK.push([6, 0]);
  const HOME = {
    red: [1, 2, 3, 4, 5].map(c => [7, c]), green: [1, 2, 3, 4, 5].map(r => [r, 7]),
    yellow: [13, 12, 11, 10, 9].map(c => [7, c]), blue: [13, 12, 11, 10, 9].map(r => [r, 7]),
  };
  const BASE = { red: [0, 0], green: [0, 9], yellow: [9, 9], blue: [9, 0] };
  const SLOTS = [[1.95, 1.95], [4.05, 1.95], [1.95, 4.05], [4.05, 4.05]];
  const CENTER = { red: [6.6, 7.5], green: [7.5, 6.6], yellow: [8.4, 7.5], blue: [7.5, 8.4] };
  const STARS = [8, 21, 34, 47];
  const PAL = {
    classic: { red: '#FF3B30', red2: '#FF7A70', green: '#22C55E', green2: '#6EE79A', yellow: '#FFB800', yellow2: '#FFD966', blue: '#0A7CFF', blue2: '#6CB6FF',
      bg: '#E9ECF5', cell: '#FFFFFF', cell2: '#EEF0F6', line: '#CFD4E2', inner: '#FFFFFF', star: '#A9B0C3', ui: '#0A84FF' },
    dark: { red: '#FF375F', red2: '#FF7C95', green: '#20D98A', green2: '#7CF2BE', yellow: '#FFC53D', yellow2: '#FFE08A', blue: '#3B82FF', blue2: '#8DB6FF',
      bg: '#0C0D14', cell: '#1D1F2C', cell2: '#161823', line: '#2A2D3D', inner: '#11121A', star: '#4E5370', ui: '#64D2FF' },
  };
  const colorHex = c => (PAL[S.me && S.me.theme] || PAL.classic)[c];

  function posXY(color, pos, i) {
    if (pos === -1) { const [r0, c0] = BASE[color]; const s = SLOTS[i]; return [c0 + s[0], r0 + s[1]]; }
    if (pos >= 56) { const c = CENTER[color]; const o = [[-0.3, -0.3], [0.3, -0.3], [-0.3, 0.3], [0.3, 0.3]][i]; return [c[0] + o[0] * 0.8, c[1] + o[1] * 0.8]; }
    if (pos >= 51) { const [r, c] = HOME[color][pos - 51]; return [c + 0.5, r + 0.5]; }
    const [r, c] = TRACK[(START[color] + pos) % 52];
    return [c + 0.5, r + 0.5];
  }
  function starPts(cx, cy, R) {
    const p = [];
    for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5; const r = i % 2 ? R * 0.46 : R; p.push((cx + r * Math.cos(a)).toFixed(2) + ',' + (cy + r * Math.sin(a)).toFixed(2)); }
    return p.join(' ');
  }
  function boardSVG(theme, noCrown) {
    const P = PAL[theme] || PAL.classic;
    const dark = theme === 'dark';
    let s = `<svg class="bsvg" viewBox="0 0 150 150" xmlns="http://www.w3.org/2000/svg"><defs>
      <linearGradient id="${theme}-cell" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${P.cell}"/><stop offset="1" stop-color="${P.cell2}"/></linearGradient>
      <linearGradient id="${theme}-gloss" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity="${dark ? 0.18 : 0.4}"/><stop offset=".55" stop-color="#fff" stop-opacity="0"/></linearGradient>
      <filter id="${theme}-sh" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy=".7" stdDeviation=".9" flood-color="#000" flood-opacity="${dark ? 0.6 : 0.22}"/></filter>
      <filter id="${theme}-in" x="-20%" y="-20%" width="140%" height="140%"><feOffset dy=".8"/><feGaussianBlur stdDeviation=".8" result="b"/><feComposite in="SourceGraphic" in2="b" operator="over"/></filter>
      <pattern id="${theme}-dots" width="4" height="4" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r=".55" fill="#fff" fill-opacity=".16"/></pattern>`;
    for (const c of COLORS) s += `<linearGradient id="${theme}-g-${c}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${P[c + '2']}"/><stop offset="1" stop-color="${P[c]}"/></linearGradient>
      <radialGradient id="${theme}-w-${c}" cx=".5" cy=".35" r=".65"><stop offset="0" stop-color="${P[c]}" stop-opacity="${dark ? 0.12 : 0.08}"/><stop offset="1" stop-color="${P[c]}" stop-opacity="${dark ? 0.4 : 0.3}"/></radialGradient>`;
    s += `</defs><rect width="150" height="150" rx="8" fill="${P.bg}"/>`;
    // Bazalar
    for (const col of COLORS) {
      const [r0, c0] = BASE[col]; const x = c0 * 10, y = r0 * 10;
      s += `<rect x="${x + 1.3}" y="${y + 1.3}" width="57.4" height="57.4" rx="10" fill="url(#${theme}-g-${col})" filter="url(#${theme}-sh)"/>
        <rect x="${x + 1.3}" y="${y + 1.3}" width="57.4" height="57.4" rx="10" fill="url(#${theme}-dots)"/>
        <rect x="${x + 1.3}" y="${y + 1.3}" width="57.4" height="57.4" rx="10" fill="url(#${theme}-gloss)"/>
        <rect x="${x + 8.5}" y="${y + 8.5}" width="43" height="43" rx="9" fill="${P.inner}" filter="url(#${theme}-sh)"/>`;
      for (const [sx, sy] of SLOTS) s += `<circle cx="${x + sx * 10}" cy="${y + sy * 10}" r="7" fill="url(#${theme}-w-${col})" stroke="${P[col]}" stroke-opacity=".7" stroke-width="1"/>`;
    }
    const cell = (r, c, fill, glow) => `<rect x="${c * 10 + 0.45}" y="${r * 10 + 0.45}" width="9.1" height="9.1" rx="2.3" fill="${fill}" stroke="${glow ? 'none' : P.line}" stroke-width=".4"/>`;
    TRACK.forEach(([r, c], idx) => {
      const sc = COLORS.find(col => START[col] === idx);
      s += cell(r, c, sc ? `url(#${theme}-g-${sc})` : `url(#${theme}-cell)`, !!sc);
      if (STARS.includes(idx)) s += `<polygon points="${starPts(c * 10 + 5, r * 10 + 5, 3.5)}" fill="${P.star}" stroke="${P.star}" stroke-width=".6" stroke-linejoin="round"/>`;
      if (sc) s += `<polygon points="${starPts(c * 10 + 5, r * 10 + 5, 3.3)}" fill="#fff" fill-opacity=".92" stroke="#fff" stroke-width=".5" stroke-linejoin="round"/>`;
    });
    for (const col of COLORS) for (const [r, c] of HOME[col]) s += cell(r, c, `url(#${theme}-g-${col})`, true) + `<rect x="${c * 10 + 0.45}" y="${r * 10 + 0.45}" width="9.1" height="9.1" rx="2.3" fill="url(#${theme}-gloss)"/>`;
    const arrows = { red: [7, 0, 0], green: [0, 7, 90], yellow: [7, 14, 180], blue: [14, 7, 270] };
    for (const col of COLORS) {
      const [r, c, rot] = arrows[col];
      s += `<g transform="translate(${c * 10 + 5} ${r * 10 + 5}) rotate(${rot})"><path d="M-2.8 0 H2.2 M0 -2.3 L2.6 0 L0 2.3" stroke="${P[col]}" stroke-width="1.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`;
    }
    // Orta — úy
    s += `<g filter="url(#${theme}-sh)"><polygon points="60,60 60,90 75,75" fill="url(#${theme}-g-red)"/><polygon points="60,60 90,60 75,75" fill="url(#${theme}-g-green)"/>
      <polygon points="90,60 90,90 75,75" fill="url(#${theme}-g-yellow)"/><polygon points="60,90 90,90 75,75" fill="url(#${theme}-g-blue)"/></g>
      <rect x="60" y="60" width="30" height="30" fill="url(#${theme}-gloss)"/>
      <circle cx="75" cy="75" r="6" fill="${dark ? '#1b1c28' : '#fff'}" filter="url(#${theme}-sh)"/>
      ${noCrown ? '' : '<path d="M71.3 77 L71.3 72.6 L73.3 74.6 L75 71.6 L76.7 74.6 L78.7 72.6 L78.7 77 Z" fill="#FFC400" stroke="#E09B00" stroke-width=".4" stroke-linejoin="round"/>'}`;
    return s + '</svg>';
  }

  // ---------------- Tas (pin) — Klassik hám Feniks ----------------
  const PIN_C = { red: ['#ff9c93', '#d9150b'], green: ['#86f5ad', '#0f9e3e'], yellow: ['#ffe98a', '#e59b00'], blue: ['#8ccaff', '#0058d6'] };
  function pinDefs() {
    let d = '<svg width="0" height="0" style="position:absolute"><defs>';
    for (const c of COLORS) {
      d += `<radialGradient id="pg-${c}" cx=".32" cy=".28" r=".85"><stop offset="0" stop-color="${PIN_C[c][0]}"/><stop offset=".55" stop-color="${PIN_C[c][1]}"/><stop offset="1" stop-color="${PIN_C[c][1]}" stop-opacity=".95"/></radialGradient>`;
      d += `<linearGradient id="pf-${c}" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#ff2d00"/><stop offset=".45" stop-color="#ffae00"/><stop offset="1" stop-color="${PIN_C[c][1]}"/></linearGradient>`;
    }
    d += '</defs></svg>';
    document.body.insertAdjacentHTML('afterbegin', d);
  }
  const PIN_PATH = 'M15 37 C15 37 4 24.5 4 14.5 A11 11 0 1 1 26 14.5 C26 24.5 15 37 15 37Z';
  function pinHTML(color, skin) {
    const phoenix = skin === 'phoenix';
    const body = phoenix ? `url(#pf-${color})` : `url(#pg-${color})`;
    const flame = phoenix ? `<path d="M15 -5 C11 0 12.5 2 13.2 3.2 C11.5 2.8 10.5 1 10.6 -0.6 C8.6 2.4 9.6 6 12 7 L18 7 C20.6 5.8 21.6 2.4 19.4 -0.8 C19.4 1 18.6 2.6 16.8 3.2 C17.8 1 17.2 -2.4 15 -5Z" fill="#ffb300" opacity=".95"/>` : '';
    return `<div class="pin ${phoenix ? 'phoenix' : ''}"><svg viewBox="0 -6 30 48">
      <ellipse cx="15" cy="38.5" rx="6.5" ry="2.2" fill="#000" opacity=".32"/>${flame}
      <path d="${PIN_PATH}" fill="${body}" stroke="#fff" stroke-width="1.8"/>
      <circle cx="15" cy="14.5" r="6.2" fill="#fff"/><circle cx="15" cy="14.5" r="3.9" fill="url(#pg-${color})"/>
      <ellipse cx="10.5" cy="8.6" rx="3.2" ry="1.8" fill="#fff" opacity=".55" transform="rotate(-35 10.5 8.6)"/></svg></div>`;
  }

  // ---------------- 3D kubik ----------------
  const PIPS = { 1: [4], 2: [0, 8], 3: [0, 4, 8], 4: [0, 2, 6, 8], 5: [0, 2, 4, 6, 8], 6: [0, 2, 3, 5, 6, 8] };
  const face = n => `<div class="face f${n}">${Array.from({ length: 9 }, (_, i) => `<i class="${PIPS[n].includes(i) ? 'on' : ''}"></i>`).join('')}</div>`;
  const cubeHTML = () => `<div class="dice3d" id="dice"><div class="cube" id="cube">${[1, 2, 3, 4, 5, 6].map(face).join('')}</div><div class="dice-shadow"></div></div>`;
  const FACE_ROT = { 1: [0, 0], 6: [0, 180], 3: [0, -90], 4: [0, 90], 2: [-90, 0], 5: [90, 0] };
  function cubeTo(n, spin) {
    const cube = $('#cube'); if (!cube) return;
    const [tx, ty] = FACE_ROT[n] || [0, 0];
    if (spin) {
      S.rx = Math.ceil(S.rx / 360) * 360 + 720 + tx;
      S.ry = Math.ceil(S.ry / 360) * 360 + 360 + ty;
    } else { S.rx = Math.round(S.rx / 360) * 360 + tx; S.ry = Math.round(S.ry / 360) * 360 + ty; }
    cube.style.transition = spin ? 'transform .85s cubic-bezier(.2,.85,.25,1.08)' : 'none';
    cube.style.transform = `rotateX(${S.rx}deg) rotateY(${S.ry}deg)`;
  }

  const ICONS = {
    profile: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/></svg>',
    tour: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 4h10v5a5 5 0 0 1-10 0V4z"/><path d="M7 6H4v1a3 3 0 0 0 3 3M17 6h3v1a3 3 0 0 1-3 3M12 14v4M8 21h8M9 18h6"/></svg>',
    settings: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/></svg>',
    mic: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 10a7 7 0 0 0 14 0M12 17v4"/></svg>',
    micoff: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M15 9.3V5a3 3 0 0 0-5.7-1.3M9 9v2a3 3 0 0 0 5.1 2.1M19 10a7 7 0 0 1-1.1 3.8M5 10a7 7 0 0 0 11.2 5.6M12 17v4M3 3l18 18"/></svg>',
    spk: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5 6 9H2v6h4l5 4V5z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/></svg>',
    spkoff: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5 6 9H2v6h4l5 4V5zM22 9l-6 6M16 9l6 6"/></svg>',
    chat: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg>',
    share: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12v7a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7M16 6l-4-4-4 4M12 2v14"/></svg>',
  };

  // ---------------- WebSocket ----------------
  let wsRetry = 0, pingT = null;
  let wsReadyResolve; const wsReady = new Promise(r => { wsReadyResolve = r; });
  function connect() {
    const proto = location.protocol === 'https:' ? 'wss' : 'ws';
    const ws = new WebSocket(`${proto}://${location.host}/ws?auth=${encodeURIComponent(AUTH)}`);
    S.ws = ws;
    ws.onopen = () => { wsRetry = 0; clearInterval(pingT); pingT = setInterval(() => send({ t: 'ping' }), 20000); };
    ws.onmessage = e => { let m; try { m = JSON.parse(e.data); } catch (x) { return; } onMsg(m); };
    ws.onclose = () => { clearInterval(pingT); if (!S.replaced) setTimeout(connect, Math.min(8000, 600 * Math.pow(1.6, wsRetry++))); };
  }
  function send(m) { if (S.ws && S.ws.readyState === 1) { S.ws.send(JSON.stringify(m)); return true; } toast(t('connecting'), 'err'); return false; }
  function leaveToTabs() { S.room = null; S.prevRoomKey = ''; Voice.reset(); document.body.classList.remove('in-game'); render(); }

  function onMsg(m) {
    switch (m.t) {
      case 'hello': wsReadyResolve(); if (m.room) setRoom({ room: m.room }); else if (S.room) leaveToTabs(); break;
      case 'room': setRoom(m); break;
      case 'left': leaveToTabs(); break;
      case 'error': toast(errText(m.code), 'err'); haptic('error'); break;
      case 'kicked':
        if (m.reason === 'afk') { S.me.bannedUntil = m.until; toast(t('kicked_afk'), 'err'); }
        else if (m.reason === 'admin') toast(t('kicked_admin'), 'err');
        else if (m.reason === 'banned') toast(t('banned'), 'err');
        leaveToTabs(); break;
      case 'chat': showBubble(m.from, m.text); break;
      case 'rtc': Voice.onSignal(m.from, m.data); break;
      case 'replaced': S.replaced = true; break;
      default: break;
    }
  }

  function setRoom(m) { S.queue = S.queue.then(() => applyRoom(m)).catch(e => console.error(e)); }
  async function applyRoom(m) {
    const room = m.room;
    if (room.now) S.clockOffset = room.now - Date.now();
    const prev = S.room;
    const key = room.code + ':' + room.status + ':' + room.players.map(p => p.id).join(',');
    const structural = key !== S.prevRoomKey;
    const ev = m.ev;
    if (prev && prev.status === 'playing' && room.status !== 'waiting' && $('.game') && ev && room.game) {
      const rollEv = ev.type === 'roll' ? ev : (ev.type === 'auto' && ev.roll ? { player: ev.player, dice: ev.roll.dice, passed: ev.roll.passed, reason: ev.roll.reason } : null);
      if (rollEv) await animateRoll(rollEv);
      if (ev.type === 'auto' && String(ev.player) === S.me.id) toast(t('afk_warn') + ` (${ev.misses}/3)`, 'err');
      const mv = ev.type === 'move' ? ev : (ev.type === 'auto' && ev.move && ev.move.ok ? ev.move : null);
      if (mv) await animateMove(prev, mv);
      if (ev.type === 'left') { const p = prev.players.find(x => x.id === String(ev.player)); if (p) toast(`${p.name} ${t('left_game')}`); }
    }
    S.room = room;
    S.prevRoomKey = key;
    for (const id of [...Voice.pcs.keys()]) if (!room.players.some(p => p.id === id)) Voice.drop(id);
    if (structural || !$('.game') || room.status !== 'playing') render(); else updateGame();
    if (m.over) showResult(m.over);
  }

  // ---------------- Render ----------------
  function render() {
    const app = $('#app'), tabbar = $('#tabbar');
    closeSheetIfStale();
    if (S.room && S.room.status === 'waiting') {
      app.className = 'no-tabs'; tabbar.classList.add('hidden'); document.body.classList.remove('in-game');
      app.innerHTML = lobbyHTML(); bindLobby(); setBackButton(); return;
    }
    if (S.room && (S.room.status === 'playing' || S.room.status === 'over')) {
      app.className = 'no-pad'; tabbar.classList.add('hidden'); document.body.classList.add('in-game');
      app.innerHTML = gameHTML(); bindGame(); syncTokens(); updateGame(); setBackButton(); return;
    }
    app.className = ''; document.body.classList.remove('in-game');
    tabbar.classList.remove('hidden'); renderTabbar();
    const fn = { profile: profileHTML, tour: tourHTML, settings: settingsHTML }[S.tab] || profileHTML;
    app.innerHTML = `<div class="fade-in">${fn()}</div>`;
    app.scrollTop = 0;
    ({ profile: bindProfile, tour: bindTour, settings: bindSettings }[S.tab] || (() => {}))();
    setBackButton();
  }
  function closeSheetIfStale() { /* sheet ashıq qaladı */ }

  function renderTabbar() {
    const tabs = [['profile', 'tab_profile', ICONS.profile, 'c-pro'], ['tour', 'tab_tour', ICONS.tour, 'c-tour'], ['settings', 'tab_settings', ICONS.settings, 'c-set']];
    $('#tabbar').innerHTML = tabs.map(([k, l, ic, c]) => `<button data-tab="${k}" class="${c} ${S.tab === k ? 'on' : ''}">${ic}<span>${t(l)}</span></button>`).join('');
    $$('#tabbar button').forEach(b => b.onclick = () => { if (S.tab === b.dataset.tab) return; S.tab = b.dataset.tab; haptic('select'); render(); loadTab(); });
  }
  async function loadTab() {
    if (S.tab === 'tour') { const r = await api('/tournaments'); if (!r.error) { S.tours = r.tournaments; S.news = r.news; if (S.tab === 'tour' && !S.room) render(); } }
    if (S.tab === 'profile') { const me = await api('/me'); if (!me.error) { S.me = me.user; if (S.tab === 'profile' && !S.room) render(); } }
  }

  function startMode(mode) {
    if (S.me.bannedUntil > Date.now()) return toast(t('banned'), 'err');
    if (mode === 'random') return send({ t: 'quick' });
    if (mode === 'team') return send({ t: 'create', mode: 'team', size: 4 });
    return send({ t: 'create', mode: 'standart', size: 4 });
  }

  // ---------------- Kútiw jeri (lobbi) ----------------
  const SEAT_COLORS = n => (n === 2 ? ['red', 'yellow'] : COLORS.slice(0, n));
  function lobbyHTML() {
    const r = S.room;
    const colors = SEAT_COLORS(r.size);
    const isHost = r.hostId === S.me.id;
    const seats = [];
    for (let i = 0; i < r.size; i++) {
      const p = r.players[i];
      const c = PAL.classic[colors[i]];
      if (p) {
        seats.push(`<div class="seat glass filled" style="--c:${c}"><div class="seat-glow"></div>
          ${p.id === r.hostId ? `<span class="tag">${t('host')}</span>` : ''}
          ${avatar(p)}<div class="sn">${esc(p.name)}</div><div class="ss">${p.id === S.me.id ? t('you') : (r.mode === 'team' ? (i % 2 ? t('team_b') : t('team_a')) : '&nbsp;')}</div></div>`);
      } else seats.push(`<div class="seat glass empty"><div class="dots3"><i></i><i></i><i></i></div></div>`);
    }
    const modeName = r.tournament ? `🏆 ${esc(r.tournament.name)}` : t('modes.' + r.mode);
    const canStart = isHost && r.players.length >= 2 && !(r.mode === 'team' && r.players.length < 4);
    const showStart = isHost && !r.tournament && r.mode !== 'random';
    return `<div class="lobby fade-in">
      <div class="lobby-top"><button class="icon-btn" id="lv">${ICONS.close}</button><span class="chip">${modeName}</span><div style="width:46px"></div></div>
      <div class="lobby-head"><h2>${t('waiting_players')}</h2><div class="cnt">${r.players.length}/${r.size}</div></div>
      <div class="seats">${seats.join('')}</div>
      <div class="lobby-actions">
        <div class="row">
          ${!r.tournament ? `<button class="btn glassb grow" id="inv">${ICONS.share} ${t('invite')}</button>` : ''}
          ${showStart ? `<button class="btn white grow" id="st" ${canStart ? '' : 'disabled'}>${t('start')}</button>` : ''}
        </div>
        <div class="hint" id="lobby-hint">${lobbyHint()}</div>
      </div></div>`;
  }
  function lobbyHint() {
    const r = S.room;
    if (r.mode === 'random' && r.autoStartAt) return `${t('auto_start')} <b id="as">${Math.max(0, Math.ceil((r.autoStartAt - now()) / 1000))}</b>${t('time_left')}`;
    if (r.mode === 'team' && r.players.length < 4) return t('team_need4');
    if (r.tournament) return t('opponent') + '…';
    if (r.hostId !== S.me.id) return t('waiting_host');
    return t('host_starts');
  }
  let lobbyTimer = null;
  function bindLobby() {
    $('#lv').onclick = () => { send({ t: 'leave' }); haptic('light'); };
    const inv = $('#inv'); if (inv) inv.onclick = shareRoom;
    const st = $('#st'); if (st) st.onclick = () => { send({ t: 'start' }); haptic('heavy'); };
    clearInterval(lobbyTimer);
    lobbyTimer = setInterval(() => { const as = $('#as'); if (!S.room || S.room.status !== 'waiting') return clearInterval(lobbyTimer); if (as) as.textContent = Math.max(0, Math.ceil((S.room.autoStartAt - now()) / 1000)); }, 500);
  }
  function roomLink(code) {
    if (!S.bot) return location.origin + '/?room=' + code;
    return S.appShort ? `https://t.me/${S.bot}/${S.appShort}?startapp=r_${code}` : `https://t.me/${S.bot}?start=r_${code}`;
  }
  function shareRoom() {
    const link = roomLink(S.room.code);
    const url = `https://t.me/share/url?url=${encodeURIComponent(link)}&text=${encodeURIComponent(t('invite_text'))}`;
    if (tg) tg.openTelegramLink(url); else { navigator.clipboard && navigator.clipboard.writeText(link); toast(t('copied')); }
  }

  // ---------------- Oyın ----------------
  function myColor() { const g = S.room.game; const p = g && g.players.find(x => x.id === S.me.id); return p ? p.color : 'blue'; }
  function rotK() { return (3 - COLORS.indexOf(myColor()) + 4) % 4; }
  function colorAtScreen(s) { return COLORS[(s - rotK() + 4) % 4]; }

  function pcardHTML(s) {
    const g = S.room.game;
    const color = colorAtScreen(s);
    const p = g.players.find(x => x.color === color);
    const right = s === 1 || s === 2;
    if (!p) return `<div class="pcard ghost ${right ? 'right' : ''}"></div>`;
    return `<div class="pcard ${right ? 'right' : ''} ${s < 2 ? 'top' : 'bottom'}" id="pc-${color}" style="--c:${colorHex(color)}">
      <div class="pav"><svg class="ring" viewBox="0 0 60 60"><circle cx="30" cy="30" r="27" class="rbg"/><circle cx="30" cy="30" r="27" class="rfg"/></svg>${avatar(p)}<div class="mic hidden">🎙</div></div>
      <div class="pinfo"><b>${esc(p.id === S.me.id ? t('you') : p.name)}</b><div class="homes">${[0, 1, 2, 3].map(() => '<i></i>').join('')}</div></div>
      <div class="pturn">🎲</div></div>`;
  }
  function gameHTML() {
    const r = S.room;
    const theme = S.me.theme === 'dark' ? 'dark' : 'classic';
    const modeName = r.tournament ? '🏆 ' + esc(r.tournament.name) : t('modes.' + r.mode);
    return `<div class="game theme-${theme}">
      <div class="g-top"><button class="icon-btn sm" id="g-menu">${ICONS.close}</button><span class="chip">${modeName}</span><button class="icon-btn sm" id="g-spk">${Voice.speaker ? ICONS.spk : ICONS.spkoff}</button></div>
      <div class="p-row">${pcardHTML(0)}${pcardHTML(1)}</div>
      <div class="board-frame" id="frame"><div class="board" id="board" style="transform:rotate(${rotK() * 90}deg)">${boardSVG(theme, true)}<div class="tokens" id="tokens"></div></div><div class="crown-c">👑</div></div>
      <div class="p-row">${pcardHTML(3)}${pcardHTML(2)}</div>
      <div class="g-bottom">
        <button class="ctl" id="g-chat">${ICONS.chat}<span>${t('chat')}</span></button>
        <div class="dice-zone"><div class="turn-label" id="turn-label"></div>${cubeHTML()}</div>
        <button class="ctl ${Voice.on ? 'on' : ''}" id="g-mic">${Voice.on ? ICONS.mic : ICONS.micoff}<span>${t('mic')}</span><em>FREE</em></button>
      </div></div>`;
  }
  function bindGame() {
    $('#g-menu').onclick = () => {
      if (S.room.status === 'over') { send({ t: 'leave' }); return; }
      sheet(`<h3>${t('leave')}?</h3><p class="sub">${t('leave_confirm')}</p><div class="row mt"><button class="btn glassb grow" id="no">✕</button><button class="btn danger grow" id="yes">${t('leave')}</button></div>`, el => {
        $('#no', el).onclick = () => closeSheet();
        $('#yes', el).onclick = () => { closeSheet(); send({ t: 'leave' }); };
      });
    };
    $('#dice').onclick = tryRoll;
    $('#g-mic').onclick = () => Voice.toggle();
    $('#g-spk').onclick = () => { Voice.setSpeaker(!Voice.speaker); $('#g-spk').innerHTML = Voice.speaker ? ICONS.spk : ICONS.spkoff; toast(t(Voice.speaker ? 'speaker_on' : 'speaker_off')); };
    $('#g-chat').onclick = chatSheet;
    $('#tokens').onclick = e => {
      const tok = e.target.closest('.tok.can');
      if (!tok) return;
      haptic('medium');
      send({ t: 'move', token: Number(tok.dataset.i) });
      $$('.tok.can').forEach(x => x.classList.remove('can'));
    };
    const g = S.room.game;
    cubeTo(g && g.dice ? g.dice : 6, false);
  }
  function tryRoll() {
    const g = S.room && S.room.game;
    if (!g || g.over) return;
    if (g.players[g.turn].id !== S.me.id || g.phase !== 'roll' || S.rolling) return;
    S.rolling = true; setTimeout(() => { S.rolling = false; }, 1000);
    haptic('heavy'); send({ t: 'roll' });
  }

  function syncTokens() {
    const g = S.room.game; const box = $('#tokens'); if (!g || !box) return;
    const ra = -rotK() * 90;
    box.innerHTML = g.players.map(p => p.tokens.map((pos, i) => `<div class="tok" id="tok-${p.color}-${i}" data-i="${i}" style="--ra:${ra}deg">${pinHTML(p.color, p.skin)}</div>`).join('')).join('');
    S.disp = {};
    g.players.forEach(p => { S.disp[p.color] = [...p.tokens]; });
    placeAll();
  }
  function placeAll() {
    const groups = {};
    for (const color in S.disp) S.disp[color].forEach((pos, i) => {
      const [x, y] = posXY(color, pos, i);
      const key = pos === -1 || pos >= 56 ? `b${color}${i}` : `${x.toFixed(1)},${y.toFixed(1)}`;
      (groups[key] = groups[key] || []).push({ color, i, x, y });
    });
    for (const k in groups) {
      const arr = groups[k];
      arr.forEach((o, n) => {
        const el = $(`#tok-${o.color}-${o.i}`); if (!el) return;
        let { x, y } = o;
        if (arr.length > 1) { const off = [[-0.2, -0.16], [0.2, -0.16], [-0.2, 0.2], [0.2, 0.2], [0, 0]][n % 5]; x += off[0]; y += off[1]; }
        el.classList.toggle('small', arr.length > 1);
        el.style.left = (x / 15 * 100) + '%';
        el.style.top = (y / 15 * 100) + '%';
        if (!el.classList.contains('can') && !el.classList.contains('moving')) el.style.zIndex = Math.round(y * 10);
      });
    }
  }
  async function animateMove(prevRoom, mv) {
    const p = prevRoom.game.players.find(x => x.id === String(mv.player));
    if (!p) return;
    const el = $(`#tok-${p.color}-${mv.token}`);
    if (!el || !S.disp[p.color]) return;
    el.classList.add('moving'); el.style.zIndex = 300;
    for (const step of mv.path || []) {
      S.disp[p.color][mv.token] = step;
      placeAll(); beep('step'); haptic('light');
      await sleep(step === 0 && mv.from === -1 ? 260 : 165);
    }
    el.classList.remove('moving');
    if (mv.captured && mv.captured.length) {
      beep('capture'); haptic('heavy');
      for (const c of mv.captured) {
        const ce = $(`#tok-${c.color}-${c.token}`);
        if (ce) { ce.classList.add('hit'); setTimeout(() => ce.classList.remove('hit'), 500); }
        if (S.disp[c.color]) S.disp[c.color][c.token] = -1;
      }
      await sleep(140); placeAll();
      toast(`${p.id === S.me.id ? t('you') : p.name} ${t('captured')}`);
      await sleep(350);
    }
    if (mv.home) { beep('home'); haptic('success'); }
  }
  async function animateRoll(ev) {
    const g = S.room.game; if (!g) return;
    const p = g.players.find(x => x.id === String(ev.player)); if (!p) return;
    const dz = $('.dice-zone'); if (dz) dz.style.setProperty('--c', colorHex(p.color));
    $('#dice') && $('#dice').classList.remove('mine');
    beep('dice');
    cubeTo(ev.dice, true);
    await sleep(900);
    if (ev.passed) {
      const lbl = $('#turn-label');
      if (lbl) lbl.innerHTML = `<span class="tl-pill warn">${ev.reason === 'three_sixes' ? t('three_sixes') : t('no_moves')}</span>`;
      await sleep(700);
    } else if (ev.dice === 6 && p.id === S.me.id) haptic('success');
  }

  let rafId = null;
  function updateGame() {
    const r = S.room, g = r && r.game;
    if (!g || !$('.game')) return;
    for (const p of g.players) if (S.disp[p.color]) S.disp[p.color] = [...p.tokens];
    placeAll();
    const cur = g.players[g.turn];
    const mine = cur && cur.id === S.me.id && !g.over;
    const cc = colorHex(cur.color);
    $('.game').style.setProperty('--turn', cc);
    for (const p of g.players) {
      const card = $(`#pc-${p.color}`); if (!card) continue;
      card.classList.toggle('active', p === cur && !g.over);
      card.classList.toggle('left-game', !!p.left);
      $$('.homes i', card).forEach((x, i) => x.classList.toggle('on', i < p.home));
      const rp = r.players.find(x => x.id === p.id);
      const mic = $('.mic', card); if (mic) mic.classList.toggle('hidden', !(rp && rp.voice));
    }
    const dz = $('.dice-zone'); if (dz) dz.style.setProperty('--c', cc);
    const dice = $('#dice');
    if (dice) { dice.classList.toggle('mine', mine && g.phase === 'roll'); dice.classList.toggle('wait', !mine); }
    $$('.tok').forEach(el => el.classList.remove('can'));
    if (mine && g.phase === 'move') for (const i of g.movable) { const el = $(`#tok-${cur.color}-${i}`); if (el) { el.classList.add('can'); el.style.zIndex = 250; } }
    const lbl = $('#turn-label');
    if (lbl && !g.over) {
      if (mine) lbl.innerHTML = `<span class="tl-pill me">${g.phase === 'roll' ? t('tap_dice') : t('choose_token')}</span>`;
      else lbl.innerHTML = `<span class="tl-pill">${esc(cur.name)} · ${t('waiting_turn')}</span>`;
    }
    if (mine && g.phase === 'roll' && S.lastTurnBeep !== g.turn + ':' + r.turnEndsAt) { S.lastTurnBeep = g.turn + ':' + r.turnEndsAt; beep('turn'); haptic('medium'); }
    const mb = $('#g-mic'); if (mb) { mb.classList.toggle('on', Voice.on); mb.innerHTML = (Voice.on ? ICONS.mic : ICONS.micoff) + `<span>${t('mic')}</span><em>FREE</em>`; }
    cancelAnimationFrame(rafId);
    const C = 2 * Math.PI * 27;
    const loop = () => {
      if (!S.room || !S.room.game || !$('.game')) return;
      const gg = S.room.game, cp = gg.players[gg.turn];
      const total = (S.room.turnSeconds || 15) * 1000;
      const left = Math.max(0, S.room.turnEndsAt - now());
      $$('.pcard .rfg').forEach(c => { c.style.strokeDasharray = C; c.style.strokeDashoffset = C; });
      const ring = cp && $(`#pc-${cp.color} .rfg`);
      if (ring && !gg.over && S.room.turnEndsAt) {
        ring.style.strokeDashoffset = C * (1 - left / total);
        ring.classList.toggle('low', left < 5000);
      }
      rafId = requestAnimationFrame(loop);
    };
    loop();
  }

  function showBubble(from, text) {
    const g = S.room && S.room.game;
    beep('pop');
    if (!g) return toast(`${(S.room && (S.room.players.find(p => p.id === from) || {}).name) || ''}: ${text}`);
    const p = g.players.find(x => x.id === String(from)); if (!p) return;
    const card = $(`#pc-${p.color}`); if (!card) return;
    const old = $('.bubble', card); if (old) old.remove();
    const b = document.createElement('div'); b.className = 'bubble'; b.textContent = text; card.appendChild(b);
    setTimeout(() => b.remove(), 3200);
  }
  function chatSheet() {
    const q = t('quick');
    sheet(`<h3>💬 ${t('chat')}</h3><div class="quick mt">${q.map((x, i) => `<button data-i="${i}" class="${x.length > 3 ? 'txt' : ''}">${esc(x)}</button>`).join('')}</div>
      <div class="row mt"><input class="input grow" id="ct" maxlength="60" placeholder="…"><button class="btn primary" id="cs" style="height:50px">➤</button></div>`, el => {
      $$('.quick button', el).forEach(b => b.onclick = () => { send({ t: 'chat', text: q[+b.dataset.i] }); closeSheet(); });
      const go = () => { const v = $('#ct', el).value.trim(); if (v) { send({ t: 'chat', text: v }); closeSheet(); } };
      $('#cs', el).onclick = go; $('#ct', el).onkeydown = e => { if (e.key === 'Enter') go(); };
    });
  }

  function showResult(ranking) {
    const me = ranking.find(r => r.id === S.me.id);
    const won = me && me.win;
    beep(won ? 'win' : 'lose'); haptic(won ? 'success' : 'warning');
    if (won) confetti();
    const mode = S.room && S.room.mode, tourn = S.room && S.room.tournament;
    setTimeout(() => {
      sheet(`<div class="result"><div class="trophy">${won ? '🏆' : '🎲'}</div><h3>${won ? t('win_title') : t('lose_title')}</h3>
        <div class="res-list">${ranking.map(r => `<div class="res-item ${r.id === S.me.id ? 'me' : ''}"><div class="pl">${r.win ? '🥇' : r.place + '.'}</div><div class="nm">${esc(r.name)}${r.left ? ' 🚪' : ''}</div><div class="dl ${r.delta >= 0 ? 'up' : 'down'}">${r.delta > 0 ? '+' : ''}${r.delta}</div></div>`).join('')}</div>
        <div class="row">${tg ? `<button class="btn glassb grow" id="rc">${t('back_chat')}</button>` : ''}${!tourn ? `<button class="btn primary grow" id="ra">${t('play_again')}</button>` : `<button class="btn primary grow" id="rh">${t('tab_tour')}</button>`}</div></div>`, el => {
        const rc = $('#rc', el); if (rc) rc.onclick = () => { send({ t: 'leave' }); tg.close(); };
        const rh = $('#rh', el); if (rh) rh.onclick = () => { S.tab = 'tour'; closeSheet(); send({ t: 'leave' }); loadTab(); };
        const ra = $('#ra', el);
        if (ra) ra.onclick = () => { sheetClose = null; closeSheet(); send({ t: 'leave' }); setTimeout(() => startMode(mode), 300); };
      }, () => { if (S.room && S.room.status === 'over') send({ t: 'leave' }); });
      api('/me').then(r => { if (!r.error) S.me = r.user; });
    }, 900);
  }
  function confetti() {
    const box = document.createElement('div'); box.className = 'confetti';
    const cols = ['#ff453a', '#30d158', '#ffd60a', '#0a84ff', '#bf5af2', '#fff'];
    for (let i = 0; i < 90; i++) {
      const c = document.createElement('i');
      c.style.left = Math.random() * 100 + '%'; c.style.background = cols[i % cols.length];
      c.style.animationDuration = (1.8 + Math.random() * 1.8) + 's'; c.style.animationDelay = Math.random() * 0.6 + 's';
      box.appendChild(c);
    }
    document.body.appendChild(box); setTimeout(() => box.remove(), 4500);
  }

  // ---------------- Profil ----------------
  function banBox() {
    if (!S.me.bannedUntil || S.me.bannedUntil < Date.now()) return '';
    return `<div class="ban-box"><div style="font-size:28px">⛔</div><div><b>${t('banned')}</b><div class="muted" style="font-size:13px">${t('banned_until')}: ${fmtDate(S.me.bannedUntil)}</div></div></div>`;
  }
  function profileHTML() {
    const u = S.me;
    const got = u.badges.filter(b => b.got).length;
    const list = S.allBadges ? u.badges : u.badges.slice(0, 8);
    return `${banBox()}
      <div class="glass prof-head">${avatar(u, 'xl')}<h2>${esc(u.name)}</h2><span class="chip">${u.leagueIcon} ${t('leagues.' + u.league)}</span></div>
      <div class="glass prof-stats mt">
        <div class="rating-big"><small>${t('rating')}</small><b>${u.rating}</b></div>
        <div class="stats"><div><b>${u.games}</b><span>${t('games')}</span></div><div><b>${u.wins}</b><span>${t('wins')}</span></div><div><b>${u.winRate}%</b><span>${t('winrate')}</span></div><div><b>${u.bestStreak}</b><span>${t('best_streak')}</span></div></div>
      </div>
      <div class="sec-title">${t('badges')} <span class="link">${got} / ${u.badges.length}</span></div>
      <div class="badges">${list.map(b => `<div class="bdg glass ${b.got ? 'got' : 'locked'}"><div class="e">${b.got ? b.icon : '🔒'}</div><small>${t('badge.' + b.key)}</small></div>`).join('')}</div>
      <button class="btn glassb block mt" id="allb">${S.allBadges ? t('less') : t('all_badges')}</button>`;
  }
  function bindProfile() { $('#allb').onclick = () => { S.allBadges = !S.allBadges; haptic('select'); render(); }; }

  // ---------------- Turnir ----------------
  function stageName(players) {
    if (players === 2) return t('final'); if (players === 4) return t('semi'); if (players === 8) return t('quarter');
    return `1/${players / 2} ${t('final').toLowerCase()}`;
  }
  function tourCard(tr) {
    const stages = []; for (let n = tr.size; n >= 2; n /= 2) stages.push(n);
    const curPlayers = tr.status === 'running' ? (tr.rounds[tr.currentRound - 1] || []).length * 2 : 0;
    let my = '';
    if (tr.my) {
      if (tr.my.status === 'ready' || tr.my.status === 'playing') my = `<div class="glass my-match ready"><div class="row" style="width:100%">${avatar(S.me)}<span class="vs">VS</span>${avatar(tr.my.opponent)}<div class="grow"><b>${esc(tr.my.opponent ? tr.my.opponent.name : '?')}</b><div class="muted" style="font-size:12px;font-weight:600">${t('my_match')}</div></div></div><button class="btn green" data-enter="${tr.my.roomCode}">${t('enter_match')}</button></div>`;
      else if (tr.my.status === 'done' && tr.my.won) my = `<div class="glass my-match">✅<div class="grow"><b>${t('match_won')}</b><div class="muted" style="font-size:12px">${t('match_wait')}</div></div></div>`;
      else if (tr.my.status === 'out' || (tr.my.status === 'done' && tr.my.won === false)) my = `<div class="glass my-match">😔<div class="grow"><b>${t('eliminated')}</b></div></div>`;
    }
    const btn = tr.status === 'registration'
      ? (tr.registered ? `<button class="btn glassb block mt2" data-unreg="${tr.id}">✓ ${t('registered')} · ${t('unregister')}</button>` : `<button class="btn gold block mt2" data-reg="${tr.id}" ${tr.count >= tr.size ? 'disabled' : ''}>🏆 ${t('register')}</button>`)
      : '';
    const champ = tr.status === 'finished' && tr.winner ? `<div class="glass champ mt"><div class="crown">👑</div><div class="muted" style="font-weight:700;font-size:12px;text-transform:uppercase;letter-spacing:.08em">${t('champion')}</div><div style="font-size:22px;font-weight:900;margin-top:4px">${esc(tr.winner.name)}</div>${tr.second ? `<div class="muted mt" style="font-weight:600">🥈 ${esc(tr.second.name)}</div>` : ''}</div>` : '';
    return `<div class="glass t-card">
      <div class="t-head"><div class="t-name">🏆 ${esc(tr.name)}</div><span class="t-status ${tr.status}">${t(tr.status === 'registration' ? 'reg_open' : tr.status)}</span></div>
      ${tr.description ? `<p class="muted" style="font-size:13px;margin-top:6px">${esc(tr.description)}</p>` : ''}
      <div class="t-count">${tr.count} / ${tr.size}<small>${t('participants')}${tr.startAt ? ' · ' + t('starts_at') + ': ' + fmtDate(tr.startAt) : ''}</small></div>
      <div class="pbar"><i style="width:${Math.round(tr.count / tr.size * 100)}%"></i></div>
      ${my}${btn}${champ}
      <div class="stages"><div class="sr hd"><span>${t('stage')}</span><span>${t('players')}</span></div>${stages.map(n => `<div class="sr ${n === curPlayers ? 'cur' : ''}"><b>${stageName(n)}</b><span>${n}</span></div>`).join('')}</div>
      ${(tr.prize1 || tr.prize2 || tr.prize3) ? `<div class="prizes">${tr.prize1 ? `<div class="prize"><div class="md">🥇</div><div><small>${t('prize1')}</small><b>${esc(tr.prize1)}</b></div></div>` : ''}${tr.prize2 ? `<div class="prize"><div class="md">🥈</div><div><small>${t('prize2')}</small><b>${esc(tr.prize2)}</b></div></div>` : ''}${tr.prize3 ? `<div class="prize"><div class="md">🥉</div><div><small>${t('prize3')}</small><b>${esc(tr.prize3)}</b></div></div>` : ''}</div>` : ''}
    </div>
    ${tr.rounds && tr.rounds.length ? `<div class="sec-title">${t('bracket')}</div><div class="bracket">${tr.rounds.map(rd => `<div class="br-col"><h4>${stageName(rd.length * 2)}</h4>${rd.map(m => `<div class="glass br-m">${[m.p1, m.p2].map(pp => `<div class="bp ${m.winner ? (pp && m.winner === pp.id ? 'w' : 'l') : ''}"><span>${pp ? esc(pp.name) : '—'}</span>${m.winner && pp && m.winner === pp.id ? '✓' : ''}</div>`).join('')}</div>`).join('')}</div>`).join('')}</div>` : ''}`;
  }
  function tourHTML() {
    const list = S.tours || [];
    const main = list.filter(x => x.status === 'registration' || x.status === 'running');
    const done = list.filter(x => x.status === 'finished').slice(0, 3);
    return `<div class="big-title" style="margin-bottom:16px">🏆 ${t('tab_tour')}</div>
      ${main.length ? main.map(tourCard).join('<div style="height:16px"></div>') : `<div class="glass empty-st"><div class="e">🏆</div><b>${t('no_tour')}</b><p>${t('no_tour_d')}</p></div>`}
      ${S.news.length ? `<div class="sec-title">📰 ${t('news')}</div><div class="glass list">${S.news.map(n => `<div class="news-item"><div class="ni">📣</div><div><b>${esc(n.title)}</b>${n.text ? `<p>${esc(n.text)}</p>` : ''}<time>${fmtDate(n.at)}</time></div></div>`).join('')}</div>` : ''}
      ${done.length ? `<div class="sec-title">${t('finished')}</div>${done.map(tr => `<div class="glass banner"><div class="bi">👑</div><div class="grow"><b>${esc(tr.name)}</b><small>${t('champion')}: ${tr.winner ? esc(tr.winner.name) : '—'}</small></div></div>`).join('')}` : ''}`;
  }
  function bindTour() {
    $$('[data-reg]').forEach(b => b.onclick = async () => { haptic('medium'); const r = await api(`/tournaments/${b.dataset.reg}/register`, {}); if (r.error) toast(errText(r.error), 'err'); else { haptic('success'); toast('✅ ' + t('registered')); } loadTab(); });
    $$('[data-unreg]').forEach(b => b.onclick = async () => { const r = await api(`/tournaments/${b.dataset.unreg}/unregister`, {}); if (r.error) toast(errText(r.error), 'err'); loadTab(); });
    $$('[data-enter]').forEach(b => b.onclick = () => send({ t: 'join', code: b.dataset.enter }));
  }

  // ---------------- Sazlamalar: tema · tas stili · til ----------------
  function settingsHTML() {
    const u = S.me;
    const skin = u.skin === 'phoenix' ? 'phoenix' : 'classic';
    return `<div class="big-title" style="margin-bottom:16px">${t('tab_settings')}</div>
      <div class="glass card set-block">
        <div class="themes">${['classic', 'dark'].map(th => `<button class="theme-opt ${(u.theme === 'dark' ? 'dark' : 'classic') === th ? 'on' : ''}" data-theme="${th}"><div class="prev">${boardSVG(th)}</div><b>${t(th === 'classic' ? 'theme_classic' : 'theme_dark')}</b></button>`).join('')}</div>
        <p class="note">${t('theme_note')}</p>
      </div>
      <div class="sec-title">${t('piece_style')} <span class="free-tag">${t('free')}</span></div>
      <div class="skins">${['classic', 'phoenix'].map(sk => `<button class="glass skin-opt ${skin === sk ? 'on' : ''} ${sk}" data-skin="${sk}"><div class="pins">${COLORS.map(c => pinHTML(c, sk)).join('')}</div><b>${t('skin.' + sk)}</b><small>${t('skin_d.' + sk)}</small><span class="st">${skin === sk ? '✓ ' + t('selected') : t('choose')}</span></button>`).join('')}</div>
      <div class="sec-title">${t('language')}</div>
      <div class="glass list">${window.LANGS.map(l => `<button class="li noicon" data-lang="${l.code}"><div class="lt">${l.name}</div>${S.lang === l.code ? '<div class="check">✓</div>' : ''}</button>`).join('')}</div>
      <div class="credit">LudoKar · Platforma avtorı: @Qonarbaev_Darmenbay</div>`;
  }
  function bindSettings() {
    const save = async body => { const r = await api('/settings', body); if (!r.error) { S.me = r.user; render(); } };
    $$('[data-theme]').forEach(b => b.onclick = () => { haptic('select'); S.me.theme = b.dataset.theme; render(); save({ theme: b.dataset.theme }); });
    $$('[data-skin]').forEach(b => b.onclick = () => { haptic('select'); S.me.skin = b.dataset.skin; render(); save({ skin: b.dataset.skin }); });
    $$('[data-lang]').forEach(b => b.onclick = () => { haptic('select'); S.lang = b.dataset.lang; render(); save({ lang: S.lang }); });
  }

  // ---------------- Telegram Back ----------------
  function setBackButton() {
    if (!tg || !tg.BackButton) return;
    if ($('#sheet-root').firstChild) tg.BackButton.show(); else tg.BackButton.hide();
  }
  if (tg && tg.BackButton) tg.BackButton.onClick(() => { if ($('#sheet-root').firstChild) closeSheet(); });

  // ---------------- Dawıslı sóylesiw (WebRTC) ----------------
  const Voice = {
    stream: null, on: false, pcs: new Map(), audios: new Map(), speaker: true, ice: [{ urls: ['stun:stun.l.google.com:19302', 'stun:stun1.l.google.com:19302'] }],
    async toggle() {
      if (this.on) { this.stop(); return; }
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) return toast(t('mic_denied'), 'err');
      try { this.stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true } }); }
      catch (e) { toast(t('mic_denied'), 'err'); haptic('error'); return; }
      this.on = true; haptic('success'); toast('🎙 ' + t('mic_on'));
      send({ t: 'voice', on: true });
      this.callAll(); updateGame();
    },
    stop() {
      if (this.stream) this.stream.getTracks().forEach(x => x.stop());
      this.stream = null; this.on = false; send({ t: 'voice', on: false });
      toast(t('mic_off')); this.callAll(); updateGame();
    },
    callAll() { if (!S.room) return; for (const p of S.room.players) if (p.id !== S.me.id && p.online) this.call(p.id); },
    newPc(peer) {
      this.drop(peer, true);
      const pc = new RTCPeerConnection({ iceServers: this.ice });
      pc.onicecandidate = e => { if (e.candidate) send({ t: 'rtc', to: peer, data: { type: 'ice', c: e.candidate } }); };
      pc.ontrack = e => this.attach(peer, e.streams[0] || new MediaStream([e.track]));
      pc.onconnectionstatechange = () => { if (pc.connectionState === 'failed') this.drop(peer); };
      this.pcs.set(peer, pc);
      return pc;
    },
    async call(peer) {
      try {
        const pc = this.newPc(peer);
        if (this.stream) this.stream.getTracks().forEach(tr => pc.addTrack(tr, this.stream));
        else pc.addTransceiver('audio', { direction: 'recvonly' });
        await pc.setLocalDescription(await pc.createOffer());
        send({ t: 'rtc', to: peer, data: { type: 'offer', sdp: pc.localDescription } });
      } catch (e) { console.warn('rtc call', e); }
    },
    async onSignal(from, d) {
      try {
        let pc = this.pcs.get(from);
        if (d.type === 'offer') {
          if (pc && pc.signalingState === 'have-local-offer' && String(S.me.id) < String(from)) return;
          pc = this.newPc(from);
          await pc.setRemoteDescription(d.sdp);
          if (this.stream) this.stream.getTracks().forEach(tr => pc.addTrack(tr, this.stream));
          await pc.setLocalDescription(await pc.createAnswer());
          send({ t: 'rtc', to: from, data: { type: 'answer', sdp: pc.localDescription } });
        } else if (d.type === 'answer' && pc && pc.signalingState === 'have-local-offer') await pc.setRemoteDescription(d.sdp);
        else if (d.type === 'ice' && pc) await pc.addIceCandidate(d.c).catch(() => {});
      } catch (e) { console.warn('rtc signal', e); }
    },
    attach(peer, stream) {
      let a = this.audios.get(peer);
      if (!a) { a = document.createElement('audio'); a.autoplay = true; a.setAttribute('playsinline', ''); $('#audio-root').appendChild(a); this.audios.set(peer, a); }
      a.srcObject = stream; a.muted = !this.speaker;
      a.play().catch(() => { document.addEventListener('click', () => a.play().catch(() => {}), { once: true }); });
    },
    setSpeaker(v) { this.speaker = v; for (const a of this.audios.values()) a.muted = !v; },
    drop(peer, keepAudio) {
      const pc = this.pcs.get(peer); if (pc) { try { pc.close(); } catch (e) { /* */ } this.pcs.delete(peer); }
      if (!keepAudio) { const a = this.audios.get(peer); if (a) { a.srcObject = null; a.remove(); this.audios.delete(peer); } }
    },
    reset() {
      for (const id of [...this.pcs.keys()]) this.drop(id);
      for (const id of [...this.audios.keys()]) this.drop(id);
      if (this.stream) this.stream.getTracks().forEach(x => x.stop());
      this.stream = null; this.on = false;
    },
  };

  // ---------------- Iske túsiriw ----------------
  async function boot() {
    pinDefs();
    const me = await api('/me');
    if (me.error) {
      $('#app').innerHTML = `<div class="glass empty-st" style="margin-top:30vh"><div class="e">⚠️</div><b>Telegram arqalı ashıń</b><p>${esc(me.error)}</p></div>`;
      return;
    }
    S.me = me.user; S.bot = me.bot; S.appShort = me.appShort;
    if (me.ice && me.ice.length) Voice.ice = me.ice;
    S.lang = me.user.lang || 'kaa';
    connect();
    const q = new URLSearchParams(location.search);
    const sp = (tg && tg.initDataUnsafe && tg.initDataUnsafe.start_param) || me.startParam || '';
    const roomCode = q.get('room') || (sp.startsWith('r_') ? sp.slice(2) : '');
    const mode = q.get('mode');
    const tab = q.get('tab');
    if (tab === 'tournament' || sp === 'tournament') S.tab = 'tour';
    else if (tab === 'settings') S.tab = 'settings';
    api('/tournaments').then(r => { if (!r.error) { S.tours = r.tournaments; S.news = r.news; if (!S.room && S.tab === 'tour') render(); } });
    if (!roomCode && !mode) render();
    await Promise.race([wsReady, sleep(5000)]);
    if (roomCode && (!S.room || S.room.code !== roomCode.toUpperCase())) send({ t: 'join', code: roomCode });
    else if (mode && !S.room) startMode(mode);
    if (!S.room) setTimeout(() => { if (!S.room && !$('#tabbar').innerHTML) render(); }, 1200);
    history.replaceState(null, '', location.pathname);
  }
  boot();
})();
