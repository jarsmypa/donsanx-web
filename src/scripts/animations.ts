import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = window.matchMedia('(pointer: fine)').matches;

if (!reducedMotion) {
  gsap.from('.site-header', { y: -32, opacity: 0, duration: 0.8, ease: 'power4.out' });

  if (document.querySelector('.hero')) {
    const intro = gsap.timeline({ defaults: { ease: 'power4.out' } });
    intro
      .from('.hero-top', { y: 24, opacity: 0, duration: 0.7 })
      .from('.hero-title .hero-line > span', { yPercent: 110, rotate: 2, duration: 1.15, stagger: 0.1 }, '-=0.45')
      .from('.hero-bottom', { y: 35, opacity: 0, duration: 0.8 }, '-=0.55')
      .from('.hero-stamp', { scale: 0.6, rotate: -25, opacity: 0, duration: 0.9 }, '-=0.8');

    gsap.to('.hero-stamp svg', { rotate: 360, duration: 24, repeat: -1, ease: 'none' });
    gsap.to('.orbit-one', { xPercent: 7, yPercent: -6, duration: 6, repeat: -1, yoyo: true, ease: 'sine.inOut' });
    gsap.to('.orbit-two', { xPercent: -6, yPercent: 5, duration: 8, repeat: -1, yoyo: true, ease: 'sine.inOut' });
  }

  gsap.utils.toArray<HTMLElement>('.reveal').forEach((element) => {
    if (element.closest('.hero') || element.closest('.about-hero')) return;
    gsap.from(element, {
      y: 65,
      opacity: 0,
      duration: 1,
      ease: 'power3.out',
      scrollTrigger: { trigger: element, start: 'top 88%', once: true },
    });
  });

  gsap.utils.toArray<HTMLElement>('[data-project]').forEach((card) => {
    const curtain = card.querySelector('.image-curtain');
    const image = card.querySelector('img');
    const timeline = gsap.timeline({
      scrollTrigger: { trigger: card, start: 'top 86%', once: true },
    });
    timeline
      .from(card, { y: 90, opacity: 0, duration: 1.1, ease: 'power3.out' })
      .to(curtain, { scaleY: 0, transformOrigin: 'top', duration: 1, ease: 'power4.inOut' }, '-=0.7')
      .from(image, { scale: 1.16, duration: 1.5, ease: 'power3.out' }, '-=1');

    const media = card.querySelector<HTMLElement>('[data-parallax]');
    if (media && image) {
      gsap.to(image, {
        yPercent: 8,
        ease: 'none',
        scrollTrigger: { trigger: media, start: 'top bottom', end: 'bottom top', scrub: 0.8 },
      });
    }
  });

  gsap.utils.toArray<HTMLElement>('.contact-title .hero-line > span, .about-title .hero-line > span').forEach((line) => {
    gsap.from(line, {
      yPercent: 110,
      duration: 1.1,
      ease: 'power4.out',
      scrollTrigger: { trigger: line, start: 'top 92%', once: true },
    });
  });
}

if (finePointer && !reducedMotion) {
  const glow = document.querySelector<HTMLElement>('.pointer-glow');
  const xTo = glow ? gsap.quickTo(glow, 'x', { duration: 0.6, ease: 'power3' }) : null;
  const yTo = glow ? gsap.quickTo(glow, 'y', { duration: 0.6, ease: 'power3' }) : null;

  window.addEventListener('pointermove', (event) => {
    xTo?.(event.clientX);
    yTo?.(event.clientY);
  }, { passive: true });

  document.querySelectorAll<HTMLElement>('.magnetic').forEach((element) => {
    element.addEventListener('pointermove', (event) => {
      const bounds = element.getBoundingClientRect();
      gsap.to(element, {
        x: (event.clientX - bounds.left - bounds.width / 2) * 0.18,
        y: (event.clientY - bounds.top - bounds.height / 2) * 0.18,
        duration: 0.35,
        ease: 'power2.out',
      });
    });
    element.addEventListener('pointerleave', () => gsap.to(element, { x: 0, y: 0, duration: 0.5, ease: 'elastic.out(1, 0.45)' }));
  });

  document.querySelectorAll<HTMLElement>('[data-tilt]').forEach((element) => {
    element.addEventListener('pointermove', (event) => {
      const bounds = element.getBoundingClientRect();
      const rx = ((event.clientY - bounds.top) / bounds.height - 0.5) * -3;
      const ry = ((event.clientX - bounds.left) / bounds.width - 0.5) * 4;
      gsap.to(element, { rotateX: rx, rotateY: ry, transformPerspective: 900, duration: 0.4 });
    });
    element.addEventListener('pointerleave', () => gsap.to(element, { rotateX: 0, rotateY: 0, duration: 0.5 }));
  });
}

window.addEventListener('load', () => ScrollTrigger.refresh());
