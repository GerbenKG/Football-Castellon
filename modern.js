/*
 * FC Castellón — modern interaction system
 * Progressive, delegated micro-interactions. No external dependencies.
 */
(() => {
  'use strict';
  const reduceMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const motion = { positions: new Map(), tabStart: null };

  motion.capture = () => {
    motion.positions = new Map(
      Array.from(document.querySelectorAll('[data-motion-key]'), el => [el.dataset.motionKey, el.getBoundingClientRect()])
    );
  };

  motion.play = () => {
    document.querySelectorAll('[data-motion-key]').forEach(el => {
      const before = motion.positions.get(el.dataset.motionKey);
      if (!before) return;
      const after = el.getBoundingClientRect();
      const dx = before.left - after.left, dy = before.top - after.top;
      if ((!dx && !dy) || reduceMotion()) return;
      el.style.transition = 'none';
      el.style.transform = `translate(${dx}px,${dy}px)`;
      requestAnimationFrame(() => {
        el.style.transition = 'transform 420ms cubic-bezier(.22,1,.36,1)';
        el.style.transform = '';
      });
    });
    motion.positions.clear();
  };

  motion.pageEnter = () => {
    const content = document.querySelector('#club-app #content');
    if (!content || reduceMotion()) return;
    content.classList.remove('page-enter');
    void content.offsetWidth;
    content.classList.add('page-enter');
  };

  motion.success = button => {
    if (!button?.isConnected || reduceMotion()) return;
    button.classList.remove('is-success');
    void button.offsetWidth;
    button.classList.add('is-success');
    window.setTimeout(() => button.classList.remove('is-success'), 1050);
  };

  // Sliding indicator for segmented controls and in-page tabs.
  const tabSelector = '.filters, .prediction-tabs, [role="tablist"]';
  function tabActive(container) {
    return container.querySelector('[aria-selected="true"], [aria-pressed="true"], .active');
  }
  function positionTabIndicator(container, from) {
    const active = tabActive(container);
    if (!active) return;
    const c = container.getBoundingClientRect(), a = active.getBoundingClientRect();
    container.style.setProperty('--tab-x', (from ? from.left - c.left : a.left - c.left) + 'px');
    container.style.setProperty('--tab-y', (from ? from.top - c.top : a.top - c.top) + 'px');
    container.style.setProperty('--tab-w', (from ? from.width : a.width) + 'px');
    container.style.setProperty('--tab-h', (from ? from.height : a.height) + 'px');
    container.classList.add('has-tab-indicator');
    if (from && !reduceMotion()) requestAnimationFrame(() => requestAnimationFrame(() => {
      const next = tabActive(container);
      if (!next) return;
      const n = next.getBoundingClientRect(), box = container.getBoundingClientRect();
      container.style.setProperty('--tab-x', (n.left - box.left) + 'px');
      container.style.setProperty('--tab-y', (n.top - box.top) + 'px');
      container.style.setProperty('--tab-w', n.width + 'px');
      container.style.setProperty('--tab-h', n.height + 'px');
    }));
  }
  function initialiseTabs(scope = document) {
    scope.querySelectorAll?.(tabSelector).forEach(container => {
      if (container.dataset.motionTabsReady) return;
      container.dataset.motionTabsReady = 'true';
      positionTabIndicator(container, null);
    });
  }

  document.addEventListener('click', event => {
    const control = event.target.closest('button,a,[role="button"]');
    if (control && !control.matches(':disabled,[aria-disabled="true"]')) {
      const arrow = control.querySelector('svg path[d^="M4 12h16"]')?.closest('svg');
      if (arrow && !reduceMotion()) {
        arrow.classList.remove('arrow-flight');
        void arrow.getBoundingClientRect();
        arrow.classList.add('arrow-flight');
      }
    }
    const container = event.target.closest(tabSelector);
    if (container) {
      const active = tabActive(container);
      if (active) motion.tabStart = active.getBoundingClientRect();
    }
  }, true);

  document.addEventListener('animationend', event => {
    if (event.animationName === 'arrow-flight') event.target.classList.remove('arrow-flight');
  });

  // Animate count changes from zero when a page is rendered.
  function countUp(scope = document) {
    if (reduceMotion()) return;
    scope.querySelectorAll?.('[data-count-target]').forEach(el => {
      if (el.dataset.countAnimated) return;
      const target = Number(el.dataset.countTarget);
      if (!Number.isFinite(target)) return;
      el.dataset.countAnimated = 'true';
      const decimals = (String(el.dataset.countTarget).split('.')[1] || '').length;
      const start = performance.now(), duration = 650;
      const tick = now => {
        const progress = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = (target * eased).toFixed(decimals);
        if (progress < 1) requestAnimationFrame(tick);
      };
      el.textContent = (0).toFixed(decimals);
      requestAnimationFrame(tick);
    });
  }

  const root = document.getElementById('club-app') || document.body;
  const observer = new MutationObserver(records => {
    if (records.some(record => record.addedNodes.length)) {
      initialiseTabs(root);
      if (motion.tabStart) {
        const container = root.querySelector(tabSelector + '.has-tab-indicator') || root.querySelector(tabSelector);
        if (container) positionTabIndicator(container, motion.tabStart);
        motion.tabStart = null;
      }
      countUp(root);
    }
  });
  observer.observe(root, { childList: true, subtree: true });
  initialiseTabs(root);
  countUp(root);

  window.FCMotion = motion;
})();
