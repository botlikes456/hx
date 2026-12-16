import {requiredField} from '../../field';
import type {NodeFields} from '../../types';
import {OVERLAY_DISPLAY_FIELDS} from '../overlay';

export const FIELDS: NodeFields = {
	custom: [
		requiredField('id', 'string', 'Unique overlay template id used with context.overlay.show(id, model). Direct constructors require id; named handle shorthand dialog.<handle>(...) fixes id to the method name (e.g. dialog.edit(...) registers id \'edit\').'),
		...OVERLAY_DISPLAY_FIELDS
	],
	common: ['$model'],
	base: 'HTMLAttributes<HTMLDivElement>'
};
