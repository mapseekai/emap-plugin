import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Context } from 'cordis';
import { __SERVICE__Plugin } from '../dist/index.js';
test('native provider installs, restarts and disposes', async () => {
  const ctx = new Context();
  const fiber = ctx.use(__SERVICE__Plugin());
  await fiber;
  const first = ctx.__SERVICE__;
  assert.equal(first.ready, true);
  fiber.restart();
  await fiber;
  assert.notEqual(ctx.__SERVICE__, first);
  await fiber.dispose();
});
