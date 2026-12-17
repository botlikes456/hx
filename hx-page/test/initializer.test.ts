import {ERO} from '@hxbl/data';
import {fireEvent, render, screen, waitFor} from '@testing-library/react';
import {createElement} from 'react';
import {afterEach, describe, expect, it, vi} from 'vitest';
import {
	input,
	label,
	page,
	renderPage,
	renderRoot,
	type ErrorPageProps,
	type PageInitOptions,
	type PageProps
} from '../src';

afterEach(() => {
	vi.restoreAllMocks();
});

const LoadingPage = () => {
	return createElement('div', null, 'Loading page...');
};

const PageError = (props: ErrorPageProps) => {
	const message = props.error instanceof Error ? props.error.message : String(props.error);
	return createElement('button', {onClick: props.reload}, `Error: ${message}`);
};

const createPage = (field = 'name') => {
	return page.flex.vertical(
		{$model: ERO.reactive({name: ''})},
		[input({$field: field})]
	);
};

describe('page initializer', () => {
	it('shows ReadyPage, runs authorize/params/model in order and renders the fetched model', async () => {
		const tree = createPage();
		const authorize = vi.fn(async () => ({accountId: 'A-1'}));
		const params = vi.fn(() => ({pageId: '42'}));
		const model = vi.fn(async (pageParams: unknown, auth: unknown) => {
			const accountId = (auth as {accountId?: string} | undefined)?.accountId ?? 'none';
			const pageId = (pageParams as {pageId?: string} | undefined)?.pageId ?? 'none';
			return ERO.reactive({name: `${accountId}:${pageId}`});
		});
		const options = {
			authorize,
			params,
			model,
			ReadyPage: LoadingPage,
			ErrorPage: PageError
		} as unknown as PageInitOptions;

		const {container} = render(renderPage(tree, options));

		expect(screen.getByText('Loading page...')).toBeTruthy();
		await waitFor(() => expect((container.querySelector('input') as HTMLInputElement).value).toBe('A-1:42'));
		expect(authorize).toHaveBeenCalledTimes(1);
		expect(params).toHaveBeenCalledTimes(1);
		expect(model).toHaveBeenCalledWith({pageId: '42'}, {accountId: 'A-1'});
	});

	it('renders ErrorPage on fetch failure and reloads the page', async () => {
		const tree = createPage();
		const model = vi.fn()
			.mockRejectedValueOnce(new Error('fetch failed'))
			.mockResolvedValueOnce(ERO.reactive({name: 'Recovered'}));
		const {container} = render(renderPage(tree, {model, ErrorPage: PageError} as unknown as PageInitOptions));

		await waitFor(() => expect(screen.getByText('Error: fetch failed')).toBeTruthy());
		fireEvent.click(screen.getByText('Error: fetch failed'));
		await waitFor(() => expect(container.querySelector('input')).not.toBeNull());
		expect((container.querySelector('input') as HTMLInputElement).value).toBe('Recovered');
		expect(model).toHaveBeenCalledTimes(2);
	});

	it('renders ErrorPage when authorize fails without calling params or model', async () => {
		const authorize = vi.fn(async () => {
			throw new Error('not signed in');
		});
		const params = vi.fn(() => ({}));
		const model = vi.fn(async () => ERO.reactive({name: 'unused'}));
		const options = {authorize, params, model, ErrorPage: PageError} as unknown as PageInitOptions;

		render(renderPage(createPage(), options));

		await waitFor(() => expect(screen.getByText('Error: not signed in')).toBeTruthy());
		expect(params).not.toHaveBeenCalled();
		expect(model).not.toHaveBeenCalled();
	});

	it('renders ErrorPage when params throws without calling model', async () => {
		const params = vi.fn(() => {
			throw new Error('bad params');
		});
		const model = vi.fn(async () => ERO.reactive({name: 'unused'}));
		const options = {params, model, ErrorPage: PageError} as unknown as PageInitOptions;

		render(renderPage(createPage(), options));

		await waitFor(() => expect(screen.getByText('Error: bad params')).toBeTruthy());
		expect(model).not.toHaveBeenCalled();
	});

	it('re-initializes when the page prop changes', async () => {
		const first = renderPage(page.flex.vertical([label('First page')]));
		const second = renderPage(page.flex.vertical([label('Second page')]));
		const {rerender} = render(first);

		await waitFor(() => expect(screen.getByText('First page')).toBeTruthy());
		rerender(second);
		await waitFor(() => expect(screen.getByText('Second page')).toBeTruthy());
		expect(screen.queryByText('First page')).toBeNull();
	});

	it('supports a custom Page wrapper for both renderPage and renderRoot', () => {
		const CustomPage = (props: PageProps) => {
			return createElement('section', {'data-custom-page': props.page.$nodeType}, 'Custom wrapper');
		};
		const tree = page.flex.vertical([label('Body')]);

		const {container: pageContainer} = render(renderPage(tree, {Page: CustomPage}));
		expect(pageContainer.querySelector('[data-custom-page="$hx-flex"]')).not.toBeNull();

		const {container: rootContainer} = render(renderRoot(tree, {Page: CustomPage}));
		expect(rootContainer.querySelector('[data-custom-page="$hx-flex"]')).not.toBeNull();
	});

	it('passes initializer options through renderRoot', async () => {
		const tree = createPage();
		const model = vi.fn(async () => ERO.reactive({name: 'Root loaded'}));
		const {container} = render(renderRoot(tree, {model, ReadyPage: LoadingPage, ErrorPage: PageError} as unknown as PageInitOptions));

		expect(screen.getByText('Loading page...')).toBeTruthy();
		await waitFor(() => expect(container.querySelector('input')).not.toBeNull());
		expect((container.querySelector('input') as HTMLInputElement).value).toBe('Root loaded');
	});
});
