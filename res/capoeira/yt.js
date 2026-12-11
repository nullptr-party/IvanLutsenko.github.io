// Видео YouTube прямо на слайде: по клику кадр-обложка меняется на плеер.
// ponytail: с флешки (file://) YouTube не играет встроенным, там ссылка откроет ролик в новой вкладке.
(() => {
  if (location.protocol === 'file:') return;

  document.addEventListener('click', (event) => {
    const link = event.target.closest('.yt-link');
    if (!link) return;
    event.preventDefault();
    const url = new URL(link.href);
    const start = parseInt(url.searchParams.get('t') || '0', 10);
    const frame = document.createElement('iframe');
    frame.className = 'yt-frame';
    frame.title = link.getAttribute('aria-label') || 'Видео';
    frame.allow = 'autoplay; encrypted-media; fullscreen; picture-in-picture';
    frame.allowFullscreen = true;
    frame.src = `https://www.youtube-nocookie.com/embed/${url.searchParams.get('v')}?autoplay=1&rel=0&start=${start}`;
    frame.ytLink = link;
    link.replaceWith(frame);
  });

  // Ушли со слайда: плеер обратно в обложку, звук не играет дальше.
  addEventListener('craft-slidechange', () => {
    document.querySelectorAll('.yt-frame').forEach((frame) => frame.replaceWith(frame.ytLink));
  });

  // Клик по плееру забирает фокус, и стрелки перестают листать слайды. Возвращаем фокус деке.
  addEventListener('blur', () => setTimeout(() => {
    if (document.activeElement?.classList.contains('yt-frame')) {
      document.activeElement.blur();
      window.focus();
    }
  }));
})();
