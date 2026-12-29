#!/usr/bin/env node
import {existsSync, mkdirSync, readFileSync, writeFileSync} from 'node:fs';
import {dirname, join, resolve} from 'node:path';
import {fileURLToPath, pathToFileURL} from 'node:url';

const packageRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const aiDir = process.env.HX_PAGE_AI_DIR ?? join(packageRoot, 'dist', 'ai');

const readJson = (relativePath) => {
	return JSON.parse(readFileSync(join(aiDir, relativePath), 'utf8'));
};

const readText = (relativePath) => {
	return readFileSync(join(aiDir, relativePath), 'utf8');
};

const requireAiDir = () => {
	if (!existsSync(join(aiDir, 'vocabulary.json'))) {
		console.error(`[hx-page-ai] AI assets not found at ${aiDir}. Run "vp run build:page" (monorepo) or reinstall @hxbl/page.`);
		process.exit(1);
	}
};

const usage = `Usage: hx-page-ai <command> [options]

Commands:
  node <type|factory>        Print one resolved node asset (e.g. $hx-table or flex)
  pattern <name>             Print one pattern by name
  pattern --tag <tag>        List patterns with a tag
  pattern --search <text>    Search patterns by name/when/tags
  api <exportName>           Look up an export in api/index.json and print its group
  api --package <name>       Print one package API file (data, components, page)
  rules [--json]             Print the AI rules (MUST/SHOULD)
  schema                     Print the JSON Schema for JSON page trees
  validate <file.json>       Strictly validate a JSON page tree (exit 1 when invalid)
  init [--dir <dir>] [--skills] [--force]
                             Install HX_PAGE_AI.md, schema and an AGENTS.md section
  skills [--dir <dir>]       Materialize per-pattern skill files under .hx-page-ai/skills
  skill <name>               Print one pattern as a skill markdown file
  help                       Show this help
`;

const getArgValue = (args, flag) => {
	const index = args.indexOf(flag);
	return index === -1 ? (void 0) : args[index + 1];
};

const normalizeNodeFile = (value) => {
	const fileName = value.startsWith('$') ? value.slice(1) : value.replace(/^hx-/, '');
	return `${fileName}.json`;
};

