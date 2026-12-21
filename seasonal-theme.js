(() => {
  'use strict';
  const allowed = new Set(['default','christmas','summer','halloween','matchday']);
  const decorations = {
    christmas: ['☃️','🎅','🎄','❄️','🎁'],
    halloween: ['🎃','👻','🦇','🕸️','🕷️'],
    summer: ['☀️','🌴','⚽','🍉','🕶️'],
    matchday: ['⚽','🏆','🥅','📣']
  };
  function madridDate(value) {
    if (String(value || '').length === 10 && value[4] === '-' && value[7] === '-') return value;
    const parts = new Intl.DateTimeFormat('en-CA', {timeZone:'Europe/Madrid',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date());
    const p = Object.fromEntries(parts.map(x => [x.type,x.value]));
    return p.year+'-'+p.month+'-'+p.day;
  }
  function scheduledTheme(date) {
    const month = Number(date.slice(5,7)), day = Number(date.slice(8,10));
    if (month === 12 && day <= 26) return 'christmas';
    if (month === 10 && day >= 20) return 'halloween';
    if (month >= 6 && month <= 8) return 'summer';
    return 'default';
  }
  function birthdayNames() {
    return [...document.querySelectorAll('.birthday-row')].filter(row =>
      row.querySelector('.birthday-name small')?.textContent.trim() === 'Today'
    ).map(row => {
      const label = row.querySelector('.birthday-name');
      if (!label) return '';
      const copy = label.cloneNode(true);
      copy.querySelector('small')?.remove();
      return copy.textContent.trim();
    }).filter(Boolean);
  }
  function clearDecorations() {
    document.getElementById('theme-decorations')?.remove();
    document.getElementById('birthday-celebration')?.remove();
    document.querySelector('.theme-snow')?.remove();
  }
  function renderDecorations(theme, enabled) {
    clearDecorations();
    if (!enabled || !document.body) return;
    if (theme === 'christmas') {
      const snow = document.createElement('div');
      snow.className = 'theme-snow';
      snow.setAttribute('aria-hidden','true');
      document.body.appendChild(snow);
    }
    const icons = decorations[theme];
    if (icons) {
      const layer = document.createElement('div');
      layer.id = 'theme-decorations';
      layer.className = 'theme-decorations theme-decorations-'+theme;
      layer.setAttribute('aria-hidden','true');
      icons.forEach((symbol,index) => {
        const item = document.createElement('span');
        item.className = 'theme-decoration theme-decoration-'+index;
        item.textContent = symbol;
        layer.appendChild(item);
      });
      document.body.appendChild(layer);
    }
    const names = birthdayNames();
    if (names.length) {
      const layer = document.createElement('div');
      layer.id = 'birthday-celebration';
      layer.className = 'birthday-celebration';
      layer.setAttribute('aria-hidden','true');
      layer.innerHTML = '<div class="birthday-confetti"></div><div class="birthday-message"><span>🎈</span><strong>Happy birthday, '+names.map(escapeHtml).join(' & ')+'!</strong><span>🎉</span></div>';
      document.body.appendChild(layer);
    }
  }
  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
  }
  function apply(settings, serverDate) {
    const config = settings && typeof settings === 'object' ? settings : {};
    const mode = ['automatic','manual','disabled'].includes(config.mode) ? config.mode : 'automatic';
    const manual = allowed.has(config.manual_theme) ? config.manual_theme : 'default';
    const active = mode === 'disabled' ? 'default' : mode === 'manual' ? manual : scheduledTheme(madridDate(serverDate));
    document.documentElement.dataset.theme = active;
    renderDecorations(active, config.decorations !== false);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = active === 'christmas' ? '#165b38' : active === 'summer' ? '#087e9b' : active === 'halloween' ? '#56306f' : active === 'matchday' ? '#111b24' : '#123e34';
  }
  // The birthday list is rendered by the clubhouse. Observe it so the celebration
  // appears as soon as the daily list is available, without another API request.
  let observer;
  function watchBirthdays() {
    if (observer || !document.body) return;
    observer = new MutationObserver(() => {
      const current = document.documentElement.dataset.theme || 'default';
      const config = window.__footballThemeConfig || {};
      renderDecorations(current, config.decorations !== false);
    });
    observer.observe(document.getElementById('club-app') || document.body, {childList:true,subtree:true,characterData:true});
  }
  const originalApply = apply;
  apply = function(settings, serverDate) {
    window.__footballThemeConfig = settings && typeof settings === 'object' ? settings : {};
    originalApply(settings, serverDate);
    watchBirthdays();
  };
  window.FootballTheme = {apply, scheduledTheme};
  // Paint the calendar-driven theme immediately. The authenticated snapshot
  // applies the saved manual/disabled preference as soon as it arrives.
  apply({mode:'automatic', decorations:true});
})();