import {button, flex, input, label, page} from '../../src';
import {OrderFunctions, type OrderQueryModel} from './functions';
import {OrderRemote} from './remote';

export const buildOrderLayout = (model: OrderQueryModel) => page.flex.vertical({$model: model, gapY: 'md'}, [
	input({$field: 'filter.keyword', $label: 'Keyword'}),
	flex.horizontal({gapX: 'sm'}, [
		button('Search', {$events: {onClick: (_event, current) => OrderFunctions.search(current)}}),
		button('Reset', {$events: {onClick: (_event, current) => OrderFunctions.reset(current)}}),
		button('Reload', {$events: {onClick: (_event, current) => {
			OrderFunctions.search(current);
			OrderRemote.fetchOrders(current.filter.keyword)
				.then((orders) => {
					current.orders = orders;
					current.message = `Loaded ${orders.length} order(s)`;
				})
				.catch(() => {
					current.message = 'Reload failed';
				})
				.finally(() => {
					current.loading = false;
				});
		}}})
	]),
	label({$field: 'message'})
]);
