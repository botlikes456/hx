import {composeFields} from '../../builder/std';
import {registerNodeSpec} from '../../registry';
import {CHILDREN_FIELD} from '../../spec';
import type {NodeSpec} from '../../types';
import {FIELDS} from './fields';

export const gridSpec: NodeSpec = {
	type: '$hx-grid',
	description: 'Grid container.',
	fields: composeFields(FIELDS, [CHILDREN_FIELD]),
	element: FIELDS.base,
	authoring: {
		factories: ['grid', 'grid.c12', 'grid.c15', 'grid.c16'],
		call: 'grid(options?, children?) — parent options first, children last; either part may be omitted; page.grid / page.grid.c12 / page.grid.c15 / page.grid.c16 mark the root.',
		notes: 'grid.c12 / c15 / c16 fix the column count; the bare factory leaves columns to HxGrid, which defaults to 12. Direct children are HxGrid grid cells using gridColumn, gridColumnSpan, gridRow, gridRowSpan, gridJustifySelf and gridAlignSelf (1-based); without a span, 12/15-column grids default to span 3 and 16-column grids to span 4. A nested grid needs its own gridColumnSpan (usually 12) in the parent grid in addition to spans on its own children; basic() has no grid placement props and needs a box wrapper. Layout: columns 12, default gapX 24px and gapY 0, overflow hidden, grid-auto-columns 0; cells stretch by default and rows size to the tallest cell; paddingY is shadowed by per-side defaults (use paddingT/paddingB).',
		wraps: 'page.grid',
		examples: [
			'grid.c12([label(\'A\'), label(\'B\')])',
			'grid.c16({gapX: \'md\', gapY: \'sm\'}, [button(\'One\'), button(\'Two\'), button(\'Three\')])',
			'page.grid({justifyItems: \'center\', $style: {minHeight: \'100vh\'}}, [input({$model: form, $field: \'email\', placeholder: \'you@example.com\'})])'
		]
	}
};

registerNodeSpec(gridSpec);
