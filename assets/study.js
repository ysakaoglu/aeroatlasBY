(() => {
  const STORAGE_KEY = 'aeroatlas.learned.v1';

  function getLearned() {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}'); }
    catch { return {}; }
  }
  function saveLearned(data) {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(data)); } catch {}
  }

  document.querySelectorAll('[data-tabs]').forEach(group => {
    const tabs = [...group.querySelectorAll('[data-tab]')];
    const panels = [...document.querySelectorAll(`[data-tab-panel-group="${group.dataset.tabs}"]`)];
    const activate = key => {
      tabs.forEach(tab => tab.classList.toggle('active', tab.dataset.tab === key));
      panels.forEach(panel => panel.hidden = panel.dataset.tabPanel !== key);
    };
    tabs.forEach(tab => tab.addEventListener('click', () => activate(tab.dataset.tab)));
    const hash = location.hash.replace('#','');
    const hashTab = tabs.find(t => t.dataset.tab === hash);
    activate(hashTab?.dataset.tab || tabs.find(t => t.classList.contains('active'))?.dataset.tab || tabs[0]?.dataset.tab);
  });

  const learned = getLearned();
  const buttons = [...document.querySelectorAll('[data-learned-id]')];
  buttons.forEach(btn => {
    const id = btn.dataset.learnedId;
    const render = () => {
      const done = Boolean(learned[id]);
      btn.classList.toggle('done', done);
      btn.textContent = done ? '✓ Öğrendim' : 'Öğrendim olarak işaretle';
      btn.setAttribute('aria-pressed', String(done));
    };
    btn.addEventListener('click', () => {
      learned[id] = !learned[id];
      saveLearned(learned);
      render();
      updateProgress();
    });
    render();
  });

  function updateProgress() {
    const allKnownIds = [
      'passport-types','refugee-seaman-residence','visas-stamps','security-features','forgery','ticket-boarding','inspection','passenger-types','insider-threat',
      'schengen-concept','schengen-visa','schengen-docs','schengen-ops','uk-rules','uk-docs','canada-docs','kz-et-ops','south-america','singapore','gate-boarding'
    ];
    const count = allKnownIds.filter(id => learned[id]).length;
    const pct = Math.round((count / allKnownIds.length) * 100);
    document.querySelectorAll('[data-study-progress]').forEach(el => el.textContent = `${pct}%`);
    document.querySelectorAll('[data-study-progress-bar]').forEach(el => el.style.width = `${pct}%`);
    document.querySelectorAll('[data-study-progress-count]').forEach(el => el.textContent = `${count}/${allKnownIds.length}`);
  }
  updateProgress();
})();
