(async () => {
  const mapEl = document.getElementById('homeMap');
  const cardEl = document.getElementById('homeCountryCard');

  function renderMembershipGrid(containerId, countryCodes) {
    const container = document.getElementById(containerId);
    if (!container) return;
    container.innerHTML = countryCodes.map(iso2 => {
      const country = AeroAtlas.countryByIso2(iso2);
      const airport = AeroAtlas.getCuratedAirport(iso2);
      if (!country) return '';
      const airportText = airport
        ? `<span class="mini-airport"><b>${airport.iata}</b><small>${airport.icao}</small></span>`
        : `<span class="mini-airport muted"><b>—</b><small>Havalimanı yok</small></span>`;
      return `<article class="country-row-card">
        <span class="country-flag">${AeroAtlas.flagEmoji(iso2)}</span>
        <div class="country-row-name"><strong>${country.nameTr}</strong><small>${country.iso2} · ${country.iso3}</small><small class="row-capital">◆ ${AeroAtlas.capitalSummary(iso2)}</small></div>
        ${airportText}
      </article>`;
    }).join('');
  }

  function renderCountryCard(country) {
    if (!cardEl || !country) return;
    const airport = AeroAtlas.getCuratedAirport(country.iso2);
    const info = AeroAtlas.capitalInfo(country.iso2);
    cardEl.hidden = false;
    cardEl.innerHTML = `
      <div class="inline-country-main">
        <span class="country-flag large">${AeroAtlas.flagEmoji(country.iso2)}</span>
        <div><strong>${country.nameTr}</strong><small>ISO ${country.iso2} · ${country.iso3}</small></div>
      </div>
      <div class="inline-country-badges">${AeroAtlas.membershipBadges(country.iso2)}</div>
      <div class="inline-capital"><b>◆</b><span><strong>${AeroAtlas.capitalSummary(country.iso2)}</strong>${info.note ? `<small>${info.note}</small>` : ''}</span></div>
      ${airport ? `<div class="inline-airport"><span>${airport.name}</span>${AeroAtlas.airportPairHtml(airport)}</div>` : `<a class="text-link" href="map.html?country=${country.iso2}">Havalimanı kodlarını haritada aç →</a>`}
    `;
  }

  renderMembershipGrid('euGrid', EU_COUNTRIES);
  renderMembershipGrid('schengenGrid', SCHENGEN_COUNTRIES);

  document.querySelectorAll('[data-toggle-table]').forEach(button => {
    button.addEventListener('click', () => {
      const grid = document.getElementById(button.dataset.toggleTable);
      const collapsed = grid.classList.toggle('collapsed');
      button.textContent = collapsed ? 'Tümünü göster' : 'Daha az göster';
    });
  });

  if (!mapEl || !window.L) return;

  const map = L.map(mapEl, {
    center: [30, 10],
    zoom: 1.2,
    minZoom: 1,
    maxZoom: 5,
    zoomControl: false,
    attributionControl: false,
    worldCopyJump: true,
    scrollWheelZoom: false,
    tap: true,
    touchZoom: true
  });

  map.createPane('countries');
  map.getPane('countries').style.zIndex = 350;
  map.createPane('capitals');
  map.getPane('capitals').style.zIndex = 650;

  function baseStyle(feature) {
    const iso3 = feature.id || feature.properties?.iso_a3 || feature.properties?.adm0_a3;
    const country = AeroAtlas.countryByIso3(iso3);
    const iso2 = country?.iso2;
    return {
      color: '#9d7a87',
      weight: 0.6,
      fillColor: iso2 && SCHENGEN_COUNTRIES.includes(iso2) ? '#ff5f83' : '#462030',
      fillOpacity: 0.82
    };
  }

  // World-view dots hint at the capital layer without filling the small preview with labels.
  COUNTRY_DATA.forEach(country => {
    const point = AeroAtlas.primaryCapital(country.iso2);
    if (!point || !Number.isFinite(point.lat) || !Number.isFinite(point.lng)) return;
    const icon = L.divIcon({
      className: 'home-capital-icon',
      html: '<span></span>',
      iconSize: [7, 7],
      iconAnchor: [3.5, 3.5]
    });
    const marker = L.marker([point.lat, point.lng], { pane:'capitals', icon, title:`${point.name} — ${country.nameTr}` }).addTo(map);
    marker.on('click', e => {
      L.DomEvent.stopPropagation(e);
      renderCountryCard(country);
    });
  });

  try {
    const geo = await AeroAtlas.fetchWithFallback(AeroAtlas.GEOJSON_URLS);
    const layer = L.geoJSON(geo, {
      pane: 'countries',
      style: baseStyle,
      onEachFeature(feature, countryLayer) {
        countryLayer.on({
          click(e) {
            L.DomEvent.stopPropagation(e);
            layer.resetStyle();
            countryLayer.setStyle({ fillColor: '#ff8a6b', fillOpacity: 0.95, weight: 1.5, color: '#fff0e8' });
            const featureIso3 = feature.id || feature.properties?.iso_a3 || feature.properties?.adm0_a3;
            renderCountryCard(AeroAtlas.countryByIso3(featureIso3));
          }
        });
      }
    }).addTo(map);
  } catch (err) {
    mapEl.innerHTML = '<div class="map-error">Harita verisi yüklenemedi. Tam ekran sayfada tekrar deneyin.</div>';
  }
})();
