if (!Object.hasOwn(HTMLElement.prototype, 'popover')) {
  import('https://unpkg.com/@oddbird/popover-polyfill@latest/dist/popover.min.js');
}

const COLOR_SCHEME_KEY = 'color-scheme';
const mqDark = window.matchMedia('(prefers-color-scheme: dark)');

function getSystemScheme() {
  return mqDark.matches ? 'dark' : 'light';
}

function getEffectiveScheme() {
  const meta = document.querySelector('meta[name="color-scheme"]');
  const content = meta?.getAttribute('content');
  if (content === 'light' || content === 'dark') return content;
  return getSystemScheme();
}

function syncColorSchemeMeta(storedValue) {
  const meta = document.querySelector('meta[name="color-scheme"]');
  if (!meta) return;
  meta.setAttribute('content', storedValue === 'light' || storedValue === 'dark' ? storedValue : 'light dark');
}

function initDarkModeToggle() {
  const toggleBtn = document.querySelector('[data-theme-toggle]');
  if (!toggleBtn) return;

  toggleBtn.addEventListener('click', () => {
    const currentRendered = getEffectiveScheme();
    const target = currentRendered === 'dark' ? 'light' : 'dark';
    const systemScheme = getSystemScheme();

    try {
      if (target === systemScheme) {
        localStorage.removeItem(COLOR_SCHEME_KEY);
        syncColorSchemeMeta(null);
      } else {
        localStorage.setItem(COLOR_SCHEME_KEY, target);
        syncColorSchemeMeta(target);
      }
    } catch {
      syncColorSchemeMeta(target === systemScheme ? null : target);
    }
  });

  window.addEventListener('storage', (event) => {
    if (event.key !== COLOR_SCHEME_KEY) return;
    syncColorSchemeMeta(event.newValue);
  });

  mqDark.addEventListener('change', () => {
    try {
      const stored = localStorage.getItem(COLOR_SCHEME_KEY);
      if (stored !== 'light' && stored !== 'dark') {
        syncColorSchemeMeta(null);
      }
    } catch {
      syncColorSchemeMeta(null);
    }
  });
}

function initResponsiveNavbar() {
  const header = document.querySelector('.site-header');
  const inner = header?.querySelector('.header-inner');
  const menu = document.getElementById('site-menu');
  if (!header || !inner || !menu) return;

  let lastWideWidth = 0;

  const measure = () => {
    const wasOpen = menu.matches(':popover-open') || menu.classList.contains(':popover-open');
    const isCurrentlyWide = header.classList.contains('is-wide');
    const currentWidth = header.getBoundingClientRect().width;

    if (!isCurrentlyWide && currentWidth <= lastWideWidth && lastWideWidth > 0) {
      return;
    }

    header.classList.add('is-measuring');
    header.classList.add('is-wide');
    menu.removeAttribute('popover');

    const fitsInline = inner.scrollWidth <= inner.clientWidth + 1;
    if (fitsInline) {
      lastWideWidth = currentWidth;
      menu.removeAttribute('popover');
    } else {
      header.classList.remove('is-wide');
      menu.setAttribute('popover', 'auto');
      if (wasOpen && typeof menu.showPopover === 'function') {
        try {
          menu.showPopover();
        } catch {
          // Ignorar si no es elegible en ese ciclo
        }
      }
    }

    requestAnimationFrame(() => {
      header.classList.remove('is-measuring');
    });
  };

  const ro = new ResizeObserver(() => measure());
  ro.observe(header);
  ro.observe(menu);
  if (document.fonts?.ready) {
    document.fonts.ready.then(measure).catch(() => {});
  }
  measure();
}

function initWaitlistForm() {
  const form = document.getElementById('waitlist-form');
  const emailInput = document.getElementById('waitlist-email');
  const statusEl = document.getElementById('waitlist-status');
  if (!form || !emailInput || !statusEl) return;

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    const email = emailInput.value.trim();
    const subject = encodeURIComponent('Lista de espera Domux Cloud & Web (Fase 2)');
    const body = encodeURIComponent(
      `Hola equipo Domux,\n\nMe interesa recibir aviso cuando esté disponible Domux Cloud & Web (sincronización online y acceso PC).\n\nCorreo de contacto: ${email}\n`
    );
    statusEl.innerHTML = `Solicitud preparada para <strong>${email.replace(/[<>&"]/g, '')}</strong>. Si tu gestor de correo no se abre automáticamente, envíanos un email a <a href="mailto:soporte@domux.app?subject=${subject}&body=${body}">soporte@domux.app</a>.`;
    window.location.href = `mailto:soporte@domux.app?subject=${subject}&body=${body}`;
  });
}

function initSupportForm() {
  const form = document.getElementById('support-form');
  const statusEl = document.getElementById('support-status');
  if (!form || !statusEl) return;

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    const data = new FormData(form);
    const topic = String(data.get('topic') || 'Consulta general');
    const platform = String(data.get('platform') || 'Android / iOS');
    const details = String(data.get('details') || '').trim();
    const subject = encodeURIComponent(`[Soporte Domux] ${topic} (${platform})`);
    const body = encodeURIComponent(
      `Plataforma: ${platform}\nTema: ${topic}\n\nDescripción:\n${details}\n`
    );
    statusEl.textContent =
      'Borrador listo para enviar a soporte@domux.app. Puedes adjuntar capturas de pantalla si lo necesitas.';
    window.location.href = `mailto:soporte@domux.app?subject=${subject}&body=${body}`;
  });
}

initDarkModeToggle();
initResponsiveNavbar();
initWaitlistForm();
initSupportForm();
