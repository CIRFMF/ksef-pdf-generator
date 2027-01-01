import { copyFileSync } from 'node:fs';

const name = 'ksef-pdf-generator';

for (const file of ['package.json','readme.md','LICENSE']) {
    copyFileSync(file, `dist/${file}`);
}

copyFileSync(`dist/${name}.umd.cjs`, `dist/${name}.umd.min.js`);