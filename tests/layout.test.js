const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');

const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');

// Regression test for issue #10: the form card had a fixed 480px width, so on phones
// (about 320-414px wide) it ran off the right edge of the screen and hid part of the form.
test('the form card shrinks to fit narrow (phone) screens', () => {
  const rule = html.match(/\.card\{([^}]*)\}/);
  assert.ok(rule, '.card rule not found in index.html');
  const decls = rule[1];
  assert.ok(!/(^|;)\s*width:\s*\d+px/.test(decls), `.card has a fixed pixel width: ${decls}`);
  assert.match(decls, /max-width:\s*480px/);
  assert.match(html, /<meta name="viewport" content="width=device-width, initial-scale=1">/);
});
