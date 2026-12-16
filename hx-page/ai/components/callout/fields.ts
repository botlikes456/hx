import {field, requiredField} from '../../field';
import type {NodeFields} from '../../types';
import {STD_COMMON} from '../../spec';

export const FIELDS: NodeFields = {
	custom: [
		requiredField('kind', 'HxCalloutKind | PageContentOrReactNode', 'Preset look ("info", "success", "question", "warn", "error") or a custom icon page node / React node. The callout.<kind>({message, ...}) factories supply preset kinds; the base callout({kind, message}) form is for custom icons or explicit kinds.'),
		requiredField('message', 'PageContentOrReactNode', 'Content shown next to the icon.'),
		field('justifyContent', 'HxFlexJustifyContent', 'Main-axis alignment of the callout flex container.'),
		field('alignItems', 'HxFlexAlignItems', 'Cross-axis alignment of the callout flex container.'),
		field('alignContent', 'HxFlexAlignContent', 'Cross-axis alignment of wrapped callout lines.'),
		field('gapX', 'HxGap', 'Horizontal gap token of the callout flex container.'),
		field('gapY', 'HxGap', 'Vertical gap token of the callout flex container.')
	],
	common: STD_COMMON,
	base: 'HTMLAttributes<HTMLDivElement>'
};
