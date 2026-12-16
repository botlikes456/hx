import type {HxExtUploadProps, HxObject, OmittedUploadHTMLProps} from '@hxbl/components';
import type {HTMLAttributes} from 'react';
import type {
	PageContentNode,
	PageContentNodeStdProps,
	PageContentNodeWithCheckProps,
	PageContentNodeWithLabelProps,
	PageContentOrReactNode
} from '../../../runtime';
import type {StripDataAttrs} from '../types';

/** Upload props with page content keys, optional model and wrapper groups. */
export type UploadProps =
	& StripDataAttrs<Omit<HxExtUploadProps<object>,
		| 'tooltip' | 'buttonUploadKey' | 'galleryUploadKey' | 'dndUploadKey' | 'dndDescKey'
		| '$model'>>
	& {
	readonly $model?: HxObject<object>;
	readonly buttonUploadKey?: PageContentOrReactNode;
	readonly galleryUploadKey?: PageContentOrReactNode;
	readonly dndUploadKey?: PageContentOrReactNode;
	readonly dndDescKey?: PageContentOrReactNode;
}
	& Omit<PageContentNodeWithCheckProps, '$checkBox'>
	& PageContentNodeWithLabelProps;

/** Everything accepted by an upload constructor. */
export interface UploadOptions
	extends UploadProps, PageContentNodeStdProps<HTMLDivElement, HTMLAttributes<HTMLDivElement>, object, OmittedUploadHTMLProps> {
}

/** Upload element. */
export interface UploadNode extends UploadOptions, PageContentNode {
	readonly $nodeType: '$hx-upload';
}

/** Creates an upload node. */
export interface UploadFactory {
	(options: UploadOptions): UploadNode;
}
