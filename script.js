(() => {
  const intro = document.getElementById('intro');
  const skip = document.getElementById('skip');
  if (intro) {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || sessionStorage.getItem('mia-intro-seen') === 'yes') {
      intro.remove();
    } else {
      const close = () => { intro.classList.add('done'); sessionStorage.setItem('mia-intro-seen','yes'); };
      skip?.addEventListener('click',close);
      intro.addEventListener('animationend', e => { if(e.animationName === 'introExit' || e.animationName === 'closeIntro') intro.remove(); });
    }
  }
  const items = document.querySelectorAll('[data-reveal]');
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    items.forEach(el => el.classList.add('pre-reveal'));
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {if(entry.isIntersecting){entry.target.classList.remove('pre-reveal');observer.unobserve(entry.target)}}),{threshold:.1});
    items.forEach(el=>observer.observe(el));
  }
})();