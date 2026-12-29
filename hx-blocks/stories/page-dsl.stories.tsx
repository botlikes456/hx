import type {Meta, StoryObj} from '@storybook/react-vite';
import {button, label, page, renderPage} from '@hxbl/page';
import {appHeader, pageHeader} from '../src';

const meta: Meta = {
	title: 'Blocks/Page DSL',
	parameters: {layout: 'fullscreen'}
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Combined: Story = {
	render: () => renderPage(page.flex.vertical([
		appHeader({
			brandText: 'HX Admin',
			home: () => (void 0),
			content: [
				label('Orders', {active: true, clickable: true, $events: {onClick: () => (void 0)}}),
				label('Customers', {clickable: true, $events: {onClick: () => (void 0)}})
			],
			signout: () => (void 0)
		}),
		pageHeader({
			breadcrumb: [
				label('Orders', {clickable: true, $events: {onClick: () => (void 0)}}),
				label('SO-1001')
			],
			title: 'Order SO-1001',
			description: 'Created 2026-12-20 · 12 items · Pending approval',
			actions: [
				button('Export', {variant: 'outline'}),
				button('Approve', {color: 'primary'})
			]
		})
	]))
};
