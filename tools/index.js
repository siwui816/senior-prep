// 重新產生 index.html 裡的 <script> 清單（所有年級 g11-、g12-… 的資料檔），並把所有 ?v= 加 1：node tools/index.js
const fs = require('fs'), path = require('path'), ROOT = path.join(__dirname, '..');
const f = path.join(ROOT, 'index.html'); let s = fs.readFileSync(f, 'utf8');
const v = Math.max(0, ...[...s.matchAll(/\?v=(\d+)/g)].map(m => +m[1])) + 1;
const ls = d => fs.readdirSync(path.join(ROOT, d)).filter(x => /^g\d+-.+\.js$/.test(x)).sort().map(x => `${d}/${x}`);
let list = [...ls('data'), ...ls('data/sets'), ...ls('data/units')];
/* 分批上線：LIVE=chemistry,english 只放這些科的重點卡與模擬卷；UNITS=g10-chemistry-e3,… 另外列出要放的單元考檔。沒設 LIVE 就全部放。 */
if (process.env.LIVE) { const L = process.env.LIVE.split(','), U = (process.env.UNITS || '').split(',');
  list = list.filter(p => { const b = path.basename(p, '.js'); return p.includes('/units/') ? U.includes(b) : L.some(id => new RegExp(`^g\\d+-${id}(-\\d)?$`).test(b)); }); }
const tags = list.map(p => `<script src="${p}?v=${v}"></script>`).join('\n');
s = s.replace(/<!-- data -->[\s\S]*?<!-- \/data -->/, `<!-- data -->\n${tags}\n<!-- /data -->`).replace(/\?v=\d+/g, `?v=${v}`);
fs.writeFileSync(f, s);
console.log(`index.html：${list.length} 個資料檔，版本 v=${v}`);
