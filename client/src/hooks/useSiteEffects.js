import { useEffect, useRef } from 'react';
import AOS from 'aos';

export default function useSiteEffects(deps = []) {
  const initialized = useRef(false);

  useEffect(() => {
    AOS.refresh();

    const navbar = document.querySelector('.navbar');
    const onScroll = () => {
      if (!navbar) return;
      if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
      } else if (!navbar.classList.contains('force-scrolled')) {
        navbar.classList.remove('scrolled');
      }
    };
    window.addEventListener('scroll', onScroll);
    onScroll();

    const progressBar = document.querySelector('.scroll-progress-bar');
    const onScrollProgress = () => {
      if (!progressBar) return;
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrollPercent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      progressBar.style.width = `${scrollPercent}%`;
    };
    window.addEventListener('scroll', onScrollProgress);

    const counters = document.querySelectorAll('.stat-number');
    counters.forEach((counter) => {
      const target = +counter.getAttribute('data-target');
      const observer = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting) {
          let count = 0;
          const inc = target / 200;
          const updateCount = () => {
            if (count < target) {
              count = Math.ceil(count + inc);
              counter.innerText = count;
              setTimeout(updateCount, 10);
            } else {
              counter.innerText = target + (counter.getAttribute('data-plus') ? '+' : '');
            }
          };
          updateCount();
          observer.disconnect();
        }
      }, { threshold: 0.5 });
      observer.observe(counter);
    });

    const filterBtns = document.querySelectorAll('.filter-btn');
    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        filterBtns.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        const filter = btn.getAttribute('data-filter');
        document.querySelectorAll('.portfolio-item').forEach((item) => {
          const category = item.getAttribute('data-category');
          item.style.display = filter === 'all' || category === filter ? '' : 'none';
        });
      });
    });

    if (!initialized.current) {
      if (!document.querySelector('.scroll-progress-bar')) {
        const bar = document.createElement('div');
        bar.className = 'scroll-progress-bar';
        document.body.prepend(bar);
      }
      initialized.current = true;
    }

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('scroll', onScrollProgress);
    };
  }, deps);
}
