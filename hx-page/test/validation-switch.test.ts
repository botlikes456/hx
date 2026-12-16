import {afterEach, describe, expect, it, vi} from 'vitest';

afterEach(() => {
	vi.restoreAllMocks();
	vi.unstubAllEnvs();
	vi.resetModules();
});

const loadPage = async () => {
	const mod = await import('../src');
	const invalid = {$nodeType: '$hx-button'} as never;
	return {mod, invalid};
};

describe('runtime validation switch', () => {
	it('validates by default outside production', async () => {
		vi.stubEnv('NODE_ENV', 'development');
		vi.spyOn(console, 'info').mockImplementation(() => (void 0));
		const {mod, invalid} = await loadPage();
		expect(mod.validatePage(invalid).result().valid).toBe(false);
		expect(() => mod.renderPage(invalid)).toThrow(/Invalid page/);
	});

	it('can be disabled explicitly, skipping validatePage and render validation', async () => {
		vi.stubEnv('NODE_ENV', 'development');
		vi.spyOn(console, 'info').mockImplementation(() => (void 0));
		const {mod, invalid} = await loadPage();
		mod.configHxPageValidation({enabled: false});
		expect(mod.validatePage(invalid).result()).toEqual({valid: true, errors: []});
		expect(() => mod.renderPage(invalid)).not.toThrow();
	});

	it('defaults to disabled in production and can be re-enabled explicitly', async () => {
		vi.stubEnv('NODE_ENV', 'production');
		vi.spyOn(console, 'info').mockImplementation(() => (void 0));
		const {mod, invalid} = await loadPage();
		expect(mod.validatePage(invalid).result()).toEqual({valid: true, errors: []});
		expect(() => mod.renderPage(invalid)).not.toThrow();
		mod.configHxPageValidation({enabled: true});
		expect(mod.validatePage(invalid).result().valid).toBe(false);
		expect(() => mod.renderPage(invalid)).toThrow(/Invalid page/);
		mod.configHxPageValidation({enabled: undefined});
		expect(mod.validatePage(invalid).result().valid).toBe(true);
	});
});
