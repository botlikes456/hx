// Generates the AI-oriented documentation after `vp build`:
//   dist/llms.txt                - English index (one line per English page) + AI asset pointers
//   dist/llms-full.txt           - English pages concatenated
//   dist/llms-<lang>.txt         - per-language index
//   dist/llms-full-<lang>.txt    - per-language pages concatenated
//   dist/<page-url>.md           - the full markdown of one page at its URL + ".md"
// Page markdown = the page's sections concatenated, with <Demo id="x"/> tags
// replaced by the demo's TypeScript source in a fenced block.
import {existsSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync} from 'node:fs';
import {dirname, join, resolve} from 'node:path';
import {fileURLToPath} from 'node:url';

const docsRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const contentDir = join(docsRoot, 'content');
const distDir = join(docsRoot, 'dist');

const collectPages = (dir, prefix = '') => {
	const entries = [];
	for (const name of readdirSync(dir)) {
		const full = join(dir, name);
		if (!statSync(full).isDirectory()) {
			continue;
		}
		const id = prefix === '' ? name : `${prefix}/${name}`;
		if (existsSync(join(full, 'page.json'))) {
			entries.push({id, dir: full});
		}
		entries.push(...collectPages(full, id));
	}
	return entries;
};

const readSection = (file) => readFileSync(file, 'utf8')
	// section files carry no frontmatter today, but strip it if one appears
	.replace(/^---\n[\s\S]*?\n---\n/, '');

const renderPage = (dir, fallbackDir) => {
	const sectionsDir = join(dir, 'sections');
	const parts = [];
	if (existsSync(sectionsDir)) {
		for (const name of readdirSync(sectionsDir).sort()) {
			parts.push(readSection(join(sectionsDir, name)));
		}
	}
	// inline demo sources so AI consumers see the code without running anything;
	// translated pages reuse the English demos instead of duplicating them
	const demosDir = existsSync(join(dir, 'demos'))
		? join(dir, 'demos')
		: (fallbackDir == null ? join(dir, 'demos') : join(fallbackDir, 'demos'));
	if (existsSync(demosDir)) {
		for (const name of readdirSync(demosDir).filter((file) => file.endsWith('.tsx')).sort()) {
			const id = name.replace(/\.tsx$/, '');
			const source = readFileSync(join(demosDir, name), 'utf8');
			parts.push(`\n#### Demo: ${id}\n\n\`\`\`tsx\n${source.trim()}\n\`\`\`\n`);
		}
	}
	return parts.join('\n').replace(/^\s*<Demo[^>]*\/>\s*$/gm, '');
};

const pages = collectPages(contentDir);
const byLanguage = new Map();
for (const page of pages) {
	const [lang, ...contentParts] = page.id.split('/');
	const meta = JSON.parse(readFileSync(join(page.dir, 'page.json'), 'utf8'));
	const fallbackDir = lang === 'en' ? (void 0) : join(contentDir, 'en', ...contentParts);
	const markdown = renderPage(page.dir, fallbackDir);
	const url = `/${page.id}`;
	mkdirSync(join(distDir, page.id), {recursive: true});
	writeFileSync(join(distDir, `${page.id}.md`), markdown);
	const entry = {id: page.id, url, meta, markdown};
	if (!byLanguage.has(lang)) {
		byLanguage.set(lang, []);
	}
	byLanguage.get(lang).push(entry);
}

const aiAssetLines = [
	'',
	'## AI assets (ship with @hxbl/page)',
	'',
	'- `node_modules/@hxbl/page/AGENTS.md` — agent checklist',
	'- `node_modules/@hxbl/page/dist/ai/bootstrap.md` — compact MUST/SHOULD rules, output modes and workflow',
	'- `node_modules/@hxbl/page/dist/ai/nodes/index.json` then `nodes/<name>.json` — resolved per-node fields',
	'- `node_modules/@hxbl/page/dist/ai/patterns/index.json` then `patterns/<name>.json` — recipes and workflows',
	'- `node_modules/@hxbl/page/dist/ai/reference.json` — exact metrics and behavior rules',
	'- `node_modules/@hxbl/page/dist/ai/page-examples.json` — complete design JSON -> DSL examples',
	'- `node_modules/@hxbl/page/dist/ai/api/index.json` then `api/<package>.json` — runtime export catalog',
	'- `node_modules/@hxbl/page/dist/ai/schema.json` — JSON Schema for JSON page trees',
	'- `npx hx-page-ai validate page.json` — strict validation CLI',
	''
];

const writeLanguageDocs = (lang, entries, suffix = '') => {
	const indexLines = [
		'# hx - React components',
		'',
		`Lightweight design-system driven React component libraries for enterprise applications. Language: ${lang}.`,
		'',
		...entries.map((entry) => `- [${entry.meta.title}](${entry.url}.md)${entry.meta.description == null ? '' : `: ${entry.meta.description}`}`),
		...aiAssetLines
	];
	const fullParts = entries.map((entry) => `---\n# ${entry.meta.title} (${entry.url})\n\n${entry.markdown}`);
	writeFileSync(join(distDir, `llms${suffix}.txt`), `${indexLines.join('\n')}\n`);
	writeFileSync(join(distDir, `llms-full${suffix}.txt`), `${fullParts.join('\n')}\n`);
};

const english = byLanguage.get('en') ?? [];
writeLanguageDocs('en', english);
let totalIndexes = 1;
for (const [lang, entries] of [...byLanguage.entries()].sort(([a], [b]) => a.localeCompare(b))) {
	if (lang === 'en') {
		continue;
	}
	writeLanguageDocs(lang, entries, `-${lang}`);
	totalIndexes += 1;
}
console.log(`AI docs: ${pages.length} pages across ${byLanguage.size} languages -> dist/llms.txt (en), dist/llms-<lang>.txt (${totalIndexes} indexes), dist/llms-full*.txt, dist/<page>.md`);
