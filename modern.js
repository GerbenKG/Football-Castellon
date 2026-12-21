/*
 * FC Castellón modern interaction helpers.
 * Restarts the directional arrow animation on pointer and keyboard activation.
 */
(() => {
  const arrowPath = 'M4 12h16';
  const arrowSelector = 'svg path[d^="' + arrowPath + '"]';

  function animateArrow(control) {
    if (!control || control.matches(':disabled,[aria-disabled="true"]')) return;
    const arrow = control.querySelector(arrowSelector)?.closest('svg');
    if (!arrow) return;

    arrow.classList.remove('arrow-flight');
    // Force a style flush so repeated clicks restart the animation reliably.
    void arrow.getBoundingClientRect();
    arrow.classList.add('arrow-flight');
  }

  document.addEventListener('pointerdown', event => {
    if (event.button !== 0) return;
    animateArrow(event.target.closest('button,a,[role="button"]'));
  }, true);

  document.addEventListener('keydown', event => {
    if (event.key !== 'Enter' && event.key !== ' ') return;
    const control = event.target.closest('button,a,[role="button"]');
    if (control) animateArrow(control);
  }, true);

  document.addEventListener('animationend', event => {
    if (event.animationName === 'arrow-flight') {
      event.target.classList.remove('arrow-flight');
    }
  });
})();
