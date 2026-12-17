import {composeFields} from '../../builder/std';
import {registerNodeSpec} from '../../registry';
import {CHILDREN_FIELD} from '../../spec';
import type {NodeSpec} from '../../types';
import {FIELDS} from './fields';

export const dialogSpec: NodeSpec = {
	type: '$hx-dialog',
	description: 'Modal dialog overlay template with role "dialog".',
	fields: composeFields(FIELDS, [CHILDREN_FIELD]),
	element: FIELDS.base,
	authoring: {
		factories: ['dialog'],
		call: 'dialog({id, ...options}, children?) — id is required; or dialog.<handle>({...options}, children?) to fix id to the method name (e.g. dialog.edit(...) registers id \'edit\').',
		notes: 'Renders HxDialog. Use a direct id or named handle shorthand dialog.<handle>(options, children?); trigger from an event handler with context.overlay.show(\'<handle>\', model), for example dialog.edit(...) with context.overlay.show(\'edit\', model). Hide from outside with context.overlay.hide(instanceHandle, callback?) using the native instance handle passed to the show callback; findClosestHxOverlayInstance(context)?.hide(...) is available only inside overlay content (it walks the context hierarchy to the nearest overlay instance and returns undefined outside overlays). Children receive the shown model. DOM groups and $tooltip apply to the dialog content container. Layout: dialog content padding is none by default (add your own padding and flex layout); width tokens xs..xl map to 30/40/60/80/90vw and maxHeight tokens to 30/40/60/80/90vh; box shadow and 6px radius; default zIndex 1000, hideOnClickBackdrop/hideOnEscape false, autoGrabFocus/tabTrap true.',
		examples: [
			'dialog({id: \'confirm\'}, [label(\'Are you sure?\')])',
			'dialog.edit({width: \'md\'}, [input({$field: \'name\'}), button(\'Close\', {$events: {onClick: (_e, _m, ctx) => findClosestHxOverlayInstance(ctx)?.hide(() => (void 0))}})]); button(\'Edit\', {$events: {onClick: (_e, m, ctx) => ctx.overlay.show(\'edit\', m)}})',
			'let dialogHandle: string | undefined; dialog.edit({width: \'md\'}, [label(\'Editable\')]); button(\'Open\', {$events: {onClick: (_e, m, ctx) => ctx.overlay.show(\'edit\', m, (handle) => { dialogHandle = handle; })}}); button(\'Hide externally\', {$events: {onClick: (_e, _m, ctx) => { if (dialogHandle != null) { ctx.overlay.hide(dialogHandle, () => (void 0)); } }}})',
			'dialog({id: \'edit\', width: \'md\', hideOnEscape: true, hideOnClickBackdrop: true}, [input({$field: \'name\'})])',
			'dialog({id: \'details\', width: \'lg\', tabTrap: true, $attrs: {\'data-testid\': \'details-dialog\'}}, [panel({title: \'Details\'}, [label(\'Content\')])])'
		]
	}
};

registerNodeSpec(dialogSpec);
