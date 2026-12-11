import { contentDefaults } from '../domain/content-model.js';
import { requestContentGeneration } from '../services/content-service.js';
import { el, icon } from './dom.js';

export function contentPage() {
  const form = el('form', { className: 'content-generator-form' }, [
    el('label', { className: 'form-label' }, [el('span', { textContent: 'Topik atau ide video' }), el('textarea', { className: 'field-input field-textarea', name: 'topic', required: 'true', placeholder: 'Contoh: Cara membuat rutinitas konten yang konsisten' })]),
    el('div', { className: 'form-grid' }, [
      el('label', { className: 'form-label' }, [el('span', { textContent: 'Tipe video' }), el('select', { className: 'field-input', name: 'videoType' }, ['Faceless', 'AI Avatar', 'Mixed'].map((value) => el('option', { value, textContent: value })))]),
      el('label', { className: 'form-label' }, [el('span', { textContent: 'Bahasa' }), el('select', { className: 'field-input', name: 'language' }, ['Indonesia', 'English'].map((value) => el('option', { value, textContent: value })))]),
      el('label', { className: 'form-label' }, [el('span', { textContent: 'Durasi (detik)' }), el('input', { className: 'field-input', name: 'durationSeconds', type: 'number', min: '15', max: '180', value: contentDefaults.durationSeconds })])
    ]),
    el('button', { className: 'button button-primary', type: 'submit' }, [icon('✦'), el('span', { textContent: 'Generate ide & script' })])
  ]);
  const result = el('div', { className: 'content-result empty-state' }, [el('span', { className: 'empty-icon', textContent: '✦' }), el('strong', { textContent: 'Hasil akan muncul di sini' }), el('p', { className: 'muted', textContent: 'Permintaan akan diproses sebagai asynchronous job.' })]);
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(form));
    const button = form.querySelector('button');
    button.disabled = true;
    result.replaceChildren(el('strong', { textContent: 'Mengirim job...' }), el('p', { className: 'muted', textContent: 'Menyiapkan permintaan content engine.' }));
    try { const job = await requestContentGeneration({ ...data, durationSeconds: Number(data.durationSeconds) }); result.replaceChildren(el('strong', { textContent: 'Script berhasil dibuat' }), el('p', { className: 'muted', textContent: `Job ID: ${job.jobId}` }), el('pre', { className: 'generated-script', textContent: job.result.text })); }
    catch (error) { result.replaceChildren(el('strong', { textContent: 'Belum dapat diproses' }), el('p', { className: 'muted', textContent: error.message })); }
    finally { button.disabled = false; }
  });
  return el('main', { className: 'main-content' }, [el('section', { className: 'welcome-row' }, [el('div', {}, [el('p', { className: 'eyebrow', textContent: 'BUILD 004 · AI CONTENT ENGINE' }), el('h1', { textContent: 'Buat ide dan script' }), el('p', { className: 'subtitle', textContent: 'Susun brief konten sebelum masuk ke voice dan visual.' })])]), el('section', { className: 'content-grid content-engine-grid' }, [el('article', { className: 'panel' }, [el('div', { className: 'panel-heading' }, [el('div', {}, [el('h2', { textContent: 'Content brief' }), el('p', { className: 'muted', textContent: 'Provider AI berjalan melalui job API server-side.' })])]), form]), el('article', { className: 'panel' }, [el('div', { className: 'panel-heading' }, [el('div', {}, [el('h2', { textContent: 'Status generasi' }), el('p', { className: 'muted', textContent: 'Tidak ada secret di browser.' })])]), result])])]);
}
