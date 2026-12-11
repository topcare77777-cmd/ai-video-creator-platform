export function createSessionState(authService, workspaceService) {
  return {
    session: null,
    workspace: workspaceService.getActive(),
    authStatus: 'loading',
    authError: null,
    isAuthenticated() { return Boolean(this.session); },
    async initialize() {
      try { this.session = await authService.getSession(); this.authStatus = this.session ? 'authenticated' : 'signed-out'; }
      catch (error) { this.authStatus = 'error'; this.authError = error.message; }
    },
    async signIn(email, password) {
      this.authStatus = 'loading';
      this.authError = null;
      try { this.session = await authService.signIn(email, password); this.authStatus = 'authenticated'; }
      catch (error) { this.authStatus = 'error'; this.authError = error.message; }
    },
    async signOut() { await authService.signOut(); this.session = null; this.authStatus = 'signed-out'; },
    selectWorkspace(id) { this.workspace = workspaceService.setActive(id); }
  };
}
