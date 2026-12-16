import {ERO} from '@hxbl/data';
import type {Meta, StoryObj} from '@storybook/react-vite';
import React from 'react';
import {
	badge,
	basic,
	box,
	callout,
	flex,
	grid,
	icon,
	ICON_NAMES,
	label,
	page,
	renderPage,
	separator
} from '../src';

const meta: Meta = {
	title: 'Page/Display and Primitives',
	parameters: {layout: 'padded'}
};

export default meta;
type Story = StoryObj<typeof meta>;

export const BoxesAndSeparators: Story = {
	render: () => {
		const [model] = React.useState(() => ERO.reactive({profile: {name: 'Ada Lovelace', role: 'Engineer'}}));
		return renderPage(page.flex.vertical({gapY: 'md', paddingX: 'lg', paddingY: 'md'}, [
			label('Box containers with borders, padding, radii and model propagation', {paddingX: 'sm', border: true, borderRadius: 'sm'}),
			flex.horizontal({gapX: 'md', wrap: true, alignItems: 'stretch'}, [
				box({border: true, borderRadius: 'md', paddingX: 'md', paddingY: 'sm', minWidth: 'sm'}, [
					label('Default box'),
					separator({marginY: 'xs'}),
					label('Content grouped inside a box')
				]),
				box({border: true, borderRadius: 'lg', paddingX: 'lg', paddingT: 'md', paddingB: 'md', $style: {minWidth: '320px'}}, [
					label('Profile', {color: 'primary', opaque: true, paddingX: 'sm', borderRadius: 'sm'}),
					separator({direction: 'dir-x', color: 'primary', size: 'md', marginY: 'sm'}),
					box({$model: model, $field: 'profile', paddingX: 'sm', paddingY: 'xs', border: true, borderRadius: 'sm'}, [
						flex.horizontal({gapX: 'sm', alignItems: 'center'}, [
							label('Name:', {color: 'waive', opaque: true, paddingX: 'sm', borderRadius: 'sm'}),
							label({$field: 'name', color: 'primary', opaque: true, paddingX: 'sm', borderRadius: 'sm'})
						]),
						flex.horizontal({gapX: 'sm', alignItems: 'center'}, [
							label('Role:', {color: 'waive', opaque: true, paddingX: 'sm', borderRadius: 'sm'}),
							label({$field: 'role', color: 'success', opaque: true, paddingX: 'sm', borderRadius: 'sm'})
						])
					])
				]),
				flex.vertical({gapY: 'sm', paddingX: 'sm'}, [
					label('Vertical separators'),
					flex.horizontal({gapX: 'sm', alignItems: 'center', height: 'xl'}, [
						label('Left'),
						separator({direction: 'dir-y', size: 'md', color: 'info', marginX: 'xs'}),
						label('Middle'),
						separator({direction: 'dir-y', size: 'sm', color: 'danger', marginX: 'xs'}),
						label('Right'),
						separator({direction: 'dir-y', size: 'xs', color: 'success', marginX: 'xs'}),
						label('End')
					])
				])
			])
		]));
	}
};

export const Badges: Story = {
	render: () => {
		const [model] = React.useState(() => ERO.reactive({status: 'Active', count: 1234}));
		const colors = ['primary', 'success', 'warn', 'danger', 'info', 'waive'] as const;
		const variants = ['solid', 'outline', 'dashed'] as const;
		return renderPage(page.flex.vertical({gapY: 'md', paddingX: 'lg', paddingY: 'md', $model: model}, [
			label('Badge colors, variants, sizes and padding', {paddingX: 'sm', border: true, borderRadius: 'sm'}),
			flex.horizontal({gapX: 'sm', wrap: true, alignItems: 'center'}, colors.map((color) => badge(`color: ${color}`, {color, variant: 'solid'}))),
			flex.horizontal({gapX: 'sm', wrap: true, alignItems: 'center'}, variants.map((variant) => badge(`variant: ${variant}`, {
				variant,
				color: 'primary',
				size: 'std'
			}))),
			flex.horizontal({gapX: 'sm', wrap: true, alignItems: 'center'}, (['none', 'xs', 'sm', 'md', 'lg', 'xl', 'round'] as const).map((borderRadius) => badge(borderRadius, {
				borderRadius,
				color: 'info',
				variant: 'outline',
				paddingX: 'sm'
			}))),
			flex.horizontal({gapX: 'sm', wrap: true, alignItems: 'center'}, [
				badge('clickable', {clickable: true}),
				badge('hoverable', {hoverable: true}),
				badge('hovered', {hovered: true}),
				badge('active', {active: true}),
				badge('indent', {indent: true, paddingX: 'text-indent', color: 'primary'}),
				badge('disabled', {$disabled: true}),
				badge({$field: 'status', color: 'success'}),
				badge('1234', {format: 'nf0', color: 'warn'}),
				badge(label('Page node badge'), {color: 'primary', variant: 'outline'})
			]),
			label('Badge with with-label wrapper and tooltip', {paddingX: 'sm', border: true, borderRadius: 'sm'}),
			badge('Completed', {
				color: 'success',
				$label: 'Order status',
				$labelTooltip: {content: 'Current order state', icon: 'info'}
			})
		]));
	}
};

