import { router } from '../router.js';
import { el, icon } from './dom.js';

const navItems = [
  ['dashboard', '⌂', 'Overview'], ['projects', '▣', 'Video Saya'], ['templates', '◇', 'Template'], ['settings', '⚙', 'Pengaturan']
];

function sidebar(route, session, rerender) {
  const links = navItems.map(([key, glyph, label]) => el('button', {
    className: `nav-item ${route === key ? 'is-active' : ''}`,
    onClick: () => router.navigate(key), 'aria-current': route === key ? 'page' : 'false'
  }, [icon(glyph), el('span', { textContent: label })]));
  return el('aside', { className: 'sidebar' }, [
    el('div', { className: 'brand' }, [el('div', { className: 'brand-mark', textContent: '✦' }), el('div', {}, [el('strong', { textContent: 'Studio AI' }), el('small', { textContent: 'VIDEO CREATOR' })])]),
    el('div', { className: 'workspace-switcher' }, [el('span', { className: 'workspace-dot' }), el('span', { textContent: session.workspace.name }), el('span', { className: 'muted', textContent: '⌄' })]),
    el('p', { className: 'nav-label', textContent: 'WORKSPACE' }), ...links,
    el('div', { className: 'sidebar-spacer' }),
    el('div', { className: 'upgrade-card' }, [el('div', { className: 'upgrade-icon', textContent: '✦' }), el('strong', { textContent: 'Buka potensi penuh' }), el('p', { textContent: 'Upgrade untuk lebih banyak kredit AI dan fitur lanjutan.' }), el('button', { className: 'button button-light', textContent: 'Lihat paket' })]),
    el('div', { className: 'sidebar-footer' }, [el('div', { className: 'avatar avatar-small', textContent: session.session?.user.initials || 'PS' }), el('div', {}, [el('strong', { textContent: session.session?.user.name || 'Mode demo' }), el('small', { className: 'muted', textContent: session.workspace.plan })]), el('button', { className: 'row-menu', onClick: async () => { await session.signOut(); rerender(); }, textContent: '↪', 'aria-label': 'Keluar' })])
  ]);
}

function topbar(session, rerender) {
  const signIn = el('button', { className: 'button button-small', onClick: () => showSignIn(session, rerender), textContent: 'Masuk' });
  return el('header', { className: 'topbar' }, [el('div', { className: 'mobile-brand', textContent: '✦ Studio AI' }), el('div', { className: 'topbar-actions' }, [el('span', { className: 'environment-badge', textContent: 'SUPABASE' }), el('button', { className: 'icon-button', 'aria-label': 'Notifikasi', textContent: '♢' }), el('div', { className: 'avatar', textContent: session.session ? 'PS' : '?' }), el('span', { className: 'user-name', textContent: session.session?.user.email || 'Belum masuk' }), !session.session && signIn])]);
}

function showSignIn(session, rerender) {
  const email = window.prompt('Masukkan email Supabase:');
  const password = email?.trim() ? window.prompt('Masukkan password Supabase:') : null;
  if (email?.trim() && password) session.signIn(email.trim(), password).then(rerender).catch((error) => window.alert(`Login gagal: ${error.message}`));
}

