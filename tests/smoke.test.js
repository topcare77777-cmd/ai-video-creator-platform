import test from 'node:test';
import assert from 'node:assert/strict';
import { createAppState } from '../src/state/app-state.js';

test('app state menyediakan metrik dan proyek awal', () => {
  const state = createAppState();
  assert.equal(state.workspace.name, 'Studio Konten Utama');
  assert.equal(state.metrics.length, 4);
  assert.equal(state.projects.length, 3);
});
