gsap.registerPlugin(ScrollTrigger);

const heroTimeline = gsap.timeline({ defaults: { ease: 'power3.out' } });

heroTimeline
  .from('.hero-title .line', { y: 60, opacity: 0, duration: 0.8, stagger: 0.15 })
  .from('.hero-sub', { y: 20, opacity: 0, duration: 0.6 }, '-=0.3')
  .from('.hero-btn', { y: 20, opacity: 0, duration: 0.6 }, '-=0.4')
  .from('.hero-shape', { scale: 0, opacity: 0, duration: 1, stagger: 0.1 }, '-=0.8');

gsap.to('.hero-shape', {
  y: 25,
  duration: 3,
  repeat: -1,
  yoyo: true,
  ease: 'sine.inOut',
  stagger: 0.4
});

gsap.utils.toArray('.feature-card').forEach((card, i) => {
  gsap.to(card, {
    opacity: 1,
    y: 0,
    duration: 0.7,
    ease: 'power2.out',
    delay: i * 0.1,
    scrollTrigger: {
      trigger: card,
      start: 'top 85%'
    }
  });
});

document.querySelectorAll('.stat-number').forEach(el => {
  const target = Number(el.dataset.target);
  ScrollTrigger.create({
    trigger: el,
    start: 'top 90%',
    once: true,
    onEnter: () => {
      const counter = { value: 0 };
      gsap.to(counter, {
        value: target,
        duration: 1.8,
        ease: 'power1.out',
        onUpdate: () => { el.textContent = Math.floor(counter.value).toLocaleString('pt-br'); }
      });
    }
  });
});

document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', e => {
    const target = document.querySelector(link.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});
