import {composeFields} from '../../builder/std';
import {registerNodeSpec} from '../../registry';
import {CHILDREN_FIELD} from '../../spec';
import type {NodeSpec} from '../../types';
import {FIELDS} from './fields';

export const drawerSpec: NodeSpec = {
	type: '$hx-drawer',
	description: 'Edge drawer overlay template positioned on top, right, bottom or left.',
	fields: composeFields(FIELDS, [CHILDREN_FIELD]),
	element: FIELDS.base,
	authoring: {
		factories: ['drawer'],
		call: 'drawer({id, position?, ...options}, children?) — id is required; or drawer.<handle>({position?, ...options}, children?) to fix id to the method name.',
		notes: 'Renders HxDrawer. Use a direct id or named handle shorthand drawer.<handle>(options, children?); trigger from an event handler with context.overlay.show(\'<handle>\', model) and hide from outside with context.overlay.hide(instanceHandle, callback?) using the native instance handle passed to the show callback; findClosestHxOverlayInstance(context)?.hide(...) is available only inside overlay content (it walks the context hierarchy to the nearest overlay instance and returns undefined outside overlays). position chooses the drawer edge (default right). Children receive the shown model. Layout: content padding is none by default; side drawers height 100vh with width tokens 30/40/60/80/90vw (maxHeight ignored for side roles); top/bottom drawers width 100vw with maxHeight tokens 30/40/60/80/90vh; default position right; zIndex 1000, hide flags false, focus/tab trap true.',
		examples: [
			'drawer({id: \'filters\', position: \'right\'}, [label(\'Filters\')])',
			'drawer.filters({position: \'bottom\'}, [label(\'Filters\'), button(\'Close\', {$events: {onClick: (_e, _m, ctx) => findClosestHxOverlayInstance(ctx)?.hide(() => (void 0))}})]); button(\'Filters\', {$events: {onClick: (_e, m, ctx) => ctx.overlay.show(\'filters\', m)}})',
			'let drawerHandle: string | undefined; drawer.filters({position: \'bottom\'}, [label(\'Filters\')]); button(\'Open\', {$events: {onClick: (_e, m, ctx) => ctx.overlay.show(\'filters\', m, (handle) => { drawerHandle = handle; })}}); button(\'Hide externally\', {$events: {onClick: (_e, _m, ctx) => { if (drawerHandle != null) { ctx.overlay.hide(drawerHandle, () => (void 0)); } }}})',
			'drawer({id: \'edit\', position: \'bottom\', width: \'lg\', hideOnEscape: true}, [input({$field: \'name\'})])',
			'drawer({id: \'details\', position: \'left\', hideOnClickBackdrop: true, tabTrap: true}, [panel({title: \'Details\'}, [label(\'Content\')])])'
		]
	}
};

registerNodeSpec(drawerSpec);
