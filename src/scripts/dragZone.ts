/** Where a mouse drag turns the city: open backdrop, not text, controls, cards or covered sections. */
const BLOCKED =
  'a, button, input, select, textarea, summary, label, p, li, h1, h2, h3, h4, dt, dd, img, dialog, ' +
  '.card, .flight-hud, header, footer, #projects, #skills, #writing, #contact';

export function canDragCity(target: EventTarget | null): boolean {
  if (window.innerWidth < 1100 || !(target instanceof Element)) return false;
  if (!document.querySelector('#city-flight-canvas-wrap canvas')) return false;
  return !target.closest(BLOCKED);
}
