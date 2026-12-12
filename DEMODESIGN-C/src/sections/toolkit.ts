import { STACK_SKILLS, StackSkill } from '../content/content';

const LAYERS: { id: 'ALL' | StackSkill['layer']; label: string }[] = [
  { id: 'ALL', label: 'All' },
  { id: 'DATA', label: 'Data & DB' },
  { id: 'BACKEND', label: 'Backend' },
  { id: 'ASYNC', label: 'Async & ETL' },
  { id: 'BI', label: 'BI' },
  { id: 'DEVOPS', label: 'DevOps' },
];

export function renderToolkit(): string {
  const tabsHtml = LAYERS.map(
    (l, i) => `
    <button
      type="button"
      class="stack-filter-btn ${i === 0 ? 'is-active' : ''}"
      data-layer-filter="${l.id}"
      aria-pressed="${i === 0 ? 'true' : 'false'}"
    >
      ${l.label}
    </button>
  `
  ).join('');

  const pillsHtml = STACK_SKILLS.map(
    (s, i) => `
    <button
      type="button"
      class="skill-chip ${s.proven ? 'is-proven' : 'is-working'} ${i === 0 ? 'is-selected' : ''}"
      data-skill-idx="${i}"
      data-skill-layer="${s.layer}"
    >
      <span>${s.name}</span>
      ${!s.proven ? '<span class="skill-sub">Working</span>' : ''}
    </button>
  `
  ).join('');

  const first = STACK_SKILLS[0];

  return `
    <section id="stack" class="section compact-top" aria-labelledby="stack-heading">
      <div class="container">
        <div class="stack-panel" data-reveal>
          <div class="stack-panel-head">
            <div>
              <h3 id="stack-heading" class="stack-panel-title">Core Stack &amp; Production Proof</h3>
              <p class="stack-panel-sub">Click or hover any tool to inspect where it ran in production.</p>
            </div>
            <div class="stack-filters" role="toolbar" aria-label="Filter stack">
              ${tabsHtml}
            </div>
          </div>

          <div class="skill-chips-wrap" id="skill-chips-wrap">
            ${pillsHtml}
          </div>

          <div class="proof-inspector" aria-live="polite">
            <span class="proof-badge" id="proof-badge">${first.proven ? 'PRODUCTION-PROVEN' : 'WORKING KNOWLEDGE'}</span>
            <strong class="proof-tool" id="proof-tool">${first.name}</strong>
            <span class="proof-sep" aria-hidden="true">—</span>
            <span class="proof-text" id="proof-text">${first.proof}</span>
          </div>
        </div>
      </div>
    </section>
  `;
}

export function initToolkitInteractions(): void {
  const filters = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-layer-filter]'));
  const chips = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-skill-idx]'));
  const badgeEl = document.getElementById('proof-badge');
  const toolEl = document.getElementById('proof-tool');
  const textEl = document.getElementById('proof-text');

  const inspectSkill = (idx: number) => {
    const s = STACK_SKILLS[idx];
    if (!s) return;
    chips.forEach((c) => c.classList.toggle('is-selected', Number(c.dataset.skillIdx) === idx));
    if (badgeEl) {
      badgeEl.textContent = s.proven ? 'PRODUCTION-PROVEN' : 'WORKING KNOWLEDGE';
      badgeEl.classList.toggle('is-working-badge', !s.proven);
    }
    if (toolEl) toolEl.textContent = s.name;
    if (textEl) textEl.textContent = s.proof;
  };

  chips.forEach((chip) => {
    const idx = Number(chip.dataset.skillIdx || 0);
    chip.addEventListener('click', () => inspectSkill(idx));
    chip.addEventListener('mouseenter', () => inspectSkill(idx));
  });

  filters.forEach((btn) => {
    btn.addEventListener('click', () => {
      const layer = btn.dataset.layerFilter || 'ALL';
      filters.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });

      let firstVisibleIdx = -1;
      chips.forEach((chip) => {
        const match = layer === 'ALL' || chip.dataset.skillLayer === layer;
        chip.hidden = !match;
        if (match && firstVisibleIdx === -1) {
          firstVisibleIdx = Number(chip.dataset.skillIdx || 0);
        }
      });

      if (firstVisibleIdx >= 0) inspectSkill(firstVisibleIdx);
    });
  });
}
