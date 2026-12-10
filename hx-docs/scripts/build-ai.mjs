// Generates the AI-oriented documentation after `vp build`:
//   dist/llms.txt          - index: one line per page
//   dist/llms-full.txt     - every page concatenated
//   dist/<page-url>.md     - the full markdown of one page at its URL + ".md"
// Page markdown = the page's sections concatenated, with <Demo id="x"/> tags
// replaced by the demo's TypeScript source in a fenced block.
import {readFileSync, readdirSync, statSync, writeFileSync, mkdirSync, existsSync} from 'node:fs';
import {join, resolve, dirname} from 'node:path';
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
		for (const name of readdirSync(demosDir).filter(file => file.endsWith('.tsx')).sort()) {
			const id = name.replace(/\.tsx$/, '');
			const source = readFileSync(join(demosDir, name), 'utf8');
			parts.push(`\n#### Demo: ${id}\n\n\`\`\`tsx\n${source.trim()}\n\`\`\`\n`);
		}
	}
	return parts.join('\n').replace(/^\s*<Demo[^>]*\/>\s*$/gm, '');
};

const pages = collectPages(contentDir);

const indexLines = ['# hx - React components', '', 'Lightweight design-system driven React component libraries for enterprise applications.', ''];
const fullParts = [];

for (const page of pages) {
	const meta = JSON.parse(readFileSync(join(page.dir, 'page.json'), 'utf8'));
	const [lang, ...contentParts] = page.id.split('/');
	const fallbackDir = lang === 'en' ? (void 0) : join(contentDir, 'en', ...contentParts);
	const markdown = renderPage(page.dir, fallbackDir);
	const url = `/${page.id}`;
	indexLines.push(`- [${meta.title}](${url}.md)${meta.description == null ? '' : `: ${meta.description}`}`);
	fullParts.push(`---\n# ${meta.title} (${url})\n\n${markdown}`);
	mkdirSync(join(distDir, page.id), {recursive: true});
	writeFileSync(join(distDir, `${page.id}.md`), markdown);
}

writeFileSync(join(distDir, 'llms.txt'), `${indexLines.join('\n')}\n`);
writeFileSync(join(distDir, 'llms-full.txt'), `${fullParts.join('\n')}\n`);
console.log(`AI docs: ${pages.length} pages -> dist/llms.txt, dist/llms-full.txt, dist/<page>.md`);
