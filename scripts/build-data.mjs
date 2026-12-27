// data/*.json을 묶어 data.js를 만듦. 사용법: node scripts/build-data.mjs
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
const root = new URL('..', import.meta.url);
const out = {};
for (const f of readdirSync(new URL('data/', root)).filter((n) => n.endsWith('.json')).sort()) {
  out[f.slice(0, -5)] = JSON.parse(readFileSync(new URL('data/' + f, root), 'utf8'));
}
writeFileSync(new URL('data.js', root), '// scripts/build-data.mjs가 만든 파일. 직접 고치지 말고 data/*.json을 고칠 것\nwindow.DASH_DATA = ' + JSON.stringify(out) + ';\n');
console.log(Object.keys(out).length + '개 데이터셋');
