export function createElevenLabsTtsProvider({ apiKey, modelId, defaultVoiceId, voiceIds = {}, fetchImpl = fetch }) {
  if (!apiKey || !modelId || !defaultVoiceId) throw new Error('Konfigurasi ElevenLabs belum lengkap.');
  return {
    name: 'elevenlabs',
    async synthesize({ text, language, voiceId, voiceProfile, format = 'mp3' }) {
      if (format !== 'mp3') throw new Error('Adapter ElevenLabs saat ini hanya mendukung format mp3.');
      const selectedVoice = voiceProfile ? voiceIds[voiceProfile] : (!voiceId || voiceId === 'default-id-female' ? defaultVoiceId : voiceId);
      if (!selectedVoice) throw new Error(`Voice ID untuk profil ${voiceProfile || 'default'} belum dikonfigurasi.`);
      const endpoint = new URL(`https://api.elevenlabs.io/v1/text-to-speech/${encodeURIComponent(selectedVoice)}`);
      endpoint.searchParams.set('output_format', 'mp3_44100_128');
      const providerResponse = await fetchImpl(endpoint, { method: 'POST', headers: { 'xi-api-key': apiKey, 'Content-Type': 'application/json', Accept: 'audio/mpeg' }, body: JSON.stringify({ text, model_id: modelId, language_code: language === 'Indonesia' ? 'id' : 'en' }) });
      if (!providerResponse.ok) throw new Error(`ElevenLabs request failed with status ${providerResponse.status}.`);
      return { audio: await providerResponse.arrayBuffer(), mimeType: 'audio/mpeg', format: 'mp3', providerJobId: null };
    }
  };
}
