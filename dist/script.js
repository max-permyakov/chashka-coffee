document.documentElement.classList.add('js');

const topbar = document.querySelector('.topbar');
const nav = document.querySelector('#main-nav');
const toggle = document.querySelector('.nav-toggle');

function setNavigationOpen(open) {
  topbar.classList.toggle('nav-open', open);
  toggle.setAttribute('aria-expanded', String(open));
}

toggle.addEventListener('click', () => {
  setNavigationOpen(toggle.getAttribute('aria-expanded') === 'false');
});

nav.addEventListener('click', event => {
  if (event.target.closest('a')) setNavigationOpen(false);
});

topbar.addEventListener('keydown', event => {
  if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
    setNavigationOpen(false);
    toggle.focus();
  }
});

const preview = document.querySelector('.preview');
const previewTitle = preview.querySelector('.preview-title');
const previewContent = preview.querySelector('.preview-content');
const previewSource = preview.querySelector('.preview-source');
const previewClose = preview.querySelector('.preview-close');
let lastPreviewLink;

document.querySelector('.gallery-grid').addEventListener('click', event => {
  const link = event.target.closest('[data-preview]');
  if (!link || !preview.showModal || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;

  event.preventDefault();
  const isVideo = link.dataset.preview === 'video';
  const media = document.createElement(isVideo ? 'iframe' : 'img');
  previewTitle.textContent = isVideo ? 'Видео из кофейни' : link.querySelector('.gallery-caption').firstChild.textContent.trim();

  if (isVideo) {
    media.title = 'Видео из карточки кофейни на Яндекс Картах';
    media.allow = 'autoplay; fullscreen; picture-in-picture';
    media.allowFullscreen = true;
    previewSource.href = link.href;
  } else {
    media.alt = link.querySelector('img').alt;
  }

  previewSource.hidden = !isVideo;
  media.src = isVideo ? link.dataset.videoUrl : link.href;
  previewContent.replaceChildren(media);
  lastPreviewLink = link;
  preview.showModal();
  previewClose.focus();
});

previewClose.addEventListener('click', () => preview.close());

preview.addEventListener('click', event => {
  const bounds = preview.getBoundingClientRect();
  if (event.target === preview && (event.clientX < bounds.left || event.clientX > bounds.right ||
      event.clientY < bounds.top || event.clientY > bounds.bottom)) {
    preview.close();
  }
});

preview.addEventListener('close', () => {
  previewContent.replaceChildren();
  lastPreviewLink?.focus();
});
