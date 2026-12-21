const dialog = document.querySelector<HTMLDialogElement>('#image-lightbox');
const img = document.querySelector<HTMLImageElement>('#image-lightbox-img');
const closeButton = document.querySelector<HTMLButtonElement>('#image-lightbox-close');

function openLightbox(el: HTMLImageElement) {
  if (!img || !dialog) return;
  img.src = el.src;
  img.alt = el.alt;
  dialog.showModal();
}

document.querySelectorAll<HTMLImageElement>('.prose img').forEach((el) => {
  if (el.closest('a')) return;
  el.style.cursor = 'zoom-in';
  el.tabIndex = 0;
  el.setAttribute('role', 'button');
  el.setAttribute('aria-label', el.alt ? `Enlarge image: ${el.alt}` : 'Enlarge image');

  el.addEventListener('click', () => openLightbox(el));
  el.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openLightbox(el);
    }
  });
});

closeButton?.addEventListener('click', () => dialog?.close());
dialog?.addEventListener('click', (e) => {
  if (e.target === dialog) dialog?.close();
});
dialog?.addEventListener('close', () => {
  if (img) {
    img.src = '';
    img.alt = '';
  }
});