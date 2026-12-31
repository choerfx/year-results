const steps = [...document.querySelectorAll('[data-step]')];
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
let current = 0;
let moving = false;

document.querySelectorAll('[data-next]').forEach(button => {
  button.addEventListener('click', () => {
    if (moving || current >= steps.length - 1) return;
    moving = true;
    const previous = steps[current];
    previous.classList.add('is-leaving');
    window.setTimeout(() => {
      previous.hidden = true;
      previous.classList.remove('is-leaving', 'is-current');
      current += 1;
      const next = steps[current];
      next.hidden = false;
      next.classList.add('is-current');
      next.querySelector('h1')?.focus({ preventScroll: true });
      moving = false;
    }, reduced.matches ? 0 : 180);
  });
});
