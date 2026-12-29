/**
 * Scroll reveal. Add class="reveal" to fade an element up as it enters the screen,
 * or class="stagger" to reveal its children one after another.
 * Call initReveal() again after rendering new content.
 */
let observer;

export function initReveal(root = document) {
  const targets = root.querySelectorAll('.reveal:not(.in), .stagger:not(.in)');
  if (!('IntersectionObserver' in window)) {
    targets.forEach((el) => el.classList.add('in'));
    return;
  }
  observer ??= new IntersectionObserver(
    (entries) => entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        observer.unobserve(entry.target);
      }
    }),
    { rootMargin: '0px 0px -8% 0px', threshold: 0.06 }
  );
  targets.forEach((el) => {
    if (el.classList.contains('stagger')) [...el.children].forEach((child, i) => child.style.setProperty('--i', i));
    observer.observe(el);
  });
}
