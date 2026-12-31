// @ts-expect-error import React
import React from 'react';
import type {IconProps} from './types';
import {computeSvgIconDefaults} from './utils';

/**
 * https://www.svgrepo.com/collection/denali-solid-interface-icons/
 */
export const CollapseV = (props: IconProps) => {
	const defaultProps = computeSvgIconDefaults(props);

	return <svg {...defaultProps} data-hx-svg-icon-name="collapse-v">
		<g transform="scale(0.3125)" fill="currentColor">
			<path d="M42,22H6a2,2,0,0,0,0,4H42a2,2,0,0,0,0-4Z"/>
			<path d="M22.6,17.4a1.9,1.9,0,0,0,2.8,0l6-5.9a2.1,2.1,0,0,0,.2-2.7,1.9,1.9,0,0,0-3-.2L26,11.2V4a2,2,0,0,0-4,0v7.2L19.4,8.6a1.9,1.9,0,0,0-3,.2,2.1,2.1,0,0,0,.2,2.7Z"/>
			<path d="M25.4,30.6a1.9,1.9,0,0,0-2.8,0l-6,5.9a2.1,2.1,0,0,0-.2,2.7,1.9,1.9,0,0,0,3,.2L22,36.8V44a2,2,0,0,0,4,0V36.8l2.6,2.6a1.9,1.9,0,0,0,3-.2,2.1,2.1,0,0,0-.2-2.7Z"/>
		</g>
	</svg>;
};
