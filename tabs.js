// iOS-style tab bar: one white pill that slides to the tab you point at, then back to the current page.
(() => {
  const list = document.querySelector('.tabs ul');
  if (!list) return;
  const links = [...list.querySelectorAll('a')];
  const current = list.querySelector('[aria-current="page"]');

  const pill = document.createElement('li');
  pill.className = 'pill';
  pill.setAttribute('aria-hidden', 'true');
  list.prepend(pill);
  list.classList.add('has-pill');

  let target = current;
  function place() {
    pill.style.opacity = target ? 1 : 0;
    if (!target) return;
    pill.style.width = target.offsetWidth + 'px';
    pill.style.height = target.offsetHeight + 'px';
    pill.style.transform = `translate(${target.parentElement.offsetLeft}px, ${target.parentElement.offsetTop}px)`;
    links.forEach(a => a.classList.toggle('lit', a === target));
  }
  const go = a => { target = a; place(); };

  links.forEach(a => {
    a.addEventListener('pointerenter', () => go(a));
    a.addEventListener('focus', () => go(a));
    a.addEventListener('click', () => go(a));
  });
  list.addEventListener('pointerleave', () => go(current));
  list.addEventListener('focusout', e => { if (!list.contains(e.relatedTarget)) go(current); });

  place();
  // Only start animating once the pill is in its starting place
  requestAnimationFrame(() => requestAnimationFrame(() => list.classList.add('ready')));
  addEventListener('resize', place);
  document.fonts?.ready.then(place);
  addEventListener('pageshow', () => go(current));

  // The bar glides out after some downward scrolling and glides back on the way up
  const bar = list.closest('.tabs');
  let last = scrollY, travel = 0;
  const away = value => bar.classList.toggle('away', value);
  addEventListener('scroll', () => {
    const y = Math.max(scrollY, 0);
    const moved = y - last;
    last = y;
    // Add up movement in one direction, so small jitters change nothing
    travel = Math.sign(moved) === Math.sign(travel) ? travel + moved : moved;
    if (y < 80 || travel < -40) away(false);
    else if (travel > 80 && !bar.querySelector(':focus-visible')) away(true);
  }, { passive: true });
  bar.addEventListener('focusin', () => away(false));
})();
