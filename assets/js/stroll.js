// Once per visit, a small cat walks along the color strip above the footer.
// Does nothing for visitors who ask their device for less motion.
function stroll(strip) {
  let seen = false;
  try { seen = sessionStorage.getItem('cat-strolled'); } catch { /* storage is blocked */ }
  if (seen) return;
  const watch = new IntersectionObserver(async ([entry]) => {
    if (!entry.isIntersecting) return;
    watch.disconnect();
    try { sessionStorage.setItem('cat-strolled', 1); } catch { /* storage is blocked */ }
    const sprite = new Image();
    sprite.src = strip.dataset.stroll;
    await sprite.decode();
    const cat = document.createElement('div');
    cat.className = 'stroll__cat';
    cat.style.backgroundImage = `url("${sprite.src}")`;
    strip.append(cat);
    // One walk cycle covers 30px, so the paws grip the strip.
    const width = strip.clientWidth / (cat.currentCSSZoom ?? 1), speed = 52;
    cat.style.animation = `stroll ${28.7 / speed}s steps(12) infinite`;
    await cat.animate({ transform: ['translateX(-112px)', `translateX(${width}px)`] }, { duration: (width + 112) / speed * 1000 }).finished;
    cat.remove();
  }, { threshold: 1 });
  watch.observe(strip);
}

if (!matchMedia('(prefers-reduced-motion: reduce)').matches) document.querySelectorAll('[data-stroll]').forEach(stroll);
