{
  const S = window.SITE, $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---- settings from config.js ----
  $$('[data-login]').forEach(a => { a.href = S.app + '/login'; });
  $$('[data-buy]').forEach(a => {
    const plan = a.dataset.buy;
    if (S.signupOpen) { a.href = S.app + '/signup' + (plan ? '?plan=' + plan : ''); return; }
    if (S.email) { a.href = 'mailto:' + S.email + '?subject=' + encodeURIComponent('Expensilyst account'); a.textContent = 'Request an account'; return; }
    a.href = '/pricing.html#opening'; a.textContent = 'See pricing';
    a.parentElement.querySelectorAll('.line[href="/pricing.html"]').forEach(x => { x.hidden = true; });
    if (location.pathname.startsWith('/pricing')) { a.textContent = 'Opening soon'; a.removeAttribute('href'); a.setAttribute('aria-disabled', 'true'); }
  });
  for (const k of ['month', 'year']) $$('[data-price=' + k + ']').forEach(e => { if (S.price[k]) e.textContent = S.price[k]; else e.closest('[data-plan]').classList.add('unset'); });
  $$('[data-price-note]').forEach(e => { e.textContent = S.price.note; });
  $$('[data-if=open]').forEach(e => { e.hidden = !S.signupOpen; });
  $$('[data-if=closed]').forEach(e => { e.hidden = S.signupOpen; });
  $$('[data-if=email]').forEach(e => { e.hidden = !S.email; });
  $$('[data-if=no-email]').forEach(e => { e.hidden = !!S.email; });
  $$('[data-email]').forEach(a => { if (S.email) { a.href = 'mailto:' + S.email; a.textContent = S.email; } });
  $$('[data-company]').forEach(e => { e.textContent = S.company || e.textContent; });
  $$('[data-company-details]').forEach(e => { e.textContent = S.companyDetails; });
  $$('[data-draft]').forEach(e => { e.hidden = !!(S.company && S.email); });
  $$('[data-year]').forEach(e => { e.textContent = new Date().getFullYear(); });

  // ---- menu on a phone ----
  const menu = $('#menu'), nav = $('#nav');
  menu?.addEventListener('click', () => { const on = nav.classList.toggle('on'); menu.setAttribute('aria-expanded', on); });
  nav?.addEventListener('click', e => { if (e.target.closest('a')) { nav.classList.remove('on'); menu.setAttribute('aria-expanded', false); } });

  // ---- one receipt, read three ways ----
  const RECEIPTS = {
    fuel: { shop: 'Kingsway Fuels', place: 'Service station', date: '14 Dec 2026', lines: [['Unleaded 38.0 L', '54.00']], net: '45.00', vat: '9.00', rate: '20%', total: '54.00', cat: 'Fuel', paid: 'Company card' },
    hotel: { shop: 'The Harbour Inn', place: 'Hotel and dining', date: '9 Dec 2026', lines: [['Room, 1 night', '102.00'], ['Breakfast', '18.00']], net: '100.00', vat: '20.00', rate: '20%', total: '120.00', cat: 'Accommodation', paid: 'Personal card' },
    train: { shop: 'Coastline Rail', place: 'Ticket office', date: '2 Dec 2026', lines: [['Day return', '38.60']], net: '38.60', vat: '0.00', rate: '0%', total: '38.60', cat: 'Travel', paid: 'Company card' },
  };
  const wait = ms => new Promise(ok => setTimeout(ok, ms));
  // Calls work(element) the first time an element is well in view.
  const onView = (els, work) => {
    const seen = new IntersectionObserver(list => list.forEach(e => { if (e.isIntersecting) { seen.unobserve(e.target); work(e.target); } }), { threshold: 0.45 });
    els.forEach(e => e && seen.observe(e));
  };
  const fill = (root, r) => {
      const set = (k, v) => $$('[data-r=' + k + ']', root).forEach(e => { e.textContent = v; });
      for (const k of ['shop', 'place', 'date', 'cat', 'paid', 'rate']) set(k, r[k]);
      for (const k of ['net', 'vat', 'total']) set(k, '£' + r[k]);
      $('[data-lines]', root).replaceChildren(...r.lines.map(([a, b]) => { const p = document.createElement('p'); p.append(Object.assign(document.createElement('span'), { textContent: a }), Object.assign(document.createElement('span'), { textContent: b })); return p; }));
  };
  const demo = $('#demo');
  if (demo) {
    const read = () => { if (calm) return; demo.classList.remove('reading'); void demo.offsetWidth; demo.classList.add('reading'); };
    const show = id => {
      fill(demo, RECEIPTS[id]); read();
      $$('[data-show]').forEach(b => b.setAttribute('aria-pressed', b.dataset.show === id));
    };
    $$('[data-show]').forEach(b => b.addEventListener('click', () => show(b.dataset.show)));
    onView([demo], read);
  }

  // ---- switching company ----
  const COMPANIES = {
    north: { name: 'Northfield Joinery Ltd', a: '#19D4B1', spent: '£4,286.40', vat: '£612.18', check: '7', rows: [['Timber Direct', 'Materials', '£842.10'], ['Kingsway Fuels', 'Fuel', '£54.00'], ['Trade Tools', 'Equipment', '£219.99']] },
    let: { name: 'Harbour Lettings Ltd', a: '#FFC857', spent: '£1,934.75', vat: '£188.40', check: '3', rows: [['Bay Plumbing', 'Repairs', '£360.00'], ['Spotless Services', 'Cleaning', '£144.00'], ['Town Locksmith', 'Repairs', '£96.00']] },
    studio: { name: 'Studio Eleven Ltd', a: '#FF8E72', spent: '£872.30', vat: '£121.05', check: '1', rows: [['Paper & Print', 'Stationery', '£66.00'], ['Coastline Rail', 'Travel', '£38.60'], ['Cloud Fonts', 'Software', '£48.00']] },
  };
  const board = $('#board');
  $$('[data-company-tab]').forEach(b => b.addEventListener('click', () => {
    const c = COMPANIES[b.dataset.companyTab];
    board.style.setProperty('--a', c.a);
    for (const k of ['name', 'spent', 'vat', 'check']) $('[data-b=' + k + ']', board).textContent = c[k];
    $$('#rows tr').forEach((tr, i) => c.rows[i].forEach((v, j) => { tr.cells[j].textContent = v; }));
    $$('[data-company-tab]').forEach(x => x.setAttribute('aria-pressed', x === b));
  }));

  // ---- following a drive ----
  const road = $('#road'), play = $('#play');
  if (road && play) {
    const len = road.getTotalLength(), car = $('#car'), done = $('#done'), seek = $('#seek'), miles = $('#miles'), clock = $('#clock');
    done.style.strokeDasharray = len;
    // Minutes on the road at every twentieth of the route, so the clock runs
    // slower through town than on the A27. Then: where each road begins.
    const MINUTES = [0.0, 4.6, 8.1, 11.1, 12.5, 13.8, 15.4, 16.7, 18.1, 19.6, 21.2, 22.8, 24.7, 26.7, 28.5, 30.3, 32.3, 34.8, 37.1, 40.2, 43.3], ROADS = [[0, 'A270'], [0.155, 'A27'], [0.819, 'A2270']];
    let at = 0.62, last = 0, frame = 0;
    const draw = () => {
      const p = road.getPointAtLength(len * at), i = Math.min(19, Math.floor(at * 20)), m = Math.floor(8 * 60 + 12 + MINUTES[i] + (MINUTES[i + 1] - MINUTES[i]) * (at * 20 - i));
      $('#on').textContent = 'On the ' + ROADS.findLast(x => x[0] <= at)[1];
      car.setAttribute('transform', `translate(${p.x} ${p.y})`); done.style.strokeDashoffset = len * (1 - at);
      miles.textContent = (23.7 * at).toFixed(1); clock.textContent = String(Math.floor(m / 60)).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0'); seek.value = Math.round(at * 1000);
    };
    const stop = () => { cancelAnimationFrame(frame); frame = 0; play.textContent = 'Play drive'; };
    const step = t => { at = Math.min(1, at + (t - last) / 10000); last = t; draw(); if (at < 1) frame = requestAnimationFrame(step); else stop(); };
    play.addEventListener('click', () => {
      if (frame) return stop();
      if (at >= 1) at = 0;
      if (calm) { at = 1; return draw(); }
      play.textContent = 'Pause'; last = performance.now(); frame = requestAnimationFrame(step);
    });
    seek.addEventListener('input', () => { stop(); at = seek.value / 1000; draw(); });
    draw();
    // Drives by itself once, the first time the map comes into view.
    if (!calm) onView([road.closest('.map')], () => { if (!frame) { at = 0; play.click(); } });
  }

  // ---- the phone at the top: one receipt after another ----
  const scan = $('#scan'), pause = $('#pause');
  if (scan && !calm) {
    const order = ['fuel', 'hotel', 'train'], hold = $('#hold');
    let paused = false, inView = true;
    new IntersectionObserver(l => { inView = l.at(-1).isIntersecting; }).observe(scan);
    const step = async (name, ms, text) => {
      while (paused || !inView || document.hidden) await wait(200);
      scan.dataset.step = name; if (text) hold.textContent = text; await wait(ms);
    };
    scan.classList.add('live'); scan.dataset.step = 'start'; pause.hidden = false;
    pause.addEventListener('click', () => { paused = !paused; pause.classList.toggle('off', paused); pause.ariaLabel = paused ? 'Play animation' : 'Pause animation'; });
    (async () => {
      for (let i = 0; ; i = (i + 1) % order.length) {
        await step('start', 60, 'Looking for a receipt'); fill(scan, RECEIPTS[order[i]]);
        await step('in', 950); await step('lock', 550, 'Hold steady'); await step('scan', 1550); await step('snap', 420, 'Got it');
        await step('read', 3400); await step('out', 550);
      }
    })();
  }
  if (!calm) onView([...$$('.ways svg'), $('.sheet')], e => e.classList.add('go'));
}
