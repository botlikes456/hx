export interface HxCellPropMap {
	readonly fGrow: 'flexGrow';
	readonly fAlignSelf: 'flexAlignSelf';
	readonly gRow: 'gridRow';
	readonly gRows: 'gridRowSpan';
	readonly gCol: 'gridColumn';
	readonly gCols: 'gridColumnSpan';
	readonly gJustifySelf: 'gridJustifySelf';
	readonly gAlignSelf: 'gridAlignSelf';
}

export type StripDataAttrs<T> = {
	[K in keyof T as K extends `data-${string}` ? never : K extends keyof HxCellPropMap ? HxCellPropMap[K] : K]: T[K];
};
