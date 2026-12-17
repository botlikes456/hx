import {ERO} from '@hxbl/data';
import type {Meta, StoryObj} from '@storybook/react-vite';
import React from 'react';
import {
	input,
	label,
	page,
	renderPage,
	type ErrorPageProps,
	type PageInitOptions
} from '../src';

const meta: Meta = {
	title: 'Page/Page Initializer',
	parameters: {layout: 'padded'}
};

export default meta;
type Story = StoryObj<typeof meta>;

const LoadingPage = () => {
	return <label>Loading page data...</label>;
};

const ErrorPage = (props: ErrorPageProps) => {
	const message = props.error instanceof Error ? props.error.message : String(props.error);
	return (
		<div style={{display: 'flex', gap: '8px', alignItems: 'center'}}>
			<span>Failed to load page: {message}</span>
			<button type="button" onClick={props.reload}>Retry</button>
		</div>
	);
};

type InitializerInput = {
	readonly authorize?: () => Promise<object>;
	readonly params?: () => object;
	readonly model?: (params?: object, auth?: object) => Promise<object>;
};

const createOptions = (initializer: InitializerInput): PageInitOptions => {
	return {
		...initializer,
		ReadyPage: LoadingPage,
		ErrorPage
	} as unknown as PageInitOptions;
};

export const AsyncModel: Story = {
	render: () => {
		const [model] = React.useState(() => ERO.reactive({profile: {name: ''}}));
		const tree = page.flex.vertical({gapY: 'md', paddingX: 'lg', paddingY: 'md', $model: model}, [
			label('Async page initialization', {color: 'primary', opaque: true, paddingX: 'sm', borderRadius: 'sm'}),
			label('ReadyPage renders while authorize/params/model resolve; the fetched model is attached as the root $model.'),
			input({$field: 'profile.name', $label: 'Name'})
		]);
		return renderPage(tree, createOptions({
			authorize: async () => ({accountId: 'A-1'}),
			params: () => ({pageId: '42'}),
			model: async (params, auth) => {
				await Promise.resolve();
				const accountId = (auth as {accountId?: string} | undefined)?.accountId ?? 'none';
				const pageId = (params as {pageId?: string} | undefined)?.pageId ?? 'none';
				return ERO.reactive({profile: {name: `Loaded ${accountId}:${pageId}`}});
			}
		}));
	}
};

export const ErrorWithRetry: Story = {
	render: () => {
		const [model] = React.useState(() => ERO.reactive({profile: {name: ''}}));
		let attempts = 0;
		const tree = page.flex.vertical({gapY: 'md', paddingX: 'lg', paddingY: 'md', $model: model}, [
			label('ErrorPage and reload', {color: 'primary', opaque: true, paddingX: 'sm', borderRadius: 'sm'}),
			label('The first model fetch fails; clicking Retry calls reload and fetches again.'),
			input({$field: 'profile.name', $label: 'Name'})
		]);
		return renderPage(tree, createOptions({
			model: async () => {
				await Promise.resolve();
				attempts += 1;
				if (attempts === 1) {
					throw new Error('simulated network failure');
				}
				return ERO.reactive({profile: {name: 'Loaded after retry'}});
			}
		}));
	}
};
