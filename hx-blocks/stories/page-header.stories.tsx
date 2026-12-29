import type {Meta, StoryObj} from '@storybook/react-vite';
import {HxPageHeader} from '../src';

const meta: Meta = {
	title: 'Blocks/Page Header',
	parameters: {layout: 'padded'}
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Complete: Story = {
	render: () => <HxPageHeader
		breadcrumb={[
			{text: 'Orders', clickable: true, hoverable: true, onClick: () => (void 0)},
			{text: 'SO-1001'}
		]}
		title="Order SO-1001"
		description="Created 2026-12-20 · 12 items · Pending approval"
		actions={[
			{text: 'Export', variant: 'outline'},
			{text: 'Approve', color: 'primary'}
		]}
	/>
};

export const Minimal: Story = {
	render: () => <HxPageHeader title="Order SO-1001"/>
};
