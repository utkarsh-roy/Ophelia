import { useEffect } from 'react';

const RIPPLE_SELECTOR = [
  'button',
  'a.btn-primary',
  'a.btn-outline',
  'a.nav-link',
  '.study-cell',
  '.swatch-btn',
].join(',');

/**
 * Global Ophelia Water-Ripple Click Engine.
 * Spawns a delicate expanding ripple ring from the exact pointer coordinate
 * inside any interactive button or surface—evoking water movement on every click.
 */
export function useOpheliaRipple() {
  useEffect(() => {
    const handlePointerDown = (event: PointerEvent) => {
      if (event.button !== 0) return;

      const target = (event.target as HTMLElement | null)?.closest(
        RIPPLE_SELECTOR
      ) as HTMLElement | null;

      if (!target) return;

      const rect = target.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;

      const diameter = Math.max(rect.width, rect.height) * 1.45;
      const x = event.clientX - rect.left - diameter / 2;
      const y = event.clientY - rect.top - diameter / 2;

      const isPrimary =
        target.classList.contains('btn-primary') ||
        target.classList.contains('filter-tab') && target.classList.contains('is-active') ||
        target.classList.contains('surface-btn') && target.classList.contains('is-active');

      const wave = document.createElement('span');
      wave.className = isPrimary
        ? 'ophelia-ripple-wave ophelia-ripple-wave--light'
        : 'ophelia-ripple-wave';
      wave.style.width = `${diameter}px`;
      wave.style.height = `${diameter}px`;
      wave.style.left = `${x}px`;
      wave.style.top = `${y}px`;
      wave.setAttribute('aria-hidden', 'true');

      const computedPos = window.getComputedStyle(target).position;
      if (computedPos === 'static') {
        target.style.position = 'relative';
      }
      if (!target.classList.contains('has-ripple-host')) {
        target.classList.add('has-ripple-host');
      }

      target.appendChild(wave);
      window.setTimeout(() => {
        wave.remove();
      }, 720);
    };

    document.addEventListener('pointerdown', handlePointerDown);
    return () => document.removeEventListener('pointerdown', handlePointerDown);
  }, []);
}
