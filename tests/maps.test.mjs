import assert from 'node:assert/strict';
import { test } from 'node:test';
import { validateStyleMin } from '@maplibre/maplibre-gl-style-spec';
import { createMapStyle } from '../src/lib/map-style.ts';
import { observeMap } from '../src/lib/maps.ts';

test('Evera style satisfies the installed MapLibre renderer schema', () => {
  assert.deepEqual(validateStyleMin(createMapStyle()).map(e => e.message), []);
});

function fixture() {
  const listeners = new Map();
  const states = [];
  let timeout;
  globalThis.window = {
    setTimeout(fn) { timeout = fn; return 1; },
    clearTimeout() { timeout = undefined; },
  };
  const map = {
    on(type, listener) { listeners.set(type, listener); },
    off(type) { listeners.delete(type); },
  };
  const cleanup = observeMap(map, state => states.push(state));
  return { states, listeners, cleanup, emit: type => listeners.get(type)?.(), expire: () => timeout?.() };
}

test('a stalled map exposes fallback links and can recover when loading completes', () => {
  const f = fixture();
  f.expire();
  f.emit('load');
  assert.deepEqual(f.states, ['error', 'ready']);
  f.cleanup();
});

test('idle after a tile failure cannot hide the error and retry control', () => {
  const f = fixture();
  f.emit('error');
  f.emit('load');
  f.emit('idle');
  assert.deepEqual(f.states, ['error']);
  f.cleanup();
});

test('unmount removes listeners and timeout so no state changes fire later', () => {
  const f = fixture();
  f.cleanup();
  f.emit('load');
  f.expire();
  assert.deepEqual(f.states, []);
  assert.equal(f.listeners.size, 0);
});
