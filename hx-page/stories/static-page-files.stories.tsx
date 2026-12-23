import {ERO} from '@hxbl/data';
import type {Meta, StoryObj} from '@storybook/react-vite';
import {renderPage} from '../src';
import {OrderFunctions, type OrderQueryModel} from './static-page-files/functions';
import {buildOrderLayout} from './static-page-files/layout';

const meta: Meta = {
	title: 'Page/Static Page Files',
	parameters: {
		layout: 'fullscreen'
	}
};

export default meta;

const createModel = (): OrderQueryModel => ERO.reactive({
	filter: {keyword: ''},
	loading: false,
	message: '',
	orders: []
});

export const LayoutAndFunctionFiles: StoryObj = {
	render: () => renderPage(buildOrderLayout(createModel()))
};

export const PageLocalFunctions: StoryObj = {
	render: () => {
		const model = createModel();
		OrderFunctions.search(model);
		OrderFunctions.reset(model);
		return renderPage(buildOrderLayout(model));
	}
};
