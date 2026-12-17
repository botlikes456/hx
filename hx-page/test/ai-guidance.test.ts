import {afterEach, describe, expect, it, vi} from 'vitest';

afterEach(() => {
	vi.restoreAllMocks();
	vi.unstubAllEnvs();
	vi.resetModules();
});

const loadPage = async () => {
	const mod = await import('../src');
	const valid = mod.page.flex.vertical([mod.button('Save')]);
	const invalid = {$nodeType: '$hx-button'} as never;
	return {mod, valid, invalid};
};

describe('runtime AI guidance', () => {
	it('logs on each validation by default outside production, even when validation succeeds', async () => {
		vi.stubEnv('NODE_ENV', 'development');
		const spy = vi.spyOn(console, 'info').mockImplementation(() => (void 0));
		const {mod, valid} = await loadPage();
		expect(mod.validatePage(valid).result().valid).toBe(true);
		expect(mod.validatePage(valid).result().valid).toBe(true);
		expect(spy).toHaveBeenCalledTimes(2);
		expect(String(spy.mock.calls[0][0])).toContain('@hxbl/page/ai/vocabulary.json');
	});

	it('can be disabled explicitly for console output', async () => {
		vi.stubEnv('NODE_ENV', 'development');
		const spy = vi.spyOn(console, 'info').mockImplementation(() => (void 0));
		const {mod, valid, invalid} = await loadPage();
		mod.configHxPageAiGuidance({enabled: false});
		expect(mod.validatePage(valid).result().valid).toBe(true);
		expect(mod.renderPage(invalid).type).toBe('pre');
		expect(spy).not.toHaveBeenCalled();
	});

	it('is disabled by default in production and can be re-enabled explicitly', async () => {
		vi.stubEnv('NODE_ENV', 'production');
		const spy = vi.spyOn(console, 'info').mockImplementation(() => (void 0));
		const {mod, valid, invalid} = await loadPage();
		expect(mod.validatePage(valid).result().valid).toBe(true);
		expect(spy).not.toHaveBeenCalled();
		mod.configHxPageValidation({enabled: true});
		expect(mod.renderPage(invalid).type).toBe('pre');
		expect(spy).not.toHaveBeenCalled();
		mod.configHxPageAiGuidance({enabled: true});
		expect(mod.renderPage(invalid).type).toBe('pre');
		expect(spy).toHaveBeenCalledTimes(1);
	});
});
