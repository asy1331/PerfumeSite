(() => {
  'use strict';
  const dialog = document.getElementById('fragrance-dialog');
  if (!dialog) return;
  const title = document.getElementById('fragrance-dialog-title');
  const photo = document.getElementById('fragrance-dialog-image');
  document.querySelectorAll('[data-gallery-image]').forEach(button => {
    button.addEventListener('click', () => {
      title.textContent = button.dataset.galleryTitle;
      photo.src = button.dataset.galleryImage;
      photo.alt = button.querySelector('img').alt;
      dialog.showModal();
      document.body.classList.add('gallery-open');
    });
  });
  document.getElementById('fragrance-dialog-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => { if (event.target === dialog) {
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  }});
  dialog.addEventListener('close', () => document.body.classList.remove('gallery-open'));
})();
