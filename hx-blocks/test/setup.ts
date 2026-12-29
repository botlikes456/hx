import {Window} from 'happy-dom';
import {HxI18NDefaults, StdHxLanguages} from '@hxbl/components';
import {HxBlocksI18NDefaults} from '../src/i18n';

const window = new Window();

if (typeof global.window === 'undefined') {
	// eslint-disable-next-line @typescript-eslint/no-explicit-any
	global.window = window as any;
} else {
	const target = global.window as unknown as Record<string, unknown>;
	const source = window as unknown as Record<string, unknown>;
	for (const key of ['location', 'localStorage', 'matchMedia', 'addEventListener', 'removeEventListener', 'dispatchEvent']) {
		if (typeof target[key] === 'undefined') {
			target[key] = source[key];
		}
	}
}

StdHxLanguages.install('en', HxI18NDefaults);
StdHxLanguages.merge('en', HxBlocksI18NDefaults);