function dashboard(state) {
  const metrics = el('div', { className: 'metric-grid' }, state.metrics.map((item) => el('article', { className: 'metric-card' }, [el('div', { className: 'metric-top' }, [el('span', { className: `metric-icon ${item.tone}`, textContent: item.tone === 'violet' ? '▣' : item.tone === 'cyan' ? '◷' : item.tone === 'orange' ? '◌' : '◈' }), el('span', { className: 'metric-trend', textContent: '↗' })]), el('span', { className: 'metric-label', textContent: item.label }), el('strong', { className: 'metric-value', textContent: item.value }), el('span', { className: 'metric-detail', textContent: item.detail })])));
  const projectRows = state.projects.map((project) => el('div', { className: 'project-row' }, [el('div', { className: 'thumbnail', textContent: project.type === 'Faceless' ? '◒' : project.type === 'AI Avatar' ? '◉' : '◈' }), el('div', { className: 'project-info' }, [el('strong', { textContent: project.title }), el('span', { className: 'muted', textContent: `${project.type} · ${project.updated}` })]), el('span', { className: `status status-${project.status === 'Draft' ? 'draft' : project.status.includes('review') ? 'review' : 'progress'}`, textContent: project.status }), el('div', { className: 'progress-wrap' }, [el('div', { className: 'progress-bar' }, [el('span', { style: `width:${project.progress}%` })]), el('small', { textContent: `${project.progress}%` })]), el('button', { className: 'row-menu', textContent: '⋮', 'aria-label': `Menu ${project.title}` })]));
  const welcome = el('section', { className: 'welcome-row' }, [el('div', {}, [el('p', { className: 'eyebrow', textContent: 'RABU, 11 DESEMBER 2026' }), el('h1', { textContent: 'Selamat datang kembali, Pemilik Studio' }), el('p', { className: 'subtitle', textContent: 'Mari ubah ide berikutnya menjadi video yang berdampak.' })]), el('button', { className: 'button button-primary', onClick: () => router.navigate('projects') }, [icon('+'), el('span', { textContent: 'Buat video baru' })])]);
  const projectsPanel = el('article', { className: 'panel projects-panel' }, [el('div', { className: 'panel-heading' }, [el('div', {}, [el('h2', { textContent: 'Video terbaru' }), el('p', { className: 'muted', textContent: 'Pantau progres produksi konten Anda.' })]), el('button', { className: 'link-button', onClick: () => router.navigate('projects'), textContent: 'Lihat semua →' })]), el('div', { className: 'project-list' }, projectRows)]);
  const quickPanel = el('article', { className: 'panel quick-panel' }, [el('div', { className: 'panel-heading' }, [el('div', {}, [el('h2', { textContent: 'Mulai dari sini' }), el('p', { className: 'muted', textContent: 'Pilih alur kerja yang sesuai.' })])]), ...[['✦', 'Buat video dari ide', 'Mulai dengan prompt atau topik'], ['◈', 'Gunakan template', 'Percepat produksi dengan preset'], ['◷', 'Lihat panduan', 'Pelajari workflow Studio AI']].map(([glyph, title, desc]) => el('button', { className: 'quick-action', onClick: () => router.navigate('projects') }, [el('span', { className: 'quick-icon', textContent: glyph }), el('span', {}, [el('strong', { textContent: title }), el('small', { className: 'muted', textContent: desc })]), el('span', { className: 'muted', textContent: '→' })]))]);
  return el('main', { className: 'main-content' }, [welcome, metrics, el('section', { className: 'content-grid' }, [projectsPanel, quickPanel])]);
}

function placeholder(route) {
  const labels = { projects: ['Video Saya', 'Kelola proyek video dan status produksi Anda.'], templates: ['Template', 'Koleksi template akan tersedia pada build berikutnya.'], settings: ['Pengaturan', 'Preferensi workspace akan tersedia pada build berikutnya.'] };
  const [title, desc] = labels[route];
  return el('main', { className: 'main-content placeholder-page' }, [el('p', { className: 'eyebrow', textContent: 'BUILD 001 · PLACEHOLDER' }), el('h1', { textContent: title }), el('p', { className: 'subtitle', textContent: desc }), el('div', { className: 'empty-state' }, [el('span', { className: 'empty-icon', textContent: '✦' }), el('strong', { textContent: 'Modul sedang disiapkan' }), el('p', { className: 'muted', textContent: 'Fondasi navigasi sudah aktif. Fitur lengkap akan dibangun pada roadmap berikutnya.' })])]);
}

export function renderApp(state, session, route, rerender) { return el('div', { className: 'app-frame' }, [sidebar(route, session, rerender), el('div', { className: 'page-frame' }, [topbar(session, rerender), route === 'dashboard' ? dashboard(state) : placeholder(route)])]); }
