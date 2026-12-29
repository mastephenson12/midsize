const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const read = file => fs.readFileSync(path.join(__dirname, '..', file), 'utf8');
const app = read('src/App.jsx');

test('homepage gives both audiences direct next steps and four clear navigation choices', () => {
  const navigation = app.match(/const audienceNavigation = \[([\s\S]*?)\];/)[1];
  assert.deepEqual([...navigation.matchAll(/\['([^']+)', '([^']+)'\]/g)].map(m => m.slice(1)), [
    ['For Homeowners', '#homeowner-tools'],
    ['For Roofers', '/roofers'],
    ['Free Tools', '/resources/'],
    ['Pricing', '/pricing/'],
  ]);
  const hero = app.match(/<header className="mx-auto max-w-6xl[\s\S]*?<\/header>/)[0];
  assert.match(hero, /aria-labelledby="homeowner-door-title"/);
  assert.match(hero, /aria-labelledby="roofer-door-title"/);
  assert.match(hero, /href="\/estimate-decoder\/"[\s\S]*?Evaluate My Estimate/);
  assert.match(hero, /href="#homeowner-tools"[\s\S]*?Explore Free Homeowner Tools/);
  assert.match(hero, /href="\/roofers"[\s\S]*?Explore Roofer Services/);
  assert.match(hero, /href="\/samantha-demo"[\s\S]*?See Samantha in Action/);
  assert.match(hero, /A real person builds the relationship/);
  assert.match(hero, /who calls back, when, and how to follow up on estimates/);
  assert.doesNotMatch(hero, /never miss (?:a|another) call/i);
});

test('existing education, tools, pricing and contractor paths stay accessible', () => {
  assert.match(app, /<GrowthAudit \/>/);
  assert.match(app, /<HomeownerResources \/>/);
  assert.match(app, /href="\/missed-lead-calculator"/);
  assert.match(app, /href="\/services\/pay-per-lead-for-roofers"/);
  assert.match(app, /Request a free workflow review/);
  assert.match(read('src/HomeownerResources.jsx'), /id="homeowner-tools" className="scroll-mt-24/);
  assert.match(read('index.html'), /<title>Roofing AI Receptionist &amp; Free Homeowner Tools/);
  for (const f of ['estimate-decoder/index.html','public/resources/index.html','public/pricing/index.html','roofers.html']) {
    assert.ok(fs.existsSync(path.join(__dirname,'..',f)), f);
  }
});
