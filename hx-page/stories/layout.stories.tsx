import {ERO} from '@hxbl/data';
import type {Meta, StoryObj} from '@storybook/react-vite';
import {createElement} from 'react';
import {button, rc, flex, grid, label, page, renderPage} from '../src';

const meta: Meta = {
	title: 'Page/Layout',
	parameters: {
		layout: 'padded'
	}
};

export default meta;

type Story = StoryObj<typeof meta>;

const layoutModel = ERO.reactive({
	theme: 'light',
	dense: false,
	clicks: 0
});

const bumpClicks = (_event: unknown, model: unknown) => {
	const target = model as {clicks?: number} | undefined;
	if (target != null) {
		target.clicks = (target.clicks ?? 0) + 1;
	}
};

export const FlexLayout: Story = {
	render: () => renderPage(
		page.flex.vertical({
			gapY: 'md',
			paddingX: 'lg',
			paddingY: 'md',
			$model: layoutModel,
			$style: {minHeight: '100vh'}
		}, [
			label('Flex layout: direction, wrapping, gaps, alignment and cell props', {
				paddingX: 'sm',
				border: true,
				borderRadius: 'sm',
				$style: {fontWeight: 600}
			}),
			flex.horizontal({
				gapX: 'sm',
				gapY: 'sm',
				wrap: true,
				justifyContent: 'space-between',
				alignItems: 'center',
				alignContent: 'stretch',
				paddingX: 'md',
				paddingY: 'sm',
				marginY: 'sm',
				border: true,
				borderRadius: 'md',
				$attrs: {
					'data-testid': 'flex-horizontal',
					'data-theme': (model) => String((model as {theme?: string} | undefined)?.theme ?? 'light')
				},
				$style: {minHeight: '4rem'},
				$events: {onClick: () => (void 0)},
				$tooltip: {content: 'Flex container tooltip', position: 'top', showDelay: 150, hideDelay: 80}
			}, [
				button('Primary', {color: 'primary', variant: 'solid', paddingX: 'sm', paddingY: 'xs'}),
				button('Success', {color: 'success', variant: 'outline', $attrs: {'data-testid': 'outline-btn'}}),
				button('Warn', {color: 'warn', variant: 'ghost', $style: {marginLeft: 'xs'}}),
				button('Danger', {color: 'danger', variant: 'link', borderRadius: 'sm'}),
				button('Info', {color: 'info', uppercase: false}),
				button('Waive', {color: 'waive', valueUseI18N: true})
			]),
			flex({gapY: 'xs', paddingT: 'xs', paddingB: 'xs', border: true}, [
				label('Bare flex (defaults to dir-x) and cell props'),
				flex.horizontal({gapX: 'sm', alignItems: 'stretch', border: true, borderRadius: 'sm'}, [
					button('flexGrow 1', {flexGrow: 1, flexAlignSelf: 'center'}),
					button('flexGrow 2', {flexGrow: 2, flexAlignSelf: 'stretch'}),
					button('auto', {flexAlignSelf: 'auto'})
				]),
				flex.vertical({gapY: 'sm', alignItems: 'center', justifyContent: 'center'}, [
					label('Nested vertical group with centered children'),
					flex.horizontal({
						gapX: 'xs',
						wrap: true,
						justifyContent: 'space-evenly',
						alignItems: 'baseline',
						alignContent: 'space-around'
					}, [
						label('~key-i18n-demo'),
						label('Default i18n'),
						rc('span', {children: 'Page node inside flex'})
					])
				])
			])
		])
	)
};

export const HorizontalPage: Story = {
	render: () => renderPage(
		page.flex.horizontal({
			gapX: 'md',
			alignItems: 'center',
			paddingX: 'md',
			$attrs: {'data-testid': 'horizontal-page'},
			$tooltip: 'Horizontal page tooltip'
		}, [
			label('Horizontal page root'),
			button('Action', {color: 'primary'}),
			flex.vertical({gapY: 'xs'}, [
				label('Nested column'),
				label('Second line')
			])
		])
	)
};

