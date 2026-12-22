import {ERO} from '@hxbl/data';

export type OrderActionKey = 'draft' | 'locked' | 'unlocked' | 'reset' | 'submitted' | 'discarded' | 'keptEditing';

export interface OrderItem {
	sku: string;
	name: string;
	quantity: number;
	price: number;
}

export interface OrderData {
	order: {
		number: string;
		customer: string;
		email: string;
		amount: number;
		priority: string;
		dueDate: string;
		notes: string;
		locked: boolean;
	};
	items: OrderItem[];
	lastActionKey: OrderActionKey;
	lastActionLabel: string;
}

export const createInitialItems = (): OrderItem[] => [
	{sku: 'A-001', name: 'Analytical engine', quantity: 1, price: 1250.5},
	{sku: 'B-002', name: 'Punch cards', quantity: 12, price: 0}
];

export const orderModel = ERO.reactive<OrderData>({
	order: {
		number: 'SO-1001',
		customer: 'Ada Lovelace',
		email: 'ada@example.com',
		amount: 1250.5,
		priority: 'normal',
		dueDate: '2026-02-03',
		notes: 'Deliver before noon.',
		locked: false
	},
	items: createInitialItems(),
	lastActionKey: 'draft',
	lastActionLabel: 'Draft'
});

export const modelEvents = ERO.reactive({
	path: 'order.customer',
	count: 0
});

ERO.on(orderModel, '*', event => {
	modelEvents.path = String(event.pathToRoot);
	modelEvents.count = modelEvents.count + 1;
});

export const resetOrder = (lastActionLabel: string): void => {
	orderModel.order.customer = 'Ada Lovelace';
	orderModel.order.email = 'ada@example.com';
	orderModel.order.amount = 1250.5;
	orderModel.order.priority = 'normal';
	orderModel.order.dueDate = '2026-02-03';
	orderModel.order.notes = 'Deliver before noon.';
	orderModel.order.locked = false;
	orderModel.items.splice(0, orderModel.items.length, ...createInitialItems());
	orderModel.lastActionKey = 'reset';
	orderModel.lastActionLabel = lastActionLabel;
};

export const setOrderAction = (key: OrderActionKey, label: string): void => {
	orderModel.lastActionKey = key;
	orderModel.lastActionLabel = label;
};
