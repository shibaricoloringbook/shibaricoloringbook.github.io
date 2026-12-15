(() => {
  if (!document.body.matches('body.volume') || !('IntersectionObserver' in window) || !Element.prototype.animate) return;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  if (reduced.matches) return;
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      const img = entry.target;
      if (!entry.isIntersecting || !img.complete || !img.naturalWidth) continue;
      observer.unobserve(img);
      if (!reduced.matches) img.animate([
        { opacity: 0, translate: '0 20px' },
        { opacity: 1, translate: '0 0' }
      ], { duration: 500, easing: 'cubic-bezier(.22,1,.36,1)' });
    }
  }, { threshold: 0 });
  document.querySelectorAll('.volume-main .cover-stage > img, .volume-main .interior-previews img, .volume-main .colored-example img').forEach(img => {
    if (!img.complete) img.addEventListener('load', () => { observer.unobserve(img); observer.observe(img); }, { once: true });
    observer.observe(img);
  });
})();
