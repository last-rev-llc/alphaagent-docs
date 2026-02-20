import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const repoRoot = path.resolve(fileURLToPath(new URL('..', import.meta.url)));
const catalogPath = path.join(repoRoot, 'src', 'data', 'integration-catalog.json');
const docsDir = path.join(repoRoot, 'docs', 'integrations');

const catalog = JSON.parse(fs.readFileSync(catalogPath, 'utf8'));
const missing = [];

for (const integration of catalog) {
  const docPath = path.join(docsDir, `${integration.id}.md`);
  if (!fs.existsSync(docPath)) {
    missing.push(docPath);
  }
}

if (missing.length > 0) {
  console.error('Missing integration docs:');
  for (const file of missing) {
    console.error(`- ${path.relative(repoRoot, file)}`);
  }
  process.exit(1);
}

console.log(`Validated ${catalog.length} integration docs.`);
