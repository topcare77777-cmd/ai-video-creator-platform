import { router } from '../router.js';
import { el, icon } from './dom.js';
import { contentPage } from './content-page.js';
import { voicePage } from './voice-page.js';
import { visualPage } from './visual-page.js';
import { authPage } from './auth-page.js';
import { editorPage } from './editor-page.js';

const navItems = [
  ['dashboard', '⌂', 'Overview'], ['projects', '▣', 'Video Saya'], ['content', '✦', 'AI Content'], ['voice', '◷', 'AI Voice'], ['visual', '◇', 'AI Visual'], ['editor', '▤', 'Editor Video'], ['templates', '◇', 'Template'], ['settings', '⚙', 'Pengaturan']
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
  const overlay = el('div', { className: 'auth-overlay', role: 'presentation' });
  const form = el('form', { className: 'auth-modal', role: 'dialog', 'aria-modal': 'true', 'aria-labelledby': 'auth-title' }, [
    el('button', { className: 'auth-close', type: 'button', 'aria-label': 'Tutup login', textContent: '×', onClick: () => overlay.remove() }),
    el('div', { className: 'auth-brand-mark', textContent: '✦' }),
    el('p', { className: 'eyebrow', textContent: 'STUDIO AI' }),
    el('h2', { id: 'auth-title', textContent: 'Masuk ke akun Anda' }),
    el('p', { className: 'auth-subtitle', textContent: 'Gunakan akun Supabase untuk melanjutkan ke workspace.' }),
    el('label', { className: 'form-label' }, [el('span', { textContent: 'Email' }), el('input', { className: 'field-input', name: 'email', type: 'email', autocomplete: 'email', required: 'true', placeholder: 'nama@email.com' })]),
    el('label', { className: 'form-label' }, [el('span', { textContent: 'Password' }), el('input', { className: 'field-input', name: 'password', type: 'password', autocomplete: 'current-password', required: 'true', placeholder: 'Masukkan password' })]),
    el('p', { className: 'auth-error', role: 'alert', hidden: 'true' }),
    el('button', { className: 'button button-primary auth-submit', type: 'submit', textContent: 'Masuk' }),
    el('p', { className: 'auth-note', textContent: 'Belum punya akun? Buat user melalui Supabase Auth terlebih dahulu.' })
  ]);
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const submit = form.querySelector('.auth-submit');
    const errorText = form.querySelector('.auth-error');
    submit.disabled = true;
    submit.textContent = 'Memproses...';
    errorText.hidden = true;
    try {
      await session.signIn(form.elements.email.value.trim(), form.elements.password.value);
      overlay.remove();
      rerender();
    } catch (error) {
      errorText.textContent = error.message || 'Login gagal. Periksa email dan password.';
      errorText.hidden = false;
    } finally {
      submit.disabled = false;
      submit.textContent = 'Masuk';
    }
  });
  overlay.addEventListener('click', (event) => { if (event.target === overlay) overlay.remove(); });
  overlay.append(form);
  document.body.append(overlay);
  form.elements.email.focus();
}

