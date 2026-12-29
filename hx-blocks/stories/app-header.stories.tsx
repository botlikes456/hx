import type {Meta, StoryObj} from '@storybook/react-vite';
import {HxLabel} from '@hxbl/components';
import {HxAppHeader} from '../src';

const meta: Meta = {
	title: 'Blocks/App Header',
	parameters: {layout: 'fullscreen'}
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
	render: () => <HxAppHeader
		brandText="HX Admin"
		home={() => (void 0)}
		signout={() => (void 0)}
	/>
};

export const FullHeader: Story = {
	render: () => <HxAppHeader
		brandIcon="◆"
		brandText="HX Admin"
		home={() => (void 0)}
		content={
			<>
				<HxLabel text="Orders" active clickable hoverable onClick={() => (void 0)}/>
				<HxLabel text="Customers" clickable hoverable onClick={() => (void 0)}/>
			</>
		}
		signout={() => (void 0)}
	/>
};

export const NonSticky: Story = {
	render: () => <HxAppHeader brandText="HX Admin" sticky={false} zIndex={50}/>
};

export const Narrow: Story = {
	parameters: {viewport: {defaultViewport: 'mobile1'}},
	render: () => <HxAppHeader
		brandIcon="◆"
		brandText="HX Admin"
		home={() => (void 0)}
		content={<HxLabel text="Orders" clickable hoverable onClick={() => (void 0)}/>}
		signout={() => (void 0)}
	/>
};
