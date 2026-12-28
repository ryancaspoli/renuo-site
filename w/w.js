// Shows a shared workout. It is read from the part of the address after the #, in this browser only.
// Everything in it is untrusted: it goes on the page as text, never as HTML, and is never sent, stored or logged.
(() => {
  const $ = id => document.getElementById(id);
  const ios = /iPhone|iPad|iPod/.test(navigator.userAgent) || (/Mac/.test(navigator.userAgent) && navigator.maxTouchPoints > 1);
  const us = /-(US|LR|MM)$/i.test(navigator.language || 'en-US') || navigator.language === 'en';
  const text = (v, n) => typeof v === 'string' ? v.replace(/[\u0000-\u001f\u007f\u200b-\u200f\u202a-\u202e\u2060-\u206f]/g, ' ').trim().slice(0, n) : '';
  const num = (v, max) => typeof v === 'number' && Number.isFinite(v) && v > 0 && v <= max ? v : 0;
  const weight = kg => us ? `${+(kg * 2.2046226).toFixed(kg * 2.2046226 % 1 > .05 && kg * 2.2046226 % 1 < .95 ? 1 : 0)} lb` : `${+kg.toFixed(1)} kg`;
  const add = (to, tag, t) => { const e = document.createElement(tag); e.textContent = t; to.append(e); return e; };

  function read(code) {
    if (!/^[A-Za-z0-9_-]{4,12000}$/.test(code)) return null;
    try {
      const raw = atob(code.replace(/-/g, '+').replace(/_/g, '/'));
      const w = JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(Uint8Array.from(raw, c => c.charCodeAt(0))));
      return w && typeof w === 'object' && w.v === 1 && text(w.t, 80) ? w : null;
    } catch { return null; }
  }
  function when(d) {
    const p = /^(\d{4})-(\d\d)-(\d\d)/.exec(typeof d === 'string' ? d : '');
    if (!p) return '';
    const day = new Date(+p[1], p[2] - 1, +p[3]);
    return day.getMonth() === p[2] - 1 && day.getDate() === +p[3] ? day.toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' }) : '';
  }
  function show() {
    const code = location.hash.slice(1), w = read(code), open = $('open');
    open.hidden = !(w && ios); open.removeAttribute('href');
    if (w) open.href = 'renuo://workout/' + code;
    $('card').hidden = !w; $('stats').replaceChildren(); $('moves').replaceChildren(); $('moves').hidden = $('rec').hidden = true;
    const name = w ? text(w.n, 30) : '';
    $('head').textContent = name ? `${name} sent you a workout` : 'A friend sent you a workout';
    $('lead').textContent = w ? (ios ? 'If you have Renuo, open it there.' : 'To open it in Renuo, use this link on an iPhone.') : 'This link doesn’t hold a workout we can show. Ask your friend to send it again.';
    if (!w) return;
    $('title').textContent = text(w.t, 80); $('when').textContent = when(w.d);
    const m = Math.round(num(w.m, 6000)), x = num(w.x, 2e6), k = Math.round(num(w.k, 30000)), h = Math.round(num(w.h, 260));
    const stat = (n, v) => { const d = document.createElement('div'); add(d, 'dt', n); add(d, 'dd', v); $('stats').append(d); };
    if (m) stat('Time', m < 60 ? `${m} min` : `${Math.floor(m / 60)} h ${m % 60} min`);
    if (x) stat('Distance', us ? `${(x / 1609.344).toFixed(2)} mi` : `${(x / 1000).toFixed(2)} km`);
    if (k) stat('Active calories', k.toLocaleString());
    if (h) stat('Avg heart rate', `${h} bpm`);
    if (Array.isArray(w.r)) {
      const label = text(w.r[1], 60), kg = num(w.r[3], 2000), v = kg ? weight(kg) : typeof w.r[2] === 'number' && Number.isFinite(w.r[2]) ? w.r[2].toLocaleString() : text(w.r[2], 40);
      if (label) { $('rec').textContent = 'New record: ' + label + (v ? ', ' + v : ''); $('rec').hidden = false; }
    }
    if (Array.isArray(w.l)) for (const e of w.l.slice(0, 40)) {
      if (!Array.isArray(e) || !text(e[0], 60)) continue;
      const s = Math.round(num(e[1], 100)), r = Math.round(num(e[2], 10000)), kg = num(e[3], 2000), li = document.createElement('li');
      add(li, 'b', text(e[0], 60)); add(li, 'span', [s ? `${s} ${s === 1 ? 'set' : 'sets'}` : '', r ? 'best ' + (kg ? `${weight(kg)} × ${r}` : `${r} reps`) : kg ? weight(kg) : ''].filter(Boolean).join(', ')); $('moves').append(li);
    }
    const o = Math.round(num(w.o, 200)); if (o) add(add($('moves'), 'li', ''), 'span', `and ${o} more`);
    $('moves').hidden = !$('moves').children.length;
  }
  addEventListener('hashchange', show); show();
})();
