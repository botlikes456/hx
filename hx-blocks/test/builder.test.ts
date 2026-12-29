import {describe, expect, it} from 'vitest';
import {validatePage} from '@hxbl/page';
import {buildBuilderPageTree, generateBuilderCode} from '../src/builder/codegen';
import {createInitialBuilderState} from '../src/builder/state';
import {HxBlockBuilder} from '../src/builder';

describe('builder core', () => {
	it('creates a valid initial app-header page tree', () => {
		const state = createInitialBuilderState();
		const tree = buildBuilderPageTree(state);
		const result = validatePage(tree).result();
		expect(result.valid).toBe(true);
		expect((tree.$children?.[0] as { $nodeType?: string } | undefined)?.$nodeType).toBe('$hx-app-header');
	});

	it('creates a valid page-header page tree when switched', () => {
		const state = {...createInitialBuilderState(), block: 'page-header' as const};
		const tree = buildBuilderPageTree(state);
		expect(validatePage(tree).result().valid).toBe(true);
		expect((tree.$children?.[0] as { $nodeType?: string } | undefined)?.$nodeType).toBe('$hx-page-header');
	});

	it('generates @hxbl/page DSL code for app header', () => {
		const state = createInitialBuilderState();
		const code = generateBuilderCode(state);
		expect(code).toContain("import {page, label} from '@hxbl/page';");
		expect(code).toContain("import {appHeader} from '@hxbl/blocks';");
		expect(code).toContain('appHeader({');
		expect(code).toContain("brandText: 'HX Admin'");
		expect(code).toContain('sticky: true');
		expect(code).toContain('zIndex: 100');
		expect(code).toContain("label('Orders', {active: true, clickable: true, hoverable: true, $events: {onClick: () => (void 0)}})");
	});

	it('generates page header code with breadcrumb and actions', () => {
		const state = {...createInitialBuilderState(), block: 'page-header' as const};
		const code = generateBuilderCode(state);
		expect(code).toContain("import {page, label, button} from '@hxbl/page';");
		expect(code).toContain("import {pageHeader} from '@hxbl/blocks';");
		expect(code).toContain("breadcrumb: [");
		expect(code).toContain("label('Orders', {clickable: true, hoverable: true, $events: {onClick: () => (void 0)}})");
		expect(code).toContain("label('SO-1001', {color: 'primary'})");
		expect(code).toContain("actions: [");
		expect(code).toContain("button('Approve', {variant: 'solid', color: 'primary', $events: {onClick: () => (void 0)}})");
	});
});

describe('builder entry', () => {
	it('exports HxBlockBuilder', () => {
		expect(typeof HxBlockBuilder).toBe('function');
	});
});