const commandNode = (args) => {
	requireAiDir();
	const query = args[0];
	if (query == null) {
		console.error('Missing node type. Example: hx-page-ai node $hx-table');
		process.exit(1);
	}
	const index = readJson('nodes/index.json');
	const entry = index.nodes.find((item) => item.type === query)
		?? index.nodes.find((item) => item.type === `$${query}`)
		?? index.nodes.find((item) => (item.factories ?? []).includes(query));
	const file = entry == null ? normalizeNodeFile(query) : entry.file.replace(/^nodes\//, '');
	if (!existsSync(join(aiDir, 'nodes', file))) {
		console.error(`[hx-page-ai] Unknown node "${query}". Available: ${index.nodes.map((item) => item.type).join(', ')}`);
		process.exit(1);
	}
	console.log(readText(join('nodes', file)));
};

const findPatterns = (args) => {
	const index = readJson('patterns/index.json');
	const tag = getArgValue(args, '--tag');
	const search = getArgValue(args, '--search');
	if (tag != null) {
		return index.patterns.filter((item) => item.tags.includes(tag));
	}
	if (search != null) {
		const query = search.toLowerCase();
		return index.patterns.filter((item) => {
			return item.name.includes(query)
				|| item.when.toLowerCase().includes(query)
				|| item.tags.some((itemTag) => itemTag.toLowerCase().includes(query));
		});
	}
	const name = args.find((arg) => !arg.startsWith('--'));
	if (name != null) {
		return index.patterns.filter((item) => item.name === name);
	}
	return index.patterns;
};

const commandPattern = (args) => {
	requireAiDir();
	const matches = findPatterns(args);
	if (matches.length === 0) {
		console.error('[hx-page-ai] No pattern matched.');
		process.exit(1);
	}
	const hasFilter = args.some((arg) => arg.startsWith('--tag') || arg.startsWith('--search'));
	if (hasFilter || args.length === 0) {
		for (const item of matches) {
			console.log(`${item.name}\t[${item.kind}/${item.exampleFormat}] tags=${item.tags.join(',')}\n  ${item.when}`);
		}
		return;
	}
	console.log(readText(join('patterns', `${matches[0].name}.json`)));
};

const commandApi = (args) => {
	requireAiDir();
	const packageName = getArgValue(args, '--package');
	if (packageName != null) {
		const shortName = packageName.replace(/^@hxbl\//, '');
		const file = join('api', `${shortName}.json`);
		if (!existsSync(join(aiDir, file))) {
			console.error(`[hx-page-ai] Unknown package "${packageName}". Use data, components or page.`);
			process.exit(1);
		}
		console.log(readText(file));
		return;
	}
	const name = args[0];
	if (name == null) {
		console.error('Missing export name. Example: hx-page-ai api HxSettings');
		process.exit(1);
	}
	const index = readJson('api/index.json');
	const entry = index.exports.find((item) => item.name === name);
	if (entry == null) {
		const similar = index.exports
			.map((item) => item.name)
			.filter((item) => item.toLowerCase().includes(name.toLowerCase()))
			.slice(0, 10);
		console.error(`[hx-page-ai] Unknown export "${name}".${similar.length === 0 ? '' : ` Similar: ${similar.join(', ')}`}`);
		process.exit(1);
	}
	const pkg = readJson(entry.file);
	const group = pkg.groups.find((item) => item.name === entry.group);
	console.log(JSON.stringify({index: entry, package: pkg.name, group}, null, 2));
};

const commandRules = (args) => {
	requireAiDir();
	const vocabulary = readJson('vocabulary.json');
	const rules = vocabulary.rules ?? [];
	if (args.includes('--json')) {
		console.log(JSON.stringify(rules, null, 2));
		return;
	}
	for (const rule of rules) {
		console.log(`${rule.severity.toUpperCase()} ${rule.id} [${rule.category}]: ${rule.rule}`);
		if (rule.wrong != null) {
			console.log(`  wrong: ${rule.wrong}`);
		}
		if (rule.right != null) {
			console.log(`  right: ${rule.right}`);
		}
	}
};

const commandSchema = () => {
	requireAiDir();
	console.log(readText('schema.json'));
};

const commandValidate = async (args) => {
	requireAiDir();
	const file = args.find((arg) => !arg.startsWith('--'));
	if (file == null) {
		console.error('Missing JSON file. Example: hx-page-ai validate page.json');
		process.exit(1);
	}
	const node = JSON.parse(readFileSync(resolve(process.cwd(), file), 'utf8'));
	const candidates = [
		process.env.HX_PAGE_RUNTIME_ENTRY,
		join(packageRoot, 'dist', 'es', 'index.js'),
		join(packageRoot, 'dist', 'esm', 'index.js'),
		join(packageRoot, 'dist', 'hx-page.esm.js')
	].filter((candidate) => candidate != null);
	const entry = candidates.find((candidate) => existsSync(candidate));
	if (entry == null) {
		console.error('[hx-page-ai] Runtime build not found. Run "vp run build:page" (monorepo) or reinstall @hxbl/page.');
		process.exit(1);
	}
	const runtime = await import(pathToFileURL(entry).href);
	if (typeof runtime.configHxPageAiGuidance === 'function') {
		runtime.configHxPageAiGuidance({enabled: false});
	}
	const strict = !args.includes('--no-strict');
	if (typeof runtime.configHxPageValidation === 'function') {
		runtime.configHxPageValidation({enabled: true, strict});
	}
	const result = runtime.validatePage(node).result();
	console.log(JSON.stringify(result, null, 2));
	if (!result.valid) {
		process.exitCode = 1;
	}
};

const skillMarkdown = (pattern) => {
	return [
		'---',
		`name: ${pattern.name}`,
		`description: ${pattern.when.replace(/\n/g, ' ')}`,
		'---',
		'',
		`# ${pattern.name}`,
		'',
		`- kind: ${pattern.kind}`,
		`- exampleFormat: ${pattern.exampleFormat}`,
		`- tags: ${pattern.tags.join(', ')}`,
		`- nodes: ${pattern.nodes.join(', ')}`,
		`- related: ${pattern.related.join(', ')}`,
		'',
		'## When',
		'',
		pattern.when,
		'',
		'## How',
		'',
		pattern.how,
		'',
		'## Example',
		'',
		'```' + (pattern.exampleFormat === 'dsl' ? 'ts' : pattern.exampleFormat === 'typescript' ? 'ts' : 'text'),
		pattern.example,
		'```',
		''
	].join('\n');
};

const writeSkills = (targetDir) => {
	const index = readJson('patterns/index.json');
	const skillsDir = join(targetDir, '.hx-page-ai', 'skills');
	mkdirSync(skillsDir, {recursive: true});
	for (const entry of index.patterns) {
		const pattern = readJson(join('patterns', `${entry.name}.json`));
		writeFileSync(join(skillsDir, `${entry.name}.md`), skillMarkdown(pattern));
	}
	return index.patterns.length;
};

const commandSkills = (args) => {
	requireAiDir();
	const targetDir = resolve(getArgValue(args, '--dir') ?? process.cwd());
	const count = writeSkills(targetDir);
	console.log(`Wrote ${count} skill files to ${join(targetDir, '.hx-page-ai', 'skills')}`);
};

const commandSkill = (args) => {
	requireAiDir();
	const name = args[0];
	if (name == null) {
		console.error('Missing pattern name. Example: hx-page-ai skill data-table-with-criteria');
		process.exit(1);
	}
	const pattern = readJson(join('patterns', `${name}.json`));
	console.log(skillMarkdown(pattern));
};

const upsertAgentsBlock = (targetDir, block) => {
	const agentsPath = join(targetDir, 'AGENTS.md');
	const start = '<!-- hx-page-ai:start -->';
	const end = '<!-- hx-page-ai:end -->';
	const current = existsSync(agentsPath) ? readFileSync(agentsPath, 'utf8') : '';
	const wrapped = `${start}\n${block.trim()}\n${end}`;
	const startIndex = current.indexOf(start);
	const endIndex = current.indexOf(end);
	let next;
	if (startIndex !== -1 && endIndex !== -1 && endIndex > startIndex) {
		next = `${current.slice(0, startIndex)}${wrapped}${current.slice(endIndex + end.length)}`;
	} else if (current.trim().length === 0) {
		next = `${wrapped}\n`;
	} else {
		next = `${current.replace(/\s*$/, '')}\n\n${wrapped}\n`;
	}
	writeFileSync(agentsPath, next);
};

const commandInit = (args) => {
	requireAiDir();
	const targetDir = resolve(getArgValue(args, '--dir') ?? process.cwd());
	mkdirSync(targetDir, {recursive: true});
	const agentsPath = join(targetDir, 'AGENTS.md');
	if (existsSync(agentsPath) && args.includes('--force')) {
		writeFileSync(agentsPath, '');
	}
	writeFileSync(join(targetDir, 'HX_PAGE_AI.md'), readText('bootstrap.md'));
	writeFileSync(join(targetDir, 'hx-page-ai.schema.json'), readText('schema.json'));
	upsertAgentsBlock(targetDir, [
		'## HX Page AI instructions',
		'',
		'Before writing, reviewing or fixing any code that uses `@hxbl/page`, read `HX_PAGE_AI.md` (compact rules, output modes and workflow). The machine-readable assets ship with the package:',
		'',
		'- `node_modules/@hxbl/page/dist/ai/nodes/index.json` then `nodes/<name>.json` (resolved fields per node)',
		'- `node_modules/@hxbl/page/dist/ai/patterns/index.json` then `patterns/<name>.json`',
		'- `node_modules/@hxbl/page/dist/ai/reference.json`, `page-examples.json`, `schema.json`',
		'- `node_modules/@hxbl/page/dist/ai/api/index.json` then `api/<package>.json`',
		'- `node_modules/@hxbl/page/AGENTS.md` and `node_modules/@hxbl/page/README.md`',
		'',
		'Use the CLI when available: `npx hx-page-ai node $hx-table`, `npx hx-page-ai pattern <name>`, `npx hx-page-ai api <name>`, `npx hx-page-ai validate <page.json>`.',
		'Strict unknown-field validation is enabled outside production; fix every validation error before delivering.'
	].join('\n'));
	if (args.includes('--skills')) {
		const count = writeSkills(targetDir);
		console.log(`Installed HX_PAGE_AI.md, hx-page-ai.schema.json, AGENTS.md section and ${count} skills in ${targetDir}`);
	} else {
		console.log(`Installed HX_PAGE_AI.md, hx-page-ai.schema.json and AGENTS.md section in ${targetDir}`);
	}
};

const main = async () => {
	const [command, ...args] = process.argv.slice(2);
	switch (command) {
		case 'node': {
			commandNode(args);
			return;
		}
		case 'pattern': {
			commandPattern(args);
			return;
		}
		case 'api': {
			commandApi(args);
			return;
		}
		case 'rules': {
			commandRules(args);
			return;
		}
		case 'schema': {
			commandSchema();
			return;
		}
		case 'validate': {
			await commandValidate(args);
			return;
		}
		case 'init': {
			commandInit(args);
			return;
		}
		case 'skills': {
			commandSkills(args);
			return;
		}
		case 'skill': {
			commandSkill(args);
			return;
		}
		case 'help':
		case '--help':
		case '-h': {
			console.log(usage);
			return;
		}
		default: {
			if (command != null) {
				console.error(`[hx-page-ai] Unknown command "${command}".\n`);
			}
			console.log(usage);
			process.exitCode = command == null ? 0 : 1;
		}
	}
};

await main();
