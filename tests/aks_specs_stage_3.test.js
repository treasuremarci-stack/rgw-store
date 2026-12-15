const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');

const products = JSON.parse(fs.readFileSync('products.json', 'utf8'));
const report = fs.readFileSync('AKS_SPECS_STAGE_3.md', 'utf8');
const rows = [...report.matchAll(/^- \*\*([a-z0-9_-]+)\*\* — (.*)$/gm)];
const byId = new Map(products.map(product => [product.id, product]));

test('stage 3 report covers every assigned product once', () => {
  assert.equal(rows.length, 134);
  assert.equal(new Set(rows.map(row => row[1])).size, rows.length);
  for (const [, id] of rows) assert.ok(byId.has(id), id);
});

test('documented additions have a source and structured specifications', () => {
  const sourced = rows.filter(([, , text]) => text.includes('[Источник]('));
  assert.equal(sourced.length, 101);
  for (const [, id] of sourced) {
    const specs = byId.get(id).verifiedSpecs;
    assert.ok(Array.isArray(specs) && specs.length, id);
    assert.equal(new Set(specs.map(spec => spec.label)).size, specs.length, id);
    for (const spec of specs) {
      assert.ok(spec.label && spec.group, id);
      assert.ok(typeof spec.value === 'string' || Number.isFinite(spec.value), id);
    }
  }
});
