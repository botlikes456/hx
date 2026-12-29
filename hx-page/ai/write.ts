import {mkdirSync, rmSync, writeFileSync} from 'fs';
import {dirname, resolve} from 'path';
import {buildAiAssets} from './vocabulary';

const writeJson = (filePath: string, value: unknown): void => {
	mkdirSync(dirname(filePath), {recursive: true});
	writeFileSync(filePath, `${JSON.stringify(value, null, '\t')}\n`);
};

const writeText = (filePath: string, value: string): void => {
	mkdirSync(dirname(filePath), {recursive: true});
	writeFileSync(filePath, value);
};

/** Write the split AI JSON assets plus the compact bootstrap, schema, per-node, per-pattern and per-package files. */
export const writeVocabulary = (targetDir: string, version: string): void => {
	mkdirSync(targetDir, {recursive: true});
	const assets = buildAiAssets(version);
	writeJson(resolve(targetDir, 'vocabulary.json'), assets.vocabulary);
	writeJson(resolve(targetDir, 'patterns.json'), assets.patterns);
	writeJson(resolve(targetDir, 'reference.json'), assets.reference);
	writeJson(resolve(targetDir, 'page-examples.json'), assets.page_examples);
	writeJson(resolve(targetDir, 'api.json'), assets.api);
	writeText(resolve(targetDir, 'bootstrap.md'), assets.bootstrap);
	writeJson(resolve(targetDir, 'schema.json'), assets.schema);

	const nodesDir = resolve(targetDir, 'nodes');
	rmSync(nodesDir, {recursive: true, force: true});
	writeJson(resolve(nodesDir, 'index.json'), assets.nodes.index);
	for (const [fileName, node] of Object.entries(assets.nodes.files)) {
		writeJson(resolve(nodesDir, fileName), node);
	}

	const patternsDir = resolve(targetDir, 'patterns');
	rmSync(patternsDir, {recursive: true, force: true});
	writeJson(resolve(patternsDir, 'index.json'), assets.patterns_split.index);
	for (const [fileName, pattern] of Object.entries(assets.patterns_split.files)) {
		writeJson(resolve(patternsDir, fileName), {version, ...pattern});
	}

	const apiDir = resolve(targetDir, 'api');
	rmSync(apiDir, {recursive: true, force: true});
	writeJson(resolve(apiDir, 'index.json'), assets.api_split.index);
	for (const [fileName, pkg] of Object.entries(assets.api_split.packages)) {
		writeJson(resolve(apiDir, `${fileName}.json`), pkg);
	}
};
