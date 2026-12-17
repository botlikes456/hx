import type {CSSProperties} from 'react';
import type {PageContentNode} from '../../../runtime';

export const ICON_NAMES = [
	'archive', 'magnifying-glass', 'sort', 'sort-asc', 'sort-desc', 'filter', 'house', 'calendar', 'clock',
	'link2', 'link-break', 'file-text', 'dots-y', 'dots-x', 'check', 'clear', 'expand', 'collapse', 'upload',
	'download', 'plus', 'minus', 'trash', 'eye-open', 'eye-none', 'eye-closed', 'update', 'zoom-in', 'zoom-out',
	'cross-1', 'close', 'margin', 'info', 'success', 'question', 'exclamation', 'error', 'asterisk',
	'arrow-bottom-left', 'arrow-bottom-right', 'arrow-down', 'arrow-left', 'arrow-right',
	'arrow-top-left', 'arrow-top-right', 'arrow-up', 'double-arrow-down', 'double-arrow-up',
	'double-arrow-left', 'double-arrow-right', 'caret-down', 'caret-up', 'caret-left', 'caret-right',
	'triangle-down', 'triangle-up', 'triangle-left', 'triangle-right',
	'chevron-down', 'chevron-up', 'chevron-left', 'chevron-right'
] as const;

export type IconName = typeof ICON_NAMES[number];

/** Options accepted by an icon node; icons only consume margins, style and data-* attributes. */
export interface IconOptions {
	readonly marginT?: number;
	readonly marginR?: number;
	readonly marginB?: number;
	readonly marginL?: number;
	/** Inline CSS of the svg element. */
	readonly $style?: CSSProperties;
	/** Pass-through data-hx-* attributes of the svg element; `emptyValued` lists data-hx-* names written as empty strings. */
	readonly $attrs?:
		| (Readonly<Record<`data-hx-${string}`, string | number | boolean | bigint>>
		& { readonly emptyValued?: ReadonlyArray<`data-hx-${string}`> })
		| ReadonlyArray<`data-hx-${string}`>;
}

/** Icon element. */
export interface IconNode extends IconOptions, PageContentNode {
	readonly $nodeType: '$hx-icon';
	readonly name: IconName;
}

/** Creates an icon node. */
export interface IconFactory {
	(name: IconName, options?: IconOptions): IconNode;
}
