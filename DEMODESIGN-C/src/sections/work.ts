import gsap from 'gsap';
import { PROJECTS, ProjectCase } from '../content/content';

function renderProjectCard(p: ProjectCase): string {
  const isLive = Boolean(p.liveDemo);

  const statusBadge = isLive
    ? `
      <span class="status-pill is-live">
        <span class="live-dot green" aria-hidden="true"></span>
        <span>${p.statusLabel}</span>
      </span>
    `
    : `
      <span class="status-pill is-private">
        <span class="live-dot red" aria-hidden="true"></span>
        <span>${p.statusLabel}</span>
      </span>
    `;

  const metricsHtml = p.metrics
    .map(
      (m) => `
      <div class="proj-metric">
        <strong class="proj-metric-val">${m.val}</strong>
        <span class="proj-metric-label">${m.label}</span>
      </div>
    `
    )
    .join('');

  const flowHtml = p.flow
    .map(
      (step, i) => `
      <span class="flow-chip">${step}</span>
      ${i < p.flow.length - 1 ? '<span class="flow-arrow" aria-hidden="true">→</span>' : ''}
    `
    )
    .join('');

  const bulletsHtml = p.bullets
    .map(
      (b) => `
      <li class="proj-bullet">
        <span class="bullet-mark" aria-hidden="true">—</span>
        <span>${b}</span>
      </li>
    `
    )
    .join('');

  const stackHtml = p.stack.map((t) => `<span class="stack-pill">${t}</span>`).join('');

  const actionHtml = p.liveDemo
    ? `
      <a
        href="${p.liveDemo}"
        target="_blank"
        rel="noopener noreferrer"
        class="btn btn-primary btn-sm"
      >
        <span>Launch Live Demo</span>
        <span aria-hidden="true">↗</span>
      </a>
    `
    : p.links?.length
    ? `
      <div class="proj-links">
        ${p.links
          .map(
            (l) => `
          <a href="${l.url}" target="_blank" rel="noopener noreferrer" class="ext-chip">
            <span>${l.label}</span><span aria-hidden="true">↗</span>
          </a>
        `
          )
          .join('')}
      </div>
    `
    : `<span class="nda-note">Production Verified · NDA</span>`;

  return `
    <article class="proj-card" data-spotlight data-reveal>
      <div class="proj-top">
        <div class="proj-meta">
          <span class="mono-num">${p.num}</span>
          <span class="meta-sep" aria-hidden="true">/</span>
          <span class="mono-tag">${p.tag}</span>
          <span class="meta-sep hide-xs" aria-hidden="true">·</span>
          <span class="mono-period hide-xs">${p.period}</span>
        </div>
        ${statusBadge}
      </div>

      <div class="proj-body-grid">
        <div class="proj-left">
          <h3 class="proj-title">${p.title}</h3>
          <p class="proj-context">${p.context}</p>

          <div class="proj-metrics-row">
            ${metricsHtml}
          </div>

          <div class="proj-flow" aria-label="Architecture flow">
            ${flowHtml}
          </div>
        </div>

        <div class="proj-right">
          <ul class="proj-bullets">
            ${bulletsHtml}
          </ul>
        </div>
      </div>

      <div class="proj-footer">
        <div class="proj-stack">${stackHtml}</div>
        <div class="proj-action">${actionHtml}</div>
      </div>
    </article>
  `;
}

export function renderWork(): string {
  return `
    <section id="work" class="section border-top" aria-labelledby="work-heading">
      <div class="container">
        <div class="section-head" data-reveal>
          <span class="section-kicker">01 / SELECTED WORK</span>
          <h2 id="work-heading" class="section-title">
            Production systems with <em class="serif-em">measured</em> impact.
          </h2>
        </div>

        <div class="proj-list">
          ${PROJECTS.map(renderProjectCard).join('')}
        </div>
      </div>
    </section>
  `;
}

export function initWorkMotion(reducedMotion: boolean): void {
  if (reducedMotion) return;

  document.querySelectorAll<HTMLElement>('.proj-card').forEach((card) => {
    gsap.from(card, {
      y: 26,
      opacity: 0,
      duration: 0.65,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: card,
        start: 'top 88%',
        once: true,
      },
    });
  });
}
