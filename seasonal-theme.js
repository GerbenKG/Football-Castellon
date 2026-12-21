(() => {
  'use strict';
  const allowed = new Set(['default','christmas','summer','halloween','matchday']);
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
  function apply(settings, serverDate) {
    const config = settings && typeof settings === 'object' ? settings : {};
    const mode = ['automatic','manual','disabled'].includes(config.mode) ? config.mode : 'automatic';
    const manual = allowed.has(config.manual_theme) ? config.manual_theme : 'default';
    const active = mode === 'disabled' ? 'default' : mode === 'manual' ? manual : scheduledTheme(madridDate(serverDate));
    document.documentElement.dataset.theme = active;
    document.querySelector('.theme-snow')?.remove();
    if (active === 'christmas' && config.decorations !== false && document.body) {
      const snow = document.createElement('div');snow.className = 'theme-snow';snow.setAttribute('aria-hidden','true');document.body.appendChild(snow);
    }
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = active === 'christmas' ? '#165b38' : active === 'summer' ? '#087e9b' : active === 'halloween' ? '#56306f' : active === 'matchday' ? '#111b24' : '#123e34';
  }
  window.FootballTheme = {apply, scheduledTheme};
})();
