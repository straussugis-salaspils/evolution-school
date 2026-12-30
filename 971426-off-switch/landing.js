document.querySelectorAll('.off-switch-video-loader[data-vimeo-src]').forEach((button) => {
  button.addEventListener('click', () => {
    const rawSrc = button.dataset.vimeoSrc;
    if (!rawSrc) return;
    let src = rawSrc;
    try {
      const url = new URL(rawSrc, window.location.href);
      url.searchParams.set('dnt', '1');
      url.searchParams.set('autoplay', '1');
      src = url.toString();
    } catch {
      src = rawSrc + (rawSrc.includes('?') ? '&' : '?') + 'dnt=1&autoplay=1';
    }
    const iframe = document.createElement('iframe');
    iframe.src = src;
    iframe.title = button.dataset.vimeoTitle || button.getAttribute('aria-label') || 'Видеоотзыв';
    iframe.loading = 'lazy';
    iframe.allow = 'autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share';
    iframe.referrerPolicy = 'strict-origin-when-cross-origin';
    iframe.allowFullscreen = true;
    iframe.tabIndex = 0;
    button.replaceWith(iframe);
    iframe.focus({ preventScroll: true });
  }, { once: true });
});

document.querySelectorAll('[data-training-access]').forEach((button) => {
  button.addEventListener('click', () => {
    window.alert('Покупка тренинга пока недоступна. Заказ не оформлен, деньги не списаны.');
  });
});
