import { supabase } from './supabase-client.js';

const seedProjects = [
  { id: 'project-1', title: 'Tips Produktif untuk Kreator', type: 'Faceless', status: 'Dalam proses', updated: 'Hari ini', progress: 72 },
  { id: 'project-2', title: 'Review Tren AI Video', type: 'AI Avatar', status: 'Menunggu review', updated: 'Kemarin', progress: 94 },
  { id: 'project-3', title: 'Cerita Singkat: Fokus', type: 'Mixed', status: 'Draft', updated: '2 hari lalu', progress: 28 }
];

export function createProjectService() {
  return {
    async list(workspaceId) {
      if (!supabase || !workspaceId || workspaceId.startsWith('workspace-')) return seedProjects.map((project) => ({ ...project }));
      const { data, error } = await supabase.from('video_projects').select('id, title, video_type, status, updated_at').eq('workspace_id', workspaceId).order('updated_at', { ascending: false });
      if (error) throw error;
      return data.map((project) => ({ id: project.id, title: project.title, type: project.video_type, status: project.status, updated: new Date(project.updated_at).toLocaleDateString('id-ID'), progress: 0 }));
    },
    async create(input, workspaceId, userId) {
      if (!supabase || !workspaceId || workspaceId.startsWith('workspace-')) throw new Error('Workspace Supabase belum aktif.');
      const { data, error } = await supabase.from('video_projects').insert({ workspace_id: workspaceId, title: input.title, video_type: input.type, automation_mode: input.automationMode || 'Semi-automatic', status: 'Draft', created_by: userId }).select('id, title, video_type, status, updated_at').single();
      if (error) throw error;
      return { id: data.id, title: data.title, type: data.video_type, status: data.status, updated: 'Baru saja', progress: 0 };
    }
  };
}
