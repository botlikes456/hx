import {describe, expect, it} from 'vitest';
import {HX_BLOCKS_HOME_KEY, HX_BLOCKS_SIGNOUT_KEY, HxBlocksI18NDefaults} from '../src/i18n';

describe('blocks i18n defaults', () => {
	it('exposes Home and Signout text defaults', () => {
		expect(HxBlocksI18NDefaults.HxBlocks.Home).toBe('Home');
		expect(HxBlocksI18NDefaults.HxBlocks.Signout).toBe('Sign out');
		expect(HX_BLOCKS_HOME_KEY).toBe('~HxBlocks.Home');
		expect(HX_BLOCKS_SIGNOUT_KEY).toBe('~HxBlocks.Signout');
	});
});
