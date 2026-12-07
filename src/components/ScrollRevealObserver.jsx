'use client';

import { useEffect } from 'react';

/** Observes `.fade` and `.tl-item` elements to apply staggered scroll-reveal animations. */
export default function ScrollRevealObserver() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    const revealElements = document.querySelectorAll('.fade,.tl-item');
    revealElements.forEach((el, index) => {
      el.style.transitionDelay = `${index * 0.05}s`;
      observer.observe(el);
    });

    const staggeredCards = document.querySelectorAll(
      '.skills-grid .glass, .projects-grid .glass'
    );
    staggeredCards.forEach((el, index) => {
      el.style.transitionDelay = `${index * 0.08}s`;
    });

    return () => observer.disconnect();
  }, []);

  return null;
}
