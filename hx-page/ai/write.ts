import {mkdirSync, writeFileSync} from 'fs';
import {resolve} from 'path';
import {buildAiAssets} from './vocabulary';

const writeJson = (targetDir: string, fileName: string, value: unknown): void => {
	writeFileSync(resolve(targetDir, fileName), `${JSON.stringify(value, null, '\t')}\n`);
};

/** Write the split AI JSON assets next to the built package. */
export const writeVocabulary = (targetDir: string, version: string): void => {
	mkdirSync(targetDir, {recursive: true});
	const assets = buildAiAssets(version);
	writeJson(targetDir, 'vocabulary.json', assets.vocabulary);
	writeJson(targetDir, 'patterns.json', assets.patterns);
	writeJson(targetDir, 'reference.json', assets.reference);
	writeJson(targetDir, 'page-examples.json', assets.page_examples);
	writeJson(targetDir, 'api.json', assets.api);
};
