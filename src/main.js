import { createAppState } from './state/app-state.js';
import { renderApp } from './ui/app.js';
import { router } from './router.js';

const root = document.querySelector('#app');
const state = createAppState();

function render() {
  root.replaceChildren(renderApp(state, router.current()));
}

router.subscribe(render);
window.addEventListener('hashchange', render);
render();
