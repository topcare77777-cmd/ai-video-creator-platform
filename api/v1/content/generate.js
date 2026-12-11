import { validateContentRequest } from '../../../src/domain/content-model.js';

export default async function handler(request, response) {
  if (request.method !== 'POST') return response.status(405).json({ error: 'Method tidak didukung.' });
  const input = typeof request.body === 'string' ? JSON.parse(request.body) : request.body;
  const validation = validateContentRequest(input);
  if (!validation.valid) return response.status(400).json({ error: 'Input tidak valid.', fields: validation.errors });
  if (!process.env.OPENAI_API_KEY) return response.status(503).json({ error: 'Provider AI belum dikonfigurasi. Tambahkan OPENAI_API_KEY di environment server.' });
  return response.status(501).json({ error: 'OpenAI content adapter belum diaktifkan pada BUILD 004.' });
}
