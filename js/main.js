/* ==========================================================================
   URB.N — site behavior
   - builds the shared header, footer and detail pop-up on every page
   - fills each page from js/data.js (people, projects, publications, news)
   - mobile menu, filters, scroll reveal
   You should rarely need to edit this file: change content in js/data.js.
   ========================================================================== */
(function () {
  'use strict';

  document.documentElement.classList.add('js');

  var D = window.URBN || {};
  var page = document.body.getAttribute('data-page') || '';

  /* ── Navigation (edit here to add/remove pages) ──────────────────────── */
  var NAV = [
    { key: 'about', href: 'about.html', label: 'About' },
    { key: 'research', href: 'research.html', label: 'Research' },
    { key: 'projects', href: 'projects.html', label: 'Projects' },
    { key: 'people', href: 'people.html', label: 'People' },
    { key: 'publications', href: 'publications.html', label: 'Publications' },
    { key: 'news', href: 'news.html', label: 'News' },
    { key: 'get-involved', href: 'get-involved.html', label: 'Get Involved' },
    { key: 'contact', href: 'contact.html', label: 'Contact' }
  ];

  /* ── Small helpers ───────────────────────────────────────────────────── */
  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $all(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function byId(list, id) { return (list || []).filter(function (x) { return x.id === id; })[0]; }

  function badge(item) {
    if (!item) return '';
    if (item.placeholder) return '<span class="ph-badge" title="Sample content: replace in js/data.js">Placeholder</span>';
    if (item.confirm) return '<span class="ph-badge ph-badge--confirm" title="Real content that still needs to be checked">To confirm</span>';
    return '';
  }
  function phText(label) { return '<span class="ph-badge">' + esc(label || 'Placeholder') + '</span>'; }

  var MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  function fmtDate(iso) {
    if (!iso) return 'Date TBD';
    var p = String(iso).split('-');
    var y = p[0], m = parseInt(p[1], 10), d = parseInt(p[2], 10);
    if (!m) return y;
    return MONTHS[m - 1] + (d ? ' ' + d : '') + ', ' + y;
  }
  function themeTitle(id) { var t = byId(D.themes, id); return t ? t.title.replace('Nexus of ', '') : id; }

  /* ── Generated "figure-ground" artwork ───────────────────────────────────
     Draws a city-block plan (buildings in light, streets in dark) from a
     text seed, so every project and theme gets its own consistent image
     until real photos are added.                                           */
  function hash(str) {
    var h = 2166136261;
    for (var i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
    return h >>> 0;
  }
  function rng(seed) {
    var a = hash(seed);
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function figureGround(seed, opts) {
    opts = opts || {};
    var W = 800, H = 500, r = rng(String(seed));
    var mode = opts.mode || (/risk/.test(seed) ? 'risk' : /beauty/.test(seed) ? 'beauty' : /opportunity/.test(seed) ? 'opportunity' : ['risk', 'opportunity', 'beauty'][Math.floor(r() * 3)]);
    var blocks = [];
    (function split(x, y, w, h, depth) {
      var street = 7 + r() * 9;
      if (depth <= 0 || (w < 150 && h < 150)) { blocks.push([x, y, w, h]); return; }
      if (w > h * (0.8 + r() * 0.4)) {
        var cut = w * (0.32 + r() * 0.36);
        split(x, y, cut - street / 2, h, depth - 1);
        split(x + cut + street / 2, y, w - cut - street / 2, h, depth - 1);
      } else {
        var cutH = h * (0.32 + r() * 0.36);
        split(x, y, w, cutH - street / 2, depth - 1);
        split(x, y + cutH + street / 2, w, h - cutH - street / 2, depth - 1);
      }
    })(-60, -60, W + 120, H + 120, 5);

    var out = [];
    var light = opts.light || '#e4dfd3';
    blocks.forEach(function (b) {
      var x = b[0], y = b[1], w = b[2], h = b[3];
      if (w < 8 || h < 8) return;
      var roll = r();
      if (roll < (mode === 'beauty' ? 0.3 : 0.1)) {
        // open space / park
        out.push('<rect x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" width="' + w.toFixed(1) + '" height="' + h.toFixed(1) + '" fill="#232323"/>');
        var trees = Math.floor((w * h) / 900);
        for (var i = 0; i < trees; i++) {
          out.push('<circle cx="' + (x + 6 + r() * (w - 12)).toFixed(1) + '" cy="' + (y + 6 + r() * (h - 12)).toFixed(1) + '" r="' + (2 + r() * 4).toFixed(1) + '" fill="' + (mode === 'beauty' ? '#e8c832' : 'none') + '" fill-opacity="0.55" stroke="' + (mode === 'beauty' ? '#e8c832' : '#6b6b6b') + '" stroke-opacity="0.8" stroke-width="1"/>');
        }
        return;
      }
      // perimeter block: parcels along the long edges
      var horizontal = w >= h;
      var len = horizontal ? w : h, depthTotal = horizontal ? h : w;
      var rows = depthTotal > 60 ? 2 : 1;
      for (var row = 0; row < rows; row++) {
        var pos = 0;
        while (pos < len - 6) {
          var pw = Math.min(len - pos, 14 + r() * 38);
          var pd = (depthTotal / rows) * (0.55 + r() * 0.4);
          if (r() > 0.1) {
            var px, py, rw, rh;
            if (horizontal) { px = x + pos; rw = pw - 2; rh = pd; py = row === 0 ? y : y + h - pd; }
            else { py = y + pos; rh = pw - 2; rw = pd; px = row === 0 ? x : x + w - pd; }
            var hl = (mode === 'opportunity' && r() < 0.06) || (mode !== 'opportunity' && r() < 0.02);
            out.push('<rect x="' + px.toFixed(1) + '" y="' + py.toFixed(1) + '" width="' + Math.max(rw, 1).toFixed(1) + '" height="' + Math.max(rh, 1).toFixed(1) + '" fill="' + (hl ? '#e8c832' : light) + '" fill-opacity="' + (hl ? 1 : (0.72 + r() * 0.2)).toFixed(2) + '"/>');
          }
          pos += pw;
        }
      }
    });

    var overlay = '';
    if (mode === 'risk') {
      // a water course / flood line crossing the plan
      var y0 = H * (0.25 + r() * 0.5), y1 = H * (0.25 + r() * 0.5);
      var d = 'M-20 ' + y0.toFixed(0) + ' C ' + (W * 0.3).toFixed(0) + ' ' + (y0 + 120 * (r() - 0.5)).toFixed(0) + ', ' + (W * 0.6).toFixed(0) + ' ' + (y1 + 160 * (r() - 0.5)).toFixed(0) + ', ' + (W + 20) + ' ' + y1.toFixed(0);
      overlay = '<path d="' + d + '" fill="none" stroke="#e8c832" stroke-opacity="0.22" stroke-width="70" stroke-linecap="round"/>' +
        '<path d="' + d + '" fill="none" stroke="#e8c832" stroke-width="2.5" stroke-dasharray="10 8"/>';
    }
    var angle = (r() - 0.5) * 14;
    return '<svg viewBox="0 0 ' + W + ' ' + H + '" preserveAspectRatio="xMidYMid slice" role="img" aria-label="' + esc(opts.label || 'Abstract city-block plan') + '" xmlns="http://www.w3.org/2000/svg">' +
      '<rect width="' + W + '" height="' + H + '" fill="' + (opts.bg || '#151515') + '"/>' +
      '<g transform="rotate(' + angle.toFixed(1) + ' ' + W / 2 + ' ' + H / 2 + ') scale(1.08) translate(-30 -20)">' + out.join('') + '</g>' +
      overlay + '</svg>';
  }
  function art(item, label) {
    if (item && item.image) return '<img src="' + esc(item.image) + '" alt="' + esc(label || '') + '" loading="lazy">';
    return figureGround((item && (item.seed || item.id)) || 'urbn', { label: label });
  }

  /* ── Header ──────────────────────────────────────────────────────────── */
  function buildHeader() {
    var links = NAV.map(function (n) {
      return '<li><a href="' + n.href + '"' + (n.key === page ? ' aria-current="page"' : '') + '>' + esc(n.label) + '</a></li>';
    }).join('');
    var header = document.createElement('header');
    header.className = 'site-header';
    header.innerHTML =
      '<div class="container">' +
        '<a class="brand" href="index.html" aria-label="URB.N home">' +
          '<span class="brand-logo">URB<span>.N</span></span>' +
          '<span class="brand-affil">University of Florida</span>' +
        '</a>' +
        '<button class="nav-toggle" aria-expanded="false" aria-controls="site-nav"><span></span><span class="visually-hidden">Menu</span></button>' +
        '<nav class="site-nav" id="site-nav" aria-label="Main"><ul class="nav-list" role="list">' + links + '</ul></nav>' +
      '</div>';
    var skip = document.createElement('a');
    skip.className = 'skip-link'; skip.href = '#main'; skip.textContent = 'Skip to content';
    document.body.insertBefore(header, document.body.firstChild);
    document.body.insertBefore(skip, document.body.firstChild);

    var toggle = $('.nav-toggle', header);
    toggle.addEventListener('click', function () {
      var open = document.body.classList.toggle('nav-open');
      toggle.setAttribute('aria-expanded', String(open));
    });
    $all('.nav-list a', header).forEach(function (a) {
      a.addEventListener('click', function () { document.body.classList.remove('nav-open'); toggle.setAttribute('aria-expanded', 'false'); });
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && document.body.classList.contains('nav-open')) {
        document.body.classList.remove('nav-open'); toggle.setAttribute('aria-expanded', 'false'); toggle.focus();
      }
    });
  }

  /* ── Footer ──────────────────────────────────────────────────────────── */
  function buildFooter() {
    var s = D.site || {};
    var social = [];
    if (s.social) {
      if (s.social.instagram) social.push('<li><a href="' + esc(s.social.instagram) + '" rel="noopener">Instagram</a></li>');
      if (s.social.linkedin) social.push('<li><a href="' + esc(s.social.linkedin) + '" rel="noopener">LinkedIn</a></li>');
      if (s.social.x) social.push('<li><a href="' + esc(s.social.x) + '" rel="noopener">X</a></li>');
    }
    var footer = document.createElement('footer');
    footer.className = 'site-footer';
    footer.innerHTML =
      '<div class="container">' +
        '<div class="footer-grid">' +
          '<div class="footer-brand">' +
            '<div class="brand-logo">URB<span>.N</span></div>' +
            '<div class="tag">' + esc(s.fullName || '') + '</div>' +
            '<p>' + (s.address || []).map(esc).join('<br>') + '</p>' +
            '<p style="margin-top:0.8rem"><a href="mailto:' + esc(s.email) + '">' + esc(s.email) + '</a></p>' +
          '</div>' +
          '<div><h2>Explore</h2><ul>' + NAV.slice(0, 4).map(function (n) { return '<li><a href="' + n.href + '">' + n.label + '</a></li>'; }).join('') + '</ul></div>' +
          '<div><h2>More</h2><ul>' + NAV.slice(4).map(function (n) { return '<li><a href="' + n.href + '">' + n.label + '</a></li>'; }).join('') + social.join('') + '</ul></div>' +
          '<div><h2>Affiliations</h2><ul>' +
            '<li><a href="https://www.ufl.edu/" rel="noopener">University of Florida</a></li>' +
            '<li><a href="https://dcp.ufl.edu/" rel="noopener">College of Design, Construction &amp; Planning</a></li>' +
            '<li><a href="https://dcp.ufl.edu/fiber/" rel="noopener">Florida Institute for Built Environment Resilience</a></li>' +
          '</ul></div>' +
        '</div>' +
        '<div class="footer-bottom">' +
          '<span>© ' + new Date().getFullYear() + ' URB.N · University of Florida</span>' +
          '<span><a href="https://accessibility.ufl.edu/" rel="noopener">Accessibility</a> · <a href="https://privacy.ufl.edu/" rel="noopener">Privacy</a></span>' +
        '</div>' +
      '</div>';
    document.body.appendChild(footer);
  }

  /* ── Detail pop-up (projects & people) ───────────────────────────────── */
  var modal, modalContent, lastFocus;
  function buildModal() {
    modal = document.createElement('dialog');
    modal.className = 'modal';
    modal.setAttribute('aria-labelledby', 'modal-title');
    modal.innerHTML = '<button class="modal-close" aria-label="Close">×</button><div class="modal-content"></div>';
    document.body.appendChild(modal);
    modalContent = $('.modal-content', modal);
    $('.modal-close', modal).addEventListener('click', function () { modal.close(); });
    modal.addEventListener('click', function (e) { if (e.target === modal) modal.close(); });
    modal.addEventListener('close', function () {
      if (location.hash) history.replaceState(null, '', location.pathname + location.search);
      if (lastFocus) lastFocus.focus();
    });
  }
  function openModal(html, hashId) {
    lastFocus = document.activeElement;
    modalContent.innerHTML = html;
    modal.scrollTop = 0;
    if (typeof modal.showModal === 'function') modal.showModal(); else modal.setAttribute('open', '');
    if (hashId) history.replaceState(null, '', '#' + hashId);
  }

  function projectDetail(p) {
    var facts = [];
    if (p.status) facts.push(['Status', p.status]);
    if (p.years) facts.push(['Years', p.years]);
    if (p.role) facts.push(['Lab role', p.role]);
    if (p.funding) facts.push(['Funding', p.funding]);
    facts.push(['Themes', (p.themes || []).map(themeTitle).join(', ')]);
    return '<div class="modal-media">' + art(p, p.title) + '</div>' +
      '<div class="modal-body">' +
        '<h2 id="modal-title">' + esc(p.title) + ' ' + badge(p) + '</h2>' +
        '<p class="subtitle">' + esc(p.subtitle) + '</p>' +
        '<div class="prose">' + (p.description || []).map(function (t) { return '<p>' + esc(t) + '</p>'; }).join('') + '</div>' +
        '<dl class="facts">' + facts.map(function (f) { return '<div><dt>' + esc(f[0]) + '</dt><dd>' + esc(f[1]) + '</dd></div>'; }).join('') + '</dl>' +
        (p.methods && p.methods.length ? '<h3>Methods</h3><ul>' + p.methods.map(function (m) { return '<li>' + esc(m) + '</li>'; }).join('') + '</ul>' : '') +
        (p.partners && p.partners.length ? '<h3>Partners</h3><ul>' + p.partners.map(function (m) { return '<li>' + esc(m) + '</li>'; }).join('') + '</ul>' : '') +
      '</div>';
  }
  function personDetail(m) {
    return '<div class="person-modal">' +
        '<div class="photo"><img src="' + esc(m.photo) + '" alt="Portrait of ' + esc(m.name) + '"></div>' +
        '<div class="modal-body">' +
          '<span class="eyebrow">' + esc(m.role) + '</span>' +
          '<h2 id="modal-title">' + esc(m.name) + ' ' + badge(m) + '</h2>' +
          (m.title ? '<p class="subtitle">' + esc(m.title) + '</p>' : '') +
          '<div class="prose">' + (m.bio || []).map(function (t) { return '<p>' + esc(t) + '</p>'; }).join('') + '</div>' +
          (m.interests && m.interests.length ? '<h3>Research interests</h3><div class="pub-meta">' + m.interests.map(function (i) { return '<span class="chip">' + esc(i) + '</span>'; }).join('') + '</div>' : '') +
          '<h3>Contact</h3>' +
          (m.email ? '<p><a class="text-link" href="mailto:' + esc(m.email) + '">' + esc(m.email) + '</a></p>' : '<p>' + phText('Email to add') + '</p>') +
        '</div>' +
      '</div>';
  }

  /* ── Reusable blocks ─────────────────────────────────────────────────── */
  function projectCard(p) {
    return '<button class="project-card reveal" data-project="' + esc(p.id) + '" aria-haspopup="dialog">' +
        '<div class="art">' + art(p, p.title) + (p.status ? '<span class="status">' + esc(p.status) + '</span>' : '') + '</div>' +
        '<div class="body">' +
          '<h3>' + esc(p.title) + badge(p) + '</h3>' +
          '<div class="subtitle">' + esc(p.subtitle) + '</div>' +
          '<p>' + esc(p.summary) + '</p>' +
          '<div class="meta">' + (p.themes || []).map(function (t) { return '<span class="chip">' + esc(themeTitle(t)) + '</span>'; }).join('') + '</div>' +
        '</div>' +
      '</button>';
  }
  function bindProjectCards(root) {
    $all('[data-project]', root).forEach(function (el) {
      el.addEventListener('click', function () {
        var p = byId(D.projects, el.getAttribute('data-project'));
        if (p) openModal(projectDetail(p), p.id);
      });
    });
  }
  function nexusCard(t) {
    return '<a class="nexus-card reveal" href="research.html#' + esc(t.id) + '">' +
        '<div class="art">' + figureGround(t.seed, { mode: t.id, label: t.title }) + '</div>' +
        '<div class="body">' +
          '<span class="nexus-num">' + esc(t.number) + '</span>' +
          '<h3>' + esc(t.title) + '</h3>' +
          '<p>' + esc(t.short) + '</p>' +
          '<span class="text-link">Read more →</span>' +
        '</div>' +
      '</a>';
  }
  function sortedNews() {
    return (D.news || []).slice().sort(function (a, b) { return String(b.date).localeCompare(String(a.date)); });
  }
  function realProjects() { return (D.projects || []).filter(function (p) { return !p.placeholder; }); }

  /* ── Page renderers ──────────────────────────────────────────────────── */
  var R = {};

  R.home = function () {
    var themes = $('#home-themes');
    if (themes) themes.innerHTML = (D.themes || []).map(nexusCard).join('');

    var feat = $('#home-projects');
    if (feat) { feat.innerHTML = realProjects().slice(0, 3).map(projectCard).join(''); bindProjectCards(feat); }

    var news = $('#home-news');
    if (news) news.innerHTML = sortedNews().slice(0, 3).map(function (n) {
      return '<article class="news-card reveal"><span class="news-date">' + esc(fmtDate(n.date)) + '<span class="news-cat">' + esc(n.category) + '</span></span>' +
        '<h3>' + esc(n.title) + badge(n) + '</h3><p>' + esc(n.text) + '</p></article>';
    }).join('');

    buildPartners($('#home-partners'));
  };

  R.about = function () {
    var s = D.site || {};
    var el = $('#about-stats');
    if (el) {
      var people = (D.people || []).length;
      el.innerHTML = [
        [s.founded, 'Founded'],
        [(D.themes || []).length, 'Research themes'],
        [realProjects().length, 'Projects'],
        [people, 'Team members']
      ].map(function (x) { return '<div class="stat reveal"><div class="n">' + esc(x[0]) + '<span class="accent">.</span></div><div class="l">' + esc(x[1]) + '</div></div>'; }).join('');
    }
    buildPartners($('#about-partners'));
  };

  R.research = function () {
    var wrap = $('#theme-blocks');
    if (wrap) {
      wrap.innerHTML = (D.themes || []).map(function (t) {
        var related = (D.projects || []).filter(function (p) { return !p.placeholder && (p.themes || []).indexOf(t.id) > -1; });
        return '<article class="theme-block" id="' + esc(t.id) + '">' +
            '<div class="theme-aside">' +
              '<div class="art">' + figureGround(t.seed, { mode: t.id, label: t.title }) + '</div>' +
              '<span class="eyebrow">' + esc(t.number) + ' · Theme</span>' +
              '<h2>' + esc(t.title) + '</h2>' +
              '<p>' + esc(t.intro) + '</p>' +
            '</div>' +
            '<div>' +
              '<div class="point-list">' + t.points.map(function (pt, i) {
                return '<div class="point reveal"><span class="point-num">' + t.number + '.' + (i + 1) + '</span><div><h3>' + esc(pt.title) + '</h3><p>' + esc(pt.text) + '</p></div></div>';
              }).join('') + '</div>' +
              (related.length ? '<div class="related"><span class="related-label">Related projects</span>' + related.map(function (p) {
                return '<a class="chip" href="projects.html#' + esc(p.id) + '">' + esc(p.title) + '</a>';
              }).join('') + '</div>' : '') +
            '</div>' +
          '</article>';
      }).join('');
    }
    var focus = $('#focus-areas');
    if (focus) focus.innerHTML = (D.focusAreas || []).map(function (f, i) {
      return '<div class="focus-card reveal"><div class="num">' + ('0' + (i + 1)).slice(-2) + '</div><h3>' + esc(f.title) + '</h3><p>' + esc(f.text) + '</p></div>';
    }).join('');
  };

  R.projects = function () {
    var grid = $('#project-grid'), filters = $('#project-filters'), count = $('#project-count');
    var active = 'all';
    var opts = [{ id: 'all', title: 'All projects' }].concat((D.themes || []).map(function (t) { return { id: t.id, title: themeTitle(t.id) }; }));
    filters.innerHTML = opts.map(function (o) {
      return '<button class="filter-btn" data-filter="' + o.id + '" aria-pressed="' + (o.id === 'all') + '">' + esc(o.title) + '</button>';
    }).join('');
    function draw() {
      var list = (D.projects || []).filter(function (p) { return active === 'all' || (p.themes || []).indexOf(active) > -1; });
      grid.innerHTML = list.map(projectCard).join('');
      count.textContent = list.length + (list.length === 1 ? ' project' : ' projects');
      bindProjectCards(grid);
      observeReveals(grid);
    }
    $all('.filter-btn', filters).forEach(function (b) {
      b.addEventListener('click', function () {
        active = b.getAttribute('data-filter');
        $all('.filter-btn', filters).forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
        draw();
      });
    });
    draw();
    var p = byId(D.projects, location.hash.slice(1));
    if (p) openModal(projectDetail(p), p.id);
  };

  R.people = function () {
    var wrap = $('#people-groups');
    var order = ['Director', 'PhD Students', 'Research Assistants', 'Alumni'];
    wrap.innerHTML = order.map(function (g) {
      var members = (D.people || []).filter(function (m) { return m.group === g; });
      if (!members.length && g !== 'Alumni') return '';
      var body;
      if (!members.length) {
        body = '<p class="empty-note">Past members will be listed here. ' + phText('Add alumni in js/data.js') + '</p>';
      } else if (g === 'Director') {
        body = '<div class="people-grid">' + members.map(function (m) {
          return '<button class="person-card person-card--lead reveal" data-person="' + esc(m.id) + '" aria-haspopup="dialog">' +
              '<div class="photo"><img src="' + esc(m.photo) + '" alt="Portrait of ' + esc(m.name) + '" loading="lazy"></div>' +
              '<div class="info"><div class="name">' + esc(m.name) + badge(m) + '</div><div class="role">' + esc(m.role) + '</div>' +
              (m.title ? '<p class="excerpt">' + esc(m.title) + '</p>' : '') +
              '<p class="excerpt">' + esc((m.bio || [])[1] || (m.bio || [])[0] || '') + '</p>' +
              '<span class="more">Read full bio →</span></div>' +
            '</button>';
        }).join('') + '</div>';
      } else {
        body = '<div class="people-grid">' + members.map(function (m) {
          return '<button class="person-card reveal" data-person="' + esc(m.id) + '" aria-haspopup="dialog">' +
              '<div class="photo"><img src="' + esc(m.photo) + '" alt="Portrait of ' + esc(m.name) + '" loading="lazy"></div>' +
              '<div class="info"><div class="name">' + esc(m.name) + '</div><div class="role">' + esc(m.role) + '</div><div class="more">View bio →</div></div>' +
            '</button>';
        }).join('') + '</div>';
      }
      return '<section class="people-group" aria-labelledby="g-' + g.replace(/\W+/g, '') + '">' +
          '<h2 id="g-' + g.replace(/\W+/g, '') + '">' + esc(g) + (members.length ? ' <span class="count">' + members.length + '</span>' : '') + '</h2>' + body +
        '</section>';
    }).join('');
    $all('[data-person]', wrap).forEach(function (el) {
      el.addEventListener('click', function () {
        var m = byId(D.people, el.getAttribute('data-person'));
        if (m) openModal(personDetail(m), m.id);
      });
    });
    var m = byId(D.people, location.hash.slice(1));
    if (m) openModal(personDetail(m), m.id);
  };

  R.publications = function () {
    var pubs = D.publications || [];
    var q = $('#pub-search'), yr = $('#pub-year'), ty = $('#pub-type'), th = $('#pub-theme');
    var list = $('#pub-list'), count = $('#pub-count');
    function uniq(arr) { return arr.filter(function (v, i) { return v && arr.indexOf(v) === i; }); }
    uniq(pubs.map(function (p) { return p.year; })).sort(function (a, b) { return b - a; })
      .forEach(function (y) { yr.insertAdjacentHTML('beforeend', '<option>' + esc(y) + '</option>'); });
    uniq(pubs.map(function (p) { return p.type; })).sort()
      .forEach(function (t) { ty.insertAdjacentHTML('beforeend', '<option>' + esc(t) + '</option>'); });
    (D.themes || []).forEach(function (t) { th.insertAdjacentHTML('beforeend', '<option value="' + t.id + '">' + esc(themeTitle(t.id)) + '</option>'); });

    function draw() {
      var term = q.value.trim().toLowerCase();
      var f = pubs.filter(function (p) {
        if (yr.value && String(p.year) !== yr.value) return false;
        if (ty.value && p.type !== ty.value) return false;
        if (th.value && (p.themes || []).indexOf(th.value) < 0) return false;
        if (term && (p.title + ' ' + p.authors + ' ' + p.venue).toLowerCase().indexOf(term) < 0) return false;
        return true;
      });
      count.textContent = f.length + (f.length === 1 ? ' publication' : ' publications');
      var years = uniq(f.map(function (p) { return p.year || 'Forthcoming'; })).sort(function (a, b) { return String(b).localeCompare(String(a)); });
      list.innerHTML = years.length ? years.map(function (y) {
        return '<section class="pub-year"><h2>' + esc(y) + '</h2><ol class="pub-list">' +
          f.filter(function (p) { return (p.year || 'Forthcoming') === y; }).map(function (p) {
            return '<li class="pub">' +
                '<span class="pub-title">' + esc(p.title) + badge(p) + '</span>' +
                '<span class="pub-authors">' + esc(p.authors) + '</span>' +
                '<span class="pub-venue">' + esc(p.venue) + '</span>' +
                '<span class="pub-meta"><span class="chip">' + esc(p.type) + '</span>' +
                  (p.themes || []).map(function (t) { return '<span class="chip">' + esc(themeTitle(t)) + '</span>'; }).join('') +
                  (p.url ? '<a href="' + esc(p.url) + '" rel="noopener">View →</a>' : '') +
                '</span>' +
              '</li>';
          }).join('') + '</ol></section>';
      }).join('') : '<p class="empty-note">No publications match these filters.</p>';
    }
    [q, yr, ty, th].forEach(function (el) { el.addEventListener('input', draw); });
    draw();
  };

  R.news = function () {
    var list = $('#news-list'), filters = $('#news-filters');
    var cats = ['All'].concat((D.news || []).map(function (n) { return n.category; }).filter(function (v, i, a) { return v && a.indexOf(v) === i; }));
    var active = 'All';
    filters.innerHTML = cats.map(function (c) { return '<button class="filter-btn" data-cat="' + esc(c) + '" aria-pressed="' + (c === 'All') + '">' + esc(c) + '</button>'; }).join('');
    function draw() {
      list.innerHTML = sortedNews().filter(function (n) { return active === 'All' || n.category === active; }).map(function (n) {
        return '<li class="news-item reveal">' +
            '<div class="news-date"><time datetime="' + esc(n.date) + '">' + esc(fmtDate(n.date)) + '</time><span class="news-cat">' + esc(n.category) + '</span></div>' +
            '<div><h3>' + esc(n.title) + badge(n) + '</h3><p>' + esc(n.text) + '</p>' +
            (n.url ? '<a class="text-link" href="' + esc(n.url) + '" rel="noopener">Read more →</a>' : '') + '</div>' +
          '</li>';
      }).join('');
      observeReveals(list);
    }
    $all('.filter-btn', filters).forEach(function (b) {
      b.addEventListener('click', function () {
        active = b.getAttribute('data-cat');
        $all('.filter-btn', filters).forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
        draw();
      });
    });
    draw();
  };

  R['get-involved'] = function () {
    var s = D.site || {};
    $all('[data-mail-subject]').forEach(function (a) {
      a.href = 'mailto:' + s.email + '?subject=' + encodeURIComponent(a.getAttribute('data-mail-subject'));
    });
  };

  R.contact = function () {
    var s = D.site || {};
    var el = $('#contact-list');
    var rows = [
      ['Email', '<a href="mailto:' + esc(s.email) + '">' + esc(s.email) + '</a>'],
      ['Phone', s.phone ? '<a href="tel:' + esc(s.phone.replace(/[^\d+]/g, '')) + '">' + esc(s.phone) + '</a>' : phText('Phone to add')],
      ['Office', s.office ? esc(s.office) : phText('Room number to add')],
      ['Address', (s.address || []).map(esc).join('<br>')]
    ];
    var soc = s.social || {};
    var socLinks = [];
    if (soc.instagram) socLinks.push('<a href="' + esc(soc.instagram) + '" rel="noopener">Instagram</a>');
    if (soc.linkedin) socLinks.push('<a href="' + esc(soc.linkedin) + '" rel="noopener">LinkedIn</a>');
    if (soc.x) socLinks.push('<a href="' + esc(soc.x) + '" rel="noopener">X</a>');
    rows.push(['Social', socLinks.length ? socLinks.join(' · ') : phText('Links to add')]);
    el.innerHTML = rows.map(function (r) { return '<li><span class="label">' + r[0] + '</span><span>' + r[1] + '</span></li>'; }).join('');
    var map = $('#map-card');
    if (map) map.innerHTML = figureGround('gainesville-dcp', { mode: 'opportunity', label: 'Abstract map' }) +
      '<a class="pin" href="' + esc(s.mapUrl) + '" target="_blank" rel="noopener">Open in Google Maps ↗</a>';
  };

  function buildPartners(el) {
    if (!el) return;
    el.innerHTML = (D.partners || []).map(function (p) {
      var name = esc(p.name);
      var inner = p.url ? '<a href="' + esc(p.url) + '" rel="noopener">' + name + '</a>' : name;
      return '<div class="partner' + (p.placeholder ? ' is-placeholder' : '') + '"><div>' + inner + (p.placeholder ? '<br>' + phText() : '') + '</div></div>';
    }).join('');
  }

  /* ── Marquee (built from theme titles) ───────────────────────────────── */
  function buildMarquee() {
    var m = $('.marquee-track');
    if (!m) return;
    var words = [];
    (D.themes || []).forEach(function (t) { words.push(t.title); t.points.forEach(function (p) { words.push(p.title); }); });
    var once = words.map(function (w) { return '<span>' + esc(w) + '</span><span class="dot">·</span>'; }).join('');
    m.innerHTML = '<div style="display:inline-flex">' + once + '</div><div style="display:inline-flex" aria-hidden="true">' + once + '</div>';
  }

  /* ── Decorative page-hero artwork ────────────────────────────────────── */
  function buildHeroArt() {
    $all('[data-fg]').forEach(function (el) {
      el.innerHTML = figureGround(el.getAttribute('data-fg'), { label: '' });
      var svg = el.querySelector('svg'); if (svg) { svg.setAttribute('aria-hidden', 'true'); svg.removeAttribute('role'); }
    });
  }

  /* ── Scroll reveal ───────────────────────────────────────────────────── */
  var io = ('IntersectionObserver' in window) ? new IntersectionObserver(function (entries) {
    entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('is-visible'); io.unobserve(e.target); } });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 }) : null;
  function observeReveals(root) {
    $all('.reveal:not(.is-visible)', root).forEach(function (el) {
      if (io) io.observe(el); else el.classList.add('is-visible');
    });
  }

  /* ── Boot ────────────────────────────────────────────────────────────── */
  buildHeader();
  buildFooter();
  buildModal();
  buildMarquee();
  buildHeroArt();
  if (R[page]) R[page]();
  observeReveals(document);
})();
