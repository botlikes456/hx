import type {Meta, StoryObj} from '@storybook/react-vite';
import React from 'react';
import {HxBlockBuilder} from '../src/builder';

const meta: Meta = {
	title: 'Blocks/Block Builder',
	parameters: {layout: 'fullscreen', controls: {disable: true}}
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Builder: Story = {
	render: () => <HxBlockBuilder/>
};
