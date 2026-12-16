import {HxPageRuntime} from '../../../runtime';
import {renderUpload} from './render';
import type {UploadFactory, UploadNode, UploadOptions} from './types';
import {validateUpload} from './validate';

/** Create an upload bound to the reactive model. */
export const upload: UploadFactory = (options: UploadOptions): UploadNode => {
	return HxPageRuntime.buildContentNode<UploadNode>('$hx-upload', options);
};

HxPageRuntime.register('$hx-upload', renderUpload, validateUpload);
