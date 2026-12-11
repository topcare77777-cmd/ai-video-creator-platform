import test from 'node:test';
import assert from 'node:assert/strict';
import { createAppState } from '../src/state/app-state.js';
import { defaultWorkspaces } from '../src/services/workspace-service.js';

test('app state menyediakan metrik dan proyek awal', () => {
  const state = createAppState();
  assert.equal(state.workspace.name, 'Studio Konten Utama');
  assert.equal(state.metrics.length, 4);
  assert.equal(state.projects.length, 3);
});

test('workspace foundation menyediakan role owner', () => {
  assert.equal(defaultWorkspaces[0].role, 'owner');
  assert.equal(defaultWorkspaces[0].plan, 'Personal');
});
