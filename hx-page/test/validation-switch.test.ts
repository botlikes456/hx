import type {ReactElement} from 'react';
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

const expectInvalidPageElement = (element: ReactElement): void => {
	expect(element.type).toBe('pre');
	const props = element.props as {children?: unknown};
	expect(typeof props.children).toBe('string');
	expect(String(props.children)).toContain('Path=');
};

describe('runtime validation switch', () => {
	it('validates by default outside production', async () => {
		vi.stubEnv('NODE_ENV', 'development');
		vi.spyOn(console, 'info').mockImplementation(() => (void 0));
		const {mod, invalid} = await loadPage();
		expect(mod.validatePage(invalid).result().valid).toBe(false);
		expectInvalidPageElement(mod.renderPage(invalid));
	});

	it('can be disabled explicitly, skipping validatePage and render validation', async () => {
		vi.stubEnv('NODE_ENV', 'development');
		vi.spyOn(console, 'info').mockImplementation(() => (void 0));
		const {mod, invalid} = await loadPage();
		mod.configHxPageValidation({enabled: false});
		expect(mod.validatePage(invalid).result()).toEqual({valid: true, errors: []});
		expect(mod.renderPage(invalid).type).not.toBe('pre');
	});

	it('defaults to disabled in production and can be re-enabled explicitly', async () => {
		vi.stubEnv('NODE_ENV', 'production');
		vi.spyOn(console, 'info').mockImplementation(() => (void 0));
		const {mod, invalid} = await loadPage();
		expect(mod.validatePage(invalid).result()).toEqual({valid: true, errors: []});
		expect(mod.renderPage(invalid).type).not.toBe('pre');
		mod.configHxPageValidation({enabled: true});
		expect(mod.validatePage(invalid).result().valid).toBe(false);
		expectInvalidPageElement(mod.renderPage(invalid));
		mod.configHxPageValidation({enabled: undefined});
		expect(mod.validatePage(invalid).result().valid).toBe(true);
	});
});
