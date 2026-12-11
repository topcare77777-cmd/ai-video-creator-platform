import { supabase } from './supabase-client.js';

const WORKSPACE_KEY = 'studio-ai-active-workspace';

export const defaultWorkspaces = Object.freeze([
  { id: 'workspace-personal', name: 'Studio Konten Utama', plan: 'Personal', role: 'owner' }
]);

export function createWorkspaceService() {
  return {
    async list(userId) {
      if (!supabase || !userId) return defaultWorkspaces;
      const { data, error } = await supabase.from('workspace_members').select('role, workspace:workspaces(id, name)').eq('user_id', userId);
      if (error) throw error;
      return data.map((membership) => ({ ...membership.workspace, plan: 'Personal', role: membership.role }));
    },
    getActive(workspaces = defaultWorkspaces) {
      const savedId = window.localStorage.getItem(WORKSPACE_KEY);
      return workspaces.find((workspace) => workspace.id === savedId) || workspaces[0];
    },
    setActive(workspaceId, workspaces = defaultWorkspaces) {
      const workspace = workspaces.find((item) => item.id === workspaceId);
      if (workspace) window.localStorage.setItem(WORKSPACE_KEY, workspace.id);
      return workspace || workspaces[0];
    }
  };
}
