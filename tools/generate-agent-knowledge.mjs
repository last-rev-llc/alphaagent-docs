import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const repoRoot = path.resolve(fileURLToPath(new URL('..', import.meta.url)));
const docsRoot = path.join(repoRoot, 'docs');
const outputDir = path.join(repoRoot, 'agent-knowledge');
const outputFile = path.join(outputDir, 'agent-knowledge.json');
const versionFile = path.join(outputDir, 'VERSION.txt');
const packageJsonPath = path.join(repoRoot, 'package.json');

function walk(dir) {
  const entries = fs.readdirSync(dir, {withFileTypes: true});
  const files = [];

  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);

    if (entry.isDirectory()) {
      files.push(...walk(fullPath));
      continue;
    }

    if (entry.name.endsWith('.md') || entry.name.endsWith('.mdx')) {
      files.push(fullPath);
    }
  }

  return files;
}

function parseDoc(content) {
  const lines = content.split('\n');
  const payload = {
    title: '',
    description: '',
    excerpt: '',
  };

  let bodyStart = 0;

  if (lines[0] === '---') {
    let i = 1;
    while (i < lines.length && lines[i] !== '---') {
      const line = lines[i];
      const separator = line.indexOf(':');
      if (separator > -1) {
        const key = line.slice(0, separator).trim();
        const value = line.slice(separator + 1).trim();

        if (key === 'title') {
          payload.title = value;
        }

        if (key === 'description') {
          payload.description = value;
        }
      }
      i += 1;
    }
    bodyStart = i + 1;
  }

  const bodyLines = lines
    .slice(bodyStart)
    .map((line) => line.trim())
    .filter((line) => line.length > 0 && !line.startsWith('#') && !line.startsWith('import '));

  payload.excerpt = bodyLines.slice(0, 3).join(' ').slice(0, 320);
  return payload;
}

function buildKnowledge() {
  const packageJson = JSON.parse(fs.readFileSync(packageJsonPath, 'utf8'));
  const docFiles = walk(docsRoot).sort();

  const docs = docFiles.map((filePath) => {
    const content = fs.readFileSync(filePath, 'utf8');
    const parsed = parseDoc(content);
    const relativePath = path.relative(repoRoot, filePath).replaceAll(path.sep, '/');
    const routePath = relativePath
      .replace(/^docs\//, '')
      .replace(/\.mdx?$/, '')
      .replace(/^getting-started\/welcome$/, '');

    return {
      source: relativePath,
      route: routePath ? `/${routePath}` : '/',
      title: parsed.title || relativePath,
      description: parsed.description,
      excerpt: parsed.excerpt,
    };
  });

  return {
    schemaVersion: 1,
    generatedAt: new Date().toISOString(),
    docsSiteVersion: packageJson.version,
    docsCount: docs.length,
    docs,
  };
}

fs.mkdirSync(outputDir, {recursive: true});
const knowledge = buildKnowledge();
fs.writeFileSync(outputFile, `${JSON.stringify(knowledge, null, 2)}\n`);
fs.writeFileSync(versionFile, `${knowledge.docsSiteVersion}\n`);

console.log(`Generated ${path.relative(repoRoot, outputFile)} (${knowledge.docsCount} docs)`);
