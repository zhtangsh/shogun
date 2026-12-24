const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const dist = process.argv[2];
assert(dist, 'Pass the Shogun build output directory');
const read = (name) => fs.readFileSync(path.join(dist, name), 'utf8');
const runtimePath = read('index.html').match(/<script[^>]*src="\/(umi\.[a-f0-9]+\.js)"/);
assert(runtimePath, 'The build index must reference the hashed Umi runtime');
assert.notEqual(runtimePath[1], 'umi.3e05b4997c8c.js', 'Normal releases must build from source');
const runtime = read(runtimePath[1]);

const expected = [
  ['futureNameCodeExposure', 'FutureNameCodeExposureQuery', 'nameCodeExposure/list'],
  ['strategyPnl', 'FutureStrategyPnlOverview', 'strategy/pnl'],
  ['futureNameCodePnl', 'FutureNameCodePnlQuery', 'nameCodePnl/list'],
];

for (const [route, component, endpoint] of expected) {
  assert(runtime.includes('/futureTradeAnalysis/' + route), `Missing CTA route ${route}`);
  const prefix = `p__FutureTradeAnalysis__${component}__index.`;
  const activeAssets = fs.readdirSync(dist).filter((file) => {
    if (!file.startsWith(prefix) || !file.endsWith('.async.js')) return false;
    const hash = file.slice(prefix.length, -'.async.js'.length);
    return runtime.includes('"' + hash + '"');
  });
  assert.equal(activeAssets.length, 1, `Expected an active JS asset for ${route}`);
  const chunk = read(activeAssets[0]);
  assert(chunk.includes('/api/v1/future/ctp/' + endpoint), `Missing API for ${route}`);
  if (route === 'futureNameCodeExposure') {
    assert(chunk.includes('defaultActiveKey:"settlementExposure"'), 'Missing default settlement tab');
    assert(chunk.includes('/api/v1/future/risk/contractVolumeList'), 'Missing signal preview');
  }
}

console.log('Shogun build includes settlement exposure as the default tab and the CTA read APIs');
