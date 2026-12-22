/** Drives every popup on the page: opening from a card, previous/next, keys and swipes. */
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

document.querySelectorAll<HTMLElement>('[data-dialog-root]').forEach((root) => {
  const dialog = root.querySelector<HTMLDialogElement>('[data-case-dialog]');
  const body = dialog?.querySelector<HTMLElement>('[data-case-body]');
  const pageLink = dialog?.querySelector<HTMLAnchorElement>('[data-case-page]');
  const prev = dialog?.querySelector<HTMLButtonElement>('[data-case-prev]');
  const next = dialog?.querySelector<HTMLButtonElement>('[data-case-next]');
  const prevTitle = dialog?.querySelector<HTMLElement>('[data-case-prev-title]');
  const nextTitle = dialog?.querySelector<HTMLElement>('[data-case-next-title]');
  const count = dialog?.querySelector<HTMLElement>('[data-case-count]');
  if (!dialog || !body || !pageLink || !prev || !next || !prevTitle || !nextTitle || !count) return;
  if (typeof dialog.showModal !== 'function') return;

  const noun = dialog.dataset.noun ?? 'item';
  const templates = new Map(
    Array.from(root.querySelectorAll<HTMLTemplateElement>('[data-case-template]'), (t) => [
      t.dataset.caseTemplate ?? '',
      t,
    ])
  );
  let order: string[] = [];
  let index = 0;

  // Previous/next follows what is on the page, so an active filter also applies inside the popup.
  const visibleIds = () =>
    Array.from(root.querySelectorAll<HTMLElement>('[data-dialog-id]'))
      .filter((card) => !card.closest('[hidden]'))
      .map((card) => card.dataset.dialogId ?? '')
      .filter((id) => templates.has(id));

  const titleOf = (id: string) => templates.get(id)?.dataset.caseTitle ?? '';

  const show = (nextIndex: number, direction = 0) => {
    index = (nextIndex + order.length) % order.length;
    const id = order[index];
    const template = templates.get(id);
    if (!template) return;

    body.replaceChildren(template.content.cloneNode(true));
    body.scrollTop = 0;
    pageLink.href = template.dataset.caseHref ?? '#';
    pageLink.textContent = template.dataset.caseLinkLabel ?? 'Open full page →';
    const external = pageLink.href.startsWith('http') && pageLink.host !== window.location.host;
    pageLink.target = external ? '_blank' : '';
    pageLink.rel = external ? 'noopener noreferrer' : '';

    const single = order.length < 2;
    prev.disabled = single;
    next.disabled = single;
    const before = titleOf(order[(index - 1 + order.length) % order.length]);
    const after = titleOf(order[(index + 1) % order.length]);
    prevTitle.textContent = before;
    nextTitle.textContent = after;
    prev.setAttribute('aria-label', `Previous ${noun}: ${before}`);
    next.setAttribute('aria-label', `Next ${noun}: ${after}`);
    count.textContent = `${index + 1} / ${order.length}`;

    if (direction !== 0 && !reducedMotion.matches) {
      body.animate(
        [
          { opacity: 0, transform: `translateX(${direction * 28}px)` },
          { opacity: 1, transform: 'translateX(0)' },
        ],
        { duration: 220, easing: 'ease-out' }
      );
    }
  };

  const step = (direction: 1 | -1) => {
    if (order.length > 1) show(index + direction, direction);
  };

  root.addEventListener('click', (event) => {
    // Modified clicks keep the browser default, e.g. open the page in a new tab.
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

    const target = event.target as Element;
    if (dialog.contains(target)) return;
    const card = target.closest<HTMLElement>('[data-dialog-id]');
    if (!card || target.closest('.action-link, [data-dialog-ignore]')) return;
    if (!target.closest('a') && window.getSelection()?.toString()) return;

    order = visibleIds();
    const start = order.indexOf(card.dataset.dialogId ?? '');
    if (start < 0) return;

    event.preventDefault();
    show(start);
    dialog.showModal();
    body.scrollTop = 0;
  });

  prev.addEventListener('click', () => step(-1));
  next.addEventListener('click', () => step(1));

  dialog.addEventListener('keydown', (event) => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    if (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
    // Wide code blocks and tables keep the arrows for their own sideways scrolling.
    const scroller = (event.target as Element).closest('pre, table');
    if (scroller && scroller.scrollWidth > scroller.clientWidth) return;
    event.preventDefault();
    step(event.key === 'ArrowRight' ? 1 : -1);
  });

  let touchStart: { x: number; y: number } | null = null;
  body.addEventListener(
    'touchstart',
    (event) => {
      const inScroller = (event.target as Element).closest('pre, table');
      const touch = event.touches[0];
      touchStart = event.touches.length === 1 && !inScroller ? { x: touch.clientX, y: touch.clientY } : null;
    },
    { passive: true }
  );
  body.addEventListener(
    'touchend',
    (event) => {
      if (!touchStart) return;
      const dx = event.changedTouches[0].clientX - touchStart.x;
      const dy = event.changedTouches[0].clientY - touchStart.y;
      touchStart = null;
      if (Math.abs(dx) > 70 && Math.abs(dx) > Math.abs(dy) * 1.6) step(dx < 0 ? 1 : -1);
    },
    { passive: true }
  );

  // A click on the backdrop targets the dialog itself; the panel covers everything inside it.
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener('close', () => body.replaceChildren());
});
