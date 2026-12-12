import gsap from 'gsap';
import { PROCESS_STEPS } from '../content/content';

export function renderProcess(): string {
  const stepsHtml = PROCESS_STEPS.map(
    (s, i) => `
    <button
      type="button"
      class="proc-step-btn ${i === 0 ? 'is-active' : ''}"
      data-proc-idx="${i}"
      aria-pressed="${i === 0 ? 'true' : 'false'}"
    >
      <span class="proc-num">${s.step}</span>
      <span class="proc-name">${s.name}</span>
    </button>
  `
  ).join('');

  const first = PROCESS_STEPS[0];

  return `
    <section id="approach" class="section border-top" aria-labelledby="approach-heading">
      <div class="container">
        <div class="section-head" data-reveal>
          <span class="section-kicker">03 / HOW I DESIGN SOLUTIONS</span>
          <h2 id="approach-heading" class="section-title">
            Six disciplined steps from bottleneck to <em class="serif-em">proof.</em>
          </h2>
        </div>

        <div class="proc-shell" data-reveal>
          <div class="proc-rail" role="tablist" aria-label="Engineering process phases">
            ${stepsHtml}
          </div>

          <div class="proc-detail" id="proc-detail">
            <div class="proc-detail-main">
              <span class="proc-detail-step" id="proc-detail-step">PHASE ${first.step} · ${first.name.toUpperCase()}</span>
              <p class="proc-detail-action" id="proc-detail-action">${first.action}</p>
            </div>
            <div class="proc-detail-deliv">
              <span class="proc-deliv-label">YOU RECEIVE</span>
              <strong id="proc-detail-deliv">${first.deliverable}</strong>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}

export function initProcessInteractions(reducedMotion: boolean): void {
  const btns = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-proc-idx]'));
  const detail = document.getElementById('proc-detail');
  const stepEl = document.getElementById('proc-detail-step');
  const actionEl = document.getElementById('proc-detail-action');
  const delivEl = document.getElementById('proc-detail-deliv');

  const activate = (idx: number) => {
    const item = PROCESS_STEPS[idx];
    if (!item) return;

    btns.forEach((b, i) => {
      const active = i === idx;
      b.classList.toggle('is-active', active);
      b.setAttribute('aria-pressed', String(active));
    });

    const update = () => {
      if (stepEl) stepEl.textContent = `PHASE ${item.step} · ${item.name.toUpperCase()}`;
      if (actionEl) actionEl.textContent = item.action;
      if (delivEl) delivEl.textContent = item.deliverable;
    };

    if (reducedMotion || !detail) {
      update();
    } else {
      gsap.fromTo(detail, { opacity: 0.4, y: 6 }, { opacity: 1, y: 0, duration: 0.28, ease: 'power2.out' });
      update();
    }
  };

  btns.forEach((btn) => {
    btn.addEventListener('click', () => {
      activate(Number(btn.dataset.procIdx || 0));
    });
  });
}