export const Callouts: Story = {
	render: () => renderPage(page.flex.vertical({gapY: 'md', paddingX: 'lg', paddingY: 'md'}, [
		label('Preset callouts', {paddingX: 'sm', border: true, borderRadius: 'sm'}),
		callout({kind: 'info', message: 'Use the page DSL to describe forms and layouts declaratively.', border: true, borderRadius: 'md'}),
		callout({kind: 'success', message: 'Saved successfully.', border: true, borderRadius: 'md'}),
		callout({kind: 'question', message: 'Do you want to continue?', border: true, borderRadius: 'md'}),
		callout({kind: 'warn', message: 'This action changes the order status.', border: true, borderRadius: 'md'}),
		callout({kind: 'error', message: 'Could not reach the server.', border: true, borderRadius: 'md'}),
		label('Custom icon callout with page content', {paddingX: 'sm', border: true, borderRadius: 'sm'}),
		callout({
			kind: icon('magnifying-glass'),
			message: label('Search results are limited to the last 90 days'),
			justifyContent: 'start',
			alignItems: 'center',
			gapX: 'sm',
			paddingX: 'md',
			paddingY: 'md',
			border: true,
			borderRadius: 'lg'
		})
	]))
};

export const SemanticBasicsAndIcons: Story = {
	render: () => {
		const [model] = React.useState(() => ERO.reactive({customer: {name: 'Ada Lovelace'}}));
		return renderPage(page.flex.vertical({gapY: 'md', paddingX: 'lg', paddingY: 'md'}, [
			basic('article', {$attrs: {className: 'story-article'}}, [
				basic('header', [
					basic('h1', ['Page primitives']),
					basic('p', ['Basic semantic nodes compose headings, text, lists and quotes without extra Hx wrappers.'])
				]),
				basic('section', {$model: model}, [
					basic('h2', ['Model propagation']),
					basic('p', ['Customer: ', label({$field: 'customer.name'})]),
					basic('div', {$attrs: {'data-story': 'basic-div'}}, [
						basic('span', ['Nested span content'])
					])
				]),
				basic('blockquote', ['A wrapper around native semantic elements.']),
				basic('ul', [
					basic('li', ['Unordered item one']),
					basic('li', ['Unordered item two'])
				]),
				basic('ol', [
					basic('li', ['Ordered item one']),
					basic('li', ['Ordered item two'])
				]),
				basic('dl', [
					basic('dt', ['Term']),
					basic('dd', ['Definition'])
				]),
				basic('pre', [basic('code', ['const x = 1;'])])
			]),
			separator(),
			label('Icon presets', {paddingX: 'sm', border: true, borderRadius: 'sm'}),
			grid.c12({gapX: 'xs', gapY: 'xs'}, ICON_NAMES.map((name, index) => box({
				border: true,
				borderRadius: 'sm',
				paddingX: 'xs',
				paddingY: 'xs',
				gridColumnSpan: 2,
				$attrs: {'data-icon-name': name}
			}, [
				flex.horizontal({gapX: 'xs', alignItems: 'center'}, [
					icon(name, {marginR: 4, $style: {color: index % 2 === 0 ? '#0088ff' : '#ff8800'}}),
					label(name, {color: 'waive', opaque: true, paddingX: 'sm', borderRadius: 'sm'})
				])
			])))
		]));
	}
};