function dashboard(state) {
  const metrics = el('div', { className: 'metric-grid' }, state.metrics.map((item) => el('article', { className: 'metric-card' }, [el('div', { className: 'metric-top' }, [el('span', { className: `metric-icon ${item.tone}`, textContent: item.tone === 'violet' ? '▣' : item.tone === 'cyan' ? '◷' : item.tone === 'orange' ? '◌' : '◈' }), el('span', { className: 'metric-trend', textContent: '↗' })]), el('span', { className: 'metric-label', textContent: item.label }), el('strong', { className: 'metric-value', textContent: item.value }), el('span', { className: 'metric-detail', textContent: item.detail })])));
  const projectRows = state.projects.map((project) => el('div', { className: 'project-row' }, [el('div', { className: 'thumbnail', textContent: project.type === 'Faceless' ? '◒' : project.type === 'AI Avatar' ? '◉' : '◈' }), el('div', { className: 'project-info' }, [el('strong', { textContent: project.title }), el('span', { className: 'muted', textContent: `${project.type} · ${project.updated}` })]), el('span', { className: `status status-${project.status === 'Draft' ? 'draft' : project.status.includes('review') ? 'review' : 'progress'}`, textContent: project.status }), el('div', { className: 'progress-wrap' }, [el('div', { className: 'progress-bar' }, [el('span', { style: `width:${project.progress}%` })]), el('small', { textContent: `${project.progress}%` })]), el('button', { className: 'row-menu', textContent: '⋮', 'aria-label': `Menu ${project.title}` })]));
  const welcome = el('section', { className: 'welcome-row' }, [el('div', {}, [el('p', { className: 'eyebrow', textContent: 'RABU, 11 DESEMBER 2026' }), el('h1', { textContent: 'Selamat datang kembali, Pemilik Studio' }), el('p', { className: 'subtitle', textContent: 'Mari ubah ide berikutnya menjadi video yang berdampak.' })]), el('button', { className: 'button button-primary', onClick: () => router.navigate('projects') }, [icon('+'), el('span', { textContent: 'Buat video baru' })])]);
  const projectsPanel = el('article', { className: 'panel projects-panel' }, [el('div', { className: 'panel-heading' }, [el('div', {}, [el('h2', { textContent: 'Video terbaru' }), el('p', { className: 'muted', textContent: 'Pantau progres produksi konten Anda.' })]), el('button', { className: 'link-button', onClick: () => router.navigate('projects'), textContent: 'Lihat semua →' })]), el('div', { className: 'project-list' }, projectRows)]);
  const quickPanel = el('article', { className: 'panel quick-panel' }, [el('div', { className: 'panel-heading' }, [el('div', {}, [el('h2', { textContent: 'Mulai dari sini' }), el('p', { className: 'muted', textContent: 'Pilih alur kerja yang sesuai.' })])]), ...[['✦', 'Buat video dari ide', 'Mulai dengan prompt atau topik', 'projects'], ['◷', 'Buat voice-over', 'Ubah script menjadi audio narasi', 'voice'], ['◈', 'Gunakan template', 'Percepat produksi dengan preset', 'templates'], ['◷', 'Lihat panduan', 'Pelajari workflow Studio AI', 'settings']].map(([glyph, title, desc, route]) => el('button', { className: 'quick-action', onClick: () => router.navigate(route) }, [el('span', { className: 'quick-icon', textContent: glyph }), el('span', {}, [el('strong', { textContent: title }), el('small', { className: 'muted', textContent: desc })]), el('span', { className: 'muted', textContent: '→' })]))]);
  return el('main', { className: 'main-content' }, [welcome, metrics, el('section', { className: 'content-grid' }, [projectsPanel, quickPanel])]);
}

function placeholder(route) {
  const labels = { projects: ['Video Saya', 'Kelola proyek video dan status produksi Anda.'], templates: ['Template', 'Koleksi template akan tersedia pada build berikutnya.'], settings: ['Pengaturan', 'Preferensi workspace akan tersedia pada build berikutnya.'] };
  const [title, desc] = labels[route];
  return el('main', { className: 'main-content placeholder-page' }, [el('p', { className: 'eyebrow', textContent: 'BUILD 001 · PLACEHOLDER' }), el('h1', { textContent: title }), el('p', { className: 'subtitle', textContent: desc }), el('div', { className: 'empty-state' }, [el('span', { className: 'empty-icon', textContent: '✦' }), el('strong', { textContent: 'Modul sedang disiapkan' }), el('p', { className: 'muted', textContent: 'Fondasi navigasi sudah aktif. Fitur lengkap akan dibangun pada roadmap berikutnya.' })])]);
}

