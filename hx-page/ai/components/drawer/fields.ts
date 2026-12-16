import {field, requiredField} from '../../field';
import type {NodeFields} from '../../types';
import {OVERLAY_DISPLAY_FIELDS} from '../overlay';

export const FIELDS: NodeFields = {
	custom: [
		requiredField('id', 'string', 'Unique overlay template id used with context.overlay.show(id, model). Direct constructors require id; named handle shorthand drawer.<handle>(...) fixes id to the method name.'),
		field('position', 'HxDrawerPosition', 'Drawer edge: top, right, bottom or left.', {default: 'right', defaultConfig: 'configHxOverlay.drawerPosition'}),
		...OVERLAY_DISPLAY_FIELDS
	],
	common: ['$model'],
	base: 'HTMLAttributes<HTMLDivElement>'
};
