import { visualDefaults, visualModes, visualStyles } from '../domain/visual-model.js';
import { requestVisualGeneration } from '../services/visual-service.js';
import { el, icon } from './dom.js';

export function visualPage() {
  const form = el('form', { className: 'content-generator-form' }, [
    el('label', { className: 'form-label' }, [el('span', { textContent: 'Deskripsi visual' }), el('textarea', { className: 'field-input field-textarea', name: 'prompt', required: 'true', placeholder: 'Contoh: meja kerja minimalis dengan cahaya pagi, nuansa produktif...' })]),
    el('div', { className: 'form-grid' }, [
      el('label', { className: 'form-label' }, [el('span', { textContent: 'Mode' }), el('select', { className: 'field-input', name: 'mode' }, visualModes.map(({ value, label }) => el('option', { value, textContent: label })))]),
      el('label', { className: 'form-label' }, [el('span', { textContent: 'Gaya visual' }), el('select', { className: 'field-input', name: 'style' }, visualStyles.map(({ value, label }) => el('option', { value, textContent: label })))]),
      el('label', { className: 'form-label' }, [el('span', { textContent: 'Rasio' }), el('select', { className: 'field-input', name: 'aspectRatio' }, ['9:16', '1:1', '16:9'].map((value) => el('option', { value, textContent: value })))]),
      el('label', { className: 'form-label' }, [el('span', { textContent: 'Durasi (detik)' }), el('input', { className: 'field-input', name: 'durationSeconds', type: 'number', min: '1', max: '15', value: visualDefaults.durationSeconds })])
    ]),
    el('button', { className: 'button button-primary', type: 'submit' }, [icon('◇'), el('span', { textContent: 'Generate gambar' })])
  ]);
  const result = el('div', { className: 'content-result empty-state' }, [el('span', { className: 'empty-icon', textContent: '◇' }), el('strong', { textContent: 'Visual belum dibuat' }), el('p', { className: 'muted', textContent: 'Pilih mode Gambar lalu klik Generate gambar.' })]);
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(form));
    const normalizedMode = data.mode.toLowerCase() === 'gambar' ? 'image' : data.mode;
    const button = form.querySelector('button');
    button.disabled = true;
    result.replaceChildren(el('strong', { textContent: 'Memproses visual...' }), el('p', { className: 'muted', textContent: 'Provider gambar sedang menyiapkan asset.' }));
    try {
      if (normalizedMode !== 'image') throw new Error('Provider video dan avatar belum dikonfigurasi. Mode gambar tersedia lebih dulu.');
      const asset = await requestVisualGeneration({ ...data, mode: normalizedMode, durationSeconds: Number(data.durationSeconds) });
      result.replaceChildren(el('strong', { textContent: 'Gambar berhasil dibuat' }), el('p', { className: 'muted', textContent: `Asset ID: ${asset.visualAssetId}` }), asset.visualUrl ? el('img', { className: 'generated-visual', src: asset.visualUrl, alt: data.prompt }) : el('p', { className: 'muted', textContent: 'Asset tersimpan; signed URL belum tersedia.' }));
    } catch (error) {
      result.replaceChildren(el('strong', { textContent: 'Visual belum dapat diproses' }), el('p', { className: 'muted', textContent: error.message }));
    } finally { button.disabled = false; }
  });
  return el('main', { className: 'main-content' }, [el('section', { className: 'welcome-row' }, [el('div', {}, [el('p', { className: 'eyebrow', textContent: 'BUILD 006 · AI VISUAL ENGINE' }), el('h1', { textContent: 'Siapkan visual dan avatar' }), el('p', { className: 'subtitle', textContent: 'Susun brief visual sebelum provider gambar, video, atau avatar diaktifkan.' })])]), el('section', { className: 'content-grid content-engine-grid' }, [el('article', { className: 'panel' }, [el('div', { className: 'panel-heading' }, [el('div', {}, [el('h2', { textContent: 'Visual brief' }), el('p', { className: 'muted', textContent: 'Kontrak provider disiapkan server-side.' })])]), form]), el('article', { className: 'panel' }, [el('div', { className: 'panel-heading' }, [el('div', {}, [el('h2', { textContent: 'Status visual' }), el('p', { className: 'muted', textContent: 'Belum memanggil provider berbayar.' })])]), result])])]);
}
