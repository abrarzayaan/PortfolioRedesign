import gsap from 'gsap';
import { AUDIENCE_TABS } from '../content/content';

export function renderServices(): string {
  const tabsHtml = AUDIENCE_TABS.map(
    (t, i) => `
    <button
      type="button"
      class="aud-tab ${i === 0 ? 'is-active' : ''}"
      role="tab"
      aria-selected="${i === 0 ? 'true' : 'false'}"
      data-aud-tab="${t.id}"
    >
      <span class="aud-tab-num">0${i + 1}</span>
      <span>${t.label}</span>
    </button>
  `
  ).join('');

  const first = AUDIENCE_TABS[0];

  return `
    <section id="who" class="section dark-band" aria-labelledby="who-heading">
      <div class="container">
        <div class="section-head" data-reveal>
          <span class="section-kicker dark">02 / WHO I HELP</span>
          <h2 id="who-heading" class="section-title dark">
            Built for teams where <em class="serif-em">downtime &amp; bad data</em> cost money.
          </h2>
        </div>

        <div class="aud-shell" data-reveal>
          <div class="aud-tabs" role="tablist" aria-label="Target business bottlenecks">
            ${tabsHtml}
          </div>

          <div class="aud-panel" id="aud-panel" role="tabpanel">
            <div class="aud-panel-left">
              <span class="aud-who" id="aud-who">${first.who}</span>
              <div class="aud-block">
                <span class="aud-label">THE BOTTLENECK</span>
                <p id="aud-bottleneck">${first.bottleneck}</p>
              </div>
              <div class="aud-block">
                <span class="aud-label">HOW I SOLVE IT</span>
                <p id="aud-solution">${first.solution}</p>
              </div>
            </div>

            <div class="aud-panel-right">
              <span class="aud-label">VERIFIED PROOF</span>
              <strong class="aud-proof-metric" id="aud-metric">${first.proofMetric}</strong>
              <p class="aud-proof-context" id="aud-context">${first.proofContext}</p>
            </div>
          </div>

          <div class="aud-boundary">
            <span>Not a fit for:</span> pure frontend-only visual sites or “ship fast, ignore data integrity” shortcuts.
          </div>
        </div>
      </div>
    </section>
  `;
}

export function initServicesInteractions(reducedMotion: boolean): void {
  const tabs = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-aud-tab]'));
  const panel = document.getElementById('aud-panel');
  const whoEl = document.getElementById('aud-who');
  const bottleEl = document.getElementById('aud-bottleneck');
  const solEl = document.getElementById('aud-solution');
  const metricEl = document.getElementById('aud-metric');
  const ctxEl = document.getElementById('aud-context');

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const id = tab.dataset.audTab;
      const item = AUDIENCE_TABS.find((t) => t.id === id);
      if (!item || tab.classList.contains('is-active')) return;

      tabs.forEach((b) => {
        const active = b === tab;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });

      const updateDom = () => {
        if (whoEl) whoEl.textContent = item.who;
        if (bottleEl) bottleEl.textContent = item.bottleneck;
        if (solEl) solEl.textContent = item.solution;
        if (metricEl) metricEl.textContent = item.proofMetric;
        if (ctxEl) ctxEl.textContent = item.proofContext;
      };

      if (reducedMotion || !panel) {
        updateDom();
      } else {
        gsap.to(panel, {
          opacity: 0,
          y: 8,
          duration: 0.16,
          ease: 'power2.in',
          onComplete: () => {
            updateDom();
            gsap.fromTo(panel, { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.28, ease: 'power2.out' });
          },
        });
      }
    });
  });
}
