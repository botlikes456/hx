// Verifies that the Recommended Patterns table of every localized
// ai-vocabulary page lists exactly the patterns defined in the page vocabulary,
// in the same order.
//
// Run: node scripts/check-ai-patterns.mjs
import {readFileSync} from 'node:fs';
import {dirname, join, resolve} from 'node:path';
import {fileURLToPath} from 'node:url';

const docsRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const repoRoot = resolve(docsRoot, '..');
const contentDir = join(docsRoot, 'content');
const vocabularySource = join(repoRoot, 'hx-page', 'ai', 'vocabulary.ts');
const languages = JSON.parse(readFileSync(join(docsRoot, 'languages.json'), 'utf8')).map(language => language.code);
const anchor = '| `reactive-model-and-inherited-binding` |';

const vocabulary = readFileSync(vocabularySource, 'utf8');
const patternsMatch = vocabulary.match(/const PATTERNS: readonly UsagePattern\[\] = \[([\s\S]*?)\n\];/);
if (patternsMatch == null) {
	throw new Error(`Could not locate PATTERNS in ${vocabularySource}`);
}
const patternNames = [...patternsMatch[1].matchAll(/^\t\tname: '([^']+)',$/gm)].map(match => match[1]);
if (patternNames.length === 0) {
	throw new Error(`No pattern names found in ${vocabularySource}`);
}

const tableNames = (text) => {
	const lines = text.split('\n');
	const anchorIndex = lines.findIndex(line => line.startsWith(anchor));
	if (anchorIndex === -1) {
		return [];
	}
	let start = anchorIndex;
	while (start > 0 && lines[start - 1].startsWith('|')) {
		start -= 1;
	}
	let end = anchorIndex;
	while (end + 1 < lines.length && lines[end + 1].startsWith('|')) {
		end += 1;
	}
	const names = [];
	for (let index = start; index <= end; index += 1) {
		const match = lines[index].match(/^\| `([^`]+)` \|/);
		if (match != null) {
			names.push(match[1]);
		}
	}
	return names;
};

const problems = [];
for (const language of languages) {
	const file = join(contentDir, language, 'page', 'ai-vocabulary', 'sections', '01-ai-vocabulary.mdx');
	const names = tableNames(readFileSync(file, 'utf8'));
	if (names.length === 0) {
		problems.push(`[${language}] Recommended Patterns table not found`);
		continue;
	}
	const missing = patternNames.filter(name => !names.includes(name));
	const extra = names.filter(name => !patternNames.includes(name));
	if (missing.length > 0) {
		problems.push(`[${language}] missing patterns: ${missing.join(', ')}`);
	}
	if (extra.length > 0) {
		problems.push(`[${language}] unknown patterns: ${extra.join(', ')}`);
	}
	if (missing.length === 0 && extra.length === 0 && JSON.stringify(names) !== JSON.stringify(patternNames)) {
		problems.push(`[${language}] patterns are out of order`);
	}
}

if (problems.length === 0) {
	console.log(`AI pattern tables OK for: ${languages.join(', ')} (${patternNames.length} patterns)`);
} else {
	console.log(`${problems.length} AI pattern table problem(s):`);
	for (const problem of problems) {
		console.log(`- ${problem}`);
	}
	process.exitCode = 1;
}
