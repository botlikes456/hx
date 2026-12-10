// Structural check for translated content: compares every non-English language
// against the English tree and reports missing files or accidentally translated
// code, demo ids, links or headings.
//
// Run: node scripts/check-translations.mjs
import {existsSync, readFileSync, readdirSync, statSync} from 'node:fs';
import {dirname, join, resolve} from 'node:path';
import {fileURLToPath} from 'node:url';

const docsRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const contentDir = join(docsRoot, 'content');
const languages = JSON.parse(readFileSync(join(docsRoot, 'languages.json'), 'utf8')).map(language => language.code);
const baseLanguage = 'en';

const collectPages = (dir, prefix = '') => {
	const pages = [];
	for (const name of readdirSync(dir)) {
		const full = join(dir, name);
		if (!statSync(full).isDirectory()) {
			continue;
		}
		const id = prefix === '' ? name : `${prefix}/${name}`;
		if (existsSync(join(full, 'page.json'))) {
			pages.push({id, dir: full});
		}
		pages.push(...collectPages(full, id));
	}
	return pages;
};

const sectionFiles = (dir) => {
	const sections = join(dir, 'sections');
	return existsSync(sections)
		? readdirSync(sections).filter(name => name.endsWith('.mdx')).sort()
		: [];
};

const codeBlocks = (text) => [...text.matchAll(/```[^\n]*\n[\s\S]*?```/g)].map(match => match[0].trim());
const demoIds = (text) => [...text.matchAll(/<Demo\s+id="([^"]+)"/g)].map(match => match[1]).sort((a, b) => a.localeCompare(b));
const links = (text) => [...text.matchAll(/\]\(([^)\s]+)\)/g)].map(match => match[1]).sort((a, b) => a.localeCompare(b));
const headings = (text) => text.split('\n').filter(line => /^#{1,6}\s/.test(line)).length;

const enPages = collectPages(join(contentDir, baseLanguage));
const problems = [];

for (const language of languages.filter(code => code !== baseLanguage)) {
	const languageDir = join(contentDir, language);
	for (const page of enPages) {
		const relativeId = page.id;
		const targetDir = join(languageDir, ...relativeId.split('/'));
		const englishMeta = JSON.parse(readFileSync(join(page.dir, 'page.json'), 'utf8'));
		const targetMetaPath = join(targetDir, 'page.json');
		if (!existsSync(targetMetaPath)) {
			problems.push(`[${language}] missing page.json: ${relativeId}`);
			continue;
		}
		const targetMeta = JSON.parse(readFileSync(targetMetaPath, 'utf8'));
		for (const key of Object.keys(englishMeta)) {
			if (!(key in targetMeta)) {
				problems.push(`[${language}] page.json missing key "${key}": ${relativeId}`);
			}
		}
		const targetSections = sectionFiles(targetDir);
		if (targetSections.length > 0) {
			const firstText = readFileSync(join(targetDir, 'sections', targetSections[0]), 'utf8');
			const h1 = firstText.match(/^# (.+)$/m)?.[1];
			if (h1 != null && h1 !== targetMeta.title) {
				problems.push(`[${language}] page title "${targetMeta.title}" does not match H1 "${h1}": ${relativeId}`);
			}
		}
		for (const file of sectionFiles(page.dir)) {
			// generated at build time; not present in a clean checkout
			if (file === '01-changelog.mdx' && relativeId === 'changelog/overview') {
				continue;
			}
			const englishText = readFileSync(join(page.dir, 'sections', file), 'utf8');
			const targetPath = join(targetDir, 'sections', file);
			if (!existsSync(targetPath)) {
				problems.push(`[${language}] missing section: ${relativeId}/sections/${file}`);
				continue;
			}
			const targetText = readFileSync(targetPath, 'utf8');
			const englishCode = codeBlocks(englishText);
			const targetCode = codeBlocks(targetText);
			if (JSON.stringify(englishCode) !== JSON.stringify(targetCode)) {
				problems.push(`[${language}] code blocks changed: ${relativeId}/sections/${file}`);
			}
			const englishDemos = demoIds(englishText);
			const targetDemos = demoIds(targetText);
			if (JSON.stringify(englishDemos) !== JSON.stringify(targetDemos)) {
				problems.push(`[${language}] <Demo> ids changed: ${relativeId}/sections/${file}`);
			}
			const englishLinks = links(englishText);
			const targetLinks = links(targetText);
			if (JSON.stringify(englishLinks) !== JSON.stringify(targetLinks)) {
				problems.push(`[${language}] link targets changed: ${relativeId}/sections/${file}`);
			}
			const englishHeadings = headings(englishText);
			const targetHeadings = headings(targetText);
			if (englishHeadings !== targetHeadings) {
				problems.push(`[${language}] heading count ${englishHeadings} -> ${targetHeadings}: ${relativeId}/sections/${file}`);
			}
		}
	}
}

if (problems.length === 0) {
	console.log(`Translations OK for: ${languages.filter(code => code !== baseLanguage).join(', ') || '(none)'}`);
} else {
	console.log(`${problems.length} translation problem(s):`);
	for (const problem of problems) {
		console.log(`- ${problem}`);
	}
	process.exitCode = 1;
}
