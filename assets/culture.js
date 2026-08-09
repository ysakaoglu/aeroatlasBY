(() => {
  const grid = document.getElementById('cultureGrid');
  const search = document.getElementById('cultureSearch');
  const randomBtn = document.getElementById('randomCountryBtn');
  const scopeButtons = [...document.querySelectorAll('[data-culture-scope]')];
  const resultCount = document.getElementById('cultureResultCount');
  if (!grid || !search) return;

  const southAmerica = ['AR','BO','BR','CL','CO','EC','GY','PY','PE','SR','UY','VE'];
  const schengen = typeof SCHENGEN_COUNTRIES !== 'undefined' ? SCHENGEN_COUNTRIES : [];
  const courseFocus = new Set(['TR','GB','CA','KZ','ET','SG', ...southAmerica, ...schengen]);
  let activeScope = 'focus';
  let lastResults = [];

  const escapeHtml = (value = '') => String(value).replace(/[&<>"']/g, ch => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#039;' }[ch]));

  function matches(country, query) {
    if (!query) return true;
    const info = AeroAtlas.capitalInfo(country.iso2);
    const terms = info.capitals.map(c => `${c.name} ${c.role || ''}`).join(' ');
    return AeroAtlas.normalizeText(`${country.nameTr} ${country.nameEn} ${country.iso2} ${country.iso3} ${terms} ${info.note || ''}`).includes(query);
  }

  function cardHtml(country) {
    const info = AeroAtlas.capitalInfo(country.iso2);
    const primary = info.capitals.filter(c => c.kind !== 'center');
    const centers = info.capitals.filter(c => c.kind === 'center');
    const capitalText = primary.length ? primary.map(c => c.name).join(' · ') : 'Resmî başkent yok';
    const extra = centers.length ? `Diğer merkez: ${centers.map(c => c.name).join(' · ')}` : '';
    const special = info.note || extra;
    return `<a class="culture-card" href="map.html?country=${country.iso2}" data-iso2="${country.iso2}">
      <span class="culture-flag">${AeroAtlas.flagEmoji(country.iso2)}</span>
      <div>
        <strong>${escapeHtml(country.nameTr)}</strong>
        <span class="culture-code">${country.iso2} · ${country.iso3}</span>
        <div class="culture-capital"><span>◆</span><span>${escapeHtml(capitalText)}</span></div>
      </div>
      <b aria-hidden="true">→</b>
      ${special ? `<small class="culture-special">${escapeHtml(special)}</small>` : ''}
    </a>`;
  }

  function render() {
    const query = AeroAtlas.normalizeText(search.value.trim());
    const scopedCountries = activeScope === 'focus'
      ? COUNTRY_DATA.filter(country => courseFocus.has(country.iso2))
      : COUNTRY_DATA;
    lastResults = scopedCountries.filter(c => matches(c, query));
    scopeButtons.forEach(button => {
      const active = button.dataset.cultureScope === activeScope;
      button.classList.toggle('active', active);
      button.setAttribute('aria-pressed', String(active));
    });
    if (resultCount) {
      const scopeLabel = activeScope === 'focus' ? 'program odağında' : 'tam referansta';
      resultCount.textContent = `${lastResults.length} kayıt ${scopeLabel}`;
    }
    grid.innerHTML = lastResults.length
      ? lastResults.map(cardHtml).join('')
      : '<div class="culture-empty"><strong>Sonuç bulunamadı.</strong><br>Ülke adı, başkent veya ISO kodu deneyin.</div>';
  }

  search.addEventListener('input', render);
  scopeButtons.forEach(button => button.addEventListener('click', () => {
    activeScope = button.dataset.cultureScope;
    render();
  }));
  randomBtn?.addEventListener('click', () => {
    search.value = '';
    render();
    const candidates = lastResults.filter(c => AeroAtlas.capitalsForCountry(c.iso2).length);
    if (!candidates.length) return;
    const country = candidates[Math.floor(Math.random() * candidates.length)];
    const card = grid.querySelector(`[data-iso2="${country.iso2}"]`);
    if (!card) return;
    document.querySelectorAll('.culture-card.random-pick').forEach(el => el.classList.remove('random-pick'));
    card.classList.add('random-pick');
    card.scrollIntoView({ behavior:'smooth', block:'center' });
  });

  render();
})();
