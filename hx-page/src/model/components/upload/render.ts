import {HxUpload, HxWithCheckUpload} from '@hxbl/components';
import {createElement, type ReactElement} from 'react';
import {HxPageRuntime, type PageContentNodeRenderer} from '../../../runtime';
import {
	hasWithLabel,
	renderContentFields,
	withCheckProps,
	withLabelComponent,
	withLabelProps
} from '../utils';
import type {UploadNode} from './types';

const HxWithLabelUpload = withLabelComponent(HxUpload);
const HxWithLabelCheckedUpload = withLabelComponent(HxWithCheckUpload);

export const renderUpload: PageContentNodeRenderer<UploadNode> = (node): ReactElement => {
	const withCheck = node.$check != null;
	let component: typeof HxUpload | typeof HxWithCheckUpload = withCheck ? HxWithCheckUpload : HxUpload;
	if (hasWithLabel(node)) {
		component = withCheck ? HxWithLabelCheckedUpload : HxWithLabelUpload;
	}
	return createElement(component as typeof HxUpload, {
		...HxPageRuntime.buildReactProps(node),
		...withLabelProps(node),
		...withCheckProps(node, {hasBox: false}),
		...renderContentFields(node, ['buttonUploadKey', 'galleryUploadKey', 'dndUploadKey', 'dndDescKey'])
	});
};
