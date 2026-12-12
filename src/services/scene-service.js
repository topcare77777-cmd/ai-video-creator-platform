import { supabase } from './supabase-client.js';

export function createSceneService() {
  return {
    async list(projectId) {
      if (!supabase || projectId?.startsWith('project-')) return [];
      const { data, error } = await supabase.from('video_scenes').select('id, project_id, title, duration_seconds, visual_type, narration, notes, scene_order').eq('project_id', projectId).order('scene_order', { ascending: true });
      if (error) throw error;
      return data.map((scene) => ({ id: scene.id, title: scene.title, durationSeconds: scene.duration_seconds, visualType: scene.visual_type, narration: scene.narration || '', notes: scene.notes || '' }));
    },
    async save(scene, projectId, workspaceId, userId, sceneOrder) {
      if (!supabase || projectId?.startsWith('project-')) return scene;
      const { data, error } = await supabase.from('video_scenes').upsert({ id: scene.id, project_id: projectId, workspace_id: workspaceId, title: scene.title, duration_seconds: scene.durationSeconds, visual_type: scene.visualType, narration: scene.narration, notes: scene.notes, scene_order: sceneOrder, created_by: userId }).select('id').single();
      if (error) throw error;
      return { ...scene, id: data.id };
    }
  };
}
