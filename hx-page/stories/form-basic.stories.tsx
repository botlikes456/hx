import {ERO} from '@hxbl/data';
import type {Meta, StoryObj} from '@storybook/react-vite';
import React from 'react';
import {
	checkbox,
	flex,
	input,
	grid,
	icon,
	label,
	page,
	radio,
	renderPage,
	textarea
} from '../src';

const meta: Meta = {
	title: 'Page/Form Basics',
	parameters: {layout: 'padded'}
};

export default meta;
type Story = StoryObj<typeof meta>;

export const FormatInputs: Story = {
	render: () => {
		const [model] = React.useState(() => ERO.reactive({
			price: 1234.5,
			quantity: 12,
			createdAt: '2026-01-15T10:30:00'
		}));
		return renderPage(page.flex.vertical({gapY: 'md', paddingX: 'lg', paddingY: 'md', $model: model}, [
			label('Formatted number, integer and datetime inputs', {paddingX: 'sm', border: true, borderRadius: 'sm'}),
			grid.c12({gapX: 'md', gapY: 'md'}, [
				input.number('@ngd8f2x', {
					$field: 'price',
					gridColumnSpan: 4,
					$label: 'Unit price',
					$labelTooltip: {content: 'Formatted with grouping and 2 fixed decimals', icon: 'info'},
					prefix: [
						label(icon('house'), {$attrs: ['data-hx-label-input-embed', 'data-hx-label-svg-icon']}),
						label('$', {$attrs: ['data-hx-label-input-embed', 'data-hx-label-input-prefix']})
					],
					placeholder: '0.00'
				}),
				input.integer({type: 'integer', min: 0, max: 999, padZero: true}, {
					$field: 'quantity',
					gridColumnSpan: 4,
					$label: 'Quantity',
					suffix: [label('pcs', {$attrs: ['data-hx-label-input-embed', 'data-hx-label-input-suffix']})]
				}),
				input.datetime('@d/ymd :hns', {
					$field: 'createdAt',
					valueFormat: 'y-m-dTh:n:s',
					defaultValue: 'y2026m1d1h0n0s0',
					charPlaceholderOnEmpty: true,
					gridColumnSpan: 4,
					$label: 'Created at',
					$labelTooltip: {content: 'Date and time', icon: 'question'},
					$readonly: (m) => Boolean((m as {frozen?: boolean}).frozen)
				})
			]),
			label('Validation and disabled states', {paddingX: 'sm', border: true, borderRadius: 'sm'}),
			flex.horizontal({gapX: 'md', wrap: true, alignItems: 'start'}, [
				input.number('@ngd8f2x', {
					$field: 'price',
					emitChangeOnBlur: true,
					$label: 'Price with check',
					alwaysKeepMessageDOM: true,
					$check: {
						handle: (_event, m) => {
							const price = (m as {price?: number}).price ?? 0;
							return price > 0 ? (void 0) : 'Price must be greater than zero';
						}
					},
					$box: {$attrs: {'data-story': 'price-box'}}
				}),
				input.integer({type: 'integer', min: 0, max: 999}, {
					$field: 'quantity',
					$label: 'Quantity disabled',
					$disabled: true,
					$attrs: {'data-story': 'disabled-format-input'}
				})
			])
		]));
	}
};

export const Textareas: Story = {
	render: () => {
		const [model] = React.useState(() => ERO.reactive({notes: 'Ship before Friday.', description: ''}));
		return renderPage(page.flex.vertical({gapY: 'md', paddingX: 'lg', paddingY: 'md', $model: model}, [
			label('Textarea rows, resize, auto rows, character limit and placeholders', {paddingX: 'sm', border: true, borderRadius: 'sm'}),
			grid.c12({gapX: 'md', gapY: 'md'}, [
				textarea({
					$field: 'notes',
					rows: 3,
					resize: 'both',
					charLimit: 120,
					placeholder: 'Add notes',
					gridColumnSpan: 6,
					$label: 'Notes',
					$box: {$attrs: {'data-story': 'notes-box'}}
				}),
				textarea({
					$field: 'description',
					rows: 2,
					autoRows: 6,
					resize: 'dir-y',
					selectAll: true,
					placeholder: 'Auto growing description',
					gridColumnSpan: 6,
					$label: 'Description',
					$check: {
						handle: (_event, m) => {
							const description = (m as {description?: string}).description;
							return description && description.length >= 10 ? (void 0) : 'At least 10 characters';
						}
					},
					alwaysKeepMessageDOM: true,
					$checkMsg: {$attrs: {'data-story': 'description-check-msg'}}
				})
			]),
			flex.horizontal({gapX: 'md', wrap: true, alignItems: 'start'}, [
				textarea({
					$field: 'notes',
					$label: 'Readonly notes',
					$readonly: true,
					emitChangeOnBlur: true
				}),
				textarea({
					$field: 'notes',
					$label: 'Disabled notes',
					$disabled: true
				})
			])
		]));
	}
};

export const CheckboxesAndRadios: Story = {
	render: () => {
		const [model] = React.useState(() => ERO.reactive({
			accepted: true,
			newsletter: 'Y',
			tier: 'gold',
			priority: false,
			locked: false
		}));
		return renderPage(page.flex.vertical({gapY: 'md', paddingX: 'lg', paddingY: 'md', $model: model}, [
			label('Single checkbox and radio controls with custom value pairs', {paddingX: 'sm', border: true, borderRadius: 'sm'}),
			flex.horizontal({gapX: 'lg', wrap: true, alignItems: 'start'}, [
				checkbox('Accept terms', {
					$field: 'accepted',
					$label: 'Terms',
					$labelTooltip: {content: 'You must accept to continue', icon: 'required'},
					$check: {handle: (_event, m) => (m as {accepted?: boolean}).accepted ? (void 0) : 'Required'},
					alwaysKeepMessageDOM: true,
					enterToSwitchValue: true
				}),
				checkbox(label('Send newsletter (Y/N values)'), {
					$field: 'newsletter',
					values: ['Y', 'N']
				}),
				checkbox('Locked checkbox', {$field: 'locked', $disabled: true}),
				radio('Standard', {$field: 'tier', values: ['standard', 'gold'], text: 'Standard tier'}),
				radio('Gold', {$field: 'tier', values: ['gold', 'standard'], allowUnchecked: true, text: 'Gold tier'}),
				radio('Priority radio', {$field: 'priority', $label: 'Priority handling', $labelTooltip: {content: 'Escalated service', icon: 'info'}})
			]),
			label('Keyboard and state flags', {paddingX: 'sm', border: true, borderRadius: 'sm'}),
			flex.horizontal({gapX: 'md', wrap: true, alignItems: 'center'}, [
				checkbox('Enter toggles', {$field: 'accepted', enterToSwitchValue: true, spaceToSwitchValue: false}),
				radio('Enter selects', {$field: 'tier', values: ['gold', 'standard'], enterToSwitchValue: true, spaceToSwitchValue: false}),
				icon('info', {marginR: 4}),
				label('Use $check, $labelTooltip and $disabled instead of custom validation markup.')
			])
		]));
	}
};
