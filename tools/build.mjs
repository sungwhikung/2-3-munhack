// index.html 안에서 쓰인 Tailwind 클래스만 골라 CSS를 만들고,
// <style id="app-css"> 블록에 인라인으로 넣는다. (CDN 없이 오프라인 동작)
// 사용법: cd tools && npm install && npm run build
import { readFileSync, writeFileSync, mkdtempSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const htmlPath = join(here, '..', 'index.html');
const START = '/* build:css:start */';
const END = '/* build:css:end */';

const html = readFileSync(htmlPath, 'utf8');
const s = html.indexOf(START), e = html.indexOf(END);
if (s < 0 || e < 0) throw new Error('index.html에 build:css 표시가 없습니다.');

const tmp = mkdtempSync(join(tmpdir(), 'munhack-'));
const scanPath = join(tmp, 'scan.html');
writeFileSync(scanPath, html.slice(0, s) + html.slice(e)); // 기존 CSS는 스캔에서 제외

const cfgPath = join(tmp, 'tailwind.config.cjs');
writeFileSync(cfgPath,
  `const base = require(${JSON.stringify(join(here, 'tailwind.config.cjs'))});\n` +
  `module.exports = { ...base, content: [${JSON.stringify(scanPath)}] };\n`);

const outPath = join(tmp, 'out.css');
execFileSync(join(here, 'node_modules', '.bin', 'tailwindcss'),
  ['-c', cfgPath, '-i', join(here, 'input.css'), '-o', outPath, '--minify'],
  { stdio: 'inherit' });

const css = readFileSync(outPath, 'utf8').trim();
writeFileSync(htmlPath, html.slice(0, s) + START + '\n' + css + '\n' + html.slice(e));
console.log(`CSS ${css.length.toLocaleString()} bytes → index.html`);
