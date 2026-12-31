import {ERO} from '@hxbl/data';
import type {Meta, StoryObj} from '@storybook/react-vite';
// @ts-expect-error import React
import React, {useEffect, useState} from 'react';
import {HxTriphaseCheckbox, useForceUpdate} from '../src';

const meta: Meta<typeof HxTriphaseCheckbox> = {
	title: 'Components/Basic/TriphaseCheckbox',
	component: HxTriphaseCheckbox,
	tags: ['autodocs'],
	parameters: {
		layout: 'centered'
	},
	argTypes: {
		$model: {
			name: 'Data Model',
			control: 'object',
			table: {disable: true}
		},
		$field: {
			name: 'Field name of Data Model',
			control: 'text',
			table: {disable: true}
		},
		values: {
			name: 'Values',
			description: 'Triple for checked, intermediate and unchecked states (default [1, 0.5, 0])',
			control: 'object'
		},
		nextOfIntermediate: {
			name: 'Next of Intermediate',
			description: 'State after toggling an intermediate checkbox',
			control: 'select',
			options: ['checked', 'unchecked']
		},
		$visible: {
			name: 'Visible',
			control: 'boolean'
		},
		$disabled: {
			name: 'Disabled',
			control: 'boolean'
		}
	}
};

export default meta;
type Story = StoryObj<typeof HxTriphaseCheckbox>;

const createDemoModel = (initialValue: number | string = 0) => {
	return ERO.reactive({checked: initialValue});
};

export const Basic: Story = {
	render: () => {
		const model = createDemoModel(0);
		return <HxTriphaseCheckbox $model={model} $field="checked" text="Basic Triphase Checkbox"/>;
	}
};

export const Checked: Story = {
	render: () => {
		const model = createDemoModel(1);
		return <HxTriphaseCheckbox $model={model} $field="checked" text="Checked Triphase Checkbox"/>;
	}
};

export const Intermediate: Story = {
	render: () => {
		const model = createDemoModel(0.5);
		return <HxTriphaseCheckbox $model={model} $field="checked" text="Intermediate Triphase Checkbox"/>;
	}
};

export const NextOfIntermediateUnchecked: Story = {
	render: () => {
		const model = createDemoModel(0.5);
		return <HxTriphaseCheckbox $model={model} $field="checked" text="Intermediate to Unchecked" nextOfIntermediate="unchecked"/>;
	}
};

export const Disabled: Story = {
	render: () => {
		const model = createDemoModel(0.5);
		return <HxTriphaseCheckbox $model={model} $field="checked" text="Disabled Triphase Checkbox" $disabled/>;
	}
};

export const CustomValues: Story = {
	render: () => {
		const model = createDemoModel('I');
		return <HxTriphaseCheckbox $model={model} $field="checked" text="Custom Values (Y / I / N)" values={['Y', 'I', 'N']}/>;
	}
};

const InteractiveDemo = () => {
	const [model] = useState(() => ERO.reactive({checked: 0 as number | string}));
	const forceUpdate = useForceUpdate();
	useEffect(() => {
		ERO.on(model, 'checked', forceUpdate);
		return () => {
			ERO.off(model, 'checked', forceUpdate);
		};
	}, [model, forceUpdate]);
	const setIntermediate = () => {
		ERO.setValue(model, 'checked', 0.5);
	};
	return <div style={{display: 'flex', alignItems: 'center', gap: 12}}>
		<HxTriphaseCheckbox $model={model} $field="checked" text="Interactive"/>
		<span>checked = {String(model.checked)}</span>
		<button type="button" onClick={setIntermediate}>Set intermediate</button>
	</div>;
};

export const Interactive: Story = {
	render: () => {
		return <InteractiveDemo/>;
	}
};
