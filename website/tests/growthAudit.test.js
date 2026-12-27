import { test } from 'node:test';
import assert from 'node:assert/strict';
import { categories, scoreAudit, formatAuditPlan } from '../src/growthAudit.js';
const answers = value => Object.fromEntries(categories.flatMap(c => c.questions.map((_,i) => [c.id+'-'+i,value])));
test('rejects incomplete and invalid answers',()=>{assert.equal(scoreAudit({}),null);assert.equal(scoreAudit({...answers('1'),'social-0':'3'}),null);});
test('scores all endpoints and midpoint',()=>{for(const [v,s] of [['0',0],['1',50],['2',100]]) assert.equal(scoreAudit(answers(v)).score,s);});
test('prioritizes weakest answers and preserves category scores',()=>{const r=scoreAudit({...answers('2'),'social-0':'0','conversion-1':'1'});assert.equal(r.score,85);assert.equal(r.categories.find(c=>c.id==='social').score,50);assert.match(r.actions[0],/weekly schedule/);assert.equal(r.actions.length,2);});
test('perfect score still provides a useful next step',()=>assert.equal(scoreAudit(answers('2')).actions.length,1));

test('download refuses incomplete or invalid answers', () => {
  assert.equal(formatAuditPlan({}), null);
  assert.equal(formatAuditPlan({...answers('1'), 'conversion-0': 'invalid'}), null);
});

test('saved plan matches the score, answer labels and prioritized recommendations', () => {
  const input = {...answers('2'), 'social-0': '0', 'conversion-1': '1'};
  const result = scoreAudit(input);
  const plan = formatAuditPlan(input);
  assert.ok(plan.includes(`Growth readiness score: ${result.score}/100`));
  for (const category of result.categories) assert.ok(plan.includes(`${category.title}: ${category.score}/100`));
  assert.ok(plan.includes('Do you publish helpful local content consistently?\nAnswer: Not yet / not sure'));
  assert.ok(plan.includes('Do you consistently follow up on open estimates and track booked appointments?\nAnswer: Sometimes'));
  result.actions.forEach((action, i) => assert.ok(plan.includes(`${i + 1}. ${action}`)));
  assert.ok(plan.includes('not an independent business rating or a revenue forecast'));
  assert.ok(plan.includes('Your answers are not sent to the application.'));
  const applicationUrl = plan.split('\n').find(line => line.startsWith('https://apply.'));
  assert.deepEqual([...new URL(applicationUrl).searchParams.keys()], ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content']);
});

test('perfect-score download includes the maintenance recommendation', () => {
  const plan = formatAuditPlan(answers('2'));
  assert.ok(plan.includes('Growth readiness score: 100/100'));
  assert.ok(plan.includes('1. Keep tracking qualified inquiries and booked appointments'));
});
