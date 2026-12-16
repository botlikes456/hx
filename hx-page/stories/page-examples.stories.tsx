import {ERO} from '@hxbl/data';
import type {Meta, StoryObj} from '@storybook/react-vite';
import * as pageDsl from '../src';
import {renderPage} from '../src';
import {PAGE_EXAMPLES} from '../ai/page-examples';

const meta: Meta = {
	title: 'Page/Examples',
	parameters: {
		layout: 'fullscreen'
	}
};

export default meta;
type Story = StoryObj<typeof meta>;

const orderModel = ERO.reactive({
	orders: [
		{id: 'SO-1042', customer: 'Analytical Engines Ltd.', status: 'paid', total: 12500},
		{id: 'SO-1043', customer: 'Northwind Traders', status: 'pending', total: 8300},
		{id: 'SO-1044', customer: 'Globex Corporation', status: 'shipped', total: 4200}
	],
	paging: {pageNumber: 1, pageSize: 20, totalPages: 1, totalItems: 3},
	draft: {customer: '', status: 'pending'}
});

const customerModel = ERO.reactive({
	name: 'Acme Corp',
	tier: 'enterprise',
	renewalDate: '2026-06-30',
	notes: 'Key account. Quarterly business review scheduled in July.',
	status: 'active'
});

const newOrderModel = ERO.reactive({
	customer: {name: '', email: '', region: '', tier: ''},
	delivery: {date: '', address: ''},
	notes: ''
});

const opsModel = ERO.reactive({
	metrics: {openOrders: 12, pendingApprovals: 4, overdueTasks: 2, completedToday: 18},
	approvals: [
		{request: 'PO-2041', requester: 'Mia Chen', amount: 2400, status: 'pending'},
		{request: 'PO-2042', requester: 'Noah Patel', amount: 1850, status: 'pending'},
		{request: 'PO-2043', requester: 'Ava Rodriguez', amount: 5600, status: 'pending'},
		{request: 'PO-2044', requester: 'Liam Johnson', amount: 920, status: 'pending'}
	],
	approvalPaging: {pageNumber: 1, pageSize: 10, totalPages: 1, totalItems: 4},
	activity: {latest: 'Order SO-1042 approved by Mia Chen at 10:24'}
});

const scope: Record<string, unknown> = {
	...pageDsl,
	ERO,
	orderModel,
	customerModel,
	newOrderModel,
	opsModel
};

const evaluate = (dsl: string): never => {
	const factory = new Function('scope', `with (scope) { return (${dsl}); }`) as (scope: Record<string, unknown>) => unknown;
	return factory(scope) as never;
};

const findByType = (pageType: string) => {
	const example = PAGE_EXAMPLES.find((entry) => entry.design.page.pageType === pageType);
	if (example == null) {
		throw new Error(`Missing page example: ${pageType}`);
	}
	return example;
};

export const OrdersList: Story = {
	render: () => renderPage(evaluate(findByType('list').dsl))
};

export const CustomerDetail: Story = {
	render: () => renderPage(evaluate(findByType('detail').dsl))
};

export const NewOrderForm: Story = {
	render: () => renderPage(evaluate(findByType('form').dsl))
};

export const OperationsDashboard: Story = {
	render: () => renderPage(evaluate(findByType('dashboard').dsl))
};
