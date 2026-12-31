// The tappable iPhone on the home page. Every picture and clip is the Renuo app itself, showing made-up sample data.
(() => {
const app = document.getElementById('app'), note = document.getElementById('said'), calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const TABS = [['today', 'Today'], ['plan', 'Plan'], ['coach', 'Coach'], ['lunch', 'Food'], ['prog', 'Progress']];
// name: [picture or clip, what it shows, places to tap: [label, goes to, left, top, width, height in %], tab bar in view, line under the phone]
const S = {
  today: ['/h/img/r-today.webp', 'Today: a clear morning sky, the sun on its path and a tempo run up next', [['Ask your coach', 'coach', 3.6, 86.3, 92.8, 4.4]], 1],
  plan: ['/h/img/r-plan.webp', 'Plan: week 1, three days done, a tempo run today', [], 1],
  coach: ['/h/day/app-coach.mp4', 'Coach: asked to move today’s tempo run to tomorrow, it changes the plan and offers Undo', [], 1, 'A real answer from the free coach. The wait is cut short.'],
  lunch: ['/h/img/r-lunch.webp', 'Food: 1,842 calories left and a Greek chicken plate next', [['Ate it', 'food', 8, 75.4, 46, 4.8]], 1, 'Tap Ate it.'],
  food: ['/h/img/r-food.webp', 'Food after lunch: 1,248 calories left and yogurt next', [], 1, 'Lunch is logged. The ring and the bars moved.'],
  prog: ['/h/img/r-prog.webp', 'Progress: 14 weeks to a half marathon, and this week’s sleep, recovery, training and fuel', [['Wins', 'wins', 65, 17.4, 31, 3.6]], 1],
  wins: ['/h/img/r-wins.webp', 'Wins: a week wrapped with 3 new records', [['Overview', 'prog', 4.6, 17.4, 30, 3.6]], 1],
  call: ['/h/img/r-call.webp', 'Coach’s Call: recovered and ready, go ahead as planned', [['Close', 'today', 85, 8, 11.500, 5.800], ['Let’s go', 'today', 4.6, 90.2, 91, 5.400]], 0, 'Slept well: go ahead as planned.'],
  low: ['/h/img/r-low.webp', 'Coach’s Call: recovery first, with rest today, a lighter version or keep my plan', [['Close', 'today', 85, 8, 11.500, 5.800], ['Keep my plan', 'today', 51, 90.4, 44.600, 5.200]], 0, 'Slept badly: rest, go lighter or keep your plan. You choose.'],
  scroll: ['/h/day/app-today.mp4', 'Scrolling Today from the sky to the rings', [], 1],
  set: ['/h/day/app-set.mp4', 'Logging a set of bench press, then the rest timer starts', [['Hide', 'today', 79, 8, 17, 5.800]], 0],
  run: ['/h/day/app-run.mp4', 'Replaying a run over two bridges in downtown Jacksonville on the dark map', [['Close', 'today', 84, 7, 14, 6.500]], 0],
  ghost: ['/h/day/app-ghost.mp4', 'Racing a past run on the map and finishing 420 yards ahead', [['Back', 'today', 4, 6, 12, 5.500]], 1],
  spirit: ['/h/day/app-spirit.mp4', 'A verse for the morning, then a breath prayer', [['Close', 'today', 4, 6.500, 12, 5.800]], 0, 'Only if you turn faith on.'] };
const owner = { food: 'lunch', wins: 'prog', scroll: 'today', ghost: 'today' };
app.innerHTML = '<div class="views"></div><div class="taps"></div>';
const views = app.firstChild, taps = app.lastChild, made = {};
const view = n => { if (made[n]) return made[n]; const [src, alt] = S[n], v = document.createElement(src.endsWith('mp4') ? 'video' : 'img'); if (v.tagName === 'VIDEO') { v.muted = true; v.playsInline = true; v.poster = src.replace('mp4', 'jpg'); v.preload = 'auto'; v.setAttribute('aria-label', alt); } else v.alt = alt; v.src = src; views.append(v); return made[n] = v; };
const btn = (label, to, x, y, w, h, on) => `<button type="button" data-to="${to}" aria-label="${label}"${on ? ' aria-current="page"' : ''} style="left:${x}%;top:${y}%;width:${w}%;height:${h}%"></button>`;
let cur = '';
const go = (n, focus) => { const v = view(n), s = S[n]; cur = n; Object.entries(made).forEach(([k, e]) => { const on = k === n; e.classList.toggle('on', on); on ? e.removeAttribute('aria-hidden') : e.setAttribute('aria-hidden', 'true'); if (!on && e.pause) e.pause(); });
  if (v.play) { if (calm) { const end = () => v.currentTime = Math.max(0, v.duration - .1); v.readyState ? end() : v.addEventListener('loadedmetadata', end, { once: true }); } else { v.currentTime = 0; v.play().catch(() => {}); } }
  taps.innerHTML = s[2].map(t => btn(...t)).join('') + (s[3] ? TABS.map(([k, l], i) => btn(l, k, 5 + i * 18, 91.300, 18, 6.500, (owner[n] || n) === k)).join('') : '');
  note.textContent = s[4] || ''; document.querySelectorAll('[data-show]').forEach(b => b.setAttribute('aria-pressed', b.dataset.show === n)); if (focus) { const b = taps.querySelector('[aria-current]') || taps.firstChild; if (b) b.focus({ preventScroll: true }); } };
taps.onclick = e => { const b = e.target.closest('button'); if (b) go(b.dataset.to, true); };
document.querySelectorAll('[data-show]').forEach(b => b.onclick = () => { go(b.dataset.show); const r = app.getBoundingClientRect(); if (r.top < -r.height * .35) scrollBy({ top: r.top - 60, behavior: calm ? 'auto' : 'smooth' }); });
go('today'); ['lunch', 'call', 'low'].forEach(view);
new IntersectionObserver(e => { const v = made[cur]; if (v && v.play && !v.ended && !calm) e[0].isIntersecting ? v.play().catch(() => {}) : v.pause(); }).observe(app);
})();
