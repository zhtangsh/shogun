const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const [dist, fixturePath] = process.argv.slice(2);
const fixture = JSON.parse(fs.readFileSync(fixturePath, 'utf8'));
const chunk = fs.readdirSync(dist).find((file) => file.startsWith('p__'));
const queue = [];
const browser = { API: { BACKEND_URL: 'http://simnow.test' } };
vm.runInNewContext(fs.readFileSync(path.join(dist, chunk), 'utf8'), {
  window: browser,
  self: { webpackChunkshogun: queue },
});
const exportsByModule = queue[0][1];
const table = Symbol('ProTable');
const tabs = Symbol('Tabs');
const requests = [];
function requireModule(id) {
  if (id === 85893) return { Fragment: Symbol('Fragment'), jsx: (type, props) => ({ type, props }) };
  if (id === 67294) return { useRef: () => ({}) };
  if (id === 23482) return { Z: table };
  if (id === 48096) return { Z: tabs };
  if (id === 27484) return () => ({ format: () => '2026-12-24' });
  if (id === 80854) return { request: async (url, options) => {
    assert.equal(url, 'http://simnow.test/api/v1/future/ctp/nameCodeExposure/list');
    assert.equal(options.method, 'GET');
    requests.push(options.params.recordDate);
    return fixture[options.params.recordDate] || { status: 1 };
  } };
  if (exportsByModule[id]) {
    const exports = {};
    exportsByModule[id](null, exports, requireModule);
    return exports;
  }
  return {};
}
requireModule.r = () => {};
requireModule.d = (target, values) => {
  for (const key of Object.keys(values)) Object.defineProperty(target, key, { get: values[key] });
};
requireModule.n = (value) => () => value;

function find(node, type) {
  if (!node || !node.props) return undefined;
  return node.type === type ? node : find(node.props.children, type);
}

async function testPage() {
  const page = find(requireModule(14464).default(), tabs);
  assert.equal(page.props.defaultActiveKey, 'settlementExposure');
  assert.equal(page.props.items[0].label, '日终品种敞口');
  assert.equal(page.props.items[1].key, 'contractVolume');
  assert.equal(page.props.items[1].label, '最新信号权重和手数');
  const historical = page.props.items[0].children.type();
  assert.equal(historical.type, table);
  const date = historical.props.columns.find((column) => column.dataIndex === 'tradingDay');
  assert.equal(date.valueType, 'date');
  for (const payload of Object.values(fixture)) {
    const result = await historical.props.request({ tradingDay: date.search.transform(payload.summary.day) });
    assert.equal(result.success, true);
    assert.equal(result.data.length, 36);
    assert.equal(new Set(result.data.map((row) => row[historical.props.rowKey])).size, 36);
    assert.equal(result.data.reduce((total, row) => total + Number(row.exposure), 0), Number(payload.summary.total));
    console.log(payload.summary.day, 'settlement tab returned', result.data.length, 'products');
  }
  assert.equal(requests.length, 2);
  assert.equal((await historical.props.request({})).success, false);
}
testPage().catch((error) => { console.error(error); process.exitCode = 1; });
