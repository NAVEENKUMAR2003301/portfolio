import { useEffect } from 'react';

export function useMotion(dep) {
  // Fade cards up as they scroll into view
  useEffect(() => {
    const items = document.querySelectorAll('.reveal:not(.in)');
    if (!('IntersectionObserver' in window)) {
      items.forEach((el) => el.classList.add('in'));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('in');
          io.unobserve(e.target);
        }
      }),
      { threshold: 0.08 }
    );
    items.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [dep]);

  // Mouse only: 3D tilt on cards and a glow that follows the cursor
  useEffect(() => {
    const ok = window.matchMedia('(hover: hover) and (pointer: fine)').matches
      && !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!ok) return;

    const glow = document.querySelector('.glow');
    let frame = 0;
    let last = null;
    let active = null;

    const reset = (el) => {
      el?.style.removeProperty('--rx');
      el?.style.removeProperty('--ry');
    };
    const paint = () => {
      frame = 0;
      const { clientX: x, clientY: y, target } = last;
      if (glow) {
        glow.style.opacity = '1';
        glow.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      }
      const card = target.closest?.('.tilt') ?? null;
      if (card !== active) reset(active);
      active = card;
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty('--ry', `${((x - r.left) / r.width - 0.5) * 10}deg`);
      card.style.setProperty('--rx', `${(0.5 - (y - r.top) / r.height) * 10}deg`);
    };
    const move = (e) => {
      last = e;
      if (!frame) frame = requestAnimationFrame(paint);
    };

    window.addEventListener('pointermove', move, { passive: true });
    return () => {
      window.removeEventListener('pointermove', move);
      cancelAnimationFrame(frame);
      reset(active);
    };
  }, []);
}
