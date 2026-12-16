import {composeFields, markRequired} from '../../builder/std';
import {registerNodeSpec} from '../../registry';
import {WITH_CHECK_FIELDS, WITH_LABEL_FIELDS} from '../../spec';
import type {NodeSpec} from '../../types';
import {FIELDS} from './fields';

const UPLOAD_CHECK_FIELDS = WITH_CHECK_FIELDS.filter((entry) => entry.name !== '$checkBox');

export const uploadSpec: NodeSpec = {
	type: '$hx-upload',
	description: 'File upload control with button, drag-and-drop and gallery variants, bound to the reactive model through $model/$field.',
	fields: markRequired(
		composeFields(FIELDS, [...UPLOAD_CHECK_FIELDS, ...WITH_LABEL_FIELDS]),
		['$field', 'upload', 'download']
	),
	element: FIELDS.base,
	authoring: {
		factories: ['upload'],
		call: 'upload({upload, download, $model?, $field, ...options}) — upload, download and $field are required; $model may be inherited.',
		notes: 'The model stores an array of HxUploadFile values. read/write transform model storage; upload/download/preview/thumbnail implement IO. Supports $check through HxWithCheckUpload (without $checkBox) and $label through HxWithLabel. buttonUploadKey, galleryUploadKey, dndUploadKey, dndDescKey and $label are rendered through HxLabel with adapted upload label CSS; pass plain strings or ~i18n keys, not label(...) nodes. Layout: default variant solid; button trigger aligns to start; gallery tiles and trigger are 100px by 100px with 12px row/column gap and 8px padding; file rows are grid auto 1fr auto with 8px column gap and 22px action buttons; dnd zone is bordered/radius container with 40px icon; progress bar 2px high; oversized files stay in list with per-file error, over-count selection is rejected entirely; gallery warns without image accept.',
		examples: [
			'upload({$model: form, $field: \'attachments\', upload: uploadFiles, download: downloadFile})',
			'upload({$model: form, $field: \'photos\', variant: \'gallery\', accept: \'image/*\', maxFileCount: 5, upload: uploadFiles, download: downloadFile, preview: loadPreview})',
			'upload({$model: form, $field: \'docs\', variant: \'dnd\', maxFileSize: 1024 * 1024, $label: \'Documents\', $check: {handle: (_e, m) => m.docs?.length ? undefined : \'Upload a file\'}, upload: uploadFiles, download: downloadFile})'
		]
	}
};

registerNodeSpec(uploadSpec);
