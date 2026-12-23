import {ERO} from '@hxbl/data';
import {afterEach, describe, expect, it, vi} from 'vitest';
import {validatePage} from '../src';
import {OrderFunctions, type OrderQueryModel} from '../stories/static-page-files/functions';
import {buildOrderLayout} from '../stories/static-page-files/layout';
import {OrderRemote} from '../stories/static-page-files/remote';

const createModel = (): OrderQueryModel => ERO.reactive({filter: {keyword: ''}, loading: false, message: '', orders: []});

afterEach(() => {
	vi.unstubAllGlobals();
});

describe('static page files pattern', () => {
	it('validates the layout built from the static layout file', () => {
		const model = createModel();
		expect(validatePage(buildOrderLayout(model)).result()).toEqual({valid: true, errors: []});
	});

	it('mutates the model through page-local static arrow functions', () => {
		const model = createModel();
		OrderFunctions.search(model);
		expect(model.loading).toBe(true);
		expect(model.message).toBe('Searching...');
		OrderFunctions.reset(model);
		expect(model.filter.keyword).toBe('');
		expect(model.loading).toBe(false);
		expect(model.message).toBe('');
	});

	it('keeps remote interaction in a separate class static arrow collection', async () => {
		const fetchMock = vi.fn(async () => ({ok: true, json: async () => [{id: '1', name: 'Ada'}]}));
		vi.stubGlobal('fetch', fetchMock);
		const orders = await OrderRemote.fetchOrders('a b');
		expect(fetchMock).toHaveBeenCalledWith('/api/orders?keyword=a%20b');
		expect(orders).toEqual([{id: '1', name: 'Ada'}]);
	});
});
