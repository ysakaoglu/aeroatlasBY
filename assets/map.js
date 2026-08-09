(async () => {
  if (!window.L) return;

  const sheet = document.getElementById('countrySheet');
  const sheetContent = document.getElementById('countrySheetContent');
  const sheetClose = document.getElementById('sheetClose');
  const resetView = document.getElementById('resetView');
  const searchToggle = document.getElementById('searchToggle');
  const searchPanel = document.getElementById('searchPanel');
  const searchClose = document.getElementById('searchClose');
  const searchInput = document.getElementById('countrySearch');
  const searchResults = document.getElementById('searchResults');
  const gestureHint = document.getElementById('gestureHint');
  const capitalToggle = document.getElementById('capitalToggle');
  const worldMapEl = document.getElementById('worldMap');
  const mapShell = document.querySelector('.map-shell');
  let sheetHideTimer;

  const map = L.map('worldMap', {
    center: [25, 10],
    zoom: 2,
    minZoom: 1.4,
    maxZoom: 8,
    zoomControl: false,
    attributionControl: true,
    worldCopyJump: true,
    touchZoom: true,
    doubleClickZoom: true,
    boxZoom: false,
    keyboard: true,
    tap: true,
    inertia: true,
    zoomSnap: 0.25,
    zoomDelta: 0.5
  });

  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 8,
    minZoom: 1,
    attribution: '&copy; OpenStreetMap contributors'
  }).addTo(map);

  let geoLayer;
  let selectedLayer = null;
  let activeFilter = 'all';
  const capitalLayer = L.layerGroup().addTo(map);
  const capitalMarkers = [];
  let capitalsVisible = getStoredValue('aeroatlas-capitals-visible') !== '0';

  function getStoredValue(key) {
    try { return localStorage.getItem(key); }
    catch (_) { return null; }
  }

  function setStoredValue(key, value) {
    try { localStorage.setItem(key, value); }
    catch (_) {}
  }

  function escapeHtml(value = '') {
    return String(value).replace(/[&<>"']/g, ch => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#039;' }[ch]));
  }

  function updateCapitalLabelVisibility() {
    const zoom = map.getZoom();
    worldMapEl?.classList.toggle('show-capital-labels', zoom >= 3.15);
    worldMapEl?.classList.toggle('show-secondary-capital-labels', zoom >= 4.35);
  }

  function setCapitalSelection(iso2 = '') {
    capitalMarkers.forEach(({ marker, code }) => {
      marker.getElement()?.classList.toggle('capital-selected', code === iso2);
    });
  }

  function renderCapitalMarkers() {
    capitalLayer.clearLayers();
    capitalMarkers.length = 0;
    COUNTRY_DATA.forEach(country => {
      AeroAtlas.capitalsForCountry(country.iso2).forEach(point => {
        if (!Number.isFinite(point.lat) || !Number.isFinite(point.lng)) return;
        const secondary = point.primary === false || point.kind === 'center';
        const icon = L.divIcon({
          className: `capital-div-icon ${secondary ? 'secondary' : 'primary'}`,
          html: `<span class="capital-dot" aria-hidden="true"></span><span class="capital-map-label">${escapeHtml(point.name)}</span>`,
          iconSize: [12, 12],
          iconAnchor: [6, 6]
        });
        const marker = L.marker([point.lat, point.lng], {
          icon,
          keyboard: false,
          title: `${point.name} — ${country.nameTr}`,
          riseOnHover: true
        });
        marker.on('click', e => {
          if (e.originalEvent) L.DomEvent.stopPropagation(e.originalEvent);
          const layer = findLayerByIso2(country.iso2);
          openCountry(country, layer);
          if (map.getZoom() < 4) map.flyTo([point.lat, point.lng], 4.25, { duration: .55 });
        });
        marker.bindTooltip(`${point.name} · ${point.role || 'Başkent'}`, { direction:'top', offset:[0,-8], className:'capital-tooltip' });
        marker.addTo(capitalLayer);
        capitalMarkers.push({ marker, code: country.iso2, point });
      });
    });
    if (!capitalsVisible && map.hasLayer(capitalLayer)) map.removeLayer(capitalLayer);
    updateCapitalLabelVisibility();
  }

  function setCapitalsVisible(visible) {
    capitalsVisible = visible;
    setStoredValue('aeroatlas-capitals-visible', visible ? '1' : '0');
    if (visible) capitalLayer.addTo(map); else map.removeLayer(capitalLayer);
    capitalToggle?.classList.toggle('active', visible);
    capitalToggle?.setAttribute('aria-pressed', String(visible));
  }

  function featureCountry(feature) {
    const iso3 = feature.id || feature.properties?.iso_a3 || feature.properties?.adm0_a3;
    return AeroAtlas.countryByIso3(iso3);
  }

  function countryStyle(feature) {
    const country = featureCountry(feature);
    const iso2 = country?.iso2;
    let fill = '#3a1725';
    let opacity = 0.55;

    if (activeFilter === 'eu') {
      fill = iso2 && EU_COUNTRIES.includes(iso2) ? '#ff4d6d' : '#6d5560';
      opacity = iso2 && EU_COUNTRIES.includes(iso2) ? 0.78 : 0.16;
    } else if (activeFilter === 'schengen') {
      fill = iso2 && SCHENGEN_COUNTRIES.includes(iso2) ? '#ff7aa2' : '#6d5560';
      opacity = iso2 && SCHENGEN_COUNTRIES.includes(iso2) ? 0.8 : 0.16;
    }

    return {
      color: '#f7d8e2',
      weight: 0.55,
      fillColor: fill,
      fillOpacity: opacity
    };
  }

  function selectLayer(layer) {
    if (selectedLayer && geoLayer) geoLayer.resetStyle(selectedLayer);
    selectedLayer = layer;
    if (layer) {
      layer.setStyle({
        color: '#fff0e8',
        weight: 2,
        fillColor: '#ff8a6b',
        fillOpacity: 0.85
      });
      if (layer.bringToFront) layer.bringToFront();
    }
  }

  function renderSheetBase(country) {
    const curated = AeroAtlas.getCuratedAirport(country.iso2);
    const capitalInfo = AeroAtlas.capitalInfo(country.iso2);
    const capitalHtml = capitalInfo.capitals.length ? `
      <div class="capital-info-card">
        <div class="capital-card-title"><span>◆</span><div><small>Genel kültür</small><strong>Başkent${capitalInfo.capitals.length > 1 ? ' / merkezler' : ''}</strong></div></div>
        <div class="capital-entry-list">
          ${capitalInfo.capitals.map(point => `<button class="capital-entry ${point.primary === false || point.kind === 'center' ? 'secondary' : ''}" type="button" data-capital-lat="${point.lat}" data-capital-lng="${point.lng}"><span><b>${escapeHtml(point.name)}</b><small>${escapeHtml(point.role || 'Başkent')}</small></span><em>Haritada göster ↗</em></button>`).join('')}
        </div>
        ${capitalInfo.note ? `<p class="capital-note">${escapeHtml(capitalInfo.note)}</p>` : ''}
      </div>` : `
      <div class="capital-info-card no-capital"><div class="capital-card-title"><span>◇</span><div><small>Genel kültür</small><strong>Resmî başkent yok</strong></div></div>${capitalInfo.note ? `<p class="capital-note">${escapeHtml(capitalInfo.note)}</p>` : ''}</div>`;
    const curatedHtml = curated ? `
      <div class="featured-airport">
        <div><small>Hızlı referans örneği</small><strong>${curated.name}</strong><span>${curated.city || ''}</span></div>
        ${AeroAtlas.airportPairHtml(curated)}
      </div>` : '';

    sheetContent.innerHTML = `
      <div class="country-sheet-head">
        <span class="sheet-flag">${AeroAtlas.flagEmoji(country.iso2)}</span>
        <div>
          <span class="mini-label">Ülke</span>
          <h2>${country.nameTr}</h2>
          <div class="sheet-badges">${AeroAtlas.membershipBadges(country.iso2)}</div>
        </div>
      </div>

      ${capitalHtml}

      <div class="iso-code-grid">
        <div><small>ISO Alpha-2</small><b>${country.iso2}</b></div>
        <div><small>ISO Alpha-3</small><b>${country.iso3}</b></div>
        <div><small>ISO Numeric</small><b>${country.numeric}</b></div>
      </div>

      ${curatedHtml}

      <div class="sheet-section-head">
        <div><small>Aranabilir referans</small><strong>Havalimanı IATA + ICAO kodları</strong></div>
        <span class="live-data-chip">Ezber listesi değil</span>
      </div>
      <div id="airportList" class="airport-list">
        <div class="airport-loading"><span class="spinner"></span> Havalimanı kodları yükleniyor…</div>
      </div>
      <p class="data-note"><strong>Çalışma notu:</strong> IATA 3 harfli ve ICAO 4 harfli kod türlerinin farkını bil. Kendi istasyonun, havayolu ağın ve sık aktarma merkezlerini akıcı öğren; diğer kayıtları ihtiyaç anında ara. Ülkelerin tek bir IATA veya ICAO havalimanı kodu yoktur.</p>
    `;
    sheetContent.scrollTop = 0;
    setSheetOpen(true);
    sheetContent.querySelectorAll('[data-capital-lat]').forEach(button => {
      button.addEventListener('click', () => {
        const lat = Number(button.dataset.capitalLat);
        const lng = Number(button.dataset.capitalLng);
        if (!Number.isFinite(lat) || !Number.isFinite(lng)) return;
        if (!capitalsVisible) setCapitalsVisible(true);
        map.flyTo([lat, lng], Math.max(5, map.getZoom()), { duration: .65 });
      });
    });
  }

  async function loadAirportsFor(country) {
    const listEl = document.getElementById('airportList');
    if (!listEl) return;
    try {
      let airports = await AeroAtlas.loadAirportsForCountry(country.iso2);
      const curated = AeroAtlas.getCuratedAirport(country.iso2);
      if (curated) {
        airports = airports.filter(a => a.iata !== curated.iata && a.icao !== curated.icao);
        airports.unshift(curated);
      }
      if (!airports.length) {
        listEl.innerHTML = country.iso2 === 'LI'
          ? '<div class="airport-empty-card"><strong>Lihtenştayn’da ticari uluslararası havalimanı yok.</strong><span>Yakındaki büyük merkezlerden biri Zürih Havalimanı (ZRH / LSZH).</span></div>'
          : '<div class="airport-empty-card"><strong>IATA kodlu havalimanı bulunamadı.</strong><span>Bu ülke için açık veri setinde gösterilebilir bir kayıt yok.</span></div>';
        return;
      }
      const renderRows = (items) => items.map(a => `
        <article class="airport-row">
          <div class="airport-name"><strong>${a.name}</strong><span>${a.city || country.nameTr}</span></div>
          ${AeroAtlas.airportPairHtml(a)}
        </article>
      `).join('');

      let visibleLimit = Math.min(curated ? 4 : 3, airports.length);
      const renderAirportBrowser = (query = '') => {
        const normalized = AeroAtlas.normalizeText(query);
        const filtered = normalized
          ? airports.filter(a => AeroAtlas.normalizeText(`${a.name} ${a.city} ${a.iata} ${a.icao}`).includes(normalized))
          : airports;
        const shown = filtered.slice(0, normalized ? 30 : visibleLimit);
        const searchBox = airports.length > 4
          ? `<div class="airport-search-inline"><span>⌕</span><input id="airportInlineSearch" type="search" placeholder="Havalimanı, şehir, IATA veya ICAO ara"></div>`
          : '';
        const more = !normalized && filtered.length > visibleLimit
          ? `<button id="showMoreAirports" class="show-all-airports" aria-expanded="false">Daha fazla referans kaydı göster (${filtered.length - visibleLimit})</button>`
          : '';
        const count = normalized
          ? `<div class="airport-result-count"><strong>${filtered.length} sonuç</strong><span>En fazla 30 kayıt gösteriliyor</span></div>`
          : `<div class="airport-result-count"><strong>${airports.length} IATA kodlu kayıt</strong><span>Aranabilir referans · tamamını ezberleme hedefi yok</span></div>`;

        listEl.innerHTML = searchBox + count + (shown.length ? renderRows(shown) : '<div class="airport-empty-card"><strong>Sonuç bulunamadı.</strong><span>Başka bir şehir, havalimanı adı veya kod deneyin.</span></div>') + more;

        const search = document.getElementById('airportInlineSearch');
        if (search) {
          search.value = query;
          search.addEventListener('input', e => renderAirportBrowser(e.target.value));
          if (query) {
            search.focus();
            search.setSelectionRange(search.value.length, search.value.length);
          }
        }
        document.getElementById('showMoreAirports')?.addEventListener('click', () => {
          visibleLimit = Math.min(visibleLimit + 50, airports.length);
          renderAirportBrowser('');
        });
      };

      renderAirportBrowser();
    } catch (err) {
      listEl.innerHTML = '<div class="airport-empty-card"><strong>Havalimanı verisi yüklenemedi.</strong><span>İnternet bağlantısını kontrol edip tekrar deneyin.</span><button id="retryAirports" class="chip-button">Tekrar dene</button></div>';
      document.getElementById('retryAirports')?.addEventListener('click', () => loadAirportsFor(country));
    }
  }

  function openCountry(country, layer, { fit = false } = {}) {
    if (!country) return;
    if (layer) {
      selectLayer(layer);
      if (fit) {
        try { map.fitBounds(layer.getBounds(), { padding: [38, 38], maxZoom: 4.8 }); } catch (_) {}
      }
    }
    setCapitalSelection(country.iso2);
    renderSheetBase(country);
    loadAirportsFor(country);
    history.replaceState(null, '', `?country=${country.iso2}`);
  }

  function findLayerByIso2(iso2) {
    let found = null;
    geoLayer?.eachLayer(layer => {
      const c = featureCountry(layer.feature);
      if (c?.iso2 === iso2) found = layer;
    });
    return found;
  }

  function setSheetOpen(open) {
    window.clearTimeout(sheetHideTimer);
    sheet.setAttribute('aria-hidden', String(!open));
    sheet.toggleAttribute('inert', !open);
    sheet.inert = !open;
    mapShell?.classList.toggle('sheet-open', open);
    if (open) {
      sheet.hidden = false;
      sheetContent.scrollTop = 0;
      requestAnimationFrame(() => {
        if (sheet.getAttribute('aria-hidden') === 'false') {
          sheetContent.scrollTop = 0;
          sheet.classList.add('open');
        }
      });
    } else {
      sheet.classList.remove('open');
      sheetHideTimer = window.setTimeout(() => {
        if (sheet.getAttribute('aria-hidden') === 'true') sheet.hidden = true;
      }, 300);
    }
  }

  function hideSheet({ restoreFocus = false } = {}) {
    setSheetOpen(false);
    if (selectedLayer && geoLayer) geoLayer.resetStyle(selectedLayer);
    selectedLayer = null;
    setCapitalSelection('');
    history.replaceState(null, '', location.pathname);
    if (restoreFocus) worldMapEl?.focus({ preventScroll: true });
  }

  sheetClose.addEventListener('click', () => hideSheet({ restoreFocus: true }));
  map.on('click', hideSheet);

  resetView.addEventListener('click', () => {
    map.flyTo([25, 10], 2, { duration: 0.7 });
    hideSheet();
  });

  document.querySelectorAll('.filter-chip[data-filter]').forEach(button => {
    button.addEventListener('click', () => {
      document.querySelectorAll('.filter-chip[data-filter]').forEach(b => b.classList.remove('active'));
      button.classList.add('active');
      activeFilter = button.dataset.filter;
      geoLayer?.setStyle(countryStyle);
      if (selectedLayer) selectLayer(selectedLayer);
    });
  });

  function setSearchOpen(open) {
    searchPanel.hidden = !open;
    if (open) {
      setTimeout(() => searchInput.focus(), 30);
    } else {
      searchInput.blur();
      searchInput.value = '';
      searchResults.innerHTML = '';
    }
  }

  searchToggle.addEventListener('click', () => setSearchOpen(true));
  searchClose.addEventListener('click', () => setSearchOpen(false));

  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;
    if (!searchPanel.hidden) {
      setSearchOpen(false);
      searchToggle.focus();
    } else if (sheet.classList.contains('open')) {
      hideSheet({ restoreFocus: true });
    }
  });

  searchInput.addEventListener('input', () => {
    const results = AeroAtlas.searchCountries(searchInput.value);
    searchResults.innerHTML = results.map(c => `
      <button class="search-result" data-iso2="${c.iso2}">
        <span>${AeroAtlas.flagEmoji(c.iso2)}</span>
        <span><strong>${c.nameTr}</strong><small>${c.iso2} · ${c.iso3} • ◆ ${AeroAtlas.capitalSummary(c.iso2)}</small></span>
        <span aria-hidden="true">→</span>
      </button>
    `).join('') || (searchInput.value.trim() ? '<div class="search-empty">Sonuç bulunamadı.</div>' : '');

    searchResults.querySelectorAll('.search-result').forEach(button => {
      button.addEventListener('click', () => {
        const country = AeroAtlas.countryByIso2(button.dataset.iso2);
        const layer = findLayerByIso2(button.dataset.iso2);
        setSearchOpen(false);
        openCountry(country, layer, { fit: true });
      });
    });
  });

  renderCapitalMarkers();
  setCapitalsVisible(capitalsVisible);
  capitalToggle?.addEventListener('click', () => setCapitalsVisible(!capitalsVisible));
  map.on('zoomend', updateCapitalLabelVisibility);

  try {
    const geo = await AeroAtlas.fetchWithFallback(AeroAtlas.GEOJSON_URLS);
    geoLayer = L.geoJSON(geo, {
      style: countryStyle,
      bubblingMouseEvents: false,
      onEachFeature(feature, layer) {
        const country = featureCountry(feature);
        if (!country) return;
        layer.bindTooltip(`${country.nameTr} · ◆ ${AeroAtlas.capitalSummary(country.iso2)}`, {
          sticky: true,
          direction: 'top',
          opacity: 0.95,
          className: 'country-tooltip'
        });
        layer.on('click', e => {
          if (e.originalEvent) L.DomEvent.stopPropagation(e.originalEvent);
          openCountry(country, layer);
        });
      }
    }).addTo(map);

    const requested = new URLSearchParams(location.search).get('country')?.toUpperCase();
    if (requested) {
      const country = AeroAtlas.countryByIso2(requested);
      const layer = findLayerByIso2(requested);
      if (country) openCountry(country, layer, { fit: true });
    }
  } catch (err) {
    sheetContent.innerHTML = '<div class="sheet-empty"><span>⚠️</span><strong>Ülke sınırları yüklenemedi</strong><p>Harita altlığı açık, ancak ülke katmanı alınamadı. Bağlantıyı kontrol edip sayfayı yenileyin.</p></div>';
    setSheetOpen(true);
  }

  const dismissHint = () => {
    gestureHint.classList.add('hide');
    setStoredValue('aeroatlas-gesture-seen', '1');
  };
  if (getStoredValue('aeroatlas-gesture-seen')) gestureHint.classList.add('hide');
  map.once('movestart', dismissHint);
  setTimeout(() => gestureHint.classList.add('hide'), 5500);
})();
