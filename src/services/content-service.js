export async function requestContentGeneration(input) {
  const response = await fetch('/api/v1/content/generate', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(input)
  });
  const body = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(body.error || 'Permintaan content generation gagal.');
  return body;
}
