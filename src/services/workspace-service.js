const WORKSPACE_KEY = 'studio-ai-active-workspace';

export const defaultWorkspaces = Object.freeze([
  { id: 'workspace-personal', name: 'Studio Konten Utama', plan: 'Personal', role: 'owner' }
]);

export function createWorkspaceService() {
  return {
    list() { return defaultWorkspaces; },
    getActive() {
      const savedId = window.localStorage.getItem(WORKSPACE_KEY);
      return defaultWorkspaces.find((workspace) => workspace.id === savedId) || defaultWorkspaces[0];
    },
    setActive(workspaceId) {
      const workspace = defaultWorkspaces.find((item) => item.id === workspaceId);
      if (workspace) window.localStorage.setItem(WORKSPACE_KEY, workspace.id);
      return workspace || defaultWorkspaces[0];
    }
  };
}
