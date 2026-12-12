const routes = new Set(['dashboard', 'projects', 'content', 'voice', 'visual', 'editor', 'templates', 'settings']);
const listeners = new Set();

export const router = {
  current() {
    const route = window.location.hash.replace('#/', '') || 'dashboard';
    return routes.has(route) ? route : 'dashboard';
  },
  navigate(route) {
    window.location.hash = `/${routes.has(route) ? route : 'dashboard'}`;
  },
  subscribe(listener) { listeners.add(listener); return () => listeners.delete(listener); }
};

window.addEventListener('hashchange', () => listeners.forEach((listener) => listener(router.current())));
