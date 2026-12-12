import OpenAI from 'openai';

const imageSizes = Object.freeze({ '9:16': '1024x1536', '1:1': '1024x1024', '16:9': '1536x1024' });

export function createOpenAiImageProvider({ apiKey, modelId, client = new OpenAI({ apiKey }) }) {
  if (!apiKey || !modelId) throw new Error('Konfigurasi OpenAI Image belum lengkap.');
  return {
    name: 'openai-image',
    async generate({ prompt, style, aspectRatio }) {
      const size = imageSizes[aspectRatio];
      if (!size) throw new Error('Rasio gambar tidak didukung.');
      const result = await client.images.generate({ model: modelId, prompt: `${prompt}\nGaya visual: ${style}.`, size, quality: 'low', n: 1 });
      const base64 = result.data?.[0]?.b64_json;
      if (!base64) throw new Error('Provider gambar tidak mengembalikan image data.');
      return { bytes: Buffer.from(base64, 'base64'), mimeType: 'image/png', format: 'png', providerJobId: null };
    }
  };
}
