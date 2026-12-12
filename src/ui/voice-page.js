import { voiceDefaults, voiceProfiles } from '../domain/voice-model.js';
import { requestVoiceGeneration } from '../services/voice-service.js';
import { el, icon } from './dom.js';

export function voicePage() {
  const form = el('form', { className: 'content-generator-form' }, [
    el('label', { className: 'form-label' }, [el('span', { textContent: 'Teks narasi' }), el('textarea', { className: 'field-input field-textarea', name: 'text', required: 'true', placeholder: 'Tempelkan script yang ingin diubah menjadi voice-over...' })]),
    el('div', { className: 'form-grid' }, [
      el('label', { className: 'form-label' }, [el('span', { textContent: 'Bahasa' }), el('select', { className: 'field-input', name: 'language' }, ['Indonesia', 'English'].map((value) => el('option', { value, textContent: value })))]),
      el('label', { className: 'form-label' }, [el('span', { textContent: 'Voice' }), el('select', { className: 'field-input', name: 'voiceProfile' }, voiceProfiles.map(({ value, label }) => el('option', { value, textContent: label })))]),
      el('label', { className: 'form-label' }, [el('span', { textContent: 'Kecepatan' }), el('input', { className: 'field-input', name: 'speed', type: 'number', min: '0.75', max: '1.25', step: '0.05', value: voiceDefaults.speed })])
    ]),
    el('button', { className: 'button button-primary', type: 'submit' }, [icon('◷'), el('span', { textContent: 'Buat voice-over' })])
  ]);
  const result = el('div', { className: 'content-result empty-state' }, [el('span', { className: 'empty-icon', textContent: '◷' }), el('strong', { textContent: 'Audio belum dibuat' }), el('p', { className: 'muted', textContent: 'Pilih provider TTS sebelum menghasilkan audio.' })]);
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(form));
    const button = form.querySelector('button');
    button.disabled = true;
    try { const job = await requestVoiceGeneration({ ...data, speed: Number(data.speed), format: 'mp3' }); result.replaceChildren(el('strong', { textContent: 'Voice-over berhasil dibuat' }), el('p', { className: 'muted', textContent: `Asset ID: ${job.audioAssetId}` }), job.audioUrl ? el('audio', { controls: 'true', src: job.audioUrl }) : el('p', { className: 'muted', textContent: 'Audio tersimpan; signed URL belum tersedia.' })); }
    catch (error) { result.replaceChildren(el('strong', { textContent: 'Voice belum dapat diproses' }), el('p', { className: 'muted', textContent: error.message })); }
    finally { button.disabled = false; }
  });
  return el('main', { className: 'main-content' }, [el('section', { className: 'welcome-row' }, [el('div', {}, [el('p', { className: 'eyebrow', textContent: 'BUILD 005 · AI VOICE ENGINE' }), el('h1', { textContent: 'Buat voice-over' }), el('p', { className: 'subtitle', textContent: 'Siapkan audio narasi sebagai asset untuk scene video.' })])]), el('section', { className: 'content-grid content-engine-grid' }, [el('article', { className: 'panel' }, [el('div', { className: 'panel-heading' }, [el('div', {}, [el('h2', { textContent: 'Voice brief' }), el('p', { className: 'muted', textContent: 'TTS diproses melalui adapter server-side.' })])]), form]), el('article', { className: 'panel' }, [el('div', { className: 'panel-heading' }, [el('div', {}, [el('h2', { textContent: 'Status audio' }), el('p', { className: 'muted', textContent: 'API key provider tidak pernah masuk browser.' })])]), result])])]);
}
