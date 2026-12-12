export function createSessionState(authService, workspaceService) {
  return {
    session: null,
    workspace: workspaceService.getActive(),
    workspaces: [],
    authStatus: 'loading',
    authError: null,
    isAuthenticated() { return Boolean(this.session); },
    async initialize() {
      try { this.session = await authService.getSession(); this.authStatus = this.session ? 'authenticated' : 'signed-out'; if (this.session) { this.workspaces = await workspaceService.list(this.session.user.id); this.workspace = workspaceService.getActive(this.workspaces); } }
      catch (error) { this.authStatus = 'error'; this.authError = error.message; throw error; }
    },
    async signIn(email, password) {
      this.authStatus = 'loading';
      this.authError = null;
      try {
        this.session = await authService.signIn(email, password);
        if (!this.session?.user?.id) throw new Error('Login belum selesai. Pastikan email sudah dikonfirmasi dan password benar.');
        this.workspaces = await workspaceService.list(this.session.user.id);
        this.workspace = workspaceService.getActive(this.workspaces);
        this.authStatus = 'authenticated';
      } catch (error) {
        this.session = null;
        this.authStatus = 'error';
        this.authError = error.message;
        throw error;
      }
    },
    async signOut() { await authService.signOut(); this.session = null; this.authStatus = 'signed-out'; },
    selectWorkspace(id) { this.workspace = workspaceService.setActive(id); }
  };
}
