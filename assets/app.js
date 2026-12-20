/* Search Sphere Addis (no-server version) — shared header and footer, and every page's interactions.
   Content comes from data.js. Bookings and sign-ups open a ready-written Telegram or WhatsApp message. */
(function () {
  'use strict';

  const { SITE, AREAS, AREA_NOTES, CATEGORIES, EVENT_CATEGORIES, TOPICS, PLANS, PLACES, EVENTS, GUIDES, REVIEWS } = window.SSA;

  // ---------- Language (see i18n.js) ----------
  // English text is written here as usual; in Amharic, i18n.js swaps it on the page.
  // Only dates, money, category names and quick filters are handled in this file.
  const I18N = window.SSA_I18N || { AM: false, CAT: {}, SUB: {}, exact: x => x, start() {}, setLang() {} };
  const AM = I18N.AM, LOC = AM ? 'am-ET' : 'en-GB';
  CATEGORIES.forEach(c => { c.nameEn = c.name; if (AM && I18N.CAT[c.id]) c.name = I18N.CAT[c.id]; });

  // ---------- Helpers ----------
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const birr = n => AM ? Math.round(n).toLocaleString('en-US') + ' ብር' : 'ETB ' + Math.round(n).toLocaleString('en-US');
  const dt = d => new Date(d + 'T12:00');
  const shortDate = d => dt(d).toLocaleDateString(LOC, { weekday: 'short', day: 'numeric', month: 'short' });
  const longDate = d => dt(d).toLocaleDateString(LOC, { weekday: 'long', day: 'numeric', month: 'long' });
  const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const PHONE = /^\+?[\d\s-]{9,18}$/;
  const page = document.body.dataset.page;
  const params = new URLSearchParams(location.search);
  const main = $('#main');

  // ---------- Time in Addis Ababa (UTC+3, no daylight saving) ----------
  const addisNow = () => new Date(Date.now() + 3 * 3600e3);
  const addisDay = (offset = 0) => new Date(Date.now() + 3 * 3600e3 + offset * 86400e3).toISOString().slice(0, 10);
  const addisClock = () => addisNow().toISOString().slice(11, 16);
  const mins = t => { const [h, m] = t.split(':').map(Number); return h * 60 + m; };
  const addDays = (d, n) => new Date(new Date(d + 'T12:00:00Z').getTime() + n * 86400e3).toISOString().slice(0, 10);
  const nightsBetween = (a, b) => Math.round((new Date(b + 'T12:00:00Z') - new Date(a + 'T12:00:00Z')) / 86400e3);
  const BOOK_DAYS = 60;

  // Open now, including late closings after midnight (e.g. 12:00–01:00) carried over from the day before
  function openState(p) {
    const now = addisNow(), day = now.getUTCDay(), t = now.getUTCHours() * 60 + now.getUTCMinutes();
    const today = p.hours[day], yesterday = p.hours[(day + 6) % 7];
    if (yesterday && mins(yesterday[1]) < mins(yesterday[0]) && t < mins(yesterday[1])) return { open: true, until: yesterday[1] };
    if (!today) return { open: false, next: nextOpening(p) };
    const o = mins(today[0]), c = mins(today[1]);
    const open = c > o ? (t >= o && t < c) : (t >= o || t < c);
    return open ? { open: true, until: today[1] === '24:00' ? null : today[1] } : { open: false, next: nextOpening(p) };
  }
  function nextOpening(p) {
    const now = addisNow(), t = now.getUTCHours() * 60 + now.getUTCMinutes();
    for (let i = 0; i < 7; i++) {
      const h = p.hours[(now.getUTCDay() + i) % 7];
      if (h && (i > 0 || mins(h[0]) > t)) return { inDays: i, time: h[0] };
    }
    return null;
  }

  // ---------- Search ----------
  const words = q => q.toLowerCase().split(/\s+/).filter(Boolean);
  // In Amharic the translated text is searched too, so ቦሌ finds Bole
  const matches = (q, ...fields) => { const hay = fields.flat().flatMap(f => [f, I18N.exact(f)]).join(' ').toLowerCase(); return words(q).every(w => hay.includes(w)); };
  // Quick filters match from the start of a word, so "Men" does not catch "women" or "treatment"
  const reEsc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const matchesWords = (q, ...fields) => { const hay = fields.flat().join(' ').toLowerCase(); return words(q).every(w => new RegExp('(^|[^\\p{L}\\p{N}])' + reEsc(w), 'u').test(hay)); };
  const upcoming = () => EVENTS.filter(e => e.date >= addisDay(0)).sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time));

  // ---------- Links ----------
  const placeUrl = slug => 'place.html?slug=' + encodeURIComponent(slug);
  const eventUrl = slug => 'event.html?slug=' + encodeURIComponent(slug);
  const guideUrl = slug => 'guide.html?slug=' + encodeURIComponent(slug);
  function setUrl(file, qs) { try { history.replaceState(null, '', file + (qs.toString() ? '?' + qs : '')); } catch (e) { /* some browsers block this on file:// */ } }

  // ---------- Telegram and WhatsApp messages ----------
  const msgUrl = (via, text) => via === 'telegram'
    ? `https://t.me/${encodeURIComponent(SITE.telegram)}?text=${encodeURIComponent(text)}`
    : `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`;
  const sendButtons = label => `
    <p class="send-label">${esc(label)}</p>
    <div class="send"><button type="submit" class="btn teal" data-via="telegram">Telegram</button><button type="submit" class="btn teal" data-via="whatsapp">WhatsApp</button></div>`;
  // Validates the form, builds the message and opens the chosen app. `build` returns { text, done } or a string error.
  function messageForm(form, build) {
    let via = 'whatsapp';
    form.addEventListener('click', e => { const b = e.target.closest('[data-via]'); if (b) via = b.dataset.via; });
    form.addEventListener('submit', e => {
      e.preventDefault();
      if (e.submitter && e.submitter.dataset.via) via = e.submitter.dataset.via;
      if (!validate(form)) return;
      const r = build(Object.fromEntries(new FormData(form).entries()), form);
      if (typeof r === 'string') { formMsg(form, r, false); return; }
      const url = msgUrl(via, r.text), app = via === 'telegram' ? 'Telegram' : 'WhatsApp';
      window.open(url, '_blank', 'noopener');
      const box = document.createElement('div');
      box.className = 'done';
      box.tabIndex = -1;
      box.innerHTML = `<h3>${esc(r.title || 'Message ready')}</h3><p>${esc(app)} should open with your message written for you. Press send there to finish.</p>${r.done ? `<p>${esc(r.done)}</p>` : ''}
        <p class="small actions-line"><a class="link" href="${esc(url)}" target="_blank" rel="noopener">Open ${esc(app)} again</a><button type="button" class="linkbtn">Change details</button></p>`;
      form.hidden = true;
      form.after(box);
      box.focus();
      $('.linkbtn', box).addEventListener('click', () => { box.remove(); form.hidden = false; });
    });
  }
  const contactLines = d => [`Name: ${d.name}`, `Phone: ${d.phone}`].concat(d.email ? [`Email: ${d.email}`] : []);

  function fieldError(f, msg) {
    f.classList.toggle('invalid', !!msg);
    let e = $('.err', f);
    if (!e) { e = document.createElement('p'); e.className = 'err'; f.appendChild(e); }
    e.textContent = msg || '';
  }
  function validate(form) {
    let first = null;
    $$('.field', form).forEach(f => {
      if (f.hidden) return;
      const el = $('input, select, textarea', f);
      if (!el) return;
      const v = el.value.trim();
      let msg = '';
      if (el.required && !v) msg = el.dataset.msg || 'This field is required.';
      else if (v && el.type === 'email' && !EMAIL.test(v)) msg = 'Enter a valid email address, for example name@example.com.';
      else if (v && el.type === 'tel' && !PHONE.test(v)) msg = 'Enter a valid phone number, for example +251 911 234 567.';
      else if (v && el.type === 'url' && !/^https?:\/\/\S+\.\S+/i.test(v)) msg = 'Enter a full link starting with https://';
      fieldError(f, msg);
      if (msg && !first) first = el;
    });
    if (first) first.focus();
    const m = $('.form-msg', form);
    if (m && !first) m.className = 'form-msg';
    return !first;
  }
  function formMsg(form, text, ok) {
    const m = $('.form-msg', form);
    m.textContent = text;
    m.className = 'form-msg show ' + (ok ? 'ok' : 'bad');
  }
  const contactFields = prefix => `
    <div class="field"><label for="${prefix}-name">Name</label><input id="${prefix}-name" name="name" autocomplete="name" required data-msg="Enter your name."></div>
    <div class="field"><label for="${prefix}-phone">Phone</label><input id="${prefix}-phone" name="phone" type="tel" autocomplete="tel" placeholder="+251 9…" required data-msg="Enter your phone number."></div>`;
  // Photo and map slots are tinted boxes with a label, until real photos are added
  const ph = (label = 'Photo', tone = '', style = '') => `<div class="ph ${tone}" role="img" aria-label="${esc(label)} placeholder"${style ? ` style="${style}"` : ''}><span>${esc(label)}</span></div>`;
  const tones = ['', 'g', 'y'];
  const catName = id => (CATEGORIES.find(c => c.id === id) || { name: id }).name;
  const catBoth = id => { const c = CATEGORIES.find(x => x.id === id); return c ? [c.name, c.nameEn] : id; }; // both languages, for search
  const priceDots = n => `<span aria-label="Price level ${n} of 3">${'●'.repeat(n)}<span style="opacity:.3">${'●'.repeat(3 - n)}</span></span>`;
  function openText(o) {
    if (!o) return '';
    if (o.open) return `<span class="open-badge on">Open now${o.until ? ', until ' + o.until : ''}</span>`;
    const n = o.next;
    const when = !n ? '' : n.inDays === 0 ? `, opens at ${n.time}` : n.inDays === 1 ? `, opens tomorrow at ${n.time}` : `, opens ${new Date(Date.now() + n.inDays * 864e5).toLocaleDateString(LOC, { weekday: 'long' })}`;
    return `<span class="open-badge off">Closed${when}</span>`;
  }
  const rating = p => `<span class="stars">★ ${p.rating.toFixed(1)}</span>${p.reviewCount ? ` (${p.reviewCount})` : ''}`;
  // Call and Map buttons, shown on a place's own page. Map uses the place's own `map` link if it has one, otherwise a Google Maps search for its name and area.
  const telUrl = p => 'tel:' + p.phone.replace(/[^\d+]/g, '');
  const mapUrl = p => p.map || 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(`${p.name}, ${p.area}, Addis Ababa`);
  const ICON = {
    call: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/></svg>',
    map: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/></svg>'
  };
  const placeActions = (p, size = 'small') => `
    <div class="place-actions">
      <a class="btn line ${size}" href="${telUrl(p)}" aria-label="Call ${esc(p.name)}">${ICON.call}Call</a>
      <a class="btn line ${size}" href="${esc(mapUrl(p))}" target="_blank" rel="noopener" aria-label="${esc(p.name)} on the map (opens in a new tab)">${ICON.map}Map</a>
    </div>`;
  const placeCard = (p, i = 0) => `
    <a class="card" href="${placeUrl(p.slug)}">
      ${ph('Photo', tones[i % 3])}
      <span class="kicker">${esc(catName(p.category))}${p.featured ? '<span class="feat-tag">Featured</span>' : ''}</span>
      <h3>${esc(p.name)}</h3>
      <span class="meta-row"><span>${esc(p.area)}</span>${priceDots(p.price)}${rating(p)}</span>
      ${p.category === 'hotels' ? '' : openText(openState(p))}
    </a>`;
  const rowCard = (p, i = 0) => `
    <a class="row-card" href="${placeUrl(p.slug)}">${ph('Photo', tones[i % 3])}
      <span><span class="kicker">${esc(catName(p.category))}</span><h3>${esc(p.name)}</h3><span class="meta-row"><span>${esc(p.area)}</span>${rating(p)}</span>${openText(openState(p))}</span></a>`;
  const eventCard = e => `
    <a class="ev-card" href="${eventUrl(e.slug)}">
      <span class="date-block"><b>${dt(e.date).getDate()}</b><small>${dt(e.date).toLocaleDateString(LOC, { month: 'short' })}</small></span>
      <span><span class="kicker">${esc(e.category)}</span><h3>${esc(e.name)}</h3>
      <span class="meta-row"><span>${shortDate(e.date)}, ${esc(e.time)}</span><span>${esc(e.area)}</span><span>${e.price ? birr(e.price) : 'Free'}</span></span></span>
    </a>`;
  const guideItem = (g, detail) => `<li><a href="${guideUrl(g.slug)}"><b>${esc(g.name)}</b>${detail ? `<span class="small muted">${esc(detail)}</span>` : ''}</a></li>`;
  const notFound = (what, href, label) => `<div class="wrap page"><div class="empty"><h1>We couldn't find that ${what}</h1><p style="margin-top:10px">It may have moved or finished.</p><p style="margin-top:20px"><a class="btn teal" href="${href}">${label}</a></p></div></div>`;

  // ---------- Ethiopian calendar date for the utility bar ----------
  function ethiopianDate(d) {
    const y = d.getFullYear(), m = d.getMonth() + 1, day = d.getDate();
    const a = Math.floor((14 - m) / 12), yy = y + 4800 - a, mm = m + 12 * a - 3;
    const jdn = day + Math.floor((153 * mm + 2) / 5) + 365 * yy + Math.floor(yy / 4) - Math.floor(yy / 100) + Math.floor(yy / 400) - 32045;
    const off = jdn - 1723856, r = off % 1461, n = (r % 365) + 365 * Math.floor(r / 1460);
    const ey = 4 * Math.floor(off / 1461) + Math.floor(r / 365) - Math.floor(r / 1460);
    const months = AM ? ['መስከረም', 'ጥቅምት', 'ኅዳር', 'ታኅሣሥ', 'ጥር', 'የካቲት', 'መጋቢት', 'ሚያዝያ', 'ግንቦት', 'ሰኔ', 'ሐምሌ', 'ነሐሴ', 'ጳጉሜን']
      : ['Meskerem', 'Tikimt', 'Hidar', 'Tahsas', 'Tir', 'Yekatit', 'Megabit', 'Miyazya', 'Ginbot', 'Sene', 'Hamle', 'Nehase', 'Pagume'];
    return AM ? `${months[Math.floor(n / 30)]} ${n % 30 + 1} ቀን ${ey} ዓ.ም` : `${months[Math.floor(n / 30)]} ${n % 30 + 1}, ${ey} E.C.`;
  }

  // ---------- Header and footer ----------
  const NAV = [
    ['index.html', 'Home', 'home'], ['places.html?category=restaurants', 'Eat', 'restaurants'], ['places.html?category=hotels', 'Stay', 'hotels'],
    ['places.html?category=shops', 'Shops', 'shops'], ['places.html?category=health', 'Health', 'health'],
    ['places.html?category=beauty', 'Beauty', 'beauty'], ['places.html?category=wellness', 'Wellness', 'wellness'],
    ['places.html?category=services', 'Services', 'services'], ['places.html?category=nightlife', 'Nightlife', 'nightlife'], ['places.html?category=date-spots', 'Date spots', 'date-spots'],
    ['places.html?category=jobs', 'Jobs', 'jobs'], ['places.html?category=cowork', 'Co-work', 'cowork'], ['events.html', 'Events', 'events'], ['areas.html', 'By area', 'areas'], ['guides.html', 'Guides', 'guides']
  ];
  const current = page === 'places' ? (params.get('category') || (params.get('area') ? 'areas' : 'none')) : page === 'place' ? 'none' : page === 'event' ? 'events' : page === 'guide' ? 'guides' : page;

  function renderHeader() {
    const now = new Date(Date.now() + 3 * 3600e3 + new Date().getTimezoneOffset() * 60e3); // Addis Ababa local time
    $('#site-header').outerHTML = `
      <a class="skip" href="#main">Skip to content</a>
      <div class="utility"><div class="wrap">
        ${AM ? `<p translate="no">አዲስ አበባ፣ <b>${now.toLocaleDateString(LOC, { weekday: 'long' })}፣ ${ethiopianDate(now)}</b> (${now.toLocaleDateString(LOC, { day: 'numeric', month: 'long', year: 'numeric' })})</p>`
          : `<p>Addis Ababa, <b><span class="date-long">${now.toLocaleDateString(LOC, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}</span><span class="date-short">${now.toLocaleDateString(LOC, { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })}</span></b>, ${ethiopianDate(now)}</p>`}
        <div class="util-right"><nav aria-label="Quick links"><a href="subscribe.html">Subscribe</a><a href="business.html">Add your business</a><a href="#contact">Contact</a></nav>
          <button type="button" class="lang-btn" translate="no" data-lang="${AM ? 'en' : 'am'}" lang="${AM ? 'en' : 'am'}">${AM ? 'English' : 'አማርኛ'}</button></div>
      </div></div>
      <header class="masthead"><div class="wrap">
        <a href="index.html" class="logo" aria-label="Search Sphere Addis home"><img src="assets/logo-mark.svg" alt="" width="40" height="40"><span class="word">Search Sphere <em>Addis</em></span></a>
        <div class="search-box">
          <form action="search.html" method="get" role="search" id="top-search">
            <label class="visually-hidden" for="top-q">Search places, events and guides</label>
            <input id="top-q" name="q" type="search" placeholder="Search restaurants, gyms, events, passport…" autocomplete="off" role="combobox" aria-expanded="false" aria-controls="suggest" aria-autocomplete="list" value="${esc(page === 'search' ? params.get('q') || '' : '')}">
            <button class="btn teal" type="submit">Search</button>
          </form>
          <ul class="suggest" id="suggest" role="listbox" hidden></ul>
        </div>
        <div class="mast-right"><a class="btn line" href="subscribe.html">Subscribe</a>
          <button type="button" class="menu-toggle" aria-label="Open menu" aria-controls="mobile-menu" aria-expanded="false"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button>
          <div class="mobile-menu" id="mobile-menu" hidden>
            <button type="button" class="lang-pick" translate="no" data-lang="${AM ? 'en' : 'am'}" lang="${AM ? 'en' : 'am'}">${AM ? 'English' : 'አማርኛ'}</button>
            <a href="subscribe.html">Subscribe</a><a href="business.html">Add your business</a><a href="#contact">Contact</a>
          </div></div>
      </div></header>
      <nav class="site-nav" aria-label="Sections"><div class="wrap"><ul id="nav-list">
        ${NAV.map(([href, label, key], i) => `<li><a href="${href}"${key === current && (i > 0 || page !== 'places') ? ' aria-current="page"' : ''}>${label}</a></li>${i === 0 ? '<li><button type="button" class="all-btn" aria-expanded="false" aria-controls="all-menu">All</button></li>' : ''}`).join('')}
      </ul></div>
      <div class="all-menu" id="all-menu" hidden><div class="wrap">
        <a href="places.html"${page === 'places' && current === 'none' ? ' aria-current="page"' : ''}>All places</a>
        ${CATEGORIES.map(c => `<a href="places.html?category=${c.id}"${page === 'places' && c.id === current ? ' aria-current="page"' : ''}>${esc(c.name)}</a>`).join('')}
      </div></div></nav>`;
    // "All" dropdown: every category, closed by Escape or a click outside
    const allBtn = $('.all-btn'), allMenu = $('#all-menu');
    const setAll = open => { allMenu.hidden = !open; allBtn.setAttribute('aria-expanded', open); };
    allBtn.addEventListener('click', () => { setAll(allMenu.hidden); if (!allMenu.hidden) $('a', allMenu).focus(); });
    document.addEventListener('click', e => { if (!allMenu.hidden && !allMenu.contains(e.target) && e.target !== allBtn) setAll(false); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && !allMenu.hidden) { setAll(false); allBtn.focus(); } });
    // Phone menu (hamburger): language, Subscribe, Add your business, Contact. Closed by Escape, a click outside or choosing a link
    const menuBtn = $('.menu-toggle'), mobMenu = $('#mobile-menu');
    const setMenu = open => { mobMenu.hidden = !open; menuBtn.setAttribute('aria-expanded', open); };
    menuBtn.addEventListener('click', () => setMenu(mobMenu.hidden));
    mobMenu.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
    document.addEventListener('click', e => { if (!mobMenu.hidden && !mobMenu.contains(e.target) && !menuBtn.contains(e.target)) setMenu(false); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && !mobMenu.hidden) { setMenu(false); menuBtn.focus(); } });
    document.querySelectorAll('.lang-btn, .lang-pick').forEach(b => b.addEventListener('click', e => I18N.setLang(e.currentTarget.dataset.lang)));
    setupSuggest();
  }

  function suggestions(q) {
    return [
      ...PLACES.filter(p => matches(q, p.name, p.tags, p.area)).slice(0, 5).map(p => ({ kind: 'place', label: p.name, sub: p.area, href: placeUrl(p.slug) })),
      ...upcoming().filter(e => matches(q, e.name, e.category)).slice(0, 3).map(e => ({ kind: 'event', label: e.name, sub: shortDate(e.date), href: eventUrl(e.slug) })),
      ...GUIDES.filter(g => matches(q, g.name, g.office)).slice(0, 3).map(g => ({ kind: 'guide', label: g.name, sub: g.office, href: guideUrl(g.slug) }))
    ].slice(0, 8);
  }

  // Type-ahead suggestions in the header search
  function setupSuggest() {
    const input = $('#top-q'), list = $('#suggest');
    let items = [], active = -1;
    const close = () => { items = []; active = -1; paint(); };
    function paint() {
      list.innerHTML = items.map((it, i) => `<li role="none"><a role="option" id="sg-${i}" href="${esc(it.href)}" aria-selected="${i === active}"><span>${esc(it.label)}<br><span class="sub">${esc(it.sub)}</span></span><span class="kind">${esc(it.kind)}</span></a></li>`).join('');
      list.hidden = !items.length;
      input.setAttribute('aria-expanded', String(!!items.length));
      if (active >= 0) input.setAttribute('aria-activedescendant', 'sg-' + active); else input.removeAttribute('aria-activedescendant');
    }
    input.addEventListener('input', () => {
      const q = input.value.trim();
      items = q.length < 2 ? [] : suggestions(q);
      active = -1;
      paint();
    });
    input.addEventListener('keydown', e => {
      if (list.hidden) return;
      if (e.key === 'ArrowDown') { e.preventDefault(); active = (active + 1) % items.length; paint(); }
      if (e.key === 'ArrowUp') { e.preventDefault(); active = (active - 1 + items.length) % items.length; paint(); }
      if (e.key === 'Enter' && active >= 0) { e.preventDefault(); location.href = items[active].href; }
      if (e.key === 'Escape') close();
    });
    document.addEventListener('click', e => { if (!e.target.closest('.search-box')) close(); });
  }

  function renderFooter() {
    $('#site-footer').outerHTML = `
      <footer class="site-footer" id="contact"><div class="wrap">
        <div class="foot-grid">
          <div>
            <a href="index.html" class="logo light"><img src="assets/logo-mark.svg" alt="" width="36" height="36"><span class="word">Search Sphere <em>Addis</em></span></a>
            <p style="margin-top:12px;max-width:36ch">Where to eat, stay, train and swim in Addis Ababa, what's on this week, and how to get things done at government offices.</p>
          </div>
          <div><h2>Explore</h2><details class="foot-drop"><summary>All categories</summary><ul>${CATEGORIES.map(c => `<li><a href="places.html?category=${c.id}">${esc(c.name)}</a></li>`).join('')}<li><a href="events.html">Events</a></li><li><a href="areas.html">By area</a></li><li><a href="guides.html">Government guides</a></li></ul></details></div>
          <div><h2>Talk to us</h2><ul>
            <li><a href="https://t.me/${esc(SITE.telegram)}" target="_blank" rel="noopener">Telegram</a></li>
            <li><a href="https://wa.me/${esc(SITE.whatsapp)}" target="_blank" rel="noopener">WhatsApp</a></li>
            <li><a href="mailto:${esc(SITE.email)}">${esc(SITE.email)}</a></li>
            <li><a href="business.html">Add your business</a></li></ul></div>
          <div><h2>The weekly digest</h2>
            <p>Events, openings and guide updates every Friday on our Telegram channel.</p>
            <p style="margin-top:12px;display:flex;gap:10px;flex-wrap:wrap"><a class="btn accent" href="https://t.me/${esc(SITE.telegramChannel)}" target="_blank" rel="noopener">Join the channel</a><a class="btn ghost-light" href="subscribe.html">Choose topics</a></p>
          </div>
        </div>
        <div class="foot-base"><span>© ${new Date().getFullYear()} Search Sphere Addis. All businesses, events and reviews shown are sample data.</span><nav aria-label="Social media" style="display:flex;gap:14px"><a href="#">Instagram</a><a href="https://t.me/${esc(SITE.telegramChannel)}" target="_blank" rel="noopener">Telegram</a><a href="#">TikTok</a></nav></div>
      </div></footer>`;
  }

  // ---------- Pages ----------
  const pages = {};
  const byRec = (a, b) => b.featured - a.featured || b.rating - a.rating;

  pages.home = () => {
    const featured = PLACES.filter(p => p.featured), lead = featured[0];
    const events = upcoming().slice(0, 6);
    const openNow = PLACES.filter(p => p.category !== 'hotels' && openState(p).open).sort((a, b) => b.rating - a.rating).slice(0, 6);
    const topRated = [...PLACES].sort((a, b) => b.rating - a.rating).slice(0, 5);
    main.innerHTML = `
      <div class="ticker" aria-label="Upcoming events"><div class="wrap"><span class="label">What's on</span><div class="track"><div class="items">
        ${[...events, ...events].map((e, i) => `<a href="${eventUrl(e.slug)}"${i >= events.length ? ' aria-hidden="true" tabindex="-1"' : ''}><time>${shortDate(e.date)}</time>${esc(e.name)}, ${esc(e.area)}</a>`).join('')}
      </div></div></div></div>
      <div class="wrap page">
        <div class="lead-grid">
          <a class="lead" href="${placeUrl(lead.slug)}">${ph('Lead photo')}
            <span class="kicker" style="display:block;margin-top:14px">${esc(catName(lead.category))}, ${esc(lead.area)}</span>
            <h1>${esc(lead.name)}</h1><p>${esc(lead.summary)}</p>
            <span class="meta-row" style="margin-top:8px">${rating(lead)}${priceDots(lead.price)}${openText(openState(lead))}</span></a>
          <div class="side-stories">${featured.slice(1, 3).map((p, i) => placeCard(p, i + 1)).join('')}</div>
        </div>
        <section class="sec" aria-labelledby="cat-h"><div class="sec-head"><h2 id="cat-h">Browse by category</h2><a href="places.html">All places</a></div>
          <div class="area-chips cat-grid">${CATEGORIES.map(c => `<a href="places.html?category=${c.id}"><b>${esc(c.name)}</b><span>${PLACES.filter(p => p.category === c.id).length} places</span></a>`).join('')}</div></section>
        <div class="with-side">
          <div>
            <section class="sec" aria-labelledby="open-h"><div class="sec-head"><h2 id="open-h">Open right now</h2><a href="places.html?open=1">See everything open</a></div>
              <div class="grid3">${openNow.length ? openNow.map(rowCard).join('') : '<p class="muted">Most places are closed right now. Check back in the morning.</p>'}</div></section>
            <section class="sec" aria-labelledby="ev-h"><div class="sec-head"><h2 id="ev-h">This week and next</h2><a href="events.html">All events</a></div>
              <div class="grid3">${events.map(eventCard).join('')}</div></section>
            <section class="sec" aria-labelledby="ar-h"><div class="sec-head"><h2 id="ar-h">Explore by area</h2><a href="areas.html">All areas</a></div>
              <div class="area-chips">${AREAS.map(a => `<a href="places.html?area=${encodeURIComponent(a)}"><b>${esc(a)}</b><span>${PLACES.filter(p => p.area === a).length} places</span></a>`).join('')}</div></section>
            ${CATEGORIES.map(c => { const all = PLACES.filter(p => p.category === c.id); return `<section class="sec" aria-labelledby="s-${c.id}"><div class="sec-head"><h2 id="s-${c.id}">${esc(c.name)}</h2><a href="places.html?category=${c.id}">All ${all.length}</a></div>
              <div class="grid4">${[...all].sort(byRec).slice(0, 4).map(placeCard).join('')}</div></section>`; }).join('')}
          </div>
          <aside class="side" aria-label="Sidebar">
            <div class="widget"><h2>Top rated</h2><ol class="ranked">${topRated.map(p => `<li><span><a href="${placeUrl(p.slug)}">${esc(p.name)}</a><br><span class="small muted">${esc(catName(p.category))}, ${esc(p.area)}</span></span></li>`).join('')}</ol></div>
            <div class="widget"><h2>Government guides</h2><ul class="guide-list">${GUIDES.map(g => guideItem(g, g.office)).join('')}</ul></div>
            <div class="widget tealbox"><h2>Your Friday digest</h2><p>The week's events, new places and guide updates, chosen by topic.</p><a class="btn accent" href="subscribe.html">Choose topics</a></div>
          </aside>
        </div>
      </div>`;
  };

  pages.places = () => {
    const state = { category: params.get('category') || '', area: params.get('area') || '', q: params.get('q') || '', open: params.get('open') === '1', price: params.get('price') || '', sort: params.get('sort') || 'recommended', page: +params.get('page') || 1 };
    if (state.category && !CATEGORIES.some(c => c.id === state.category)) state.category = '';
    main.innerHTML = `
      <div class="page-head"><div class="wrap"><p class="crumbs"><a href="index.html">Home</a> / Places</p><h1 id="pl-title"></h1><p>Filter by area, price and what's open right now. Opening times use Addis Ababa time.</p></div></div>
      <div class="wrap" style="padding-bottom:72px">
        <div class="cat-tabs" role="group" aria-label="Category">${[['', 'All'], ...CATEGORIES.map(c => [c.id, c.name])].map(([id, n]) => `<button type="button" class="chip" data-cat="${id}" aria-pressed="${id === state.category}">${esc(n)} <span class="n"></span></button>`).join('')}</div>
        <div class="sub-tabs" id="sub-tabs" role="group" aria-label="Type" hidden></div>
        <div class="with-side">
          <div>
            <div class="results-bar"><p id="count" aria-live="polite" class="muted"></p>
              <label class="small">Sort by <select id="f-sort" style="width:auto;margin-left:6px"><option value="recommended">Recommended</option><option value="rating">Highest rated</option><option value="price-low">Price, low to high</option><option value="name">Name</option></select></label></div>
            <div class="grid3" id="results"></div>
            <div class="pager" id="pager" aria-label="Pages"></div>
          </div>
          <aside class="side"><form class="filters" id="filters" role="search">
            <div class="field"><label for="f-q">Keyword</label><input id="f-q" type="search" placeholder="e.g. vegan, sauna, Bole" value="${esc(state.q)}"></div>
            <div class="field"><label for="f-area">Area</label><select id="f-area"><option value="">All areas</option>${AREAS.map(a => `<option value="${esc(a)}"${a === state.area ? ' selected' : ''}>${esc(a)}</option>`).join('')}</select></div>
            <div class="field"><label for="f-price">Price</label><select id="f-price"><option value="">Any price</option><option value="1">Budget</option><option value="2">Mid-range</option><option value="3">Upscale</option></select></div>
            <label class="check"><input type="checkbox" id="f-open"${state.open ? ' checked' : ''}> Open now</label>
            <button type="button" class="btn line small" id="f-clear">Clear filters</button>
          </form></aside>
        </div>
      </div>`;
    $('#f-sort').value = state.sort; $('#f-price').value = state.price;
    const sorters = { recommended: byRec, rating: (a, b) => b.rating - a.rating, name: (a, b) => a.name.localeCompare(b.name), 'price-low': (a, b) => a.price - b.price || b.rating - a.rating };
    function load() {
      const qs = new URLSearchParams();
      Object.entries(state).forEach(([k, v]) => { if (v && !(k === 'sort' && v === 'recommended') && !(k === 'page' && v === 1)) qs.set(k, v === true ? '1' : v); });
      setUrl('places.html', qs);
      const t = state.category ? catName(state.category) : 'All places';
      const where = state.area ? `${state.area}, Addis Ababa` : 'Addis Ababa';
      $('#pl-title').textContent = `${t} in ${where}`;
      document.title = `${t} in ${where} — Search Sphere Addis`;
      // Tab counts follow the chosen area, so each area shows what it has in every category
      const inArea = PLACES.filter(p => !state.area || p.area === state.area);
      $$('.cat-tabs .chip').forEach(b => { $('.n', b).textContent = `(${inArea.filter(p => !b.dataset.cat || p.category === b.dataset.cat).length})`; });
      // Categories with a `sub` list get quick filters that set the keyword
      const subs = (CATEGORIES.find(c => c.id === state.category) || {}).sub || [];
      $('#sub-tabs').hidden = !subs.length;
      $('#sub-tabs').innerHTML = subs.map(s => `<button type="button" class="chip" data-sub="${esc(s)}" aria-pressed="${state.q.toLowerCase() === s.toLowerCase()}" translate="no">${esc((AM && I18N.SUB[s]) || s)}</button>`).join('');
      let list = PLACES.filter(p => (!state.category || p.category === state.category) && (!state.area || p.area === state.area) && (!state.price || p.price === +state.price)
        && (!state.q || (subs.some(s => s.toLowerCase() === state.q.toLowerCase()) ? matchesWords : matches)(state.q, p.name, p.tags, p.area, p.summary, catBoth(p.category))) && (!state.open || openState(p).open));
      list.sort(sorters[state.sort] || byRec);
      const per = 9, pages = Math.max(Math.ceil(list.length / per), 1);
      state.page = Math.min(Math.max(state.page, 1), pages);
      $('#count').textContent = `${list.length} place${list.length === 1 ? '' : 's'}${state.open ? ' open now' : ''}`;
      $('#results').innerHTML = list.length ? list.slice((state.page - 1) * per, state.page * per).map(placeCard).join('') : '<p class="empty" style="grid-column:1/-1">Nothing matches those filters. Try clearing one.</p>';
      $('#pager').innerHTML = pages > 1 ? Array.from({ length: pages }, (_, i) => `<button type="button" data-page="${i + 1}"${i + 1 === state.page ? ' aria-current="page"' : ''}>${i + 1}</button>`).join('') : '';
    }
    $('.cat-tabs').addEventListener('click', e => { const b = e.target.closest('[data-cat]'); if (!b) return; state.category = b.dataset.cat; state.page = 1; $$('.cat-tabs .chip').forEach(x => x.setAttribute('aria-pressed', x === b)); load(); });
    $('#sub-tabs').addEventListener('click', e => { const b = e.target.closest('[data-sub]'); if (!b) return; state.q = state.q.toLowerCase() === b.dataset.sub.toLowerCase() ? '' : b.dataset.sub; $('#f-q').value = state.q; state.page = 1; load(); });
    let t;
    $('#f-q').addEventListener('input', e => { clearTimeout(t); t = setTimeout(() => { state.q = e.target.value.trim(); state.page = 1; load(); }, 200); });
    $('#f-area').addEventListener('change', e => { state.area = e.target.value; state.page = 1; load(); });
    $('#f-price').addEventListener('change', e => { state.price = e.target.value; state.page = 1; load(); });
    $('#f-open').addEventListener('change', e => { state.open = e.target.checked; state.page = 1; load(); });
    $('#f-sort').addEventListener('change', e => { state.sort = e.target.value; load(); });
    $('#filters').addEventListener('submit', e => e.preventDefault());
    $('#f-clear').addEventListener('click', () => { Object.assign(state, { area: '', q: '', open: false, price: '', page: 1 }); $('#f-q').value = ''; $('#f-area').value = ''; $('#f-price').value = ''; $('#f-open').checked = false; load(); });
    $('#pager').addEventListener('click', e => { const b = e.target.closest('[data-page]'); if (b) { state.page = +b.dataset.page; load(); window.scrollTo(0, 0); } });
    load();
  };

  pages.place = () => {
    const p = PLACES.find(x => x.slug === params.get('slug'));
    if (!p) { main.innerHTML = notFound('place', 'places.html', 'Browse all places'); return; }
    const b = p.booking;
    document.title = `${p.name}, ${p.area} — Search Sphere Addis`;
    const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const todayIdx = addisNow().getUTCDay();
    const bookTitle = { table: 'Reserve a table', room: 'Request a room', daypass: 'Book a day pass', swim: 'Book a swim session', service: 'Request a visit', appointment: 'Book an appointment', enquiry: p.tags.includes('Open markets') ? 'Ask the market' : 'Ask a question', order: b.medicine ? 'Check a medicine is in stock' : 'Ask about a product' }[b.type];
    const reviews = REVIEWS.filter(r => r.slug === p.slug).sort((x, y) => y.date.localeCompare(x.date));
    const related = PLACES.filter(x => x.category === p.category && x.slug !== p.slug).sort(byRec).slice(0, 3);
    main.innerHTML = `
      <div class="page-head"><div class="wrap place-head">
        <div><p class="crumbs"><a href="index.html">Home</a> / <a href="places.html?category=${p.category}">${esc(catName(p.category))}</a> / <a href="places.html?area=${encodeURIComponent(p.area)}&amp;category=${p.category}">${esc(p.area)}</a></p>
          <h1>${esc(p.name)}</h1>
          <p class="meta-row" style="margin-top:10px">${rating(p)}<span>${esc(p.area)}</span>${priceDots(p.price)}${p.hours.every(h => h && h[0] === '00:00' && h[1] === '24:00') ? '<span class="open-badge on">Open 24 hours</span>' : openText(openState(p))}</p></div>
        <div class="head-actions"><a class="btn teal" href="#book">${bookTitle}</a>${placeActions(p, '')}</div>
      </div></div>
      <div class="wrap" style="padding-bottom:72px">
        <div class="place-gallery">${ph('Photo')}${ph('Photo', 'g')}${ph('Photo', 'y')}${ph('Photo')}</div>
        <div class="with-side">
          <div>
            <section class="sec"><h2>About</h2><p style="margin-top:10px;max-width:64ch">${esc(p.summary)}</p><div class="tags" translate="no">${p.tags.map(t => `<span>${esc(t)}</span>`).join('')}</div></section>
            <section class="sec" id="reviews"><div class="sec-head"><h2>Reviews</h2><span class="muted small">${reviews.length} published</span></div>
              <div>${reviews.length ? reviews.map(r => `<div class="review"><div class="who"><b>${esc(r.name)}</b><span class="stars" aria-label="${r.stars} out of 5">${'★'.repeat(r.stars)}<span style="opacity:.3">${'★'.repeat(5 - r.stars)}</span></span></div><p>${esc(r.text)}</p><p class="small muted">${dt(r.date).toLocaleDateString(LOC, { day: 'numeric', month: 'long', year: 'numeric' })}</p></div>`).join('') : '<p class="muted">No reviews yet. Be the first.</p>'}</div>
              <form id="review-form" class="form" style="margin-top:20px" novalidate>
                <h3>Write a review</h3>
                <fieldset><legend>Your rating</legend><div class="star-pick" id="star-pick">${[1, 2, 3, 4, 5].map(n => `<label><input type="radio" name="stars" value="${n}"><span aria-hidden="true">★</span><span class="visually-hidden">${n} star${n > 1 ? 's' : ''}</span></label>`).join('')}</div></fieldset>
                <div class="field"><label for="r-name">Name</label><input id="r-name" name="name" required data-msg="Enter your name."></div>
                <div class="field"><label for="r-text">Your review</label><textarea id="r-text" name="text" required data-msg="Write a short review."></textarea></div>
                <p class="form-msg" role="alert"></p>
                ${sendButtons('Send your review by')}
                <p class="small muted">Our editors read every review before it's published.</p>
              </form></section>
            ${related.length ? `<section class="sec"><div class="sec-head"><h2>Similar places</h2></div><div class="grid3">${related.map(placeCard).join('')}</div></section>` : ''}
          </div>
          <aside class="side">
            <div class="widget book-box" id="book"><h2>${bookTitle}</h2><div id="book-area" style="margin-top:12px"></div></div>
            <div class="widget"><h2>Opening hours</h2><table class="hours"><tbody>${[1, 2, 3, 4, 5, 6, 0].map(i => `<tr class="${i === todayIdx ? 'today' : ''}"><td>${days[i]}</td><td>${p.hours[i] ? (p.hours[i][0] === '00:00' && p.hours[i][1] === '24:00' ? 'Open 24 hours' : p.hours[i].join('–')) : 'Closed'}</td></tr>`).join('')}</tbody></table>
              <p class="small muted" style="margin-top:10px">${esc(p.phone)}</p>${placeActions(p)}${ph('Map', 'g', 'aspect-ratio:4/3;margin-top:12px')}</div>
          </aside>
        </div>
      </div>`;
    setupBooking(p);
    const pick = $('#star-pick');
    pick.addEventListener('change', () => { const v = +($('input:checked', pick) || {}).value || 0; $$('label', pick).forEach((l, i) => l.classList.toggle('on', i < v)); });
    messageForm($('#review-form'), d => {
      if (!d.stars) return 'Choose a star rating.';
      return { title: 'Review ready to send', text: [`Review for ${p.name} (${p.area})`, `Rating: ${'★'.repeat(+d.stars)} (${d.stars}/5)`, `From: ${d.name}`, '', d.text].join('\n') };
    });
  };

  function setupBooking(p) {
    const b = p.booking, area = $('#book-area'), today = addisDay(0), max = addisDay(BOOK_DAYS);
    const head = `Booking request via Search Sphere Addis\nPlace: ${p.name}, ${p.area}`;
    const after = 'We pass your request to the place and reply to confirm. Nothing is booked until you get that reply.';
    const sendBlock = `<p class="form-msg" role="alert"></p>${sendButtons('Send your request by')}<p class="small muted">${after}</p>`;
    if (b.type === 'room') {
      area.innerHTML = `<form class="form" id="bk" novalidate>
        <div class="row2"><div class="field"><label for="bk-in">Check-in</label><input id="bk-in" name="checkin" type="date" min="${today}" max="${max}" required data-msg="Choose a check-in date."></div>
        <div class="field"><label for="bk-out">Check-out</label><input id="bk-out" name="checkout" type="date" min="${addDays(today, 1)}" required data-msg="Choose a check-out date."></div></div>
        <div class="row2"><div class="field"><label for="bk-g">Guests</label><select id="bk-g" name="guests">${[1, 2, 3, 4, 5, 6].map(n => `<option${n === 2 ? ' selected' : ''}>${n}</option>`).join('')}</select></div>
        <div class="field"><label for="bk-r">Rooms</label><select id="bk-r" name="rooms"><option>1</option><option>2</option><option>3</option></select></div></div>
        <p class="small muted" id="bk-avail" role="status">From ${birr(b.nightly)} a night. Choose your dates.</p>
        ${contactFields('bk')}
        <p class="price-line"><span>Estimated total</span><span id="bk-total">–</span></p>
        ${sendBlock}</form>`;
      const f = $('#bk'), ci = $('#bk-in'), co = $('#bk-out');
      const nightsNow = () => (ci.value && co.value && co.value > ci.value) ? nightsBetween(ci.value, co.value) : 0;
      f.addEventListener('change', () => {
        if (ci.value) { co.min = addDays(ci.value, 1); co.max = addDays(ci.value, 14); }
        const n = nightsNow();
        $('#bk-avail').textContent = n ? `${n} night${n === 1 ? '' : 's'} at ${birr(b.nightly)} a night.` : `From ${birr(b.nightly)} a night. Choose your dates.`;
        $('#bk-total').textContent = n ? birr(n * +$('#bk-r').value * b.nightly) : '–';
      });
      messageForm(f, d => {
        const n = nightsNow();
        if (d.checkin < today || d.checkin > max) return `Choose a check-in date between today and ${longDate(max)}.`;
        if (!n) return 'Check-out must be after check-in.';
        if (n > 14) return 'Online requests are for up to 14 nights. Message us for longer stays.';
        return { title: 'Room request ready', text: [head, `Check-in: ${longDate(d.checkin)}`, `Check-out: ${longDate(d.checkout)} (${n} night${n === 1 ? '' : 's'})`, `Guests: ${d.guests}, rooms: ${d.rooms}`, `Estimated: ${birr(n * d.rooms * b.nightly)}, paid at the hotel`, '', ...contactLines(d)].join('\n') };
      });
      return;
    }
    if (b.type === 'service') {
      area.innerHTML = `<form class="form" id="bk" novalidate>
        <div class="field"><label for="bk-d">Preferred date</label><input id="bk-d" name="date" type="date" min="${today}" max="${max}" required data-msg="Choose a date."></div>
        <div class="field"><label for="bk-a">Address</label><input id="bk-a" name="address" required data-msg="Enter the address." placeholder="Sub-city, street, landmark"></div>
        <div class="field"><label for="bk-t">What do you need?</label><textarea id="bk-t" name="task" required data-msg="Describe what you need."></textarea></div>
        ${contactFields('bk')}
        ${sendBlock}</form>`;
      messageForm($('#bk'), d => {
        if (d.date < today || d.date > max) return `Choose a date between today and ${longDate(max)}.`;
        return { title: 'Request ready', text: [head, `Preferred date: ${longDate(d.date)}`, `Address: ${d.address}`, `Job: ${d.task}`, '', ...contactLines(d)].join('\n'), done: `${p.name} will call you to agree a time and a price.` };
      });
      return;
    }
    if (b.type === 'order') {
      // Shops and pharmacies: ask whether something is in stock, then collect or have it delivered
      area.innerHTML = `<form class="form" id="bk" novalidate>
        <div class="field"><label for="bk-i">${b.medicine ? 'Medicine name and strength' : 'What are you looking for?'}</label><textarea id="bk-i" name="items" required data-msg="${b.medicine ? 'Enter the medicine you need.' : 'Tell the shop what you need.'}" placeholder="${b.medicine ? 'e.g. Paracetamol 500 mg, 1 pack' : 'Item, size, colour, how many'}"></textarea></div>
        <fieldset><legend>If they have it</legend><div class="opts">
          <label class="opt"><input type="radio" name="how" value="collect" checked><span>I'll collect it</span></label>
          <label class="opt"><input type="radio" name="how" value="delivery"><span>Deliver it</span></label></div></fieldset>
        <div class="field" id="bk-addr-f" hidden><label for="bk-addr">Delivery address</label><input id="bk-addr" name="address" required data-msg="Enter the delivery address." placeholder="Sub-city, street, landmark"></div>
        ${contactFields('bk')}
        ${b.medicine ? '<p class="small muted">For prescription medicines, bring your prescription. The pharmacist will advise you; this site does not give medical advice.</p>' : ''}
        <p class="form-msg" role="alert"></p>${sendButtons('Send your question by')}<p class="small muted">We pass your question to ${esc(p.name)} and reply with the price and availability.</p></form>`;
      const f = $('#bk');
      f.addEventListener('change', () => { $('#bk-addr-f').hidden = f.how.value !== 'delivery'; });
      messageForm(f, d => ({
        title: 'Question ready',
        text: [`${b.medicine ? 'Stock question' : 'Product question'} via Search Sphere Addis`, `Place: ${p.name}, ${p.area}`, `${b.medicine ? 'Medicine' : 'Looking for'}: ${d.items}`, d.how === 'delivery' ? `Delivery to: ${d.address}` : `Will collect from the ${b.medicine ? 'pharmacy' : 'shop'}`, '', ...contactLines(d)].join('\n')
      }));
      return;
    }
    if (b.type === 'enquiry') {
      // Open markets, malls, schools, job desks and the like: no booking, just questions
      const market = p.tags.includes('Open markets');
      area.innerHTML = `<p class="small muted">${market ? 'No booking needed. Just turn up during opening hours. Questions about stalls, prices or bulk orders?' : 'No booking needed. Send your question and we will pass it on.'}</p>
        <form class="form" id="bk" novalidate style="margin-top:10px">
        <div class="field"><label for="bk-q">Your question</label><textarea id="bk-q" name="question" required data-msg="Write your question." placeholder="${market ? 'e.g. Who sells berbere by the kilo?' : 'e.g. What are the fees and how do I apply?'}"></textarea></div>
        ${contactFields('bk')}
        <p class="form-msg" role="alert"></p>${sendButtons('Ask by')}</form>`;
      messageForm($('#bk'), d => ({ title: 'Question ready', text: [`${market ? 'Market question' : 'Question'} via Search Sphere Addis`, `${market ? 'Market' : 'Place'}: ${p.name}, ${p.area}`, `Question: ${d.question}`, '', ...contactLines(d)].join('\n') }));
      return;
    }
    // table, daypass, swim and appointment: a date, a time slot, and either a number of people or a service
    const appt = b.type === 'appointment', priced = appt && b.services.some(s => s[1]);
    const maxPeople = b.type === 'table' ? 12 : b.type === 'swim' ? 6 : 4;
    const second = appt
      ? `<div class="field"><label for="bk-s">Service</label><select id="bk-s" name="service">${b.services.map(([n, pr], i) => `<option value="${i}">${esc(n)}${pr ? `, ${birr(pr)}` : ''}</option>`).join('')}</select></div>`
      : `<div class="field"><label for="bk-p">${b.type === 'table' ? 'Party size' : 'People'}</label><select id="bk-p" name="people">${Array.from({ length: maxPeople }, (_, i) => `<option${i === 1 ? ' selected' : ''}>${i + 1}</option>`).join('')}</select></div>`;
    const total = () => appt ? (priced ? birr(b.services[+$('#bk-s').value][1]) : 'Paid at the clinic') : b.type === 'table' ? 'Free' : birr(+$('#bk-p').value * b.price);
    area.innerHTML = `<form class="form" id="bk" novalidate>
      <div class="row2"><div class="field"><label for="bk-d">Date</label><input id="bk-d" name="date" type="date" min="${today}" max="${max}" value="${today}" required data-msg="Choose a date."></div>
      ${second}</div>
      <fieldset><legend>Time</legend><div class="opts" id="bk-slots"></div><p class="small muted" id="bk-msg" role="status"></p></fieldset>
      ${contactFields('bk')}
      <div class="field"><label for="bk-n">Notes (optional)</label><input id="bk-n" name="notes" placeholder="${b.type === 'table' ? 'Birthday, high chair, outdoor table' : 'Anything we should know'}"></div>
      <p class="price-line"><span>${b.type === 'table' ? 'Reservation' : appt && !priced ? 'Fee' : 'Total, paid on arrival'}</span><span id="bk-total"></span></p>
      ${sendBlock}</form>`;
    const f = $('#bk'), date = $('#bk-d');
    $('#bk-total').textContent = total();
    function loadSlots() {
      const isToday = date.value === today, clock = addisClock();
      const day = date.value ? new Date(date.value + 'T12:00:00Z').getUTCDay() : null;
      const h = day != null && p.hours[day];
      // Only the times that fall inside that day's opening hours (handles closing after midnight)
      const fits = s => { const o = mins(h[0]), c = mins(h[1]), t = mins(s); return c > o ? t >= o && t < c : t >= o || t < c; };
      const slots = h ? b.slots.filter(fits) : [];
      const closed = day != null && !slots.length;
      $('#bk-slots').innerHTML = slots.map(s => {
        const past = isToday && mins(s) <= mins(clock);
        return `<label class="opt"><input type="radio" name="time" value="${s}"${past ? ' disabled' : ''}><span>${s}${past ? '<small>Passed</small>' : ''}</span></label>`;
      }).join('');
      const anyLeft = !closed && $$('[name=time]:not(:disabled)', f).length;
      $('#bk-msg').textContent = !date.value ? 'Choose a date.' : closed ? `No times at ${p.name} that day. Try another date.` : anyLeft ? '' : 'No times left today. Try another date.';
    }
    f.addEventListener('change', e => {
      if (e.target === date) loadSlots();
      $('#bk-total').textContent = total();
    });
    messageForm(f, d => {
      if (d.date < today || d.date > max) return `Choose a date between today and ${longDate(max)}.`;
      if (!d.time) { $('#bk-msg').textContent = 'Choose a time.'; return 'Choose a time.'; }
      const what = appt ? `Appointment: ${b.services[+d.service][0]}` : `${{ table: 'Table for', daypass: 'Day pass for', swim: 'Swim session for' }[b.type]} ${d.people} ${+d.people === 1 ? 'person' : 'people'}`;
      const price = appt ? (priced ? [`Price: ${total()}, paid on arrival`] : []) : b.type === 'table' ? [] : [`Price: ${total()}, paid on arrival`];
      return {
        title: appt ? 'Appointment request ready' : 'Booking request ready',
        text: [head, what, `Date: ${longDate(d.date)} at ${d.time}`, ...price].concat(d.notes ? [`Notes: ${d.notes}`] : []).concat(['', ...contactLines(d)]).join('\n')
      };
    });
    loadSlots();
    // Late in the day, or on a closed day, start from the next day with a free time
    for (let i = 1; i <= 7 && !$$('[name=time]:not(:disabled)', f).length; i++) { date.value = addDays(today, i); loadSlots(); }
  }

  pages.events = () => {
    const state = { when: params.get('when') || '', category: params.get('category') || '', area: params.get('area') || '' };
    main.innerHTML = `
      <div class="page-head"><div class="wrap"><p class="crumbs"><a href="index.html">Home</a> / Events</p><h1>What's on in Addis Ababa</h1><p>Concerts, food fairs, runs, meetups and family days. Reserve tickets with one message.</p></div></div>
      <div class="wrap" style="padding-bottom:72px">
        <div class="cat-tabs" role="group" aria-label="When">${[['', 'All upcoming'], ['week', 'Next 7 days'], ['weekend', 'This weekend'], ['month', 'Next 30 days']].map(([v, l]) => `<button type="button" class="chip" data-when="${v}" aria-pressed="${v === state.when}">${l}</button>`).join('')}</div>
        <div class="results-bar"><p id="count" class="muted" aria-live="polite"></p><span class="bar-filters">
          <label class="small">Category <select id="e-cat" style="width:auto;margin-left:6px"><option value="">All</option>${EVENT_CATEGORIES.map(c => `<option value="${c}"${c === state.category ? ' selected' : ''}>${c}</option>`).join('')}</select></label>
          <label class="small">Area <select id="e-area" style="width:auto;margin-left:6px"><option value="">All areas</option>${AREAS.map(a => `<option value="${esc(a)}"${a === state.area ? ' selected' : ''}>${esc(a)}</option>`).join('')}</select></label></span></div>
        <div class="grid3" id="ev-list"></div>
      </div>`;
    function inWhen(e) {
      const today = addisDay(0);
      if (state.when === 'week') return e.date <= addDays(today, 7);
      if (state.when === 'month') return e.date <= addDays(today, 30);
      if (state.when === 'weekend') {
        const dow = addisNow().getUTCDay(); // Saturday and Sunday of this week; on Sunday, just today
        const sat = dow === 0 ? addDays(today, -1) : addDays(today, 6 - dow);
        return e.date >= sat && e.date <= addDays(sat, 1);
      }
      return true;
    }
    function load() {
      const qs = new URLSearchParams();
      if (state.when) qs.set('when', state.when);
      if (state.category) qs.set('category', state.category);
      if (state.area) qs.set('area', state.area);
      setUrl('events.html', qs);
      const items = upcoming().filter(e => inWhen(e) && (!state.category || e.category === state.category) && (!state.area || e.area === state.area));
      $('#count').textContent = `${items.length} event${items.length === 1 ? '' : 's'}`;
      $('#ev-list').innerHTML = items.length ? items.map(eventCard).join('') : '<p class="empty" style="grid-column:1/-1">No events match. Try a longer date range.</p>';
    }
    $('.cat-tabs').addEventListener('click', e => { const b = e.target.closest('[data-when]'); if (!b) return; state.when = b.dataset.when; $$('.cat-tabs .chip').forEach(x => x.setAttribute('aria-pressed', x === b)); load(); });
    $('#e-cat').addEventListener('change', e => { state.category = e.target.value; load(); });
    $('#e-area').addEventListener('change', e => { state.area = e.target.value; load(); });
    load();
  };

  // Every area, with what it has in each category
  pages.areas = () => {
    const upc = upcoming();
    main.innerHTML = `
      <div class="page-head"><div class="wrap"><p class="crumbs"><a href="index.html">Home</a> / By area</p><h1>Addis Ababa by area</h1><p>Choose a neighbourhood, then what you're looking for there.</p></div></div>
      <div class="wrap" style="padding-bottom:72px">
        <div class="results-bar"><p class="muted" id="ar-count" aria-live="polite"></p>
          <label class="small">Looking for <select id="ar-cat" style="width:auto;margin-left:6px"><option value="">Anything</option>${CATEGORIES.map(c => `<option value="${c.id}">${esc(c.name)}</option>`).join('')}<option value="events">Events</option></select></label></div>
        <div class="area-grid" id="ar-list"></div>
      </div>`;
    function card(a) {
      const here = PLACES.filter(p => p.area === a), evs = upc.filter(e => e.area === a);
      const open = here.filter(p => p.category !== 'hotels' && openState(p).open).length;
      const links = CATEGORIES.map(c => [c, here.filter(p => p.category === c.id).length]).filter(([, n]) => n)
        .map(([c, n]) => `<li><a href="places.html?area=${encodeURIComponent(a)}&amp;category=${c.id}">${esc(c.name)}<span>${n}</span></a></li>`);
      if (evs.length) links.push(`<li><a href="events.html?area=${encodeURIComponent(a)}">Upcoming events<span>${evs.length}</span></a></li>`);
      return `<article class="area-card">
        ${ph(a + ' photo', tones[AREAS.indexOf(a) % 3])}
        <div class="area-body"><h2><a href="places.html?area=${encodeURIComponent(a)}">${esc(a)}</a></h2>
          <p class="muted">${esc(AREA_NOTES[a] || '')}</p>
          <p class="small">${here.length} place${here.length === 1 ? '' : 's'}${open ? `, <span class="open-badge on">${open} open now</span>` : ''}</p>
          <ul class="area-links">${links.join('') || '<li class="muted small">No listings yet.</li>'}</ul></div>
      </article>`;
    }
    function load() {
      const want = $('#ar-cat').value;
      const list = AREAS.filter(a => !want || (want === 'events' ? upc.some(e => e.area === a) : PLACES.some(p => p.area === a && p.category === want)));
      $('#ar-count').textContent = `${list.length} area${list.length === 1 ? '' : 's'}${want ? ` with ${want === 'events' ? 'events' : catName(want).toLowerCase()}` : ''}`;
      $('#ar-list').innerHTML = list.map(card).join('');
      setUrl('areas.html', new URLSearchParams(want ? { category: want } : {}));
    }
    if (params.get('category')) $('#ar-cat').value = params.get('category');
    $('#ar-cat').addEventListener('change', load);
    load();
  };

  pages.event = () => {
    const e = EVENTS.find(x => x.slug === params.get('slug'));
    if (!e) { main.innerHTML = notFound('event', 'events.html', 'See all events'); return; }
    const past = e.date < addisDay(0);
    const more = upcoming().filter(x => x.slug !== e.slug).slice(0, 3);
    document.title = `${e.name} — Search Sphere Addis`;
    main.innerHTML = `
      <div class="page-head"><div class="wrap"><p class="crumbs"><a href="index.html">Home</a> / <a href="events.html">Events</a> / ${esc(e.category)}</p><h1>${esc(e.name)}</h1>
        <p class="meta-row" style="margin-top:10px"><span>${longDate(e.date)}, ${esc(e.time)}</span><span>${esc(e.area)}</span><span>${e.price ? birr(e.price) + ' per ticket' : 'Free entry'}</span></p></div></div>
      <div class="wrap" style="padding-bottom:72px"><div class="with-side">
        <div>${ph('Event photo', '', 'aspect-ratio:16/9;margin-bottom:20px')}
          <p style="max-width:64ch">${esc(e.summary)}</p>
          ${more.length ? `<section class="sec" style="margin-top:40px"><div class="sec-head"><h2>More events</h2><a href="events.html">All events</a></div><div class="grid3">${more.map(eventCard).join('')}</div></section>` : ''}</div>
        <aside class="side"><div class="widget"><h2>${e.price ? 'Get tickets' : 'Reserve a free place'}</h2><div style="margin-top:10px">
          ${past ? '<p class="muted">This event has finished.</p>' : `<p class="small muted">${e.capacity} places in total.</p>
          <form class="form" id="tk" novalidate style="margin-top:10px">
            <div class="field"><label for="tk-q">Tickets</label><select id="tk-q" name="qty">${[1, 2, 3, 4, 5, 6].map(n => `<option>${n}</option>`).join('')}</select></div>
            ${contactFields('tk')}
            <p class="price-line"><span>Total</span><span id="tk-total">${e.price ? birr(e.price) : 'Free'}</span></p>
            <p class="form-msg" role="alert"></p>${sendButtons('Reserve by')}
            <p class="small muted">${e.price ? 'Pay at the door or by Telebirr. ' : ''}We'll reply to confirm your place.</p></form>`}
        </div></div></aside></div></div>`;
    const f = $('#tk');
    if (!f) return;
    $('#tk-q').addEventListener('change', () => { $('#tk-total').textContent = e.price ? birr(e.price * +$('#tk-q').value) : 'Free'; });
    messageForm(f, d => ({
      title: 'Ticket request ready',
      text: ['Ticket request via Search Sphere Addis', `Event: ${e.name}`, `When: ${longDate(e.date)}, ${e.time}, ${e.area}`, `Tickets: ${d.qty}`, `Total: ${e.price ? birr(e.price * d.qty) : 'Free'}`, '', ...contactLines(d)].join('\n')
    }));
  };

  pages.guides = () => {
    main.innerHTML = `
      <div class="page-head"><div class="wrap"><p class="crumbs"><a href="index.html">Home</a> / Government guides</p><h1>Government office guides</h1><p>Plain-language checklists for common paperwork in Addis Ababa: what to bring, the steps, and how long it usually takes.</p></div></div>
      <div class="wrap" style="padding-bottom:72px"><div class="with-side">
        <ul class="guide-list">${GUIDES.map(g => guideItem(g, `${g.office}. ${g.time}.`)).join('')}</ul>
        <aside class="side"><div class="note">Requirements, fees and offices change often. Treat these guides as a starting point and confirm with the office or its official website before you go.</div></aside>
      </div></div>`;
  };

  pages.guide = () => {
    const g = GUIDES.find(x => x.slug === params.get('slug'));
    if (!g) { main.innerHTML = notFound('guide', 'guides.html', 'See all guides'); return; }
    const key = 'ssa_guide_' + g.slug;
    let done = [];
    try { done = JSON.parse(localStorage.getItem(key)) || []; } catch (e) { /* storage blocked */ }
    document.title = `${g.name} — Search Sphere Addis`;
    const item = (id, label, i, num) => `<li><label><input type="checkbox" data-id="${id}"${done.includes(id) ? ' checked' : ''}><span>${num ? `<span class="num">${i + 1}.</span>` : ''}${esc(label)}</span></label></li>`;
    main.innerHTML = `
      <div class="page-head"><div class="wrap"><p class="crumbs"><a href="index.html">Home</a> / <a href="guides.html">Government guides</a></p><h1>${esc(g.name)}</h1>
        <p class="meta-row" style="margin-top:10px"><span>${esc(g.office)}</span><span>${esc(g.time)}</span></p></div></div>
      <div class="wrap" style="padding-bottom:72px"><div class="with-side">
        <div>
          <p class="note">${esc(g.note)}</p>
          <div style="margin:24px 0"><p class="small"><b id="prog-txt"></b></p><div class="progress" aria-hidden="true"><i id="prog-bar"></i></div></div>
          <section class="sec"><h2>What to bring</h2><ul class="checklist" style="margin-top:12px">${g.docs.map((x, i) => item('d' + i, x, i)).join('')}</ul></section>
          <section class="sec steps"><h2>Steps</h2><ul class="checklist" style="margin-top:12px">${g.steps.map((x, i) => item('s' + i, x, i, true)).join('')}</ul></section>
          <p style="display:flex;gap:10px;flex-wrap:wrap"><button class="btn line small" id="reset">Clear my ticks</button><button class="btn line small" id="print">Print checklist</button></p>
        </div>
        <aside class="side"><div class="widget"><h2>Other guides</h2><ul class="guide-list">${GUIDES.filter(o => o.slug !== g.slug).map(o => guideItem(o)).join('')}</ul></div>
          <div class="widget tealbox"><h2>Get guide updates</h2><p>We post on our Telegram channel when requirements change.</p><a class="btn accent" href="subscribe.html?topic=${encodeURIComponent('Government updates')}">Subscribe</a></div></aside>
      </div></div>`;
    const total = g.docs.length + g.steps.length;
    function paint() {
      $('#prog-txt').textContent = `${done.length} of ${total} done. Your ticks are saved on this device.`;
      $('#prog-bar').style.width = Math.round(done.length / total * 100) + '%';
    }
    main.addEventListener('change', e => {
      const c = e.target.closest('[data-id]');
      if (!c) return;
      done = c.checked ? [...new Set([...done, c.dataset.id])] : done.filter(x => x !== c.dataset.id);
      try { localStorage.setItem(key, JSON.stringify(done)); } catch (err) { /* storage blocked */ }
      paint();
    });
    $('#reset').addEventListener('click', () => { done = []; try { localStorage.removeItem(key); } catch (e) { /* ignore */ } $$('[data-id]').forEach(c => { c.checked = false; }); paint(); });
    $('#print').addEventListener('click', () => window.print());
    paint();
  };

  pages.search = () => {
    const q = (params.get('q') || '').trim();
    document.title = `${q ? `“${q}”` : 'Search'} — Search Sphere Addis`;
    main.innerHTML = `<div class="page-head"><div class="wrap"><p class="crumbs"><a href="index.html">Home</a> / Search</p><h1>${q ? `Results for “${esc(q)}”` : 'Search Addis Ababa'}</h1><p id="s-sum">Use the search box above to find places, events and government guides.</p></div></div><div class="wrap" id="s-res" style="padding-bottom:72px"></div>`;
    if (!q) return;
    const places = PLACES.filter(p => matches(q, p.name, p.tags, p.area, p.summary, catBoth(p.category))).sort(byRec);
    const events = upcoming().filter(e => matches(q, e.name, e.category, e.area, e.summary));
    const guides = GUIDES.filter(g => matches(q, g.name, g.office, g.docs, g.steps));
    const n = places.length + events.length + guides.length;
    $('#s-sum').textContent = n ? `${n} result${n === 1 ? '' : 's'} across places, events and guides.` : 'Nothing found. Try a shorter word, such as “gym”, “Bole” or “passport”.';
    $('#s-res').innerHTML = `
      ${places.length ? `<section class="sec"><div class="sec-head"><h2>Places (${places.length})</h2></div><div class="grid3">${places.map(placeCard).join('')}</div></section>` : ''}
      ${events.length ? `<section class="sec"><div class="sec-head"><h2>Events (${events.length})</h2></div><div class="grid3">${events.map(eventCard).join('')}</div></section>` : ''}
      ${guides.length ? `<section class="sec"><div class="sec-head"><h2>Government guides (${guides.length})</h2></div><ul class="guide-list">${guides.map(g => guideItem(g, g.office)).join('')}</ul></section>` : ''}
      ${n ? '' : '<p class="empty">No results. <a class="link" href="places.html">Browse all places</a></p>'}`;
  };

  pages.subscribe = () => {
    const pre = params.get('topic');
    main.innerHTML = `
      <div class="page-head"><div class="wrap"><p class="crumbs"><a href="index.html">Home</a> / Subscribe</p><h1>Your Addis digest</h1><p>Pick what you care about. The digest comes on Telegram or WhatsApp, weekly or daily.</p></div></div>
      <div class="wrap" style="padding-bottom:72px;max-width:760px">
        <div class="widget tealbox" style="margin-bottom:20px"><h2>The quick way</h2><p>Join our Telegram channel for every update, all topics.</p><a class="btn accent" href="https://t.me/${esc(SITE.telegramChannel)}" target="_blank" rel="noopener">Join the channel</a></div>
        <div class="widget">
        <form class="form" id="sub" novalidate>
          <h2>Or choose your topics</h2>
          <fieldset><legend>Topics</legend><div class="opts">${TOPICS.map(t => `<label class="chipbox"><input type="checkbox" name="topics" value="${esc(t)}"${!pre || pre === t ? ' checked' : ''}><span>${esc(t)}</span></label>`).join('')}</div></fieldset>
          <fieldset><legend>How often</legend><div class="opts"><label class="opt"><input type="radio" name="frequency" value="weekly" checked><span>Weekly<small>Every Friday morning</small></span></label><label class="opt"><input type="radio" name="frequency" value="daily"><span>Daily<small>Every morning at 7:00</small></span></label></div></fieldset>
          <div class="field"><label for="sub-name">Name</label><input id="sub-name" name="name" autocomplete="name" required data-msg="Enter your name."></div>
          <p class="form-msg" role="alert"></p>
          ${sendButtons('Get it on')}
          <p class="small muted">Free. Send “stop” at any time to unsubscribe.</p>
        </form></div></div>`;
    const f = $('#sub');
    messageForm(f, d => {
      const topics = $$('[name=topics]:checked', f).map(i => i.value);
      if (!topics.length) return 'Choose at least one topic.';
      return { title: 'Sign-up ready', text: ['Please subscribe me to the Search Sphere Addis digest.', `Name: ${d.name}`, `Topics: ${topics.join(', ')}`, `How often: ${d.frequency}`].join('\n'), done: 'Your first digest arrives on the next send day.' };
    });
  };

  pages.business = () => {
    main.innerHTML = `
      <div class="page-head"><div class="wrap"><p class="crumbs"><a href="index.html">Home</a> / For business</p><h1>Put your business on Search Sphere Addis</h1><p>Reach people searching for places to eat, stay, train and swim in Addis Ababa. Basic listings are free.</p></div></div>
      <div class="wrap" style="padding-bottom:72px">
        <form class="form" id="biz" novalidate>
          <fieldset><legend>Choose a plan</legend><div class="plans">${PLANS.map(p => `<label class="plan"><input type="radio" name="plan" value="${p.id}"${p.id === 'featured' ? ' checked' : ''}><span class="plan-body"><span class="plan-name">${esc(p.name)}</span><span class="plan-price">${p.monthly ? birr(p.monthly) + ' a month' : 'Free'}</span><ul>${p.perks.map(x => `<li>${esc(x)}</li>`).join('')}</ul></span></label>`).join('')}</div></fieldset>
          <div class="widget form">
            <h2>About your business</h2>
            <div class="row3"><div class="field"><label for="b-biz">Business name</label><input id="b-biz" name="business" required data-msg="Enter the business name."></div>
              <div class="field"><label for="b-cat">Category</label><select id="b-cat" name="category" required data-msg="Choose a category."><option value="">Choose</option>${CATEGORIES.filter(c => !c.editorsOnly).map(c => `<option value="${c.id}">${esc(c.name)}</option>`).join('')}<option value="other">Other</option></select></div>
              <div class="field"><label for="b-area">Area</label><select id="b-area" name="area" required data-msg="Choose an area."><option value="">Choose</option>${AREAS.map(a => `<option value="${esc(a)}">${esc(a)}</option>`).join('')}</select></div></div>
            <div class="field"><label for="b-desc">Short description</label><textarea id="b-desc" name="description" required data-msg="Describe the business in a sentence or two." placeholder="What you offer and what makes you different"></textarea></div>
            <div class="field" id="b-other-field" hidden><label for="b-other">What kind of business is it?</label><input id="b-other" name="otherCategory" required data-msg="Say what kind of business it is." placeholder="e.g. Printing, car rental, photography"></div>
            <div class="field"><label for="b-tags">Keywords (optional)</label><input id="b-tags" name="tags" placeholder="Comma separated, e.g. vegan, outdoor seating, Wi-Fi"></div>
            <h2 style="margin-top:8px">Business contact details</h2>
            <p class="small muted">Shown on your listing, so customers can call, message and find you.</p>
            <div class="row2"><div class="field"><label for="b-bphone">Business phone</label><input id="b-bphone" name="bizPhone" type="tel" autocomplete="off" placeholder="+251 9…" required data-msg="Enter the business phone number."></div>
              <div class="field"><label for="b-bemail">Business email (optional)</label><input id="b-bemail" name="bizEmail" type="email" autocomplete="off" placeholder="info@yourbusiness.com"></div></div>
            <div class="field"><label for="b-addr">Address or landmark</label><input id="b-addr" name="address" required data-msg="Enter the address or a nearby landmark." placeholder="e.g. Bole Road, next to Edna Mall, 2nd floor"></div>
            <div class="row2"><div class="field"><label for="b-web">Website or social media (optional)</label><input id="b-web" name="website" placeholder="Website, Facebook, Instagram or TikTok"></div>
              <div class="field"><label for="b-tg">Telegram or WhatsApp (optional)</label><input id="b-tg" name="chat" placeholder="@username or +251 9…"></div></div>
            <div class="field"><label for="b-map">Google Maps link (optional)</label><input id="b-map" name="map" type="url" placeholder="https://maps.app.goo.gl/…"></div>
            <h2 style="margin-top:8px">Your contact details</h2>
            <p class="small muted">So our editors can reach you about the listing. Not shown publicly.</p>
            <div class="row2">${contactFields('b')}</div>
            <p class="form-msg" role="alert"></p>
            ${sendButtons('Send your listing by')}
            <p class="small muted">Our editors check every listing before it goes live, usually within two working days.</p>
          </div>
        </form></div>`;
    // "Other" category: ask what kind of business it is
    $('#b-cat').addEventListener('change', e => { $('#b-other-field').hidden = e.target.value !== 'other'; });
    messageForm($('#biz'), d => {
      const plan = PLANS.find(p => p.id === d.plan);
      return {
        title: 'Listing ready to send',
        text: ['New listing for Search Sphere Addis', `Plan: ${plan.name}${plan.monthly ? ` (${birr(plan.monthly)} a month)` : ' (free)'}`, `Business: ${d.business}`, `Category: ${d.category === 'other' ? `Other (${d.otherCategory})` : catName(d.category)}`, `Area: ${d.area}`, `About: ${d.description}`].concat(d.tags ? [`Keywords: ${d.tags}`] : [])
          .concat(['', 'Business contact details', `Phone: ${d.bizPhone}`], d.bizEmail ? [`Email: ${d.bizEmail}`] : [], [`Address: ${d.address}`],
            d.website ? [`Website or social: ${d.website}`] : [], d.chat ? [`Telegram or WhatsApp: ${d.chat}`] : [], d.map ? [`Map: ${d.map}`] : [])
          .concat(['', 'Sent by', ...contactLines(d)]).join('\n'),
        done: "We'll review your listing and reply when it's live."
      };
    });
  };

  // ---------- Start ----------
  renderHeader();
  renderFooter();
  try { if (pages[page]) pages[page](); }
  catch (err) { main.innerHTML = `<div class="wrap page"><p class="empty">Something went wrong loading this page. <a href="index.html">Go to the front page</a></p></div>`; console.error(err); }
  I18N.start();
})();
