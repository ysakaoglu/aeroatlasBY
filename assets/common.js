(() => {
  const GEOJSON_URLS = [
    'https://cdn.jsdelivr.net/gh/datasets/geo-boundaries-world-110m@main/countries.geojson',
    'https://raw.githubusercontent.com/datasets/geo-boundaries-world-110m/refs/heads/main/countries.geojson',
    'https://cdn.jsdelivr.net/gh/johan/world.geo.json@master/countries.geo.json'
  ];

  const airportCache = new Map();

  function flagEmoji(iso2 = '') {
    if (iso2.length !== 2) return '🌐';
    return iso2.toUpperCase().replace(/./g, c => String.fromCodePoint(127397 + c.charCodeAt()));
  }

  async function fetchWithFallback(urls) {
    let lastError;
    for (const url of urls) {
      try {
        const res = await fetch(url);
        if (!res.ok) throw new Error(`${res.status} ${res.statusText}`);
        return await res.json();
      } catch (err) {
        lastError = err;
      }
    }
    throw lastError || new Error('Veri yüklenemedi.');
  }

  function membershipBadges(iso2) {
    const items = [];
    if (EU_COUNTRIES.includes(iso2)) items.push('<span class="badge eu">AB</span>');
    if (SCHENGEN_COUNTRIES.includes(iso2)) items.push('<span class="badge schengen">Schengen</span>');
    if (!items.length) items.push('<span class="badge neutral">AB/Schengen dışı</span>');
    return items.join('');
  }

  function countryByIso3(iso3) {
    return COUNTRY_DATA.find(c => c.iso3 === iso3) || null;
  }

  function countryByIso2(iso2) {
    return COUNTRY_DATA.find(c => c.iso2 === iso2) || null;
  }

  function normalizeText(text = '') {
    return text
      .toLocaleLowerCase('tr-TR')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/ı/g, 'i');
  }

  function capitalsForCountry(iso2) {
    return (window.CAPITAL_DATA?.[String(iso2 || '').toUpperCase()]?.capitals || []).map(item => ({ ...item }));
  }

  function capitalInfo(iso2) {
    const code = String(iso2 || '').toUpperCase();
    return window.CAPITAL_DATA?.[code] || { capitals: [], note: '' };
  }

  function primaryCapital(iso2) {
    const capitals = capitalsForCountry(iso2);
    return capitals.find(item => item.primary !== false && item.kind !== 'center') || capitals[0] || null;
  }

  function capitalSummary(iso2, { includeCenters = false } = {}) {
    const capitals = capitalsForCountry(iso2).filter(item => includeCenters || item.kind !== 'center');
    if (!capitals.length) return 'Resmî başkent yok';
    return capitals.map(item => item.name).join(' · ');
  }

  function searchCountries(query) {
    const q = normalizeText(query.trim());
    if (!q) return [];
    return COUNTRY_DATA.filter(country => {
      const capital = capitalInfo(country.iso2);
      const capitalTerms = capital.capitals.map(item => `${item.name} ${item.role || ''}`).join(' ');
      const haystack = normalizeText(`${country.nameTr} ${country.nameEn} ${country.iso2} ${country.iso3} ${country.numeric} ${capitalTerms} ${capital.note || ''}`);
      return haystack.includes(q);
    }).slice(0, 12);
  }

  function getCuratedAirport(iso2) {
    return PRIMARY_AIRPORTS[iso2] || null;
  }

  async function loadAirportsForCountry(iso2) {
    const code = String(iso2 || '').toUpperCase();
    if (!code) return [];
    if (airportCache.has(code)) return airportCache.get(code);
    try {
      const res = await fetch(`data/airports/${code}.json`);
      if (res.status === 404) {
        airportCache.set(code, []);
        return [];
      }
      if (!res.ok) throw new Error(`${res.status} ${res.statusText}`);
      const data = await res.json();
      airportCache.set(code, Array.isArray(data) ? data : []);
      return airportCache.get(code);
    } catch (err) {
      if (err && /404/.test(String(err.message))) return [];
      throw err;
    }
  }

  function airportPairHtml(airport) {
    if (!airport) return '<span class="airport-empty">Kayıt yok</span>';
    return `<div class="airport-code-pair"><span><small>IATA</small><b>${airport.iata || '—'}</b></span><span><small>ICAO</small><b>${airport.icao || '—'}</b></span></div>`;
  }

  window.AeroAtlas = {
    GEOJSON_URLS,
    flagEmoji,
    fetchWithFallback,
    membershipBadges,
    countryByIso3,
    countryByIso2,
    capitalInfo,
    capitalsForCountry,
    primaryCapital,
    capitalSummary,
    searchCountries,
    normalizeText,
    getCuratedAirport,
    loadAirportsForCountry,
    airportPairHtml
  };
})();
