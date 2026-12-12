import { el } from './dom.js';

export function authPage(session, rerender) {
  const form = el('form', { className: 'auth-page-form' }, [
    el('div', { className: 'auth-brand-mark', textContent: '✦' }),
    el('p', { className: 'eyebrow', textContent: 'STUDIO AI · VIDEO CREATOR' }),
    el('h1', { textContent: 'Masuk ke platform' }),
    el('p', { className: 'auth-subtitle', textContent: 'Masuk dengan akun Supabase untuk mengakses workspace dan seluruh fitur produksi video.' }),
    el('label', { className: 'form-label' }, [el('span', { textContent: 'Email' }), el('input', { className: 'field-input', name: 'email', type: 'email', autocomplete: 'email', required: 'true', placeholder: 'nama@email.com' })]),
    el('label', { className: 'form-label' }, [el('span', { textContent: 'Password' }), el('input', { className: 'field-input', name: 'password', type: 'password', autocomplete: 'current-password', required: 'true', placeholder: 'Masukkan password' })]),
    el('p', { className: 'auth-error', role: 'alert', hidden: 'true' }),
    el('button', { className: 'button button-primary auth-submit', type: 'submit', textContent: 'Masuk ke platform' }),
    el('p', { className: 'auth-note', textContent: 'Akun dibuat dan dikelola melalui Supabase Auth.' })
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
      rerender();
    } catch (error) {
      const message = error.message === 'Failed to fetch'
        ? 'Supabase tidak dapat dihubungi. Periksa VITE_SUPABASE_URL dan status project Supabase.'
        : error.message || 'Login gagal. Periksa email dan password.';
      errorText.textContent = message;
      errorText.hidden = false;
    } finally {
      submit.disabled = false;
      submit.textContent = 'Masuk ke platform';
    }
  });
  const page = el('main', { className: 'auth-page' }, [el('section', { className: 'auth-page-card' }, [form])]);
  form.elements.email.focus();
  return page;
}
