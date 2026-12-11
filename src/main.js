import { createAppState } from './state/app-state.js';
import { createSessionState } from './state/session-state.js';
import { createAuthService } from './services/auth-service.js';
import { createWorkspaceService } from './services/workspace-service.js';
import { renderApp } from './ui/app.js';
import { router } from './router.js';

const root = document.querySelector('#app');
const state = createAppState();
const session = createSessionState(createAuthService(), createWorkspaceService());

function render() {
  root.replaceChildren(renderApp(state, session, router.current(), render));
}

router.subscribe(render);
window.addEventListener('hashchange', render);
await session.initialize();
render();
