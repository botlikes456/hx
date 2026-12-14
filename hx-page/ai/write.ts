import {mkdirSync, writeFileSync} from 'fs';
import {resolve} from 'path';
import {buildVocabulary} from './vocabulary.ts';

/** Write the AI vocabulary JSON (plus README copy handled by the build) next to the built package. */
export const writeVocabulary = (targetDir: string, version: string): void => {
	mkdirSync(targetDir, {recursive: true});
	writeFileSync(resolve(targetDir, 'vocabulary.json'), `${JSON.stringify(buildVocabulary(version), null, '\t')}\n`);
};
