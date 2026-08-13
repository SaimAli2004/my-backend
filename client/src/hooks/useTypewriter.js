import { useEffect } from 'react';

export default function useTypewriter() {
  useEffect(() => {
    const typewriterEl = document.getElementById('typewriter');
    if (!typewriterEl) return undefined;

    const words = [
      'stunning websites.',
      'powerful web apps.',
      'e-commerce stores.',
      'beautiful UI designs.',
      'admin dashboards.',
      'scalable backends.',
    ];
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let timer;

    function typeEffect() {
      const currentWord = words[wordIndex];
      if (isDeleting) {
        typewriterEl.textContent = currentWord.substring(0, charIndex - 1);
        charIndex -= 1;
      } else {
        typewriterEl.textContent = currentWord.substring(0, charIndex + 1);
        charIndex += 1;
      }

      let typeSpeed = isDeleting ? 60 : 100;
      if (!isDeleting && charIndex === currentWord.length) {
        typeSpeed = 2000;
        isDeleting = true;
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        typeSpeed = 400;
      }
      timer = setTimeout(typeEffect, typeSpeed);
    }

    timer = setTimeout(typeEffect, 1500);
    return () => clearTimeout(timer);
  }, []);
}
