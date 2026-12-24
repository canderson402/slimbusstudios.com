// Shows the small header once the main menu has scrolled out of view.
const bar = document.querySelector('[data-scroll-header]');
const menu = document.querySelector('[data-main-menu]');

if (bar && menu) {
  new IntersectionObserver(([entry]) => {
    bar.classList.toggle('is-visible', !entry.isIntersecting);
  }).observe(menu);
}
