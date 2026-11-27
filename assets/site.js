/* Caring Hands Dental Centre - concept build by Portside Digital */
(function () {
  var root = document.documentElement;
  // theme
  document.querySelectorAll('.theme-toggle').forEach(function (b) {
    b.addEventListener('click', function () {
      var t = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', t);
      try { localStorage.setItem('chd-theme', t); } catch (e) {}
    });
  });
  // mobile menu
  var burger = document.querySelector('.burger');
  if (burger) {
    burger.addEventListener('click', function () {
      var open = document.body.classList.toggle('menu-open');
      burger.setAttribute('aria-expanded', open);
      document.querySelector('.mobile-menu').setAttribute('aria-hidden', !open);
    });
    document.querySelectorAll('.mobile-menu a.m-link').forEach(function (a, i) { a.style.transitionDelay = (0.08 + i * 0.05) + 's'; });
  }

  // Trinidad time (UTC-4, no DST)
  function ttNow() { var d = new Date(); return new Date(d.getTime() + d.getTimezoneOffset() * 60000 - 4 * 3600000); }
  var HOURS = { 0: null, 1: [8, 16], 2: [8, 16], 3: [8, 16], 4: [8, 16], 5: [8, 16], 6: [8, 14] };
  var DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  var DAYS_L = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  var MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  function fmtH(h) { var hh = Math.floor(h), m = Math.round((h - hh) * 60); var ap = hh >= 12 ? 'pm' : 'am'; var x = hh % 12 || 12; return x + (m ? ':' + String(m).padStart(2, '0') : '') + ' ' + ap; }
  var st = document.querySelector('[data-status]');
  if (st) {
    var n = ttNow(), d = n.getDay(), h = n.getHours() + n.getMinutes() / 60, today = HOURS[d];
    var open = today && h >= today[0] && h < today[1];
    var msg, sub;
    if (open) { msg = 'Open now'; sub = 'Until ' + fmtH(today[1]) + ' today'; }
    else {
      var k = 0, nd, nh;
      for (k = (today && h < today[0]) ? 0 : 1; k < 8; k++) { nd = (d + k) % 7; nh = HOURS[nd]; if (nh) break; }
      msg = 'Closed now'; sub = 'Opens ' + (k === 0 ? 'today' : k === 1 ? 'tomorrow' : DAYS_L[nd]) + ' at ' + fmtH(nh[0]);
      st.classList.add('closed');
    }
    st.querySelector('[data-msg]').textContent = msg;
    st.querySelector('small').textContent = sub;
    var wk = document.querySelector('.week');
    if (wk) { var cell = wk.children[(d + 6) % 7]; if (cell) cell.classList.add('today'); }
  }

  // horizontal accordion
  document.querySelectorAll('.acc-h').forEach(function (acc) {
    var items = acc.querySelectorAll('a');
    items.forEach(function (a) {
      function on() { items.forEach(function (x) { x.classList.toggle('on', x === a); }); }
      a.addEventListener('mouseenter', on); a.addEventListener('focus', on);
    });
  });

  // reveal on enter
  var io = 'IntersectionObserver' in window ? new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }) : null;
  document.querySelectorAll('.rv,.sc').forEach(function (el) { io ? io.observe(el) : el.classList.add('in'); });

  // word reveal (scroll position read via IntersectionObserver thresholds)
  var stmt = document.querySelector('.statement[data-reveal]');
  if (stmt) {
    var words = [];
    (function split(node) {
      Array.prototype.slice.call(node.childNodes).forEach(function (c) {
        if (c.nodeType === 3) {
          var frag = document.createDocumentFragment();
          c.textContent.split(/(\s+)/).forEach(function (p) {
            if (!p) return;
            if (/^\s+$/.test(p)) frag.appendChild(document.createTextNode(p));
            else { var s = document.createElement('span'); s.className = 'w'; s.textContent = p; frag.appendChild(s); words.push(s); }
          });
          node.replaceChild(frag, c);
        } else if (c.nodeType === 1 && !c.classList.contains('pill-img')) split(c);
      });
    })(stmt);
    var th = []; for (var i = 0; i <= 40; i++) th.push(i / 40);
    if (matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) words.forEach(function (w) { w.classList.add('on'); });
    else new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        var r = e.boundingClientRect, vh = innerHeight;
        var p = Math.min(1, Math.max(0, (vh * 0.85 - r.top) / (r.height + vh * 0.3)));
        var nOn = Math.round(p * words.length * 1.25);
        words.forEach(function (w, j) { w.classList.toggle('on', j < nOn); });
      });
    }, { threshold: th, rootMargin: '0px 0px 0px 0px' }).observe(stmt);
  }

  // FAQ filter
  var fq = document.getElementById('faq-q');
  if (fq) {
    var tabs = document.querySelectorAll('.tab'), cat = 'all';
    var qs = document.querySelectorAll('details.q[data-cat]'), empty = document.querySelector('.empty');
    function run() {
      var term = fq.value.trim().toLowerCase(), shown = 0;
      qs.forEach(function (q) {
        var ok = (cat === 'all' || q.dataset.cat === cat) && (!term || q.textContent.toLowerCase().indexOf(term) > -1);
        q.hidden = !ok; if (ok) shown++;
      });
      empty.hidden = shown > 0;
    }
    fq.addEventListener('input', run);
    tabs.forEach(function (t) { t.addEventListener('click', function () { cat = t.dataset.cat; tabs.forEach(function (x) { x.setAttribute('aria-pressed', x === t); }); run(); }); });
  }

  // ---------- booking wizard ----------
  var bk = document.getElementById('booking');
  if (!bk) return;
  var state = { service: null, serviceLabel: null, date: null, time: null };
  var stepEls = bk.querySelectorAll('[data-step]'), prog = bk.querySelectorAll('.progress div');
  var back = bk.querySelector('[data-back]'), next = bk.querySelector('[data-next]'), cur = 1;
  var sum = { service: document.getElementById('s-service'), when: document.getElementById('s-when'), who: document.getElementById('s-who') };
  function setSum(el, v) { el.textContent = v || 'Not chosen yet'; el.classList.toggle('empty-v', !v); }
  function canNext() {
    if (cur === 1) return !!state.service;
    if (cur === 2) return !!(state.date && state.time);
    return true;
  }
  function show(n) {
    cur = n;
    stepEls.forEach(function (s) { s.hidden = +s.dataset.step !== n; });
    prog.forEach(function (p, i) { p.classList.toggle('on', i < n); });
    back.style.visibility = n > 1 && n < 4 ? 'visible' : 'hidden';
    bk.querySelector('.step-nav').hidden = n === 4;
    next.querySelector('.lbl').textContent = n === 3 ? 'Request visit' : 'Continue';
    next.disabled = !canNext();
    var top = bk.getBoundingClientRect().top + scrollY - 100;
    if (scrollY > top) scrollTo({ top: top, behavior: 'smooth' });
  }
  // step 1
  bk.querySelectorAll('input[name="service"]').forEach(function (r) {
    r.addEventListener('change', function () {
      state.service = r.value; state.serviceLabel = r.dataset.label; setSum(sum.service, state.serviceLabel); next.disabled = !canNext();
    });
  });
  var pre = new URLSearchParams(location.search).get('service');
  if (pre) { var r0 = bk.querySelector('input[name="service"][value="' + pre + '"]'); if (r0) { r0.checked = true; r0.dispatchEvent(new Event('change')); } }
  // step 2
  var daysEl = document.getElementById('days'), slotsEl = document.getElementById('slots'), slotNote = document.getElementById('slot-note');
  var base = ttNow(); base.setHours(0, 0, 0, 0);
  function seeded(s) { var x = Math.sin(s) * 10000; return x - Math.floor(x); }
  for (var k = 1, made = 0; made < 14 && k < 30; k++) {
    var dd = new Date(base); dd.setDate(base.getDate() + k);
    if (!HOURS[dd.getDay()]) continue; made++;
    var b = document.createElement('button'); b.type = 'button'; b.className = 'day';
    b.innerHTML = DAYS[dd.getDay()] + '<b>' + dd.getDate() + '</b>' + MONTHS[dd.getMonth()];
    b.dataset.iso = dd.toISOString().slice(0, 10); b.dataset.dow = dd.getDay(); b.setAttribute('aria-pressed', 'false');
    b.setAttribute('aria-label', DAYS_L[dd.getDay()] + ' ' + dd.getDate() + ' ' + MONTHS[dd.getMonth()]);
    daysEl.appendChild(b);
  }
  daysEl.addEventListener('click', function (e) {
    var b = e.target.closest('.day'); if (!b) return;
    daysEl.querySelectorAll('.day').forEach(function (x) { x.setAttribute('aria-pressed', x === b); });
    var dt = new Date(b.dataset.iso + 'T12:00:00');
    state.date = { iso: b.dataset.iso, label: DAYS_L[+b.dataset.dow] + ' ' + dt.getDate() + ' ' + MONTHS[dt.getMonth()] };
    state.time = null; renderSlots(+b.dataset.dow, b.dataset.iso); upd2();
  });
  function renderSlots(dow, iso) {
    slotsEl.innerHTML = ''; var hrs = HOURS[dow], seed = +iso.replace(/-/g, '');
    for (var t = hrs[0], i = 0; t < hrs[1] - 0.49; t += 0.5, i++) {
      var s = document.createElement('button'); s.type = 'button'; s.className = 'slot'; s.textContent = fmtH(t); s.dataset.t = t;
      s.setAttribute('aria-pressed', 'false');
      if (seeded(seed + i * 7.3) < 0.3 || t === 12) s.disabled = true;
      slotsEl.appendChild(s);
    }
    slotNote.textContent = dow === 6 ? 'Saturday hours are 8:00 am to 2:00 pm.' : 'Weekday hours are 8:00 am to 4:00 pm. Crossed-out times are sample bookings.';
  }
  slotsEl.addEventListener('click', function (e) {
    var s = e.target.closest('.slot'); if (!s || s.disabled) return;
    slotsEl.querySelectorAll('.slot').forEach(function (x) { x.setAttribute('aria-pressed', x === s); });
    state.time = { t: +s.dataset.t, label: s.textContent }; upd2();
  });
  function upd2() { setSum(sum.when, state.date ? state.date.label + (state.time ? ', ' + state.time.label : '') : ''); next.disabled = !canNext(); }
  // step 3 validation
  function validate() {
    var ok = true;
    [['f-name', function (v) { return v.trim().length > 1; }], ['f-phone', function (v) { return v.replace(/\D/g, '').length >= 7; }], ['f-email', function (v) { return !v || /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v); }]].forEach(function (p) {
      var el = document.getElementById(p[0]), good = p[1](el.value);
      el.closest('.field').classList.toggle('bad', !good); if (!good && ok) { el.focus(); ok = false; }
    });
    return ok;
  }
  ['f-name', 'f-phone'].forEach(function (id) { document.getElementById(id).addEventListener('input', function (e) { setSum(sum.who, (document.getElementById('f-name').value.trim()) || ''); e.target.closest('.field').classList.remove('bad'); }); });
  back.addEventListener('click', function () { show(cur - 1); });
  next.addEventListener('click', function () {
    if (cur < 3) return show(cur + 1);
    if (!validate()) return;
    var ref = 'CHD-' + Math.random().toString(36).slice(2, 6).toUpperCase();
    document.getElementById('c-ref').textContent = ref;
    document.getElementById('c-name').textContent = document.getElementById('f-name').value.trim().split(' ')[0];
    document.getElementById('c-what').textContent = state.serviceLabel;
    document.getElementById('c-when').textContent = state.date.label + ' at ' + state.time.label;
    // ics
    var hh = Math.floor(state.time.t), mm = (state.time.t % 1) ? '30' : '00';
    var startUtc = state.date.iso.replace(/-/g, '') + 'T' + String(hh + 4).padStart(2, '0') + mm + '00Z';
    var endH = state.time.t + 0.5, eh = Math.floor(endH), em = (endH % 1) ? '30' : '00';
    var endUtc = state.date.iso.replace(/-/g, '') + 'T' + String(eh + 4).padStart(2, '0') + em + '00Z';
    var ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Caring Hands Dental//Concept//EN', 'BEGIN:VEVENT', 'UID:' + ref + '@caringhandsdental', 'DTSTAMP:' + startUtc, 'DTSTART:' + startUtc, 'DTEND:' + endUtc,
      'SUMMARY:Dental visit: ' + state.serviceLabel, 'LOCATION:Caring Hands Dental Centre\\, Cor. Eastern Main Rd & Lower Railway Rd\\, Arouca', 'DESCRIPTION:Request ' + ref + '. Call 868-222-2273 to change.', 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
    document.getElementById('c-ics').href = 'data:text/calendar;charset=utf-8,' + encodeURIComponent(ics);
    show(4);
  });
  show(1);
})();
