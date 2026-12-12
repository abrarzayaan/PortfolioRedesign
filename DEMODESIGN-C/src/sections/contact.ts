import { SITE_META } from '../content/content';

export function renderContact(): string {
  return `
    <section id="contact" class="section dark-band contact-section" aria-labelledby="contact-heading">
      <div class="container">
        <div class="contact-card" data-reveal>
          <span class="section-kicker dark">05 / GET IN TOUCH</span>
          <h2 id="contact-heading" class="contact-title">
            Have a slow database, fragile pipeline, or marketplace to <em class="serif-em">architect?</em>
          </h2>
          <p class="contact-sub">
            Send a brief note on what’s slowing your system down. I respond directly—no sales layers.
          </p>

          <div class="contact-actions">
            <a href="mailto:${SITE_META.email}" class="btn btn-light">
              <span>${SITE_META.email}</span>
              <span aria-hidden="true">↗</span>
            </a>
            <button
              type="button"
              id="copy-email-btn"
              class="btn btn-dark-outline"
              data-copy="${SITE_META.email}"
            >
              Copy Email
            </button>
          </div>

          <div class="contact-links-row">
            <a href="tel:${SITE_META.phoneRaw}" class="contact-meta-link">${SITE_META.phone}</a>
            <span class="meta-sep" aria-hidden="true">·</span>
            <a href="${SITE_META.linkedin}" target="_blank" rel="noopener noreferrer" class="contact-meta-link">LinkedIn ↗</a>
            <span class="meta-sep" aria-hidden="true">·</span>
            <a href="${SITE_META.github}" target="_blank" rel="noopener noreferrer" class="contact-meta-link">GitHub ↗</a>
          </div>
        </div>

        <footer class="site-footer">
          <span>© ${new Date().getFullYear()} ${SITE_META.name} · ${SITE_META.location}</span>
          <a href="#top" class="footer-top" data-scroll-to="#top">Back to top ↑</a>
        </footer>
      </div>
    </section>
  `;
}

export function initContactInteractions(): void {
  const copyBtn = document.getElementById('copy-email-btn');
  const toast = document.getElementById('toast');
  let timer: number | undefined;

  const showToast = (msg: string) => {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('is-visible');
    window.clearTimeout(timer);
    timer = window.setTimeout(() => toast.classList.remove('is-visible'), 2200);
  };

  copyBtn?.addEventListener('click', async () => {
    const email = copyBtn.getAttribute('data-copy') || SITE_META.email;
    try {
      await navigator.clipboard.writeText(email);
      copyBtn.textContent = 'Copied ✓';
      showToast(`Copied ${email}`);
      window.setTimeout(() => {
        copyBtn.textContent = 'Copy Email';
      }, 1800);
    } catch {
      showToast(email);
    }
  });
}
