/* ============================================================
   DropShelf — catalog render, filters, product detail modal,
   and custom inline SVG artwork per product.
   ============================================================ */
(function () {
  'use strict';

  var STATUS_CLASS = { free: 'free', test_mode: 'test', coming_soon: 'soon' };

  var ICON_CHECK = '<svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 6.3l2.2 2.2 4.8-5"/></svg>';
  var ICON_EXT = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7M9 7h8v8"/></svg>';
  var ICON_ARROW = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6"/></svg>';

  var state = { products: [], categories: ['전체'], filter: '전체', lastFocus: null };

  var grid = document.getElementById('grid');
  var pills = document.getElementById('pills');
  var filterInfo = document.getElementById('filterInfo');
  var storeIndex = document.getElementById('storeIndex');
  var indexDate = document.getElementById('indexDate');
  var backdrop = document.getElementById('modalBackdrop');
  var modal = document.getElementById('modal');
  var modalArt = document.getElementById('modalArt');
  var modalBody = document.getElementById('modalBody');
  var modalClose = document.getElementById('modalClose');

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  /* ------------------------------------------------------------
     Artwork — 640×360 inline SVG, dark studio gradients + motif.
     uid keeps gradient ids unique between card and modal copies.
     ------------------------------------------------------------ */
  function artwork(art, uid) {
    /* Flat light editorial artwork — solid ink + one solid accent, no gradients. */
    var BG = '#F5F5F7', INK = '#1D1D1F', GRAY = '#D2D2D7', MID = '#86868B', LIGHT = '#E8E8ED', ACCENT = '#3182F6', WHITE = '#FFFFFF';
    var head = '<svg viewBox="0 0 640 360" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">';
    var F = ' font-family="-apple-system,BlinkMacSystemFont,\'Apple SD Gothic Neo\',\'SF Pro Display\',sans-serif"';
    var M = ' font-family="ui-monospace,\'SF Mono\',Menlo,Consolas,monospace"';

    if (art === 'rvc') {
      var heights = [20, 36, 50, 30, 64, 90, 56, 108, 80, 124, 96, 138, 116, 150, 130, 154, 128, 144, 104, 118, 86, 100, 72, 86, 54, 68, 40, 52, 26];
      var bars = '';
      for (var i = 0; i < heights.length; i++) {
        var h = heights[i];
        var fill = (i >= 12 && i <= 16) ? ACCENT : INK;
        bars += '<rect x="' + (320 + (i - 14) * 14 - 4) + '" y="' + (180 - h / 2) + '" width="8" height="' + h + '" rx="4" fill="' + fill + '"/>';
      }
      return head +
        '<rect width="640" height="360" fill="' + BG + '"/>' +
        '<circle cx="320" cy="180" r="128" fill="none" stroke="' + LIGHT + '" stroke-width="1.5"/>' +
        '<line x1="70" y1="180" x2="570" y2="180" stroke="' + LIGHT + '" stroke-width="1.5"/>' +
        bars + '</svg>';
    }

    if (art === 'audio') {
      var ticks = '';
      for (var t = 0; t <= 24; t++) {
        var a = (150 + (240 / 24) * t) * Math.PI / 180;
        var major = t % 6 === 0;
        var r1 = 96, r2 = major ? 80 : 88;
        ticks += '<line x1="' + (196 + r1 * Math.cos(a)).toFixed(1) + '" y1="' + (196 + r1 * Math.sin(a)).toFixed(1) + '" x2="' + (196 + r2 * Math.cos(a)).toFixed(1) + '" y2="' + (196 + r2 * Math.sin(a)).toFixed(1) + '" stroke="' + (major ? MID : GRAY) + '" stroke-width="' + (major ? 2 : 1.5) + '" stroke-linecap="round"/>';
      }
      var eqH = [46, 84, 120, 72, 140, 96, 160, 110, 134, 78, 100, 58];
      var eq = '';
      for (var e = 0; e < eqH.length; e++) {
        eq += '<rect x="' + (360 + e * 20) + '" y="' + (270 - eqH[e]) + '" width="12" height="' + eqH[e] + '" rx="6" fill="' + (e === 6 ? ACCENT : INK) + '"/>';
      }
      return head +
        '<rect width="640" height="360" fill="' + BG + '"/>' +
        '<circle cx="196" cy="196" r="98" fill="' + WHITE + '" stroke="' + INK + '" stroke-width="2"/>' +
        ticks +
        '<path d="M97.8 249 A106 106 0 1 1 292 151.2" fill="none" stroke="' + ACCENT + '" stroke-width="5" stroke-linecap="round"/>' +
        '<line x1="196" y1="196" x2="245.5" y2="146.5" stroke="' + INK + '" stroke-width="3.5" stroke-linecap="round"/>' +
        '<circle cx="196" cy="196" r="8" fill="' + WHITE + '" stroke="' + INK + '" stroke-width="3"/>' +
        '<circle cx="196" cy="196" r="2.6" fill="' + INK + '"/>' +
        '<line x1="356" y1="278" x2="592" y2="278" stroke="' + GRAY + '" stroke-width="1.5"/>' +
        eq + '</svg>';
    }

    if (art === 'piggy') {
      var steps = '';
      var sh = [44, 76, 112, 150];
      for (var s = 0; s < sh.length; s++) {
        steps += '<rect x="' + (420 + s * 44) + '" y="' + (276 - sh[s]) + '" width="26" height="' + sh[s] + '" rx="6" fill="' + (s === 3 ? ACCENT : GRAY) + '"/>';
      }
      return head +
        '<rect width="640" height="360" fill="' + BG + '"/>' +
        '<g fill="' + WHITE + '" stroke="' + INK + '" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round">' +
        '<path d="M196 146 Q206 102 236 112 Q246 128 228 150"/>' +
        '<ellipse cx="246" cy="214" rx="112" ry="82"/>' +
        '<path d="M136 206 q-30 -12 -22 14 q6 18 24 8" fill="none"/>' +
        '</g>' +
        '<g fill="none" stroke="' + INK + '" stroke-width="3.5" stroke-linecap="round">' +
        '<path d="M206 290 v20 M302 290 v20"/>' +
        '<path d="M210 170 L284 166"/>' +
        '</g>' +
        '<ellipse cx="346" cy="220" rx="25" ry="29" fill="' + LIGHT + '" stroke="' + INK + '" stroke-width="3.5"/>' +
        '<ellipse cx="338" cy="216" rx="2.8" ry="4" fill="' + INK + '"/><ellipse cx="353" cy="216" rx="2.8" ry="4" fill="' + INK + '"/>' +
        '<circle cx="278" cy="186" r="5" fill="' + INK + '"/>' +
        '<circle cx="250" cy="108" r="22" fill="' + ACCENT + '"/>' +
        '<text x="250" y="116" text-anchor="middle" fill="#FFFFFF" font-size="21" font-weight="700"' + F + '>₩</text>' +
        steps +
        '<polyline points="433,222 477,192 521,154 565,116" fill="none" stroke="#C7C7CC" stroke-width="2" stroke-dasharray="2 7" stroke-linecap="round"/>' +
        '<circle cx="565" cy="116" r="4.5" fill="' + INK + '"/>' +
        '</svg>';
    }

    if (art === 'travel') {
      var barcode = '';
      var bw = [2, 1, 3, 1, 2, 2, 1, 3, 1, 2, 1, 2, 3, 1, 2, 1, 3, 2, 1, 2, 1, 3];
      var bx = 358;
      for (var b = 0; b < bw.length; b++) {
        if (b % 2 === 0) barcode += '<rect x="' + bx + '" y="226" width="' + bw[b] + '" height="26" rx="1" fill="' + INK + '"/>';
        bx += bw[b] + 3;
      }
      return head +
        '<rect width="640" height="360" fill="' + BG + '"/>' +
        '<line x1="0" y1="300" x2="640" y2="300" stroke="' + GRAY + '" stroke-width="1.5"/>' +
        '<text x="54" y="262" fill="' + INK + '" font-size="84" font-weight="800" letter-spacing="-3"' + F + '>ICN</text>' +
        '<text x="58" y="288" fill="' + MID + '" font-size="11" letter-spacing="3"' + M + '>SEOUL · INCHEON</text>' +
        '<path d="M176 214 Q318 36 486 104" fill="none" stroke="' + MID + '" stroke-width="2" stroke-dasharray="3 8" stroke-linecap="round"/>' +
        '<g transform="translate(466,62) rotate(40) scale(1.15)"><path d="M21 12l-9-3.5V3.5c0-.8-.7-1.5-1.5-1.5S9 2.7 9 3.5V8.5L0 12v2l9-2.5V17l-2.5 1.5V20l4-1 4 1v-1.5L12 17v-5.5l9 2.5v-2z" fill="' + INK + '"/></g>' +
        '<g transform="rotate(-5 460 190)">' +
        '<rect x="338" y="104" width="262" height="166" rx="14" fill="' + WHITE + '" stroke="' + GRAY + '" stroke-width="1.5"/>' +
        '<text x="358" y="134" fill="' + MID + '" font-size="10.5" letter-spacing="2.4"' + M + '>BOARDING PASS</text>' +
        '<circle cx="572" cy="128" r="6" fill="' + ACCENT + '"/>' +
        '<text x="358" y="177" fill="' + INK + '" font-size="26" font-weight="800"' + F + '>ICN</text>' +
        '<text x="410" y="175" fill="' + MID + '" font-size="18"' + F + '>→</text>' +
        '<text x="446" y="177" fill="' + INK + '" font-size="26" font-weight="800"' + F + '>TBD</text>' +
        '<text x="358" y="199" fill="' + MID + '" font-size="9.5" letter-spacing="2"' + M + '>PASSENGER · ENP</text>' +
        '<line x1="358" y1="213" x2="580" y2="213" stroke="' + GRAY + '" stroke-width="1.2" stroke-dasharray="4 5"/>' +
        barcode +
        '</g>' +
        '</svg>';
    }

    if (art === 'spend') {
      var msH = [72, 108, 86, 128, 94, 146, 116, 162, 102, 140, 120, 172];
      var spendBars = '';
      for (var m = 0; m < msH.length; m++) {
        var mx = 64 + m * 44, my = 292 - msH[m];
        var mf = m < 5 ? INK : (m === 11 ? ACCENT : GRAY);
        spendBars += '<rect x="' + mx + '" y="' + my + '" width="24" height="' + msH[m] + '" rx="6" fill="' + mf + '"/>';
      }
      return head +
        '<rect width="640" height="360" fill="' + BG + '"/>' +
        '<line x1="44" y1="294" x2="596" y2="294" stroke="' + INK + '" stroke-width="1.4"/>' +
        spendBars +
        '</svg>';
    }

    if (art === 'preset') {
      var faderPos = [0.28, 0.62, 0.42, 0.78, 0.52];
      var faderNames = ['TUNE', 'EQ', 'COMP', 'SPACE', 'MIX'];
      var faders = '';
      for (var f = 0; f < faderPos.length; f++) {
        var fx = 176 + f * 72;
        var fy = 100 + faderPos[f] * 186;
        var hot = f === 3;
        faders += '<line x1="' + fx + '" y1="96" x2="' + fx + '" y2="286" stroke="' + GRAY + '" stroke-width="6" stroke-linecap="round"/>' +
          '<line x1="' + fx + '" y1="' + fy.toFixed(1) + '" x2="' + fx + '" y2="286" stroke="' + (hot ? ACCENT : INK) + '" stroke-width="6" stroke-linecap="round"/>' +
          '<rect x="' + (fx - 22) + '" y="' + (fy - 10).toFixed(1) + '" width="44" height="20" rx="10" fill="' + (hot ? ACCENT : WHITE) + '" stroke="' + (hot ? ACCENT : INK) + '" stroke-width="1.8"/>' +
          '<circle cx="' + fx + '" cy="' + fy.toFixed(1) + '" r="3.2" fill="' + (hot ? WHITE : INK) + '"/>' +
          '<text x="' + fx + '" y="314" text-anchor="middle" fill="' + MID + '" font-size="10" letter-spacing="1.6"' + M + '>' + faderNames[f] + '</text>';
      }
      return head +
        '<rect width="640" height="360" fill="' + BG + '"/>' +
        faders +
        '</svg>';
    }

    if (art === 'mockup') {
      var floor = '';
      var fl = [292, 306, 324, 346];
      for (var l = 0; l < fl.length; l++) floor += '<line x1="0" y1="' + fl[l] + '" x2="640" y2="' + fl[l] + '" stroke="' + LIGHT + '" stroke-width="1"/>';
      var rad = [-200, -80, 40, 160, 280, 400, 520, 640, 760, 880];
      for (var rr = 0; rr < rad.length; rr++) floor += '<line x1="330" y1="250" x2="' + rad[rr] + '" y2="360" stroke="' + LIGHT + '" stroke-width="1"/>';
      return head +
        '<rect width="640" height="360" fill="' + BG + '"/>' +
        floor +
        '<circle cx="372" cy="172" r="112" fill="' + INK + '"/>' +
        '<circle cx="372" cy="172" r="62" fill="' + BG + '"/>' +
        '<circle cx="148" cy="248" r="34" fill="' + ACCENT + '"/>' +
        '<text x="40" y="338" fill="' + INK + '" font-size="34" font-weight="800" letter-spacing="8"' + F + '>ORVELL</text>' +
        '</svg>';
    }

    if (art === 'radar') {
      return head +
        '<rect width="640" height="360" fill="' + BG + '"/>' +
        '<circle cx="330" cy="186" r="138" fill="' + WHITE + '" stroke="' + GRAY + '" stroke-width="1.5"/>' +
        '<circle cx="330" cy="186" r="92" fill="none" stroke="' + LIGHT + '" stroke-width="1.5"/>' +
        '<circle cx="330" cy="186" r="46" fill="none" stroke="' + LIGHT + '" stroke-width="1.5"/>' +
        '<line x1="192" y1="186" x2="468" y2="186" stroke="' + LIGHT + '" stroke-width="1.2"/>' +
        '<line x1="330" y1="48" x2="330" y2="324" stroke="' + LIGHT + '" stroke-width="1.2"/>' +
        '<path d="M330 186 L330 48 A138 138 0 0 1 418.7 80.3 Z" fill="' + ACCENT + '"/>' +
        '<circle cx="374" cy="138" r="6" fill="' + INK + '"/>' +
        '<circle cx="268" cy="222" r="5" fill="' + INK + '"/>' +
        '<circle cx="392" cy="232" r="4.5" fill="' + WHITE + '" stroke="' + INK + '" stroke-width="2"/>' +
        '<circle cx="282" cy="120" r="3.5" fill="' + INK + '"/>' +
        '<circle cx="330" cy="186" r="4" fill="' + INK + '"/>' +
        '</svg>';
    }

    /* fallback: flat tile */
    return head +
      '<rect width="640" height="360" fill="' + BG + '"/>' +
      '<circle cx="320" cy="180" r="72" fill="none" stroke="' + GRAY + '" stroke-width="2"/>' +
      '<circle cx="320" cy="180" r="18" fill="' + ACCENT + '"/>' +
      '</svg>';
  }

  /* ------------------------------------------------------------
     Store index (honest counts from data)
     ------------------------------------------------------------ */
  function renderIndex() {
    var order = [
      { key: 'free', cls: 'free', label: '무료 공개' },
      { key: 'test_mode', cls: 'test', label: '테스트 모드' },
      { key: 'coming_soon', cls: 'soon', label: '출시 준비 중' }
    ];
    var rows = order.map(function (o) {
      var n = state.products.filter(function (p) { return p.status === o.key; }).length;
      return '<div class="index-row"><span class="index-label"><span class="idx-dot ' + o.cls + '" aria-hidden="true"></span>' + o.label + '</span><b>' + n + '</b></div>';
    }).join('');
    rows += '<div class="index-row"><span class="index-label"><span class="idx-dot" style="background:#111111" aria-hidden="true"></span>결제</span><b style="font-weight:500;font-size:12.5px;color:var(--muted)">Polar</b></div>';
    storeIndex.innerHTML = rows;
  }

  /* ------------------------------------------------------------
     Category pills
     ------------------------------------------------------------ */
  function renderPills() {
    pills.innerHTML = state.categories.map(function (cat) {
      var count = cat === '전체' ? state.products.length : state.products.filter(function (p) { return p.category === cat; }).length;
      return '<button type="button" class="pill" data-cat="' + esc(cat) + '" aria-pressed="' + (cat === state.filter) + '">' +
        '<span>' + esc(cat) + '</span><span class="cnt">' + count + '</span></button>';
    }).join('');
    pills.querySelectorAll('.pill').forEach(function (btn) {
      btn.addEventListener('click', function () { setFilter(btn.dataset.cat); });
    });
  }

  function setFilter(cat) {
    state.filter = cat;
    pills.querySelectorAll('.pill').forEach(function (btn) {
      btn.setAttribute('aria-pressed', String(btn.dataset.cat === cat));
    });
    renderGrid();
  }

  /* ------------------------------------------------------------
     Product grid
     ------------------------------------------------------------ */
  function filtered() {
    if (state.filter === '전체') return state.products;
    return state.products.filter(function (p) { return p.category === state.filter; });
  }

  function cardHTML(p, i) {
    var cls = STATUS_CLASS[p.status] || 'soon';
    var metaNote = p.status === 'test_mode' ? 'Polar 구독' : p.status === 'free' ? '무료 공개' : '출시 준비 중';
    var hl = (p.highlights || []).slice(0, p.featured ? 4 : 3).map(function (h) {
      return '<li><span class="tick" aria-hidden="true">' + ICON_CHECK + '</span><span>' + esc(h) + '</span></li>';
    }).join('');
    return '<article class="card' + (p.featured ? ' featured' : '') + (p.status === 'coming_soon' ? ' is-soon' : '') + '" data-id="' + esc(p.id) + '" data-status="' + esc(p.status) + '" style="animation-delay:' + Math.min(i * 45, 270) + 'ms">' +
      '<div class="card-art">' +
        '<span class="badge ' + cls + '">' + esc(p.status_label) + '</span>' +
        artwork(p.art, 'c-' + p.id) +
      '</div>' +
      '<div class="card-body">' +
        '<div class="card-meta"><span class="cat">' + esc(p.category) + '</span><span class="dot" aria-hidden="true"></span><span>' + metaNote + '</span></div>' +
        '<h3 class="card-title"><button type="button" class="card-open" data-open="' + esc(p.id) + '">' + esc(p.name) + '</button></h3>' +
        '<p class="card-sum">' + esc(p.summary) + '</p>' +
        '<ul class="card-hl">' + hl + '</ul>' +
        '<div class="card-foot">' +
          '<span class="price ' + cls + '">' + esc(p.price) + '</span>' +
          '<span class="card-go" aria-hidden="true">자세히 ' + ICON_ARROW + '</span>' +
        '</div>' +
      '</div>' +
    '</article>';
  }

  function renderGrid() {
    var list = filtered();
    filterInfo.textContent = (state.filter === '전체' ? '전체' : state.filter) + ' · ' + list.length + '개 제품';
    grid.innerHTML = list.map(cardHTML).join('');
    document.getElementById('empty').hidden = list.length > 0;
  }

  /* ------------------------------------------------------------
     Product detail modal
     ------------------------------------------------------------ */
  function buildCTA(p) {
    var links = p.links || {};
    var cta = p.cta || {};
    var out = '';
    if (p.status === 'test_mode') {
      if (links.checkout) {
        out += '<a class="btn btn-primary" href="' + esc(links.checkout) + '" target="_blank" rel="noopener noreferrer">' + esc(cta.checkout || '구독하기 (테스트 모드)') + ICON_EXT + '</a>';
      }
      if (links.detail) {
        out += '<a class="btn btn-ghost" href="' + esc(links.detail) + '" target="_blank" rel="noopener noreferrer">' + esc(cta.detail || '상세 보기') + ICON_EXT + '</a>';
      }
    } else if (p.status === 'free') {
      if (links.detail) {
        out += '<a class="btn btn-primary" href="' + esc(links.detail) + '" target="_blank" rel="noopener noreferrer">' + esc(cta.detail || '무료로 열기') + ICON_EXT + '</a>';
      }
    } else {
      if (links.preview) {
        out += '<a class="btn btn-ghost" href="' + esc(links.preview) + '" target="_blank" rel="noopener noreferrer">' + esc(cta.preview || '미리보기') + ICON_EXT + '</a>';
      }
      out += '<button class="btn" type="button" disabled>' + esc(cta.disabled || '준비 중') + '</button>';
    }
    return out;
  }

  function openModal(id) {
    var p = null;
    for (var i = 0; i < state.products.length; i++) {
      if (state.products[i].id === id) { p = state.products[i]; break; }
    }
    if (!p) return;
    var cls = STATUS_CLASS[p.status] || 'soon';
    modalArt.innerHTML = artwork(p.art, 'm-' + p.id);

    var feats = (p.features || []).map(function (f) {
      return '<div class="feat"><span class="feat-ico" aria-hidden="true">' + ICON_CHECK + '</span>' +
        '<div class="feat-txt"><b>' + esc(f.title) + '</b><span>' + esc(f.desc) + '</span></div></div>';
    }).join('');

    var notesCls = cls === 'test' ? ' is-test' : cls === 'soon' ? ' is-soon' : '';
    var notes = (p.notes || []).map(function (n) { return '<li>' + esc(n) + '</li>'; }).join('');

    modalBody.innerHTML =
      '<div class="modal-head"><span class="modal-cat">' + esc(p.category) + '</span><span class="badge ' + cls + '">' + esc(p.status_label) + '</span></div>' +
      '<h2 id="modalTitle">' + esc(p.name) + '</h2>' +
      '<p class="modal-price ' + cls + '">' + esc(p.price) + '</p>' +
      '<p class="modal-price-note">' + esc(p.price_note || '') + '</p>' +
      '<p class="modal-desc">' + esc(p.description) + '</p>' +
      (feats ? '<div class="modal-section"><h3>포함 · 특징</h3><div class="feat-list">' + feats + '</div></div>' : '') +
      (notes ? '<div class="modal-section"><h3>안내 사항</h3><ul class="notes' + notesCls + '">' + notes + '</ul></div>' : '') +
      '<div class="modal-cta">' + buildCTA(p) + '</div>';

    state.lastFocus = document.activeElement;
    backdrop.hidden = false;
    document.body.classList.add('modal-open');
    modal.scrollTop = 0;
    modalClose.focus({ preventScroll: true });
  }

  function closeModal() {
    if (backdrop.hidden) return;
    backdrop.hidden = true;
    document.body.classList.remove('modal-open');
    modalArt.innerHTML = '';
    modalBody.innerHTML = '';
    if (state.lastFocus && document.contains(state.lastFocus)) {
      try { state.lastFocus.focus({ preventScroll: true }); } catch (e) {}
    }
    state.lastFocus = null;
  }

  /* ------------------------------------------------------------
     Events + boot
     ------------------------------------------------------------ */
  function bindEvents() {
    grid.addEventListener('click', function (e) {
      var btn = e.target.closest ? e.target.closest('[data-open]') : null;
      if (btn) openModal(btn.dataset.open);
    });
    modalClose.addEventListener('click', closeModal);
    backdrop.addEventListener('click', function (e) {
      if (e.target === backdrop) closeModal();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !backdrop.hidden) {
        e.preventDefault();
        closeModal();
      }
    });
    modal.addEventListener('keydown', function (e) {
      if (e.key !== 'Tab') return;
      var f = Array.prototype.slice.call(modal.querySelectorAll('a[href], button:not([disabled])')).filter(function (el) {
        return el.offsetParent !== null;
      });
      if (!f.length) return;
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && (document.activeElement === first || document.activeElement === modal)) {
        e.preventDefault(); last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault(); first.focus();
      }
    });
    document.querySelectorAll('[data-filter-link]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        setFilter(btn.dataset.filterLink);
        var cat = document.getElementById('catalog');
        if (cat) cat.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });
  }

  function init() {
    fetch('data/products.json', { cache: 'no-cache' })
      .then(function (res) {
        if (!res.ok) throw new Error('HTTP ' + res.status);
        return res.json();
      })
      .then(function (data) {
        state.products = Array.isArray(data.products) ? data.products : [];
        state.categories = Array.isArray(data.categories) && data.categories.length ? data.categories : ['전체'];
        if (data.meta && data.meta.updated_at && indexDate) indexDate.textContent = data.meta.updated_at;
        renderIndex();
        renderPills();
        renderGrid();
        bindEvents();
      })
      .catch(function () {
        grid.innerHTML = '<p class="empty">제품 정보를 불러오지 못했습니다. 잠시 후 다시 시도해 주세요.</p>';
      });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
