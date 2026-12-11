import { createAppState } from './state/app-state.js';
import { createSessionState } from './state/session-state.js';
import { createAuthService } from './services/auth-service.js';
import { createWorkspaceService } from './services/workspace-service.js';
import { createProjectService } from './services/project-service.js';
import { renderApp } from './ui/app.js';
import { router } from './router.js';

const root = document.querySelector('#app');
const projectService = createProjectService();
const session = createSessionState(createAuthService(), createWorkspaceService());
await session.initialize();
const state = createAppState(await projectService.list(session.workspace.id));

function render() {
  root.replaceChildren(renderApp(state, session, projectService, router.current(), render));
}

router.subscribe(render);
window.addEventListener('hashchange', render);
render();
