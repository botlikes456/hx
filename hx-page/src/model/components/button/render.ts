import {createElement, type ReactElement} from 'react';
import {HxButton} from '@hxbl/components';
import type {PageContentNodeRenderer} from '../../../runtime';
import type {ButtonNode} from './types';

export const renderButton: PageContentNodeRenderer<ButtonNode> = (node): ReactElement => {
	return createElement(HxButton, {
		text: node.text,
		variant: node.variant,
		color: node.color,
		$disabled: node.disabled,
		onClick: node.onPress
	});
};
