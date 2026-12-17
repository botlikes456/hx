import {composeFields} from '../../builder/std';
import {registerNodeSpec} from '../../registry';
import {CHILDREN_FIELD} from '../../spec';
import type {NodeSpec} from '../../types';
import {FIELDS} from './fields';

export const overlaySpec: NodeSpec = {
	type: '$hx-overlay',
	description: 'Base overlay template registered under an id; content appears in a portal when context.overlay.show(id, model) is called.',
	fields: composeFields(FIELDS, [CHILDREN_FIELD]),
	element: FIELDS.base,
	authoring: {
		factories: ['overlay'],
		call: 'overlay({id, role, ...options}, children?) — id and role are required; or overlay.<handle>({role, ...options}, children?) to fix id to the method name.',
		notes: 'Overlay nodes are templates registered by a unique id, not visible until shown. Construct directly with an id, or use the named handle shorthand overlay.<handle>(options, children?): overlay.detail(...) registers id \'detail\'. Trigger it from an event handler (context is the third handler argument) with context.overlay.show(\'detail\', model); hide it from outside with context.overlay.hide(instanceHandle, callback?) using the native instance handle passed to the show callback; findClosestHxOverlayInstance(context)?.hide(...) is available only inside overlay content (it walks the context hierarchy to the nearest overlay instance and returns undefined outside overlays). Children receive the model passed to show; DOM groups and $tooltip apply to the overlay content container. Layout: content padding is none by default (add padding inside content); dialog width tokens map to 30/40/60/80/90vw and maxHeight to 30/40/60/80/90vh; drawer side width uses same vw tokens with height 100vh, top/bottom width 100vw with height from maxHeight; default zIndex 1000, hideOnClickBackdrop/hideOnEscape false, autoGrabFocus/tabTrap true; show callback runs once after mount and hide during mounting is rejected.',
		examples: [
			'overlay({id: \'detail\', role: \'dialog\', width: \'md\'}, [label(\'Detail\')])',
			'overlay.detail({role: \'dialog\'}, [label(\'Detail\')]); button(\'Open\', {$events: {onClick: (_e, m, ctx) => ctx.overlay.show(\'detail\', m)}})',
			'overlay.detail({role: \'dialog\', hideOnEscape: true, hideOnClickBackdrop: true, zIndex: 1200}, [button(\'Close\', {$events: {onClick: (_e, _m, ctx) => findClosestHxOverlayInstance(ctx)?.hide(() => (void 0))}})])',
			'let overlayHandle: string | undefined; overlay.detail({role: \'dialog\'}, [label(\'Detail\')]); button(\'Open\', {$events: {onClick: (_e, m, ctx) => ctx.overlay.show(\'detail\', m, (handle) => { overlayHandle = handle; })}}); button(\'Hide externally\', {$events: {onClick: (_e, _m, ctx) => { if (overlayHandle != null) { ctx.overlay.hide(overlayHandle, () => (void 0)); } }}})',
			'overlay({id: \'edit\', role: \'drawer-right\', $attrs: {\'data-testid\': \'edit-drawer\'}}, [input({$field: \'name\'})])'
		]
	}
};

registerNodeSpec(overlaySpec);
