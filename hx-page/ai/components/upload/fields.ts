import {field, requiredField} from '../../field';
import type {NodeFields} from '../../types';
import {EDIT_SINGLE_FIELD_COMMON} from '../../spec';

export const FIELDS: NodeFields = {
	custom: [
		field('color', 'HxUploadColor', 'Upload trigger color theme.', {default: 'primary', defaultConfig: 'configHxUpload.color'}),
		field('variant', 'HxUploadVariant', 'Upload trigger style: button variant, dnd drop zone or gallery.', {default: 'solid', defaultConfig: 'configHxUpload.variant'}),
		field('maxFileCount', 'number', 'Maximum number of files allowed.'),
		field('maxFileSize', 'number', 'Maximum file size in bytes.'),
		field('accept', 'string | string[]', 'Accepted file types passed to the file input.'),
		field('capture', 'boolean | \'environment\' | \'user\'', 'Capture attribute passed to the file input.'),
		field('read', 'HxUploadReadDataFunc', 'Read existing uploaded files from the model value.'),
		field('write', 'HxUploadWriteDataFunc', 'Persist uploaded files back into the model.'),
		requiredField('upload', 'HxUploadUploadFilesFunc', 'Upload selected files and return prepared uploading entries.'),
		requiredField('download', 'HxUploadDownloadFileFunc', 'Download an uploaded file.'),
		field('preview', 'HxUploadPreviewFileFunc', 'Load preview bytes for gallery mode.'),
		field('thumbnail', 'HxUploadThumbnailFileFunc', 'Load thumbnail bytes for gallery mode.'),
		field('buttonUploadKey', 'PageContentOrReactNode', 'Button variant upload trigger content.', {default: '~HxCommon.ButtonUpload'}),
		field('galleryUploadKey', 'PageContentOrReactNode', 'Gallery variant upload trigger content.', {default: '~HxCommon.GalleryUpload'}),
		field('dndUploadKey', 'PageContentOrReactNode', 'Drag-and-drop variant title content.', {default: '~HxCommon.DndUpload'}),
		field('dndDescKey', 'PageContentOrReactNode', 'Drag-and-drop variant description content.')
	],
	common: EDIT_SINGLE_FIELD_COMMON,
	base: 'HTMLAttributes<HTMLDivElement>'
};
