/* Scroll-reveal: fades content in as it enters the viewport (replaces the
   template's wow.js). A MutationObserver keeps it working across route changes
   and async data loads. */

const SELECTORS = [
  '.section-head',
  '.dz-card',
  '.icon-bx-wraper',
  '.content-bx',
  '.dz-team',
  '.testimonial-1',
  '.testimonial-3',
  '.project-bx',
  '.counter-style-3',
  '.about-bx2',
  '.side-bar .widget',
  '.widget_refer',
  '.find-bx',
  '.fundraiser-single',
  '.contact-info',
  '.comments-area',
  '.accordion-item',
  '.dz-about-media'
].join(', ');

export function initReveal() {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('reveal-show');
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0, rootMargin: '0px 0px 200px 0px' }
  );

  const attach = () => {
    document.querySelectorAll(SELECTORS).forEach((el, i) => {
      if (el.dataset.revealed) return;
      el.dataset.revealed = '1';
      el.classList.add('reveal-init');
      // small stagger between siblings that appear together
      el.style.transitionDelay = `${(i % 4) * 0.1}s`;
      io.observe(el);
    });
  };

  attach();
  const mo = new MutationObserver(attach);
  mo.observe(document.getElementById('root'), { childList: true, subtree: true });

  return () => {
    io.disconnect();
    mo.disconnect();
  };
}
