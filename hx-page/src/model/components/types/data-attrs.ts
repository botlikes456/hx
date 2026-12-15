/**
 * Component props without the `data-*` values that belong to the `attrs`
 * group. The Hx common props carry a reactive `data-*` index signature, which
 * a page node expresses once through its typed `attrs` group; the component
 * props copy is stripped so both groups never offer the same name.
 */
export type StripDataAttrs<T> = {
	[K in keyof T as K extends `data-${string}` ? never : K]: T[K];
};
