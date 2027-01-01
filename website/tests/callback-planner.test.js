import test from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'vite';

test('callback plans cover every valid combination and reject incomplete or unknown answers', async () => {
  const server = await createServer({ server: { middlewareMode: true }, appType: 'custom', optimizeDeps: { noDiscovery: true, include: [] } });
  try {
    const { buildCallbackPlan, callbackQuestions } = await server.ssrLoadModule('/src/CallbackPlanner.jsx');
    assert.equal(buildCallbackPlan({}), null);
    const combinations = callbackQuestions.reduce((rows, [key, , options]) => rows.flatMap(row => options.map(([value]) => ({ ...row, [key]: value }))), [{}]);
    for (const answers of combinations) {
      const plan = buildCallbackPlan(answers);
      assert.equal(plan.length, 5);
      assert.ok(plan.every(([title, body]) => title && body && !body.includes('undefined')));
      assert.match(plan[2][1], /after-hours/i);
      if (answers.owner === 'unassigned') assert.match(plan[1][1], /primary callback owner and a backup/);
      if (answers.tracking === 'none') assert.match(plan[3][1], /before adding automation/);
      if (answers.capture === 'answering') assert.match(plan[0][1], /Keep your existing intake/);
    }
    assert.equal(buildCallbackPlan({ ...combinations[0], owner: 'unknown' }), null);
  } finally { await server.close(); }
});
