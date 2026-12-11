export function createAppState(projects) {
  return {
    user: { name: 'Pemilik Studio', initials: 'PS' },
    workspace: { name: 'Studio Konten Utama', plan: 'Personal' },
    metrics: [
      { label: 'Video aktif', value: '12', detail: '+3 minggu ini', tone: 'violet' },
      { label: 'Siap ditinjau', value: '04', detail: 'Menunggu approval', tone: 'cyan' },
      { label: 'Terjadwal', value: '08', detail: '7 hari ke depan', tone: 'orange' },
      { label: 'Kredit bulan ini', value: '82%', detail: 'Batas aman', tone: 'green' }
    ],
    projects: projects || [
      { title: 'Tips Produktif untuk Kreator', type: 'Faceless', status: 'Dalam proses', updated: 'Hari ini', progress: 72 },
      { title: 'Review Tren AI Video', type: 'AI Avatar', status: 'Menunggu review', updated: 'Kemarin', progress: 94 },
      { title: 'Cerita Singkat: Fokus', type: 'Mixed', status: 'Draft', updated: '2 hari lalu', progress: 28 }
    ]
  };
}
