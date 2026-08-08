(() => {
  function renderMembers(id, codes) {
    const el = document.getElementById(id);
    if (!el || !window.AeroAtlas) return;
    el.innerHTML = codes.map(code => {
      const c = AeroAtlas.countryByIso2(code);
      if (!c) return '';
      return `<span class="member-pill">${AeroAtlas.flagEmoji(code)} <b>${c.nameTr}</b><small>${code}</small></span>`;
    }).join('');
  }
  renderMembers('schengenMembers', SCHENGEN_COUNTRIES);
  renderMembers('euMembers', EU_COUNTRIES);
})();
