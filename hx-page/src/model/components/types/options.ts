import type {DisabledPropValue, HxContext, HxObject, VisiblePropValue} from '@hxbl/components';
import type {PageContentOrReactNode} from '../../../runtime';

/** One select option with page content labels. */
export interface PageSelectOption<V = unknown> {
	readonly value: V;
	readonly label: PageContentOrReactNode;
	readonly selectedLabel?: PageContentOrReactNode;
	readonly $visible?: VisiblePropValue<object>;
	readonly $disabled?: DisabledPropValue<object>;
}

/** Select options source: a static array or a sync/async provider function. */
export type PageSelectOptions =
	| ReadonlyArray<PageSelectOption>
	| ((model: HxObject<object> | null | undefined, context: HxContext) => ReadonlyArray<PageSelectOption> | Promise<ReadonlyArray<PageSelectOption>>);
