// UiKit 2.90 demo host (/demo/header-more): the timer is a header item with `overflow: 'dynamic'`. The host decides
// where it belongs (here a button in the page; in Beacon, whether a timer runs) and only flips data-nowo-ui-overflow;
// the kit runtime (nowo-ui-popover.js) moves the same element between the row and the «more» panel.
(() => {
  document.addEventListener('click', (event) => {
    const button = event.target instanceof Element ? event.target.closest('[data-demo-fold-timer]') : null;
    const timer = document.querySelector('[data-nowo-ui-header-item="timer"]');
    if (!button || !timer) {
      return;
    }
    const folded = timer.getAttribute('data-nowo-ui-overflow') === '1';
    timer.setAttribute('data-nowo-ui-overflow', folded ? '0' : '1');
    button.setAttribute('aria-pressed', folded ? 'false' : 'true');
  });
})();
