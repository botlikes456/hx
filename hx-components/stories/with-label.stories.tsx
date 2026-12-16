import {reactive} from '@hxbl/data';
import type {Meta, StoryObj} from '@storybook/react-vite';
// @ts-expect-error import React
import React, {type ReactElement, type RefAttributes, useState} from 'react';
import {HxInput, type HxInputProps, HxWithLabel, type HxWithLabelProps, Question} from '../src';

type HxWithLabelInputType = <T extends object>(
	props: HxWithLabelProps<T, HxInputProps<T>> & RefAttributes<HTMLInputElement>
) => ReactElement | null;

const HxWithLabelInput = HxWithLabel(HxInput) as unknown as HxWithLabelInputType;

const meta: Meta<HxWithLabelInputType> = {
	title: 'Components/Infrastructure/WithLabel',
	component: HxWithLabelInput,
	tags: ['autodocs'],
	parameters: {
		layout: 'centered'
	}
};

export default meta;

type Story = StoryObj<HxWithLabelInputType>;

export const Basic: Story = {
	render: () => {
		const [model] = useState(() => reactive({email: ''}));
		return <div style={{width: 320}}>
			<HxWithLabelInput $model={model} $field="email"
			                  $label="Email" placeholder="Enter your email"/>
		</div>;
	}
};

export const WithRequiredTooltip: Story = {
	render: () => {
		const [model] = useState(() => reactive({email: ''}));
		return <div style={{width: 320}}>
			<HxWithLabelInput $model={model} $field="email"
			                  $label="Email"
			                  $labelTooltip={{content: 'This field is required'}}
			                  placeholder="Enter your email"/>
		</div>;
	}
};

export const WithInfoTooltip: Story = {
	render: () => {
		const [model] = useState(() => reactive({email: ''}));
		return <div style={{width: 320}}>
			<HxWithLabelInput $model={model} $field="email"
			                  $label="Email"
			                  $labelTooltip={{content: 'We never share your email', icon: 'info'}}
			                  placeholder="Enter your email"/>
		</div>;
	}
};

export const WithQuestionTooltip: Story = {
	render: () => {
		const [model] = useState(() => reactive({email: ''}));
		return <div style={{width: 320}}>
			<HxWithLabelInput $model={model} $field="email"
			                  $label="Email"
			                  $labelTooltip={{content: 'Use your work email address', icon: 'question'}}
			                  placeholder="Enter your email"/>
		</div>;
	}
};

export const WithCustomIcon: Story = {
	render: () => {
		const [model] = useState(() => reactive({nickname: ''}));
		return <div style={{width: 320}}>
			<HxWithLabelInput $model={model} $field="nickname"
			                  $label="Nickname"
			                  $labelTooltip={{content: 'Shown to other users', icon: <Question/>}}
			                  placeholder="Enter your nickname"/>
		</div>;
	}
};

export const WithReactNodeLabel: Story = {
	render: () => {
		const [model] = useState(() => reactive({value: ''}));
		return <div style={{width: 320}}>
			<HxWithLabelInput $model={model} $field="value"
			                  $label="Custom label"
			                  $labelTooltip={{content: 'Tooltip on the asterisk', position: 'right'}}
			                  placeholder="Enter a value"/>
		</div>;
	}
};
