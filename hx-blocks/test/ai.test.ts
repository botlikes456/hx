import {describe, expect, it} from 'vitest';
import {buildAiAssets} from '../ai/build';
import * as blocksExports from '../src';

const VERSION = '0.1.4';

describe('AI vocabulary assets', () => {
	it('builds vocabulary with both block nodes', () => {
		const assets = buildAiAssets(VERSION);
		expect(assets.vocabulary.version).toBe(VERSION);
		const nodeTypes = assets.vocabulary.nodes.map(node => node.type);
		expect(nodeTypes).toEqual(['$hx-app-header', '$hx-page-header']);
	});

	it('documents defaults, patterns, reference and examples', () => {
		const assets = buildAiAssets(VERSION);
		expect(assets.vocabulary.example).toContain('appHeader(');
		expect(assets.patterns.patterns.map(pattern => pattern.name)).toContain('page-header-with-breadcrumb-and-actions');
		expect(assets.reference.defaults.appHeader).toEqual({sticky: true, zIndex: 100});
		expect(assets.page_examples.examples.length).toBeGreaterThan(0);
	});

	it('lists every public runtime export of src/index.ts in api.json', () => {
		const assets = buildAiAssets(VERSION);
		const listed = new Set(assets.api.entries.map(entry => entry.name));
		for (const name of Object.keys(blocksExports)) {
			expect(listed.has(name), name).toBe(true);
		}
	});
});
