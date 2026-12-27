import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Flip } from 'gsap/Flip';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger, Flip);

let lenisInstance: Lenis | null = null;
let reduceMotionCached = false;

export function isReducedMotion(): boolean {
  return reduceMotionCached;
}

export function getFlipPlugin(): typeof Flip {
  return Flip;
}

export function pauseSmoothScroll(paused: boolean): void {
  if (!lenisInstance) return;
  if (paused) lenisInstance.stop();
  else lenisInstance.start();
}

export function scrollToTarget(target: string | HTMLElement): void {
  const el = typeof target === 'string' ? document.querySelector<HTMLElement>(target) : target;
  if (!el) return;
  if (lenisInstance && !reduceMotionCached) {
    lenisInstance.scrollTo(el, { offset: -84, duration: 0.9 });
  } else {
    el.scrollIntoView({ behavior: reduceMotionCached ? 'auto' : 'smooth', block: 'start' });
  }
}

export function initMotionEngine(): void {
  reduceMotionCached = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  if (!reduceMotionCached) {
    lenisInstance = new Lenis({
      lerp: 0.1,
      smoothWheel: true,
      wheelMultiplier: 0.95,
    });
    lenisInstance.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((time) => {
      lenisInstance?.raf(time * 1000);
    });
    gsap.ticker.lagSmoothing(0);
  }

  // Intercept in-page anchor links for smooth Lenis navigation
  document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const href = anchor.getAttribute('href');
      if (!href || href === '#' || href.length < 2) return;
      const target = document.getElementById(href.slice(1));
      if (!target) return;
      e.preventDefault();
      scrollToTarget(target);
      history.replaceState(null, '', href);
    });
  });

  // 1. Hero Entrance Choreography
  const hero = document.querySelector<HTMLElement>('.hero, .page-hero');
  if (hero && !reduceMotionCached) {
    const tl = gsap.timeline({ defaults: { ease: 'power3.out', clearProps: 'transform' } });
    const eyebrow = hero.querySelectorAll('.eyebrow, .breadcrumb, .hero-pill-row');
    const headingLines = hero.querySelectorAll('h1 .hero-line, h1 .editorial-accent, h1');
    const leadAndCta = hero.querySelectorAll('.hero-lead, .lead, .hero-cta, .cta-row, .hero-jump-chips');
    const media = hero.querySelectorAll('.showcase-shell, .page-hero-media, .route-visual');

    if (eyebrow.length) tl.from(eyebrow, { y: 18, opacity: 0, duration: 0.55, stagger: 0.06 }, 0.05);
    if (headingLines.length) tl.from(headingLines, { y: 32, opacity: 0, duration: 0.72, stagger: 0.08 }, 0.12);
    if (leadAndCta.length) tl.from(leadAndCta, { y: 20, opacity: 0, duration: 0.58, stagger: 0.07 }, 0.28);
    if (media.length) tl.from(media, { y: 26, scale: 0.97, opacity: 0, duration: 0.85 }, 0.18);
  }

  // 2. Scroll-Driven 4-Stage Journey Choreography
  setupJourneyChoreography();

  // 3. Staggered Section & Card Reveals via ScrollTrigger.batch
  if (!reduceMotionCached) {
    const batchEls = gsap.utils.toArray<HTMLElement>(
      '.service-feature-card, .service-card, .amenity, .blog-card, .rcard, .feature, .route-card, .faq-item, .fact-strip > div'
    );
    if (batchEls.length) {
      gsap.set(batchEls, { opacity: 0, y: 24 });
      ScrollTrigger.batch(batchEls, {
        start: 'top 90%',
        once: true,
        onEnter: (batch) => {
          gsap.to(batch, {
            opacity: 1,
            y: 0,
            duration: 0.65,
            ease: 'power3.out',
            stagger: 0.07,
            clearProps: 'transform',
          });
        },
      });
    }

    // Subtle parallax on hero photo wrapper
    const parallaxImg = document.querySelector<HTMLElement>('.showcase-frame img');
    if (parallaxImg) {
      gsap.to(parallaxImg, {
        yPercent: 7,
        ease: 'none',
        scrollTrigger: {
          trigger: '.hero',
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    }
  }

  // 4. Tactile Pointer Interactions (Spotlight + 3D Tilt + Magnetic CTA)
  if (finePointer && !reduceMotionCached) {
    const tiltCards = document.querySelectorAll<HTMLElement>(
      '.service-card, .service-feature-card, .blog-card, .route-card, .feature, .rcard, .amenity'
    );
    tiltCards.forEach((card) => {
      card.addEventListener('pointermove', (e) => {
        const rect = card.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width;
        const py = (e.clientY - rect.top) / rect.height;
        card.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`);
        card.style.setProperty('--my', `${(py * 100).toFixed(1)}%`);
        const rx = (0.5 - py) * 5.2;
        const ry = (px - 0.5) * 6.0;
        gsap.to(card, {
          rotateX: rx,
          rotateY: ry,
          transformPerspective: 920,
          duration: 0.32,
          ease: 'power2.out',
          overwrite: 'auto',
        });
      });
      card.addEventListener('pointerleave', () => {
        gsap.to(card, {
          rotateX: 0,
          rotateY: 0,
          duration: 0.55,
          ease: 'elastic.out(1, 0.6)',
          overwrite: 'auto',
        });
      });
    });

    // Magnetic primary buttons
    document.querySelectorAll<HTMLElement>('.btn-gold, .dock-gold').forEach((btn) => {
      btn.addEventListener('pointermove', (e) => {
        const r = btn.getBoundingClientRect();
        const dx = ((e.clientX - r.left) / r.width - 0.5) * 10;
        const dy = ((e.clientY - r.top) / r.height - 0.5) * 8;
        gsap.to(btn, { x: dx, y: dy, duration: 0.25, ease: 'power2.out', overwrite: 'auto' });
      });
      btn.addEventListener('pointerleave', () => {
        gsap.to(btn, { x: 0, y: 0, duration: 0.5, ease: 'elastic.out(1, 0.5)', overwrite: 'auto' });
      });
    });
  }

  // 5. Sticky header, scroll progress bar, reading bar, scrollspy & back-to-top
  setupScrollChrome();
}

function setupJourneyChoreography(): void {
  const section = document.querySelector<HTMLElement>('#priebeh');
  if (!section) return;
  const steps = Array.from(section.querySelectorAll<HTMLElement>('.journey-step'));
  const previewNum = document.getElementById('journeyPreviewNum');
  const previewTitle = document.getElementById('journeyPreviewTitle');
  const previewDesc = document.getElementById('journeyPreviewDesc');
  const previewMeta = document.getElementById('journeyPreviewMeta');
  const railFill = section.querySelector<HTMLElement>('.journey-rail-fill');

  const activateStep = (idx: number): void => {
    steps.forEach((step, i) => {
      const active = i === idx;
      step.classList.toggle('is-active', active);
      step.setAttribute('aria-current', active ? 'step' : 'false');
    });
    const activeEl = steps[idx];
    if (!activeEl) return;
    if (previewNum) previewNum.textContent = `0${idx + 1}`;
    if (previewTitle) previewTitle.textContent = activeEl.querySelector('h3')?.textContent ?? '';
    if (previewDesc) previewDesc.textContent = activeEl.querySelector('p')?.textContent ?? '';
    if (previewMeta) previewMeta.textContent = activeEl.dataset['meta'] ?? '';
  };

  steps.forEach((step, idx) => {
    step.addEventListener('click', () => activateStep(idx));
  });

  if (steps.length > 0) activateStep(0);

  if (!reduceMotionCached && railFill) {
    ScrollTrigger.create({
      trigger: section.querySelector('.journey-steps'),
      start: 'top 65%',
      end: 'bottom 55%',
      scrub: true,
      onUpdate: (self) => {
        railFill.style.transform = `scaleY(${self.progress.toFixed(3)})`;
        const idx = Math.min(steps.length - 1, Math.floor(self.progress * steps.length));
        activateStep(idx);
      },
    });
  }
}

function setupScrollChrome(): void {
  const header = document.querySelector<HTMLElement>('.site-header');
  const progressBar = document.getElementById('scrollProgress');
  const readingBar = document.querySelector<HTMLElement>('.reading-progress');
  const articleShell = document.querySelector<HTMLElement>('.article-shell');

  let topBtn = document.querySelector<HTMLButtonElement>('.to-top');
  if (!topBtn) {
    topBtn = document.createElement('button');
    topBtn.type = 'button';
    topBtn.className = 'to-top';
    topBtn.setAttribute('aria-label', 'Späť hore');
    topBtn.innerHTML =
      '<svg viewBox="0 0 20 20" width="18" height="18" fill="none" aria-hidden="true"><path d="M10 16V4M10 4L5 9M10 4l5 5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    topBtn.addEventListener('click', () => {
      if (lenisInstance && !reduceMotionCached) {
        lenisInstance.scrollTo(0, { duration: 0.85 });
      } else {
        window.scrollTo({ top: 0, behavior: reduceMotionCached ? 'auto' : 'smooth' });
      }
    });
    document.body.appendChild(topBtn);
  }

  let ticking = false;
  const onScroll = (): void => {
    ticking = false;
    const y = window.scrollY;
    header?.classList.toggle('is-stuck', y > 24);
    topBtn?.classList.toggle('show', y > 620);

    if (progressBar) {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const pct = max > 0 ? Math.min(1, y / max) : 0;
      progressBar.style.transform = `scaleX(${pct.toFixed(4)})`;
    }

    if (readingBar && articleShell) {
      const rect = articleShell.getBoundingClientRect();
      const total = Math.max(1, rect.height - window.innerHeight * 0.55);
      const rp = Math.max(0, Math.min(1, -rect.top / total));
      readingBar.style.transform = `scaleX(${rp.toFixed(4)})`;
    }
  };
  window.addEventListener('scroll', () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(onScroll);
    }
  }, { passive: true });
  onScroll();

  // Active nav section spy
  const navLinks = Array.from(document.querySelectorAll<HTMLAnchorElement>('.nav-links a[href^="#"]'));
  if (navLinks.length && 'IntersectionObserver' in window) {
    const map = new Map<string, HTMLAnchorElement>();
    navLinks.forEach((a) => {
      const href = a.getAttribute('href');
      if (href && href.length > 1) map.set(href.slice(1), a);
    });
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          navLinks.forEach((l) => l.classList.remove('is-active'));
          const hit = map.get(entry.target.id);
          if (hit) hit.classList.add('is-active');
        });
      },
      { rootMargin: '-40% 0px -52% 0px' }
    );
    map.forEach((_, id) => {
      const sec = document.getElementById(id);
      if (sec) spy.observe(sec);
    });
  }

  // TOC spy on blog articles
  const tocLinks = Array.from(document.querySelectorAll<HTMLAnchorElement>('.toc a[href^="#"]'));
  if (tocLinks.length && 'IntersectionObserver' in window) {
    const tmap = new Map<string, HTMLAnchorElement>();
    tocLinks.forEach((a) => {
      const href = a.getAttribute('href');
      if (href && href.length > 1) tmap.set(href.slice(1), a);
    });
    const tspy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          tocLinks.forEach((l) => l.classList.remove('is-active'));
          const hit = tmap.get(entry.target.id);
          if (hit) hit.classList.add('is-active');
        });
      },
      { rootMargin: '-22% 0px -68% 0px' }
    );
    tmap.forEach((_, id) => {
      const h = document.getElementById(id);
      if (h) tspy.observe(h);
    });
  }
}