export const GridLayout: Story = {
	render: () => renderPage(
		page.grid.c12({
			gapX: 'md',
			gapY: 'sm',
			justifyItems: 'center',
			justifyContent: 'space-between',
			alignItems: 'center',
			alignContent: 'start',
			paddingX: 'md',
			paddingY: 'md',
			$attrs: {'data-testid': 'grid-root'},
			$style: {minHeight: '100vh'}
		}, [
			label('Grid page', {gridColumn: 1, gridColumnSpan: 12}),
			button('gridColumn 1 / gridColumnSpan 4', {gridColumn: 1, gridColumnSpan: 4, gridJustifySelf: 'stretch'}),
			button('gridRow 2', {gridColumn: 5, gridColumnSpan: 4, gridRow: 2, gridAlignSelf: 'center'}),
			button('gridRowSpan 2', {gridColumn: 9, gridColumnSpan: 4, gridRow: 1, gridRowSpan: 2, gridJustifySelf: 'end'}),
			grid({gapX: 'sm', gapY: 'xs'}, [
				label('Bare grid with default 12 columns', {gridColumnSpan: 12}),
				button('Bare grid item', {gridColumn: 1, gridColumnSpan: 6}),
				button('Bare grid item 2', {gridColumn: 7, gridColumnSpan: 6})
			]),
			grid.c15({gapX: 'sm'}, [
				label('grid.c15', {gridColumnSpan: 15}),
				button('15 col item', {gridColumn: 1, gridColumnSpan: 5}),
				button('15 col item 2', {gridColumn: 6, gridColumnSpan: 10})
			]),
			grid.c16({gapX: 'sm'}, [
				label('grid.c16', {gridColumnSpan: 16}),
				button('16 col item', {gridColumn: 1, gridColumnSpan: 8}),
				button('16 col item 2', {gridColumn: 9, gridColumnSpan: 8})
			])
		])
	)
};

export const GridRootVariants: Story = {
	render: () => createElement('div', {style: {display: 'grid', gap: '24px'}},
		renderPage(page.grid.c15({gapX: 'sm', $attrs: {'data-testid': 'grid-15-page'}}, [
			label('page.grid.c15 root', {gridColumnSpan: 15})
		])),
		renderPage(page.grid.c16({gapX: 'sm', $attrs: {'data-testid': 'grid-16-page'}}, [
			label('page.grid.c16 root', {gridColumnSpan: 16})
		]))
	)
};

export const SpacingAndSizing: Story = {
	render: () => renderPage(
		page.flex.vertical({gapY: 'sm', paddingX: 'md', paddingY: 'md'}, [
			label('Shared size, spacing and border props', {paddingX: 'sm', border: true, borderRadius: 'xs'}),
			flex.horizontal({gapX: 'sm', wrap: true, alignItems: 'center'}, [
				label('minWidth xs', {minWidth: 'xs', paddingX: 'xs', paddingY: 'xs', border: true}),
				label('width sm', {width: 'sm', paddingT: 'xs', paddingB: 'xs', border: true}),
				label('maxWidth md', {maxWidth: 'md', marginX: 'xs', marginY: 'xs', border: true}),
				label('minHeight xs', {minHeight: 'xs', marginT: 'xs', marginB: 'xs', border: true}),
				label('height md', {height: 'md', marginR: 'xs', marginL: 'xs', border: true}),
				label('maxHeight lg', {maxHeight: 'lg', borderRadius: 'md', border: true}),
				label('height xl', {height: 'xl', paddingX: 'none', marginX: 'none', border: true, borderRadius: 'none'})
			]),
			label('Cell props inside flex: flexGrow and flexAlignSelf', {flexGrow: 1, flexAlignSelf: 'baseline'}),
			grid.c12({
				gapX: 'xs',
				$attrs: {'data-testid': 'bare-grid-root'}
			}, [
				label('gridRow / gridRowSpan / gridColumn / gridColumnSpan / gridJustifySelf / gridAlignSelf', {
					gridRow: 1,
					gridRowSpan: 2,
					gridColumn: 1,
					gridColumnSpan: 12,
					gridJustifySelf: 'center',
					gridAlignSelf: 'stretch'
				})
			])
		])
	)
};

export const LayoutDomGroups: Story = {
	render: () => renderPage(
		page.flex.vertical({
			gapY: 'sm',
			paddingX: 'md',
			paddingY: 'md',
			$model: layoutModel,
			$attrs: {
				className: 'layout-root',
				'data-testid': 'layout-dom-groups',
				'data-clicks': (model) => ((model as {clicks?: number} | undefined)?.clicks ?? 0),
				'data-dense': (model) => String((model as {dense?: boolean} | undefined)?.dense ?? false)
			},
			$style: {
				minHeight: '100vh',
				backgroundColor: 'transparent'
			},
			$events: {
				onClick: bumpClicks
			},
			$change: [
				{
					on: 'clicks',
					handle: () => 'repaint'
				}
			],
			$tooltip: {
				content: rc('span', {children: 'Page node tooltip'}),
				position: 'bottom-left'
			}
		}, [
			label('Root has reactive data-* attrs, style, events, tooltip and $change'),
			label({
				$field: 'clicks',
				color: 'primary'
			}),
			button('Click root to bump clicks', {color: 'primary'}),
			button('Tooltip React node', {
				$tooltip: createElement('span', null, 'React node tooltip')
			})
		])
	)
};
