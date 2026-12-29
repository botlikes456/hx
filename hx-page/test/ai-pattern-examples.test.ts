import {ERO} from '@hxbl/data';
import {runInNewContext} from 'node:vm';
import ts from 'typescript';
import {afterAll, beforeAll, describe, expect, it} from 'vitest';
import {buildAiAssets} from '../ai/vocabulary';
import * as pageDsl from '../src';
import {configHxPageAiGuidance, configHxPageValidation, validatePage} from '../src';

const patterns = buildAiAssets('0.0.0').patterns.patterns.filter((pattern) => pattern.exampleFormat === 'dsl');
const noop = () => (void 0);
const asyncNoop = async () => (void 0);

const createScope = (): Record<string, unknown> => {
	const paging = {pageNumber: 1, pageSize: 10, totalPages: 1, totalItems: 1};
	const model = ERO.reactive({filterStatus: '', locked: false});
	const form = ERO.reactive({
		name: '',
		email: '',
		agreed: false,
		price: 0,
		tags: '',
		files: [],
		documents: [],
		department: '',
		companyId: '',
		status: '',
		customer: {name: ''}
	});
	const pageModel = ERO.reactive({
		loading: false,
		error: '',
		canManage: true,
		orders: [],
		rows: [],
		paging,
		customer: {name: ''},
		status: '',
		filter: {keyword: ''},
		filterStatus: ''
	});
	const appModel = ERO.reactive({
		order: {customer: ''},
		rows: [],
		orders: [],
		paging
	});
	const options = [{value: 'pending', label: 'Pending'}];
	const component = () => null;
	return {
		...pageDsl,
		ERO,
		model,
		form,
		pageModel,
		appModel,
		statusOptions: options,
		tagOptions: options,
		save: noop,
		remove: noop,
		submit: noop,
		uploadFiles: asyncNoop,
		downloadFile: asyncNoop,
		loadDepartments: asyncNoop,
		prepareRows: (_tableModel: unknown, data: {rows?: unknown[]}) => data?.rows ?? [],
		findClosestHxOverlayInstance: () => ({hide: noop}),
		HxInput: component,
		HxBox: component,
		HxTableHeaderSelectToRemoveQueue: component,
		HxTableRowSelectToRemoveQueue: component,
		HxLanguageContext: {switchTo: noop},
		HxThemeContext: {light: noop, dark: noop, system: noop, switchTo: noop},
		hasError: false
	};
};

const evaluate = (scope: Record<string, unknown>, source: string): unknown => {
	const proxy = new Proxy(scope, {
		has: (target, name) => {
			if (typeof name !== 'string') {
				return false;
			}
			return name in target || !(name in globalThis);
		},
		get: (target, name) => {
			if (typeof name !== 'string') {
				return (void 0);
			}
			return name in target ? target[name] : noop;
		}
	});
	const transpiled = ts.transpileModule(`const __example = (${source});`, {
		compilerOptions: {target: ts.ScriptTarget.ES2020, module: ts.ModuleKind.ESNext}
	}).outputText;
	return runInNewContext(`(function () { with (scope) { ${transpiled}\nreturn __example; } })()`, {scope: proxy});
};

beforeAll(() => {
	configHxPageAiGuidance({enabled: false});
	configHxPageValidation({enabled: true, strict: true});
});

afterAll(() => {
	configHxPageAiGuidance({enabled: false});
	configHxPageValidation({enabled: undefined, strict: undefined});
});

describe('pattern DSL examples', () => {
	it('includes every page-dsl pattern', () => {
		expect(patterns.length).toBeGreaterThanOrEqual(40);
	});

	for (const pattern of patterns) {
		it(`validates "${pattern.name}"`, () => {
			let node: unknown;
			expect(() => {
				node = evaluate(createScope(), pattern.example);
			}, pattern.name).not.toThrow();
			const harness = pageDsl.flex.vertical({$model: ERO.reactive({})}, [node as never]);
			const {valid, errors} = validatePage(harness).result();
			expect(valid, `${pattern.name}: ${JSON.stringify(errors.slice(0, 5))}`).toBe(true);
			expect(errors, pattern.name).toEqual([]);
		});
	}
});