function projectsPage(state, session, projectService, rerender) {
  const search = el('input', { className: 'field-input', type: 'search', placeholder: 'Cari video...' });
  const filter = el('select', { className: 'field-input', 'aria-label': 'Filter tipe video' }, [el('option', { value: 'all', textContent: 'Semua tipe' }), el('option', { value: 'Faceless', textContent: 'Faceless' }), el('option', { value: 'AI Avatar', textContent: 'AI Avatar' }), el('option', { value: 'Mixed', textContent: 'Mixed' })]);
  const list = el('div', { className: 'project-list project-manager-list' });
  const renderList = () => {
    const query = search.value.toLowerCase();
    const selected = filter.value;
    list.replaceChildren(...state.projects.filter((project) => project.title.toLowerCase().includes(query) && (selected === 'all' || project.type === selected)).map((project) => el('div', { className: 'project-row project-manager-row' }, [el('div', { className: 'thumbnail', textContent: project.type === 'Faceless' ? '◒' : project.type === 'AI Avatar' ? '◉' : '◈' }), el('div', { className: 'project-info' }, [el('strong', { textContent: project.title }), el('span', { className: 'muted', textContent: `${project.type} · diperbarui ${project.updated}` })]), el('span', { className: `status status-${project.status === 'Draft' ? 'draft' : project.status.includes('review') ? 'review' : 'progress'}`, textContent: project.status }), el('div', { className: 'progress-wrap' }, [el('div', { className: 'progress-bar' }, [el('span', { style: `width:${project.progress}%` })]), el('small', { textContent: `${project.progress}%` })])])));
  };
  search.addEventListener('input', renderList); filter.addEventListener('change', renderList);
  const form = el('form', { className: 'new-project-form' }, [el('input', { className: 'field-input', name: 'title', required: 'true', placeholder: 'Contoh: 5 tips membuat konten konsisten' }), el('select', { className: 'field-input', name: 'type' }, [el('option', { value: 'Faceless', textContent: 'Faceless' }), el('option', { value: 'AI Avatar', textContent: 'AI Avatar' }), el('option', { value: 'Mixed', textContent: 'Mixed' })]), el('button', { className: 'button button-primary', type: 'submit', textContent: 'Tambah project' })]);
  form.addEventListener('submit', async (event) => { event.preventDefault(); const submit = form.querySelector('button[type="submit"]'); submit.disabled = true; try { const project = await projectService.create({ title: form.elements.title.value.trim(), type: form.elements.type.value }, session.workspace.id, session.session?.user.id); state.projects = [project, ...state.projects]; form.reset(); rerender(); } catch (error) { window.alert(`Project gagal dibuat: ${error.message}`); } finally { submit.disabled = false; } });
  renderList();
  return el('main', { className: 'main-content' }, [el('section', { className: 'welcome-row' }, [el('div', {}, [el('p', { className: 'eyebrow', textContent: 'BUILD 003 · PROJECT MANAGER' }), el('h1', { textContent: 'Video Saya' }), el('p', { className: 'subtitle', textContent: 'Kelola ide dan progres produksi konten Anda.' })]), el('span', { className: 'project-count', textContent: `${state.projects.length} project` })]), el('section', { className: 'panel' }, [el('div', { className: 'panel-heading' }, [el('div', {}, [el('h2', { textContent: 'Buat project baru' }), el('p', { className: 'muted', textContent: 'Mulai dari topik, lalu lanjutkan ke workflow AI.' })])]), form]), el('section', { className: 'panel project-manager-panel' }, [el('div', { className: 'panel-heading manager-toolbar' }, [el('div', {}, [el('h2', { textContent: 'Semua project' }), el('p', { className: 'muted', textContent: 'Cari dan filter project Anda.' })]), el('div', { className: 'toolbar-fields' }, [search, filter])]), list])]);
}

export function renderApp(state, session, projectService, route, rerender) {
  if (!session.isAuthenticated()) return authPage(session, rerender);
  return el('div', { className: 'app-frame' }, [sidebar(route, session, rerender), el('div', { className: 'page-frame' }, [topbar(session, rerender), route === 'dashboard' ? dashboard(state) : route === 'projects' ? projectsPage(state, session, projectService, rerender) : route === 'content' ? contentPage() : route === 'voice' ? voicePage() : route === 'visual' ? visualPage() : route === 'editor' ? editorPage(state, session) : placeholder(route)])]);
}
