import {execFileSync} from 'node:child_process';
import {existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join, resolve} from 'node:path';
import {afterEach, describe, expect, it, vi} from 'vitest';
import {buildAiAssets, NODES, resolveNodeFields} from '../ai/vocabulary';
import {writeVocabulary} from '../ai/write';

const pageDir = process.cwd().endsWith('hx-page') ? process.cwd() : resolve(process.cwd(), 'hx-page');
const cliPath = resolve(pageDir, 'ai/cli.mjs');
const packageJson = JSON.parse(readFileSync(join(pageDir, 'package.json'), 'utf8')) as {
	readonly version: string;
	readonly exports: Record<string, unknown>;
	readonly bin: Record<string, string>;
	readonly files: readonly string[];
};
const assets = buildAiAssets('0.0.0');

const tempDirs: string[] = [];
const makeTempDir = (): string => {
	const dir = mkdtempSync(join(tmpdir(), 'hx-page-ai-'));
	tempDirs.push(dir);
	return dir;
};

afterEach(() => {
	vi.restoreAllMocks();
	while (tempDirs.length > 0) {
		rmSync(tempDirs.pop() as string, {recursive: true, force: true});
	}
});

describe('AI asset split files', () => {
	it('resolves every node field so per-node assets are self-contained', () => {
		expect(assets.nodes.index.nodes.length).toBe(NODES.length);
		for (const node of NODES) {
			const fileName = `${node.type.replace(/^\$/, '')}.json`;
			const asset = assets.nodes.files[fileName];
			expect(asset, fileName).toBeDefined();
			expect(asset.type).toBe(node.type);
			expect(asset.fields.length).toBe(node.fields.length);
			for (const field of asset.fields) {
				expect(field.type, `${node.type}.${field.name} type`).toBeTruthy();
				expect(field.description, `${node.type}.${field.name} description`).toBeTruthy();
				expect('ref' in field).toBe(false);
				expect(field.required === true || field.optional === true, `${node.type}.${field.name} required/optional`).toBe(true);
			}
			const indexEntry = assets.nodes.index.nodes.find((entry) => entry.type === node.type);
			expect(indexEntry?.file).toBe(`nodes/${fileName}`);
			expect(indexEntry?.required_fields).toEqual(asset.fields.filter((field) => field.required === true).map((field) => field.name));
		}
		expect(assets.nodes.index.nodes.every((entry) => entry.file.startsWith('nodes/'))).toBe(true);
		// resolveNodeFields is the same merge used by the vocabulary
		for (const node of assets.vocabulary.nodes) {
			const resolved = resolveNodeFields(node, assets.vocabulary.shared_fields);
			expect(resolved.every((field) => field.type != null && field.description != null)).toBe(true);
		}
	});

	it('splits patterns into an index and one file per pattern with the same names', () => {
		const indexNames = assets.patterns_split.index.patterns.map((entry) => entry.name);
		expect(indexNames).toEqual(assets.patterns.patterns.map((pattern) => pattern.name));
		for (const entry of assets.patterns_split.index.patterns) {
			expect(entry.file).toBe(`patterns/${entry.name}.json`);
			const pattern = assets.patterns_split.files[`${entry.name}.json`];
			expect(pattern).toBeDefined();
			expect(pattern.when).toBe(entry.when);
			expect(pattern.tags).toEqual(entry.tags);
		}
	});

	it('splits the API catalog into an export lookup index and per-package files', () => {
		const index = assets.api_split.index;
		const listed = index.exports.map((entry) => entry.name).sort();
		const expected = assets.api.packages.flatMap((pkg) => pkg.groups.flatMap((group) => group.exports.map((entry) => entry.name))).sort();
		expect(listed).toEqual(expected);
		expect(new Set(listed).size).toBe(listed.length);
		for (const entry of index.exports) {
			expect(entry.file).toMatch(/^api\/(data|components|page)\.json$/);
			expect(assets.api_split.packages[entry.file.replace(/^api\//, '').replace(/\.json$/, '')]).toBeDefined();
		}
	});

	it('generates a compact bootstrap and JSON Schema covering every node type', () => {
		expect(assets.bootstrap.length).toBeGreaterThan(2000);
		expect(assets.bootstrap).toContain('MUST rules');
		expect(assets.bootstrap).toContain('Output modes');
		expect(assets.bootstrap).toContain('hx-page-ai validate');
		for (const rule of assets.vocabulary.rules) {
			expect(assets.bootstrap).toContain(rule.id);
		}
		const schema = assets.schema as {readonly $defs: Record<string, unknown>; readonly oneOf?: unknown};
		const defs = schema.$defs;
		expect(defs.content).toBeDefined();
		const nodeDefs = Object.keys(defs).filter((name) => name.startsWith('node_'));
		expect(nodeDefs.length).toBe(NODES.length);
		for (const node of NODES) {
			const defName = `node_${node.type.replace(/[^a-zA-Z0-9]/g, '_')}`;
			const def = defs[defName] as {readonly properties: Record<string, {readonly const?: string}>; readonly additionalProperties: boolean};
			expect(def.properties.$nodeType.const, defName).toBe(node.type);
			expect(def.additionalProperties).toBe(false);
		}
	});

	it('exposes rules with unique ids and wrong/right guidance', () => {
		const ids = assets.vocabulary.rules.map((rule) => rule.id);
		expect(new Set(ids).size).toBe(ids.length);
		expect(ids.length).toBeGreaterThanOrEqual(25);
		expect(assets.vocabulary.rules.some((rule) => rule.severity === 'must' && rule.wrong != null && rule.right != null)).toBe(true);
	});

	it('ships package exports and files for every new AI asset', () => {
		expect(packageJson.exports['./AGENTS.md']).toBe('./AGENTS.md');
		expect(packageJson.exports['./ai/bootstrap.md']).toBe('./dist/ai/bootstrap.md');
		expect(packageJson.exports['./ai/schema.json']).toBe('./dist/ai/schema.json');
		expect(packageJson.exports['./ai/nodes/index.json']).toBe('./dist/ai/nodes/index.json');
		expect(packageJson.exports['./ai/patterns/index.json']).toBe('./dist/ai/patterns/index.json');
		expect(packageJson.exports['./ai/api/index.json']).toBe('./dist/ai/api/index.json');
		expect(packageJson.bin['hx-page-ai']).toBe('./ai/cli.mjs');
		expect(packageJson.files).toContain('AGENTS.md');
		expect(packageJson.files).toContain('ai');
	});

	it('keeps dist/ai (when present) at the package version', () => {
		const distDir = join(pageDir, 'dist', 'ai');
		if (!existsSync(join(distDir, 'vocabulary.json'))) {
			return;
		}
		const distVocabulary = JSON.parse(readFileSync(join(distDir, 'vocabulary.json'), 'utf8')) as {readonly version: string};
		expect(distVocabulary.version).toBe(packageJson.version);
		const distSchema = JSON.parse(readFileSync(join(distDir, 'schema.json'), 'utf8')) as {readonly $id: string};
		expect(distSchema.$id).toContain(packageJson.version);
	});
});

describe('hx-page-ai CLI', () => {
	const aiDir = (): string => {
		const dir = makeTempDir();
		writeVocabulary(dir, '0.0.0');
		return dir;
	};

	it('prints a resolved node, pattern lookup, api lookup and rules', () => {
		const dir = aiDir();
		const env = {...process.env, HX_PAGE_AI_DIR: dir};
		const node = JSON.parse(execFileSync(process.execPath, [cliPath, 'node', '$hx-table'], {env, encoding: 'utf8'})) as {readonly type: string; readonly fields: Array<{readonly name: string; readonly type: string}>};
		expect(node.type).toBe('$hx-table');
		expect(node.fields.every((field) => field.type != null)).toBe(true);

		const patternList = execFileSync(process.execPath, [cliPath, 'pattern', '--tag', 'overlay'], {env, encoding: 'utf8'});
		expect(patternList).toContain('overlay-templates-and-context');

		const pattern = JSON.parse(execFileSync(process.execPath, [cliPath, 'pattern', 'overlay-templates-and-context'], {env, encoding: 'utf8'})) as {readonly name: string};
		expect(pattern.name).toBe('overlay-templates-and-context');

		const api = JSON.parse(execFileSync(process.execPath, [cliPath, 'api', 'HxSettings'], {env, encoding: 'utf8'})) as {readonly index: {readonly package: string}; readonly group: {readonly name: string}};
		expect(api.index.package).toBe('@hxbl/components');
		expect(api.group.name.length).toBeGreaterThan(0);

		const rules = execFileSync(process.execPath, [cliPath, 'rules'], {env, encoding: 'utf8'});
		expect(rules).toContain('MUST node-spelling');
	});

	it('initializes compact instructions and materializes skills into a project', () => {
		const dir = aiDir();
		const project = makeTempDir();
		const env = {...process.env, HX_PAGE_AI_DIR: dir};
		writeFileSync(join(project, 'AGENTS.md'), '# Existing\n\nKeep me.\n');
		execFileSync(process.execPath, [cliPath, 'init', '--dir', project, '--skills'], {env, encoding: 'utf8'});
		expect(readFileSync(join(project, 'HX_PAGE_AI.md'), 'utf8')).toContain('MUST rules');
		expect(existsSync(join(project, 'hx-page-ai.schema.json'))).toBe(true);
		const agents = readFileSync(join(project, 'AGENTS.md'), 'utf8');
		expect(agents).toContain('Keep me.');
		expect(agents).toContain('<!-- hx-page-ai:start -->');
		expect(agents).toContain('HX_PAGE_AI.md');
		expect(existsSync(join(project, '.hx-page-ai', 'skills', 'data-table-with-criteria.md'))).toBe(true);
		const skill = readFileSync(join(project, '.hx-page-ai', 'skills', 'data-table-with-criteria.md'), 'utf8');
		expect(skill).toContain('name: data-table-with-criteria');
		// running init again replaces the marked block instead of duplicating it
		execFileSync(process.execPath, [cliPath, 'init', '--dir', project], {env, encoding: 'utf8'});
		const again = readFileSync(join(project, 'AGENTS.md'), 'utf8');
		expect(again.match(/<!-- hx-page-ai:start -->/g)?.length).toBe(1);
	});

	it('validates JSON page trees strictly through the runtime and exits non-zero on errors', () => {
		const dir = aiDir();
		const project = makeTempDir();
		const stub = join(project, 'runtime.mjs');
		writeFileSync(stub, [
			'export const configHxPageAiGuidance = () => {};',
			'export const configHxPageValidation = () => {};',
			'export const validatePage = (node) => ({result: () => node.$nodeType === "$hx-flex" ? {valid: true, errors: []} : {valid: false, errors: [{path: "$hx-flex > $hx-button", message: "Property[bogus] is not a valid field of $hx-button. Valid fields: text."}]}});'
		].join('\n'));
		const good = join(project, 'good.json');
		const bad = join(project, 'bad.json');
		writeFileSync(good, JSON.stringify({$nodeType: '$hx-flex', $children: []}));
		writeFileSync(bad, JSON.stringify({$nodeType: '$hx-button', bogus: true}));
		const env = {...process.env, HX_PAGE_AI_DIR: dir, HX_PAGE_RUNTIME_ENTRY: stub};
		const goodResult = JSON.parse(execFileSync(process.execPath, [cliPath, 'validate', good], {env, encoding: 'utf8'})) as {readonly valid: boolean};
		expect(goodResult.valid).toBe(true);
		let failed = false;
		try {
			execFileSync(process.execPath, [cliPath, 'validate', bad], {env, encoding: 'utf8', stdio: 'pipe'});
		} catch (error) {
			failed = true;
			const stdout = String((error as {stdout?: unknown}).stdout ?? '');
			expect(stdout).toContain('bogus');
		}
		expect(failed).toBe(true);
	});
});

describe('runtime field catalog sync', () => {
	it('matches the AI vocabulary node fields exactly', async () => {
		const {NODE_FIELD_NAMES} = await import('../src/runtime/node-fields');
		const expectedTypes = NODES.filter((node) => node.type !== 'rc').map((node) => node.type).sort();
		expect(Object.keys(NODE_FIELD_NAMES).sort()).toEqual(expectedTypes);
		for (const node of NODES) {
			if (node.type === 'rc') {
				continue;
			}
			expect([...NODE_FIELD_NAMES[node.type]].sort(), node.type).toEqual(node.fields.map((field) => field.name).sort());
		}
	});
});
