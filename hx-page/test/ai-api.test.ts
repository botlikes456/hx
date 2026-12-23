import * as componentsApi from '@hxbl/components';
import * as dataApi from '@hxbl/data';
import {describe, expect, it} from 'vitest';
import * as pageApi from '../src';
import {buildApi} from '../ai/vocabulary';

const api = buildApi('0.0.0');
const runtimeModules: Record<string, Record<string, unknown>> = {
	'@hxbl/data': dataApi as unknown as Record<string, unknown>,
	'@hxbl/components': componentsApi as unknown as Record<string, unknown>,
	'@hxbl/page': pageApi as unknown as Record<string, unknown>
};

describe('ai api catalog', () => {
	it('lists every public runtime export of all three packages exactly once', () => {
		expect(api.packages.map((pkg) => pkg.name)).toEqual(['@hxbl/data', '@hxbl/components', '@hxbl/page']);
		const allNames = new Set<string>();
		for (const pkg of api.packages) {
			const actual = Object.keys(runtimeModules[pkg.name]).sort();
			const listed = pkg.groups.flatMap((group) => group.exports.map((entry) => entry.name)).sort();
			expect(new Set(listed).size, `${pkg.name}: duplicate exports in catalog`).toBe(listed.length);
			expect(listed, `${pkg.name}: export coverage`).toEqual(actual);
			for (const name of listed) {
				expect(allNames.has(name), `duplicate export across packages: ${name}`).toBe(false);
				allNames.add(name);
			}
		}
	});

	it('gives every export group a clear scenario, rules and valid kind', () => {
		const kinds = new Set(['function', 'class', 'hook', 'component', 'constructor', 'constant']);
		for (const pkg of api.packages) {
			expect(pkg.summary.length, `${pkg.name}: summary`).toBeGreaterThan(20);
			expect(pkg.groups.length, `${pkg.name}: groups`).toBeGreaterThan(0);
			for (const group of pkg.groups) {
				expect(group.name.length, `${pkg.name}: group name`).toBeGreaterThan(0);
				expect(group.summary.length, `${pkg.name}/${group.name}: summary`).toBeGreaterThan(20);
				expect(group.when.length, `${pkg.name}/${group.name}: when`).toBeGreaterThan(20);
				expect(group.rules.length, `${pkg.name}/${group.name}: rules`).toBeGreaterThan(0);
				for (const rule of group.rules) {
					expect(rule.length, `${pkg.name}/${group.name}: rule`).toBeGreaterThan(20);
				}
				expect(group.examples.length, `${pkg.name}/${group.name}: examples`).toBeGreaterThan(0);
				for (const entry of group.exports) {
					expect(kinds.has(entry.kind), `${pkg.name}/${group.name}/${entry.name}: kind ${entry.kind}`).toBe(true);
				}
			}
		}
	});
});
