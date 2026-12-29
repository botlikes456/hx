import type {BuilderState} from './types';

export const createInitialBuilderState = (): BuilderState => ({
	block: 'app-header',
	previewWidth: 'full',
	appHeader: {
		brandText: 'HX Admin',
		brandIcon: false,
		home: true,
		signout: true,
		content: [
			{text: 'Orders', active: true},
			{text: 'Customers', active: false}
		],
		sticky: true,
		zIndex: 100
	},
	pageHeader: {
		title: 'Order SO-1001',
		description: 'Created 2026-12-20 · 12 items · Pending approval',
		breadcrumb: ['Orders', 'SO-1001'],
		actions: [
			{text: 'Export', variant: 'outline', color: 'primary'},
			{text: 'Approve', variant: 'solid', color: 'primary'}
		]
	}
});
