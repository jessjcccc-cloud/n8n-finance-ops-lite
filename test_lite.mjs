import fs from 'node:fs';
import assert from 'node:assert/strict';

const wf = JSON.parse(fs.readFileSync(new URL('./workflows/invoice_anomaly_router_lite.n8n.json', import.meta.url), 'utf8'));
assert.ok(Array.isArray(wf.nodes) && wf.nodes.length === 7, 'Expected 7 built-in nodes');
for (const n of wf.nodes) {
  assert.ok(n.type.startsWith('n8n-nodes-base.'), `Non-core node found: ${n.type}`);
}
const codeNode = wf.nodes.find((n) => n.type === 'n8n-nodes-base.code');
const samples = JSON.parse(fs.readFileSync(new URL('./samples/sample_invoices.json', import.meta.url), 'utf8'));
const fn = new Function('$input', codeNode.parameters.jsCode);
const out = fn({ all: () => samples.map((json) => ({ json })) });

const clean = out.filter((x) => !x.json.needs_review);
const flagged = out.filter((x) => x.json.needs_review);
assert.equal(clean.length, 2);
assert.equal(flagged.length, 2);
assert.equal(flagged[0].json.anomaly_flags, 'MATH_MISMATCH');
assert.ok(flagged[1].json.anomaly_flags.includes('MISSING_VENDOR'));
console.log(`[PASS] Schema valid: invoice_anomaly_router_lite.n8n.json (${wf.nodes.length} built-in core nodes)`);
console.log(`[PASS] Live execution: ${out.length} sample invoices -> ${clean.length} clean, ${flagged.length} flagged for review`);
