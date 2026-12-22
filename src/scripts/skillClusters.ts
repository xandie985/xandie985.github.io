/** Packs each skill cluster around its name and lights up skills that were used together. */
const SVG_NS = 'http://www.w3.org/2000/svg';
const GAP = 5;

interface Box {
  x: number;
  y: number;
  w: number;
  h: number;
}

const overlaps = (a: Box, b: Box) =>
  Math.abs(a.x - b.x) * 2 < a.w + b.w + GAP * 2 && Math.abs(a.y - b.y) * 2 < a.h + b.h + GAP * 2;

/** Walks a spiral outwards from the centre until the box fits beside the others. */
function place(w: number, h: number, width: number, taken: Box[]): Box {
  const limit = Math.max(0, (width - w) / 2);
  for (let t = 0; t < 900; t += 0.22) {
    const r = 3.2 * t;
    const box = { x: Math.cos(t) * r * 1.25, y: Math.sin(t) * r * 0.8, w, h };
    if (Math.abs(box.x) > limit) continue;
    if (!taken.some((other) => overlaps(box, other))) return box;
  }
  const bottom = Math.max(...taken.map((b) => b.y + b.h / 2));
  return { x: 0, y: bottom + h / 2 + GAP, w, h };
}

function pack(field: HTMLElement) {
  const core = field.querySelector<HTMLElement>('[data-cluster-core]')!;
  const spokes = field.querySelector<SVGSVGElement>('[data-cluster-spokes]')!;
  const items = Array.from(field.querySelectorAll<HTMLElement>('li'));
  field.classList.add('is-packed');
  field.style.blockSize = '';
  const width = field.clientWidth;

  const boxes: Box[] = [{ x: 0, y: 0, w: core.offsetWidth + 8, h: core.offsetHeight + 8 }];
  for (const li of items) {
    const node = li.firstElementChild as HTMLElement;
    boxes.push(place(node.offsetWidth, node.offsetHeight, width, boxes));
  }

  const top = Math.min(...boxes.map((b) => b.y - b.h / 2));
  const bottom = Math.max(...boxes.map((b) => b.y + b.h / 2));
  field.style.blockSize = `${Math.ceil(bottom - top) + 6}px`;
  const cx = width / 2;
  const cy = 3 - top;
  core.style.left = `${cx}px`;
  core.style.top = `${cy}px`;

  spokes.replaceChildren();
  items.forEach((li, i) => {
    const box = boxes[i + 1];
    li.style.left = `${cx + box.x}px`;
    li.style.top = `${cy + box.y}px`;
    const line = document.createElementNS(SVG_NS, 'line');
    line.setAttribute('x1', String(cx));
    line.setAttribute('y1', String(cy));
    line.setAttribute('x2', String(cx + box.x));
    line.setAttribute('y2', String(cy + box.y));
    spokes.appendChild(line);
  });
}

document.querySelectorAll<HTMLElement>('[data-clusters]').forEach((root) => {
  const map = root.querySelector<HTMLElement>('[data-cluster-map]')!;
  const links = root.querySelector<SVGSVGElement>('[data-cluster-links]')!;
  const readout = root.querySelector<HTMLElement>('[data-cluster-readout]')!;
  const fields = Array.from(root.querySelectorAll<HTMLElement>('[data-cluster-field]'));
  const nodes = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-skill]'));
  const used = new Map(nodes.map((n) => [n, JSON.parse(n.dataset.used ?? '[]') as string[]]));
  const idleText = readout.textContent ?? '';
  let pinned: HTMLButtonElement | null = null;

  const centre = (node: HTMLElement) => {
    const origin = map.getBoundingClientRect();
    const r = node.getBoundingClientRect();
    return { x: r.left + r.width / 2 - origin.left, y: r.top + r.height / 2 - origin.top };
  };

  const show = (active: HTMLButtonElement | null) => {
    links.replaceChildren();
    map.classList.toggle('is-focused', Boolean(active));
    nodes.forEach((n) => n.classList.remove('is-active', 'is-related'));
    if (!active) {
      readout.textContent = idleText;
      return;
    }
    active.classList.add('is-active');
    const where = used.get(active)!;
    // Related = shares the most places with the chosen skill.
    const related = nodes
      .filter((n) => n !== active)
      .map((n) => ({ n, shared: used.get(n)!.filter((p) => where.includes(p)).length }))
      .filter((x) => x.shared > 0)
      .sort((a, b) => b.shared - a.shared)
      .slice(0, 8);

    const from = centre(active);
    for (const { n } of related) {
      n.classList.add('is-related');
      const to = centre(n);
      const path = document.createElementNS(SVG_NS, 'path');
      const lift = Math.min(60, Math.abs(to.x - from.x) * 0.16);
      path.setAttribute(
        'd',
        `M ${from.x} ${from.y} Q ${(from.x + to.x) / 2} ${(from.y + to.y) / 2 - lift} ${to.x} ${to.y}`
      );
      links.appendChild(path);
    }

    const name = active.dataset.skill ?? '';
    readout.textContent = where.length
      ? `${name} appears in: ${where.join(' · ')}`
      : `${name}: part of the working toolkit, not tied to one listed role or project.`;
  };

  nodes.forEach((node) => {
    node.addEventListener('pointerenter', (e) => e.pointerType === 'mouse' && show(node));
    node.addEventListener('pointerleave', (e) => e.pointerType === 'mouse' && show(pinned));
    node.addEventListener('focus', () => node.matches(':focus-visible') && show(node));
    node.addEventListener('click', () => {
      pinned = pinned === node ? null : node;
      nodes.forEach((n) => n.setAttribute('aria-pressed', n === pinned ? 'true' : 'false'));
      show(pinned);
    });
  });

  const release = () => {
    if (!pinned) return;
    pinned.setAttribute('aria-pressed', 'false');
    pinned = null;
    show(null);
  };
  document.addEventListener('click', (e) => !(e.target as Element).closest('[data-skill]') && release());
  root.addEventListener('keydown', (e) => e.key === 'Escape' && release());

  let lastWidth = 0;
  const layout = () => {
    fields.forEach(pack);
    show(pinned);
  };
  new ResizeObserver(() => {
    if (map.clientWidth === lastWidth) return;
    lastWidth = map.clientWidth;
    layout();
  }).observe(map);
  document.fonts.ready.then(layout);
});
