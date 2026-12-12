import './styles/tokens.css';
import './styles/base.css';
import './styles/sections.css';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

import { initHeaderInteractions, renderHeader } from './sections/nav';
import { initHeroMotion, renderHero } from './sections/hero';
import { initWorkMotion, renderWork } from './sections/work';
import { initServicesInteractions, renderServices } from './sections/services';
import { initProcessInteractions, renderProcess } from './sections/process';
import { initToolkitInteractions, renderToolkit } from './sections/toolkit';
import { renderExperience } from './sections/experience';
import { initContactInteractions, renderContact } from './sections/contact';

gsap.registerPlugin(ScrollTrigger);

function initSpotlightHover(): void {
  if (!window.matchMedia('(hover: hover)').matches) return;

  document.querySelectorAll<HTMLElement>('[data-spotlight]').forEach((card) => {
    card.addEventListener('pointermove', (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
      card.style.setProperty('--my', `${e.clientY - rect.top}px`);
    });
  });
}

function initScrollReveals(reducedMotion: boolean): void {
  if (reducedMotion) return;

  document.querySelectorAll<HTMLElement>('[data-reveal]').forEach((el) => {
    if (el.classList.contains('proj-card')) return; // handled by work.ts
    gsap.from(el, {
      y: 22,
      opacity: 0,
      duration: 0.6,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: el,
        start: 'top 90%',
        once: true,
      },
    });
  });

  // Top scroll progress bar
  const bar = document.getElementById('progress-fill');
  if (bar) {
    gsap.to(bar, {
      scaleX: 1,
      ease: 'none',
      scrollTrigger: {
        trigger: document.body,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.15,
      },
    });
  }
}

function bootstrap(): void {
  const app = document.getElementById('app');
  if (!app) return;

  app.innerHTML = `
    ${renderHeader()}
    <main id="main-content">
      ${renderHero()}
      ${renderWork()}
      ${renderServices()}
      ${renderProcess()}
      ${renderToolkit()}
      ${renderExperience()}
      ${renderContact()}
    </main>
  `;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Lenis smooth scroll synced to GSAP ticker
  let lenis: Lenis | null = null;
  if (!reducedMotion) {
    lenis = new Lenis({
      duration: 1.05,
      smoothWheel: true,
    });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((time) => {
      lenis?.raf(time * 1000);
    });
    gsap.ticker.lagSmoothing(0);
  }

  const scrollToTarget = (selector: string) => {
    if (lenis) {
      lenis.scrollTo(selector, { offset: -64 });
    } else {
      document.querySelector(selector)?.scrollIntoView({ behavior: 'auto' });
    }
  };

  initHeaderInteractions(scrollToTarget);
  initHeroMotion(reducedMotion);
  initWorkMotion(reducedMotion);
  initServicesInteractions(reducedMotion);
  initProcessInteractions(reducedMotion);
  initToolkitInteractions();
  initContactInteractions();
  initSpotlightHover();
  initScrollReveals(reducedMotion);
}

bootstrap();
