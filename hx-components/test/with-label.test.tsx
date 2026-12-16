import {reactive} from '@hxbl/data';
import {fireEvent, waitFor} from '@testing-library/react';
import type {ReactElement} from 'react';
import {describe, expect, it} from 'vitest';
import {HxInput, HxWithLabel, type HxInputProps, type HxWithLabelProps} from '../src';
import {queryByDataAttr, renderWithProvider} from './test-utils';

type HxWithLabelInputType = <T extends object>(
	props: HxWithLabelProps<T, HxInputProps<T>>
) => ReactElement | null;

const HxWithLabelInput = HxWithLabel(HxInput) as unknown as HxWithLabelInputType;

const setTriggerSize = (el: HTMLElement) => {
	Object.defineProperty(el, 'offsetWidth', {value: 100, configurable: true});
	Object.defineProperty(el, 'offsetHeight', {value: 32, configurable: true});
};

describe('HxWithLabel', () => {
	it('renders the label row above the wrapped component with the required asterisk icon', async () => {
		const model = reactive({email: ''});
		const {container} = renderWithProvider(
			<HxWithLabelInput $model={model} $field="email"
			                  $label="Email"
			                  $labelTooltip={{content: 'Required field', showDelay: 100}}
			                  placeholder="Email"/>
		);

		const row = queryByDataAttr(container, 'data-hx-with-label-row');
		expect(row).not.toBeNull();
		expect(queryByDataAttr(container, 'data-hx-with-label-text')?.textContent).toBe('Email');
		const icon = queryByDataAttr(container, 'data-hx-with-label-icon');
		expect(icon).not.toBeNull();
		expect(icon?.querySelector('svg[data-hx-svg-icon-name="asterisk"]')).not.toBeNull();
		expect(icon?.getAttribute('data-hx-color')).toBe('danger');
		expect(icon?.hasAttribute('data-hx-tooltip-podium')).toBe(true);
		expect(container.querySelector('input')).not.toBeNull();

		setTriggerSize(icon!);
		fireEvent.mouseEnter(icon!);
		await waitFor(() => {
			expect(document.querySelector('[data-hx-tooltip-content]')?.textContent).toContain('Required field');
		}, {timeout: 3000});
	});

	it('renders the info preset icon with the info color', () => {
		const model = reactive({name: ''});
		const {container} = renderWithProvider(
			<HxWithLabelInput $model={model} $field="name"
			                  $label="Name"
			                  $labelTooltip={{content: 'More details', icon: 'info'}}/>
		);

		const icon = queryByDataAttr(container, 'data-hx-with-label-icon');
		expect(icon?.querySelector('svg[data-hx-svg-icon-name="info"]')).not.toBeNull();
		expect(icon?.getAttribute('data-hx-color')).toBe('info');
		expect(icon?.hasAttribute('data-hx-tooltip-podium')).toBe(true);
	});

	it('renders the question preset icon with the primary color', () => {
		const model = reactive({name: ''});
		const {container} = renderWithProvider(
			<HxWithLabelInput $model={model} $field="name"
			                  $label="Name"
			                  $labelTooltip={{content: 'What is this?', icon: 'question'}}/>
		);

		const icon = queryByDataAttr(container, 'data-hx-with-label-icon');
		expect(icon?.querySelector('svg[data-hx-svg-icon-name="question"]')).not.toBeNull();
		expect(icon?.getAttribute('data-hx-color')).toBe('primary');
		expect(icon?.hasAttribute('data-hx-tooltip-podium')).toBe(true);
	});

	it('renders a custom React node as the tooltip icon', () => {
		const model = reactive({name: ''});
		const {container} = renderWithProvider(
			<HxWithLabelInput $model={model} $field="name"
			                  $label="Name"
			                  $labelTooltip={{content: 'Help', icon: <span data-custom-icon="">?</span>}}/>
		);

		const icon = queryByDataAttr(container, 'data-hx-with-label-icon');
		expect(icon?.querySelector('[data-custom-icon]')?.textContent).toBe('?');
		expect(icon?.querySelector('svg[data-hx-svg-icon-name="asterisk"]')).toBeNull();
		expect(icon?.hasAttribute('data-hx-tooltip-podium')).toBe(true);
	});

	it('renders only the label text when no tooltip is provided', () => {
		const model = reactive({name: ''});
		const {container} = renderWithProvider(
			<HxWithLabelInput $model={model} $field="name" $label="Plain label"/>
		);

		expect(queryByDataAttr(container, 'data-hx-with-label-text')?.textContent).toBe('Plain label');
		expect(queryByDataAttr(container, 'data-hx-with-label-icon')).toBeNull();
	});

	it('omits the label row when neither label nor tooltip is given', () => {
		const model = reactive({name: ''});
		const {container} = renderWithProvider(
			<HxWithLabelInput $model={model} $field="name" placeholder="No label"/>
		);

		expect(queryByDataAttr(container, 'data-hx-with-label-box')).not.toBeNull();
		expect(queryByDataAttr(container, 'data-hx-with-label-row')).toBeNull();
		expect(container.querySelector('input')).not.toBeNull();
	});

	it('exposes the label box DOM props on the wrapper', () => {
		const model = reactive({name: ''});
		const {container} = renderWithProvider(
			<HxWithLabelInput $model={model} $field="name"
			                  $label="Label"
			                  $domLabelBox={{id: 'label-box'}}/>
		);

		const box = queryByDataAttr(container, 'data-hx-with-label-box');
		expect(box?.id).toBe('label-box');
	});
});
