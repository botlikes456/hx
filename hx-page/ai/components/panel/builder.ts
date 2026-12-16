import {composeFields} from '../../builder/std';
import {registerNodeSpec} from '../../registry';
import {CHILDREN_FIELD} from '../../spec';
import type {NodeSpec} from '../../types';
import {FIELDS} from './fields';

export const panelSpec: NodeSpec = {
	type: '$hx-panel',
	description: 'Collapsible panel with a flexible header and a grid body that propagates the model to its children.',
	fields: composeFields(FIELDS, [CHILDREN_FIELD]),
	element: FIELDS.base,
	authoring: {
		factories: ['panel'],
		call: 'panel(options?, children?) — parent options first, children last; either part may be omitted.',
		notes: 'Children are rendered in the body HxGrid (bodyColumns defaults to 12) and inherit the panel model, so every direct child is a grid cell and needs gridColumnSpan (plus other grid placement props where needed). gridColumnSpan on the panel node itself only places the whole panel in its parent grid. Body grid layout uses bodyColumns/bodyGapX/bodyGapY/bodyAlignItems/bodyJustifyItems/bodyJustifyContent/bodyAlignContent/bodyPaddingX/T/B; header layout uses header* flex options. The header is a flex row of title and collapse button, not a grid. Header/body DOM groups are written as $header and $body. Pass a plain string or ~i18n key for title (HxPanelHeader wraps it in HxLabel), not label(...). Layout: border true and radius md by default; root CSS grid 1fr with auto 1fr rows and overflow hidden; header flex min-height 44px with 6px top/bottom padding and 12px horizontal padding when bordered; title is a 32px HxLabel; body is HxGrid with bodyColumns 12, default bodyPaddingX 12px when bordered, bodyPaddingT none and bodyPaddingB 0, default gapX 24px/gapY 0; collapsed body becomes 0fr but stays mounted; restoreScroll defaults true.',
		examples: [
			'panel({title: \'Summary\'}, [label(\'Content\')])',
			'panel({title: \'Details\', collapsible: true, defaultCollapsed: true, border: true, bodyColumns: 12, bodyGapX: \'md\'}, [input({$field: \'name\'})])',
			'panel({title: \'Contact\', $model: form, $field: \'contact\', $header: {$attrs: {\'data-testid\': \'contact-header\'}}, $body: {$style: {padding: \'sm\'}}}, [input({$field: \'email\'})])'
		]
	}
};

registerNodeSpec(panelSpec);
