import { EXPERIENCE_ITEMS } from '../content/content';

export function renderExperience(): string {
  const rowsHtml = EXPERIENCE_ITEMS.map(
    (item) => `
    <article class="exp-item" data-reveal>
      <div class="exp-period">${item.period}</div>
      <div class="exp-content">
        <div class="exp-top">
          <h3 class="exp-role">${item.role}</h3>
          <span class="exp-org">${item.org}</span>
        </div>
        <p class="exp-impact">${item.impact}</p>
      </div>
    </article>
  `
  ).join('');

  return `
    <section id="experience" class="section border-top" aria-labelledby="exp-heading">
      <div class="container">
        <div class="section-head" data-reveal>
          <span class="section-kicker">04 / EXPERIENCE &amp; EDUCATION</span>
          <h2 id="exp-heading" class="section-title">
            Track record in <em class="serif-em">production.</em>
          </h2>
        </div>

        <div class="exp-list">
          ${rowsHtml}
        </div>
      </div>
    </section>
  `;
}
