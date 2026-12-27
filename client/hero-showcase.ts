import gsap from 'gsap';
import {
  PHOTO_CAPTIONS,
  PHOTO_FILES,
  PHOTO_HOTSPOTS,
  resolveSitePath,
  type PhotoKey,
} from './data';
import { isReducedMotion, pauseSmoothScroll } from './motion-engine';
import { getLang } from './utils';

const ORDER: readonly PhotoKey[] = ['hero', 'interior', 'occasions'];

export function initHeroShowcase(): void {
  const mainImg = document.getElementById('showcaseMainImg') as HTMLImageElement | null;
  const hotspotLayer = document.getElementById('hotspotLayer');
  const cardEl = document.getElementById('hotspotCard');
  const captionText = document.getElementById('showcaseCaptionText');
  const counterEl = document.getElementById('showcaseCounter');
  const thumbs = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-showcase-thumb]'));

  let activePhoto: PhotoKey = 'hero';
  let activeHotspotIndex = 0;

  const renderHotspotCard = (): void => {
    if (!cardEl) return;
    const spots = PHOTO_HOTSPOTS[activePhoto];
    const spot = spots[activeHotspotIndex] ?? spots[0];
    if (!spot) return;
    const lang = getLang();
    const tag = cardEl.querySelector('.hs-tag');
    const title = cardEl.querySelector('.hs-title');
    const desc = cardEl.querySelector('.hs-desc');
    if (tag) tag.textContent = lang === 'sk' ? spot.tagSk : spot.tagEn;
    if (title) title.textContent = lang === 'sk' ? spot.titleSk : spot.titleEn;
    if (desc) desc.textContent = lang === 'sk' ? spot.descSk : spot.descEn;
    if (!isReducedMotion()) {
      gsap.fromTo(cardEl, { y: 8, opacity: 0.4 }, { y: 0, opacity: 1, duration: 0.3, ease: 'power2.out' });
    }
  };

  const renderHotspots = (): void => {
    if (!hotspotLayer) return;
    const spots = PHOTO_HOTSPOTS[activePhoto];
    const lang = getLang();
    hotspotLayer.innerHTML = spots
      .map((s, idx) => {
        const isActive = idx === activeHotspotIndex;
        const label = lang === 'sk' ? s.titleSk : s.titleEn;
        return `<button type="button" class="hotspot-pin${isActive ? ' is-active' : ''}" data-pin-idx="${idx}" style="left:${s.x}%;top:${s.y}%" aria-label="${label}" aria-pressed="${isActive}"><span class="pin-core">0${idx + 1}</span></button>`;
      })
      .join('');

    hotspotLayer.querySelectorAll<HTMLButtonElement>('.hotspot-pin').forEach((pin) => {
      pin.addEventListener('click', (e) => {
        e.stopPropagation();
        activeHotspotIndex = Number(pin.dataset['pinIdx'] ?? '0');
        hotspotLayer.querySelectorAll<HTMLButtonElement>('.hotspot-pin').forEach((p, i) => {
          const on = i === activeHotspotIndex;
          p.classList.toggle('is-active', on);
          p.setAttribute('aria-pressed', String(on));
        });
        renderHotspotCard();
      });
    });
    renderHotspotCard();
  };

  const selectPhoto = (key: PhotoKey, animate = true): void => {
    activePhoto = key;
    activeHotspotIndex = 0;
    const idx = ORDER.indexOf(key);
    const lang = getLang();
    const src = resolveSitePath(PHOTO_FILES[key]);
    const cap = lang === 'sk' ? PHOTO_CAPTIONS[key].sk : PHOTO_CAPTIONS[key].en;

    thumbs.forEach((btn) => {
      const on = btn.dataset['showcaseThumb'] === key;
      btn.classList.toggle('is-active', on);
      btn.setAttribute('aria-pressed', String(on));
    });

    if (mainImg) {
      if (animate && !isReducedMotion()) {
        gsap.to(mainImg, {
          opacity: 0.25,
          scale: 1.03,
          duration: 0.2,
          onComplete: () => {
            mainImg.src = src;
            mainImg.alt = cap;
            gsap.to(mainImg, { opacity: 1, scale: 1, duration: 0.45, ease: 'power3.out' });
          },
        });
      } else {
        mainImg.src = src;
        mainImg.alt = cap;
      }
    }

    if (captionText) captionText.textContent = cap;
    if (counterEl) counterEl.textContent = `0${idx + 1} / 0${ORDER.length}`;
    renderHotspots();
  };

  if (mainImg && hotspotLayer) {
    thumbs.forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.dataset['showcaseThumb'] as PhotoKey | undefined;
        if (key && PHOTO_FILES[key]) selectPhoto(key, true);
      });
    });
    selectPhoto('hero', false);
    new MutationObserver(() => {
      const lang = getLang();
      if (captionText) {
        captionText.textContent = lang === 'sk' ? PHOTO_CAPTIONS[activePhoto].sk : PHOTO_CAPTIONS[activePhoto].en;
      }
      renderHotspots();
    }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  }

  // Lightbox Modal with Next / Prev & Keyboard controls
  const dialog = document.getElementById('lightboxDialog') as HTMLDialogElement | null;
  const lbImg = document.getElementById('lightboxImg') as HTMLImageElement | null;
  const lbCap = document.getElementById('lightboxCaption');
  const lbCounter = document.getElementById('lightboxCounter');
  let lbIndex = 0;

  const renderLightbox = (): void => {
    const key = ORDER[lbIndex] ?? 'hero';
    const lang = getLang();
    if (lbImg) {
      lbImg.src = resolveSitePath(PHOTO_FILES[key]);
      lbImg.alt = lang === 'sk' ? PHOTO_CAPTIONS[key].sk : PHOTO_CAPTIONS[key].en;
    }
    if (lbCap) lbCap.textContent = lang === 'sk' ? PHOTO_CAPTIONS[key].sk : PHOTO_CAPTIONS[key].en;
    if (lbCounter) lbCounter.textContent = `${lbIndex + 1} / ${ORDER.length}`;
  };

  const openLightbox = (key?: PhotoKey): void => {
    if (!dialog) return;
    lbIndex = Math.max(0, ORDER.indexOf(key ?? activePhoto));
    renderLightbox();
    pauseSmoothScroll(true);
    if (typeof dialog.showModal === 'function') dialog.showModal();
  };

  const closeLightbox = (): void => {
    dialog?.close();
    pauseSmoothScroll(false);
  };

  document.querySelectorAll<HTMLElement>('.js-lightbox-trigger').forEach((el) => {
    el.addEventListener('click', () => {
      const key = el.dataset['photo'] as PhotoKey | undefined;
      openLightbox(key ?? activePhoto);
    });
    el.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        const key = el.dataset['photo'] as PhotoKey | undefined;
        openLightbox(key ?? activePhoto);
      }
    });
  });

  document.getElementById('showcaseZoomBtn')?.addEventListener('click', () => openLightbox(activePhoto));
  document.getElementById('lightboxCloseBtn')?.addEventListener('click', closeLightbox);
  document.getElementById('lightboxPrevBtn')?.addEventListener('click', () => {
    lbIndex = (lbIndex - 1 + ORDER.length) % ORDER.length;
    renderLightbox();
  });
  document.getElementById('lightboxNextBtn')?.addEventListener('click', () => {
    lbIndex = (lbIndex + 1) % ORDER.length;
    renderLightbox();
  });
  dialog?.addEventListener('click', (e) => {
    if (e.target === dialog) closeLightbox();
  });
  dialog?.addEventListener('close', () => pauseSmoothScroll(false));
  dialog?.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') {
      lbIndex = (lbIndex + 1) % ORDER.length;
      renderLightbox();
    } else if (e.key === 'ArrowLeft') {
      lbIndex = (lbIndex - 1 + ORDER.length) % ORDER.length;
      renderLightbox();
    }
  });
}
