// The project row scrolls sideways when the cards don't fit: swipe on a phone, or drag with a mouse.
(() => {
  const row = document.querySelector('.swipe');
  const hint = document.querySelector('.hint');
  if (!row || !hint) return;
  const smooth = matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
  const overflows = () => row.scrollWidth > row.clientWidth + 8;
  const step = () => row.children.length > 1 ? row.children[1].offsetLeft - row.children[0].offsetLeft : row.clientWidth;

  const update = () => { hint.hidden = !overflows(); };
  addEventListener('resize', update);
  update();

  // Touch screens scroll by themselves; this adds dragging for a mouse
  let drag = null;
  row.addEventListener('pointerdown', e => {
    if (!overflows() || e.pointerType !== 'mouse' || e.button !== 0 || e.target.closest('a')) return;
    drag = { x: e.clientX, left: row.scrollLeft };
    row.setPointerCapture(e.pointerId);
    row.classList.add('dragging');
  });
  row.addEventListener('pointermove', e => {
    if (drag) row.scrollLeft = drag.left - (e.clientX - drag.x);
  });
  const release = e => {
    if (!drag) return;
    const moved = e.clientX - drag.x;
    const direction = Math.abs(moved) > 60 ? -Math.sign(moved) : 0;
    row.scrollTo({ left: drag.left + direction * step(), behavior: smooth });
    drag = null;
    row.classList.remove('dragging');
  };
  row.addEventListener('pointerup', release);
  row.addEventListener('pointercancel', release);
})();
