// Cambia la carátula por el vídeo (youtube-nocookie) solo al pulsar.
// Sin JavaScript, el enlace abre el vídeo en YouTube.
document.querySelectorAll('a[data-video]').forEach(function (a) {
  a.addEventListener('click', function (e) {
    if (e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault();
    var f = document.createElement('iframe');
    f.className = 'video';
    f.src = 'https://www.youtube-nocookie.com/embed/' + a.dataset.video + '?autoplay=1';
    f.title = a.dataset.titulo;
    f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    f.referrerPolicy = 'strict-origin-when-cross-origin';
    a.replaceWith(f);
    f.focus();
  });
});
