const sidebar = document.querySelector('#admin-sidebar');
const toggle = document.querySelector('[data-admin-toggle]');
const close = sidebar.querySelector('[data-admin-close]');
const overlay = sidebar.querySelector('[data-admin-overlay]');
const background = document.querySelectorAll('[data-admin-background]');
const compact = matchMedia('(max-width: 1024px)');
const current = sidebar.querySelector('[data-admin-page="' + document.body.dataset.page + '"]');
let desktopOpen = true;
let mobileOpen = false;

current?.setAttribute('aria-current', 'page');
current?.parentElement.classList.add('active');

function syncSidebar() {
  const modal = compact.matches && mobileOpen;
  const expanded = compact.matches ? modal : desktopOpen;

  sidebar.classList.toggle('mob-sidebar-active', modal);
  sidebar.classList.toggle('pc-sidebar-hide', !compact.matches && !desktopOpen);
  sidebar.inert = !expanded;
  overlay.hidden = !modal;
  toggle.setAttribute('aria-expanded', String(expanded));

  if (modal) {
    sidebar.setAttribute('role', 'dialog');
    sidebar.setAttribute('aria-modal', 'true');
  } else {
    sidebar.removeAttribute('role');
    sidebar.removeAttribute('aria-modal');
  }

  document.body.classList.toggle('platform-admin-menu-open', modal);
  for (const node of background) node.inert = modal;
}

function closeMobile() {
  mobileOpen = false;
  syncSidebar();
  toggle.focus();
}

toggle.addEventListener('click', () => {
  if (compact.matches) {
    mobileOpen = true;
    syncSidebar();
    close.focus();
  } else {
    desktopOpen = !desktopOpen;
    syncSidebar();
  }
});
close.addEventListener('click', closeMobile);
overlay.addEventListener('click', closeMobile);
sidebar.addEventListener('keydown', event => {
  if (!mobileOpen) return;
  if (event.key === 'Escape') {
    event.preventDefault();
    closeMobile();
  }

  if (event.key !== 'Tab') return;
  const focusable = sidebar.querySelectorAll('a[href], button');
  const first = focusable[0];
  const last = focusable[focusable.length - 1];
  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
});

compact.addEventListener('change', () => {
  const focused = document.activeElement;
  const focusWasInSidebar = sidebar.contains(focused);
  mobileOpen = false;
  syncSidebar();
  if (focusWasInSidebar && (sidebar.inert || focused === close)) toggle.focus();
});

syncSidebar();
