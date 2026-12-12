import gsap from 'gsap';
import { HERO_DATA } from '../content/content';

export function renderHero(): string {
  const metricsHtml = HERO_DATA.metrics
    .map(
      (m, i) => `
      <div class="hero-metric" data-spotlight>
        <div
          class="hero-metric-val"
          data-count-to="${m.value}"
          data-decimals="${m.decimals}"
          data-suffix="${m.suffix}"
          data-metric-idx="${i}"
        >
          ${m.value}${m.suffix}
        </div>
        <div class="hero-metric-label">${m.label}</div>
        <div class="hero-metric-sub">${m.sub}</div>
      </div>
    `
    )
    .join('');

  return `
    <section id="top" class="section hero-section" aria-labelledby="hero-heading">
      <div class="container">
        <div class="hero-eyebrow hero-stagger">
          <span class="live-dot green" aria-hidden="true"></span>
          <span>${HERO_DATA.eyebrow}</span>
        </div>

        <h1 id="hero-heading" class="hero-title">
          <span class="line-mask"><span class="line-inner">${HERO_DATA.headlineLine1}</span></span>
          <span class="line-mask"><span class="line-inner">${HERO_DATA.headlineLine2}<em class="serif-em">${HERO_DATA.headlineAccent}</em></span></span>
        </h1>

        <p class="hero-lead hero-stagger">${HERO_DATA.lead}</p>

        <div class="hero-actions hero-stagger">
          <a href="#work" class="btn btn-primary" data-scroll-to="#work">
            <span>View Selected Work</span>
            <span aria-hidden="true">↓</span>
          </a>
          <a
            href="https://onemed-frontend.onrender.com/"
            target="_blank"
            rel="noopener noreferrer"
            class="btn btn-live"
          >
            <span class="live-dot green" aria-hidden="true"></span>
            <span>OneMed Live Demo ↗</span>
          </a>
        </div>

        <div class="hero-metrics-grid" aria-label="Verified production outcomes">
          ${metricsHtml}
        </div>
      </div>
    </section>
  `;
}

export function initHeroMotion(reducedMotion: boolean): void {
  if (reducedMotion) return;

  const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

  tl.from('.line-inner', {
    yPercent: 105,
    duration: 0.75,
    stagger: 0.1,
  })
    .from(
      '.hero-stagger',
      {
        y: 18,
        opacity: 0,
        duration: 0.55,
        stagger: 0.08,
      },
      '-=0.45'
    )
    .from(
      '.hero-metric',
      {
        y: 20,
        opacity: 0,
        duration: 0.5,
        stagger: 0.06,
      },
      '-=0.35'
    );

  // Subtle metric count-up
  document.querySelectorAll<HTMLElement>('[data-count-to]').forEach((el) => {
    const target = Number(el.dataset.countTo || 0);
    const decimals = Number(el.dataset.decimals || 0);
    const suffix = el.dataset.suffix || '';
    if (target === 0) return;

    const obj = { val: 0 };
    gsap.to(obj, {
      val: target,
      duration: 1.15,
      delay: 0.25,
      ease: 'power2.out',
      onUpdate: () => {
        el.textContent = `${obj.val.toFixed(decimals)}${suffix}`;
      },
    });
  });
}
