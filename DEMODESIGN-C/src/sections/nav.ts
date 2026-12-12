import { SITE_META } from '../content/content';

export function renderHeader(): string {
  return `
    <header class="site-header" id="site-header">
      <div class="container header-inner">
        <a href="#top" class="brand-link" data-scroll-to="#top">
          <span class="brand-mark">AZ</span>
          <span class="brand-name">${SITE_META.shortName}</span>
        </a>

        <nav class="nav-links" aria-label="Primary navigation">
          <a href="#work" class="nav-item" data-scroll-to="#work">Work</a>
          <a href="#who" class="nav-item" data-scroll-to="#who">Who I Help</a>
          <a href="#approach" class="nav-item" data-scroll-to="#approach">Approach</a>
          <a href="#experience" class="nav-item" data-scroll-to="#experience">Experience</a>
        </nav>

        <div class="header-actions">
          <button
            type="button"
            id="theme-toggle"
            class="icon-btn"
            aria-label="Toggle light or dark theme"
          >
            <span id="theme-label">Dark</span>
          </button>
          <a href="#contact" class="btn btn-primary btn-sm hide-xs" data-scroll-to="#contact">
            Let’s Talk
          </a>
          <button
            type="button"
            id="mobile-menu-toggle"
            class="icon-btn mobile-only"
            aria-expanded="false"
            aria-controls="mobile-drawer"
          >
            Menu
          </button>
        </div>
      </div>

      <div id="mobile-drawer" class="mobile-drawer" hidden>
        <nav class="mobile-nav-list" aria-label="Mobile navigation">
          <a href="#work" class="mobile-nav-link" data-scroll-to="#work">Selected Work</a>
          <a href="#who" class="mobile-nav-link" data-scroll-to="#who">Who I Help</a>
          <a href="#approach" class="mobile-nav-link" data-scroll-to="#approach">How I Design &amp; Stack</a>
          <a href="#experience" class="mobile-nav-link" data-scroll-to="#experience">Experience</a>
          <a href="#contact" class="mobile-nav-link" data-scroll-to="#contact">Contact</a>
        </nav>
      </div>
    </header>
  `;
}

export function initHeaderInteractions(scrollToTarget: (selector: string) => void): void {
  const root = document.documentElement;
  const themeBtn = document.getElementById('theme-toggle');
  const themeLabel = document.getElementById('theme-label');

  const saved = localStorage.getItem('az-c-theme');
  if (saved === 'dark') {
    root.setAttribute('data-theme', 'dark');
    if (themeLabel) themeLabel.textContent = 'Light';
  }

  themeBtn?.addEventListener('click', () => {
    const isDark = root.getAttribute('data-theme') === 'dark';
    const next = isDark ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    localStorage.setItem('az-c-theme', next);
    if (themeLabel) themeLabel.textContent = next === 'dark' ? 'Light' : 'Dark';
  });

  // Mobile menu
  const menuBtn = document.getElementById('mobile-menu-toggle');
  const drawer = document.getElementById('mobile-drawer');
  const closeDrawer = () => {
    if (!drawer || !menuBtn) return;
    drawer.hidden = true;
    menuBtn.setAttribute('aria-expanded', 'false');
    menuBtn.textContent = 'Menu';
  };

  menuBtn?.addEventListener('click', () => {
    if (!drawer) return;
    const isOpen = !drawer.hidden;
    drawer.hidden = isOpen;
    menuBtn.setAttribute('aria-expanded', String(!isOpen));
    menuBtn.textContent = isOpen ? 'Menu' : 'Close';
  });

  // Smooth anchor scrolling via Lenis
  document.querySelectorAll<HTMLAnchorElement>('[data-scroll-to]').forEach((link) => {
    link.addEventListener('click', (e) => {
      const target = link.getAttribute('data-scroll-to');
      if (!target) return;
      e.preventDefault();
      closeDrawer();
      scrollToTarget(target);
    });
  });

  // Active nav indicator
  const navLinks = Array.from(document.querySelectorAll<HTMLAnchorElement>('.nav-links .nav-item'));
  const ids = navLinks.map((a) => a.getAttribute('href')?.slice(1)).filter(Boolean) as string[];
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          navLinks.forEach((l) => l.classList.toggle('is-active', l.getAttribute('href') === `#${entry.target.id}`));
        }
      });
    },
    { rootMargin: '-28% 0px -60% 0px', threshold: 0 }
  );
  ids.forEach((id) => {
    const el = document.getElementById(id);
    if (el) observer.observe(el);
  });
}
