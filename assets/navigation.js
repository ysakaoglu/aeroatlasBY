(() => {
  const page = document.body.dataset.page || 'home';
  const navRoot = document.getElementById('appNav');
  if (!navRoot) return;

  const items = [
    ['home', 'index.html', 'Ana Sayfa'],
    ['roles', 'roles.html', 'Rol Rehberi'],
    ['course', 'course.html', 'Program'],
    ['documents', 'documents.html', 'Belgeler'],
    ['culture', 'culture.html', 'Genel Kültür'],
    ['regions', 'regions.html', 'Bölgeler'],
    ['quiz', 'quiz.html', 'Quiz']
  ];

  const desktopItems = items.map(([key, href, label]) =>
    `<a class="desktop-nav-link ${page === key ? 'active' : ''}" href="${href}">${label}</a>`
  ).join('');

  navRoot.innerHTML = `
    <header class="study-header">
      <a class="brand" href="index.html" aria-label="AeroAtlas ana sayfa">
        <span class="brand-mark" aria-hidden="true">✈</span>
        <span>AeroAtlas</span>
      </a>
      <nav class="desktop-nav" aria-label="Ana menü">${desktopItems}</nav>
      <a class="header-map-link desktop-map-cta" href="map.html">Harita ↗</a>
    </header>

    <nav class="mobile-bottom-nav" aria-label="Mobil ana menü">
      <a class="mobile-nav-item ${page === 'home' ? 'active' : ''}" href="index.html"><span>⌂</span><small>Ana</small></a>
      <a class="mobile-nav-item ${page === 'course' ? 'active' : ''}" href="course.html"><span>▤</span><small>Program</small></a>
      <a class="mobile-nav-item ${page === 'map' ? 'active' : ''}" href="map.html"><span class="mobile-map-orb">◎</span><small>Harita</small></a>
      <a class="mobile-nav-item ${page === 'quiz' ? 'active' : ''}" href="quiz.html"><span>✦</span><small>Quiz</small></a>
      <button id="moreMenuButton" class="mobile-nav-item ${['roles','documents','culture','regions','sources'].includes(page) ? 'active' : ''}" type="button" aria-expanded="false" aria-controls="moreDrawer"><span>•••</span><small>Menü</small></button>
    </nav>

    <div id="moreDrawerBackdrop" class="drawer-backdrop" hidden></div>
    <aside id="moreDrawer" class="more-drawer" aria-label="Daha fazla menü" aria-hidden="true" inert hidden>
      <div class="drawer-handle"></div>
      <div class="drawer-head"><div><small>Daha fazla</small><strong>Çalışma bölümleri</strong></div><button id="moreDrawerClose" type="button" aria-label="Menüyü kapat">×</button></div>
      <div class="drawer-grid">
        <a href="roles.html"><span>◎</span><strong>Rol Rehberi</strong><small>Ne bilinir, ne güncel sistemden doğrulanır?</small></a>
        <a href="documents.html"><span>🛂</span><strong>Belgeler</strong><small>Pasaport, vize, sahtecilik, güvenlik</small></a>
        <a href="culture.html"><span>◆</span><strong>Genel Kültür</strong><small>İsteğe bağlı ülke, başkent ve kod referansı</small></a>
        <a href="regions.html"><span>🌍</span><strong>Bölgeler</strong><small>Schengen, UK, Kanada ve operasyonlar</small></a>
        <a href="sources.html"><span>✓</span><strong>Kaynaklar</strong><small>ICAO, IATA ve resmî bağlantılar</small></a>
        <a href="course.html#gun-5"><span>🚪</span><strong>Gate & Boarding</strong><small>Programın son gün konusu</small></a>
      </div>
    </aside>
  `;

  const openBtn = document.getElementById('moreMenuButton');
  const closeBtn = document.getElementById('moreDrawerClose');
  const drawer = document.getElementById('moreDrawer');
  const backdrop = document.getElementById('moreDrawerBackdrop');
  let drawerHideTimer;

  function setDrawer(open, { restoreFocus = false } = {}) {
    window.clearTimeout(drawerHideTimer);
    drawer.setAttribute('aria-hidden', String(!open));
    drawer.toggleAttribute('inert', !open);
    drawer.inert = !open;
    openBtn?.setAttribute('aria-expanded', String(open));
    backdrop.hidden = !open;
    document.body.classList.toggle('drawer-open', open);
    if (open) {
      drawer.hidden = false;
      requestAnimationFrame(() => {
        if (drawer.getAttribute('aria-hidden') === 'false') drawer.classList.add('open');
      });
      closeBtn?.focus({ preventScroll: true });
    } else {
      drawer.classList.remove('open');
      drawerHideTimer = window.setTimeout(() => {
        if (drawer.getAttribute('aria-hidden') === 'true') drawer.hidden = true;
      }, 270);
      if (restoreFocus) openBtn?.focus({ preventScroll: true });
    }
  }
  openBtn?.addEventListener('click', () => setDrawer(true));
  closeBtn?.addEventListener('click', () => setDrawer(false, { restoreFocus: true }));
  backdrop?.addEventListener('click', () => setDrawer(false, { restoreFocus: true }));
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && drawer.classList.contains('open')) setDrawer(false, { restoreFocus: true });
  });
})();
