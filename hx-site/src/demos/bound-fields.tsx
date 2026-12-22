import {basic, input, page, renderPage, select} from '@hxbl/page';
import {HxScope} from '../components/hx-scope';
import type {SiteStrings} from './order-page';
import {orderModel} from './order-model';

const fieldHeader = (labelText: string, fieldName: string) => {
	return basic('div', {$attrs: {className: 'bound-field-label'}}, [
		basic('span', [labelText]),
		basic('code', [`$field="${fieldName}"`])
	]);
};

export const BoundFields = ({strings}: {strings: SiteStrings}) => {
	const r = strings.reactive;
	const tree = page.flex.vertical({
		$model: orderModel,
		$attrs: {className: 'bound-fields'},
		$style: {width: '100%'}
	}, [
		basic('div', {$attrs: {className: 'bound-field'}}, [
			fieldHeader(r.customer, 'customer'),
			input({
				$field: 'order.customer',
				$change: {on: 'order.customer', handle: () => 'repaint'},
				placeholder: r.customerPlaceholder,
				$attrs: {'data-testid': 'bound-customer'},
				$style: {width: '100%'}
			})
		]),
		basic('div', {$attrs: {className: 'bound-field'}}, [
			fieldHeader(r.email, 'email'),
			input({
				$field: 'order.email',
				$change: {on: 'order.email', handle: () => 'repaint'},
				placeholder: r.emailPlaceholder,
				$attrs: {'data-testid': 'bound-email'},
				$style: {width: '100%'}
			})
		]),
		basic('div', {$attrs: {className: 'bound-field'}}, [
			fieldHeader(r.priority, 'priority'),
			select({
				$field: 'order.priority',
				$change: {on: 'order.priority', handle: () => 'repaint'},
				options: [
					{value: 'normal', label: r.priorityNormal},
					{value: 'high', label: r.priorityHigh}
				],
				filter: false,
				$attrs: {'data-testid': 'bound-priority'},
				$style: {width: '100%'}
			})
		]),
		basic('div', {$attrs: {className: 'bound-field-footnote'}}, [r.footnote])
	]);

	return (
		<HxScope>
			{renderPage(tree)}
		</HxScope>
	);
};
