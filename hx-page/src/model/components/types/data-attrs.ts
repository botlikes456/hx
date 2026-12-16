/**
 * Component props without the `data-*` values that belong to the `attrs`
 * group. The Hx common props carry a reactive `data-*` index signature, which
 * a page node expresses once through its typed `attrs` group; the component
 * props copy is stripped so both groups never offer the same name. HX cell
 * placement props are renamed to the page DSL names here.
 */
export type HxCellPropMap = {
	readonly fGrow: 'flexGrow';
	readonly fAlignSelf: 'flexAlignSelf';
	readonly gRow: 'gridRow';
	readonly gRows: 'gridRowSpan';
	readonly gCol: 'gridColumn';
	readonly gCols: 'gridColumnSpan';
	readonly gJustifySelf: 'gridJustifySelf';
	readonly gAlignSelf: 'gridAlignSelf';
};

export type StripDataAttrs<T> = {
	[K in keyof T as K extends `data-${string}` ? never : K extends keyof HxCellPropMap ? HxCellPropMap[K] : K]: T[K];
};
