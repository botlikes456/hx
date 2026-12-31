import {reactive} from '@hxbl/data';
import {createRef} from 'react';
import {fireEvent, screen} from '@testing-library/react';
import {afterEach, describe, expect, it} from 'vitest';
import {configHxTriphaseCheckbox, HxTriphaseCheckbox} from '../src';
import {queryByDataAttr, renderWithProvider} from './test-utils';

interface TestModel {
	flag: number;
}

afterEach(() => {
	configHxTriphaseCheckbox({
		values: [1, 0.5, 0],
		nextOfIntermediate: 'checked',
		enterToSwitchValue: false,
		spaceToSwitchValue: true
	});
});

const stateOf = (container: HTMLElement): string | null => {
	return queryByDataAttr(container, 'data-hx-triphase-checkbox')?.getAttribute('data-hx-triphase-checkbox-state') ?? null;
};

describe('HxTriphaseCheckbox', () => {
	it('renders an unchecked checkbox by default', () => {
		const model = reactive<TestModel>({flag: 0});
		const {container} = renderWithProvider(<HxTriphaseCheckbox $model={model} $field="flag"/>);
		const wrapper = queryByDataAttr(container, 'data-hx-triphase-checkbox')!;
		const control = screen.getByRole('checkbox');
		expect(wrapper.getAttribute('data-hx-triphase-checkbox-state')).toBe('unchecked');
		expect(wrapper.getAttribute('data-hx-model-path')).toBe('flag');
		expect(control.hasAttribute('aria-checked')).toBe(false);
		expect(control.getAttribute('tabindex')).toBe('0');
	});

	it('renders checked and intermediate states from the model', () => {
		const model = reactive<TestModel>({flag: 1});
		const {container, rerender} = renderWithProvider(<HxTriphaseCheckbox $model={model} $field="flag"/>);
		expect(stateOf(container)).toBe('checked');

		model.flag = 0.5;
		rerender(<HxTriphaseCheckbox $model={model} $field="flag"/>);
		expect(stateOf(container)).toBe('intermediate');
	});

	it('writes the next boolean state to the model', () => {
		const model = reactive<TestModel>({flag: 0});
		const {container} = renderWithProvider(<HxTriphaseCheckbox $model={model} $field="flag"/>);
		fireEvent.click(screen.getByRole('checkbox'));
		expect(model.flag).toBe(1);
		expect(stateOf(container)).toBe('checked');

		fireEvent.click(screen.getByRole('checkbox'));
		expect(model.flag).toBe(0);
		expect(stateOf(container)).toBe('unchecked');
	});

	it('uses the configured intermediate next state', () => {
		configHxTriphaseCheckbox({nextOfIntermediate: 'unchecked'});
		const model = reactive<TestModel>({flag: 0.5});
		renderWithProvider(<HxTriphaseCheckbox $model={model} $field="flag"/>);
		fireEvent.click(screen.getByRole('checkbox'));
		expect(model.flag).toBe(0);
	});

	it('prefers the nextOfIntermediate prop over the configured default', () => {
		configHxTriphaseCheckbox({nextOfIntermediate: 'checked'});
		const model = reactive<TestModel>({flag: 0.5});
		renderWithProvider(<HxTriphaseCheckbox $model={model} $field="flag" nextOfIntermediate="unchecked"/>);
		fireEvent.click(screen.getByRole('checkbox'));
		expect(model.flag).toBe(0);
	});

	it('uses the configured values triple to map model values', () => {
		const model = reactive<{flag: string}>({flag: 'I'});
		const {container} = renderWithProvider(
			<HxTriphaseCheckbox $model={model} $field="flag" values={['Y', 'I', 'N']}/>
		);
		const control = screen.getByRole('checkbox');
		expect(stateOf(container)).toBe('intermediate');
		fireEvent.click(control);
		expect(model.flag).toBe('Y');
		expect(stateOf(container)).toBe('checked');
		fireEvent.click(control);
		expect(model.flag).toBe('N');
		expect(stateOf(container)).toBe('unchecked');
		fireEvent.click(control);
		expect(model.flag).toBe('Y');
	});

	it('toggles with Space and ignores Enter by default', () => {
		const model = reactive<TestModel>({flag: 0});
		renderWithProvider(<HxTriphaseCheckbox $model={model} $field="flag"/>);
		const control = screen.getByRole('checkbox');
		fireEvent.keyDown(control, {key: 'Enter'});
		expect(model.flag).toBe(0);
		fireEvent.keyDown(control, {key: ' '});
		expect(model.flag).toBe(1);
	});

	it('toggles with Enter when enterToSwitchValue is enabled', () => {
		const model = reactive<TestModel>({flag: 0});
		renderWithProvider(<HxTriphaseCheckbox $model={model} $field="flag" enterToSwitchValue/>);
		fireEvent.keyDown(screen.getByRole('checkbox'), {key: 'Enter'});
		expect(model.flag).toBe(1);
	});

	it('drops the tab stop and ignores clicks when disabled', () => {
		const model = reactive<TestModel>({flag: 0});
		const {container} = renderWithProvider(<HxTriphaseCheckbox $model={model} $field="flag" $disabled/>);
		const control = screen.getByRole('checkbox');
		fireEvent.click(control);
		fireEvent.keyDown(control, {key: ' '});
		expect(model.flag).toBe(0);
		expect(control.hasAttribute('tabindex')).toBe(false);
		expect(queryByDataAttr(container, 'data-hx-triphase-checkbox')!.hasAttribute('data-hx-disabled')).toBe(true);
	});

	it('toggles from the label and focuses the control', () => {
		const model = reactive<TestModel>({flag: 0});
		renderWithProvider(<HxTriphaseCheckbox $model={model} $field="flag" text="Triphase"/>);
		fireEvent.click(screen.getByText('Triphase'));
		expect(model.flag).toBe(1);
		expect(document.activeElement).toBe(screen.getByRole('checkbox'));
	});

	it('adds the hover marker on label hover', () => {
		const model = reactive<TestModel>({flag: 0});
		renderWithProvider(<HxTriphaseCheckbox $model={model} $field="flag" text="Hover"/>);
		const control = screen.getByRole('checkbox');
		fireEvent.mouseEnter(screen.getByText('Hover'));
		expect(control.getAttribute('data-hx-hover')).toBe('');
		fireEvent.mouseLeave(screen.getByText('Hover'));
		expect(control.hasAttribute('data-hx-hover')).toBe(false);
	});

	it('forwards the ref and common props to the wrapper', () => {
		const model = reactive<TestModel>({flag: 0});
		const ref = createRef<HTMLDivElement>();
		const {container} = renderWithProvider(
			<HxTriphaseCheckbox ref={ref} $model={model} $field="flag" paddingX="sm"/>
		);
		const wrapper = queryByDataAttr(container, 'data-hx-triphase-checkbox')!;
		expect(ref.current).toBe(wrapper);
		expect(wrapper.getAttribute('data-hx-padding-x')).toBe('sm');
	});
});
