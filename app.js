// ── Openlov App — Main JS ──

// ── Theme ──
const savedTheme = localStorage.getItem('openlov-theme') || 'dark';
document.documentElement.classList.toggle('dark', savedTheme === 'dark');

function toggleTheme() {
  const isDark = document.documentElement.classList.toggle('dark');
  localStorage.setItem('openlov-theme', isDark ? 'dark' : 'light');
  updateThemeIcon();
}

function updateThemeIcon() {
  const isDark = document.documentElement.classList.contains('dark');
  document.querySelectorAll('.theme-icon-sun').forEach(el => el.style.display = isDark ? '' : 'none');
  document.querySelectorAll('.theme-icon-moon').forEach(el => el.style.display = isDark ? 'none' : '');
}

// ── Search Overlay ──
function openSearch() {
  const overlay = document.getElementById('search-overlay');
  if (!overlay) return;
  overlay.classList.add('open');
  document.body.style.overflow = 'hidden';
  setTimeout(() => overlay.querySelector('input')?.focus(), 50);
}

function closeSearch() {
  const overlay = document.getElementById('search-overlay');
  if (!overlay) return;
  overlay.classList.remove('open');
  document.body.style.overflow = '';
}

// ── Mobile menu ──
function toggleMobileMenu() {
  const menu = document.getElementById('mobile-menu');
  const hamburger = document.getElementById('hamburger-icon');
  const closeX = document.getElementById('close-icon');
  if (!menu) return;
  const isOpen = menu.classList.toggle('open');
  if (hamburger) hamburger.style.display = isOpen ? 'none' : '';
  if (closeX) closeX.style.display = isOpen ? '' : 'none';
}

function toggleMobileTools() {
  document.getElementById('mobile-tools-submenu')?.classList.toggle('hidden');
  const icon = document.getElementById('mobile-tools-chevron');
  if (icon) icon.style.transform = icon.style.transform === 'rotate(180deg)' ? '' : 'rotate(180deg)';
}

// ── Desktop Tools Dropdown ──
function initToolsDropdown() {
  const wrap = document.getElementById('tools-dropdown-wrap');
  if (!wrap) return;
  const btn = wrap.querySelector('.nav-link');
  btn?.addEventListener('click', e => { e.stopPropagation(); wrap.classList.toggle('open'); });
  document.addEventListener('click', () => wrap.classList.remove('open'));
}

// ── Hero search placeholder rotation ──
function initHeroSearch() {
  const input = document.getElementById('hero-search');
  if (!input) return;
  const placeholders = [
    'Search articles, topics, and resources…',
    'Explore the future of AI…',
    'Discover startup strategies…',
    'Find design inspiration…',
    'Learn about emerging science…',
  ];
  let idx = 0;
  setInterval(() => {
    idx = (idx + 1) % placeholders.length;
    input.placeholder = placeholders[idx];
  }, 3000);
}

// ── Toast ──
function showToast(msg) {
  let toast = document.getElementById('toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'toast';
    toast.className = 'toast';
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3000);
}

// ── Newsletter ──
function initNewsletter() {
  const form = document.getElementById('newsletter-form');
  if (!form) return;
  form.addEventListener('submit', e => {
    e.preventDefault();
    const input = form.querySelector('input[type="email"]');
    if (!input?.value) return;
    fetch('/api/save', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ type: 'newsletter', email: input.value, ts: Date.now() })
    }).catch(() => {});
    input.value = '';
    showToast('You\'re subscribed! 🎉');
  });
}

// ── Contact form ──
function initContact() {
  const form = document.getElementById('contact-form');
  if (!form) return;
  form.addEventListener('submit', e => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form));
    fetch('/api/save', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ type: 'contact', ...data, ts: Date.now() })
    }).catch(() => {});
    form.reset();
    showToast('Message sent! We\'ll be in touch.');
  });
}

// ── Keyboard shortcuts ──
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeSearch();
  if ((e.metaKey || e.ctrlKey) && e.key === 'k') { e.preventDefault(); openSearch(); }
});

// ── DOM Ready ──
document.addEventListener('DOMContentLoaded', () => {
  updateThemeIcon();
  initToolsDropdown();
  initHeroSearch();
  initNewsletter();
  initContact();
});
