import { createScene, sceneDefaults, validateScene } from '../domain/scene-model.js';
import { el, icon } from './dom.js';
import { createSceneService } from '../services/scene-service.js';
import { requestRenderJob } from '../services/render-service.js';

export function editorPage(state, session) {
  const sceneService = createSceneService();
  const projects = state.projects.filter((project) => project.id);
  let projectId = projects[0]?.id;
  let scenes = [createScene({ title: 'Opening', durationSeconds: 5, narration: 'Hook video Anda dimulai di sini.' })];
  let selectedId = scenes[0].id;
  const timeline = el('div', { className: 'timeline-list' });
  const detail = el('div', { className: 'scene-detail' });
  const count = el('span', { className: 'muted scene-count' });
  const status = el('p', { className: 'muted editor-status', textContent: 'Scene tersimpan sementara sampai project dipilih.' });

  const renderDetail = () => {
    const scene = scenes.find((item) => item.id === selectedId) || scenes[0];
    detail.replaceChildren(
      el('div', { className: 'panel-heading' }, [el('div', {}, [el('h2', { textContent: 'Detail scene' }), el('p', { className: 'muted', textContent: 'Atur materi untuk satu bagian video.' })])]),
      el('label', { className: 'form-label' }, [el('span', { textContent: 'Nama scene' }), el('input', { className: 'field-input', name: 'title', value: scene.title })]),
      el('div', { className: 'form-grid' }, [el('label', { className: 'form-label' }, [el('span', { textContent: 'Durasi (detik)' }), el('input', { className: 'field-input', name: 'durationSeconds', type: 'number', min: '1', max: '180', value: scene.durationSeconds })]), el('label', { className: 'form-label' }, [el('span', { textContent: 'Sumber visual' }), el('select', { className: 'field-input', name: 'visualType' }, [['image', 'Gambar'], ['video', 'Video'], ['avatar', 'AI Avatar'], ['upload', 'Upload sendiri']].map(([value, label]) => el('option', { value, textContent: label, selected: value === scene.visualType ? 'true' : 'false' })))] )]),
      el('label', { className: 'form-label' }, [el('span', { textContent: 'Narasi scene' }), el('textarea', { className: 'field-input field-textarea', name: 'narration', placeholder: 'Narasi untuk scene ini...', value: scene.narration })]),
      el('label', { className: 'form-label' }, [el('span', { textContent: 'Catatan produksi' }), el('textarea', { className: 'field-input field-textarea', name: 'notes', placeholder: 'Catatan visual, transisi, atau arahan editor...', value: scene.notes })]),
      el('button', { className: 'button button-primary', type: 'button', onClick: () => { const formData = Object.fromEntries(detail.querySelectorAll('input, select, textarea').values().map((field) => [field.name, field.value])); const validation = validateScene(formData); if (!validation.valid) return window.alert(Object.values(validation.errors).join('\n')); const updated = { ...scene, ...formData, durationSeconds: Number(formData.durationSeconds) }; scenes = scenes.map((item) => item.id === scene.id ? updated : item); saveScene(updated).catch((error) => { status.textContent = `Scene gagal disimpan: ${error.message}`; }); renderTimeline(); renderDetail(); }, textContent: 'Simpan perubahan' })
    );
  };
  const renderTimeline = () => { timeline.replaceChildren(...scenes.map((scene, index) => el('button', { className: `timeline-scene ${scene.id === selectedId ? 'is-active' : ''}`, type: 'button', onClick: () => { selectedId = scene.id; renderTimeline(); renderDetail(); } }, [el('span', { className: 'timeline-index', textContent: String(index + 1).padStart(2, '0') }), el('span', { className: 'timeline-copy' }, [el('strong', { textContent: scene.title }), el('small', { className: 'muted', textContent: `${scene.durationSeconds} detik · ${scene.visualType}` })])]))); count.textContent = `${scenes.length} scene`; };
  const addScene = () => { const scene = createScene({ ...sceneDefaults, title: `Scene ${scenes.length + 1}` }); scenes = [...scenes, scene]; selectedId = scene.id; renderTimeline(); renderDetail(); };
  const projectSelect = el('select', { className: 'field-input editor-project-select', 'aria-label': 'Pilih project' }, projects.map((project) => el('option', { value: project.id, textContent: project.title }))); projectSelect.addEventListener('change', async () => { projectId = projectSelect.value; try { scenes = await sceneService.list(projectId); if (!scenes.length) scenes = [createScene({ title: 'Opening', durationSeconds: 5 })]; selectedId = scenes[0].id; status.textContent = 'Scene project berhasil dimuat.'; renderTimeline(); renderDetail(); } catch (error) { status.textContent = `Scene belum dapat dimuat: ${error.message}`; } });
  const saveScene = async (scene) => { if (!projectId || projectId.startsWith('project-')) { status.textContent = 'Mode demo: pilih project dari Supabase untuk menyimpan scene.'; return scene; } const saved = await sceneService.save(scene, projectId, session.workspace.id, session.session.user.id, scenes.findIndex((item) => item.id === scene.id)); status.textContent = 'Perubahan scene tersimpan di Supabase.'; return saved; };
  renderTimeline(); renderDetail();
  if (projectId && !projectId.startsWith('project-')) projectSelect.dispatchEvent(new Event('change'));
  const renderButton = el('button', { className: 'button button-secondary', onClick: async () => { if (!projectId || projectId.startsWith('project-')) { status.textContent = 'Pilih project Supabase sebelum membuat render job.'; return; } renderButton.disabled = true; status.textContent = 'Membuat render job...'; try { const job = await requestRenderJob(projectId); status.textContent = `Render job ${job.jobId} masuk antrean.`; } catch (error) { status.textContent = `Render gagal dibuat: ${error.message}`; } finally { renderButton.disabled = false; } }, textContent: 'Render preview' });
  return el('main', { className: 'main-content' }, [el('section', { className: 'welcome-row' }, [el('div', {}, [el('p', { className: 'eyebrow', textContent: 'BUILD 008 · RENDER QUEUE' }), el('h1', { textContent: 'Editor dan scene timeline' }), el('p', { className: 'subtitle', textContent: 'Susun scene lalu kirim snapshot ke antrean render FFmpeg.' })]), el('div', { className: 'editor-actions' }, [projectSelect, renderButton, el('button', { className: 'button button-primary', onClick: addScene }, [icon('+'), el('span', { textContent: 'Tambah scene' })])])]), status, el('section', { className: 'editor-layout' }, [el('article', { className: 'panel timeline-panel' }, [el('div', { className: 'panel-heading' }, [el('div', {}, [el('h2', { textContent: 'Timeline' }), el('p', { className: 'muted', textContent: 'Urutan scene video Anda.' })]), count]), timeline]), el('article', { className: 'panel scene-panel' }, [detail])])]);
}
