import {HxWithLabel} from '@hxbl/components';
import type {ComponentType} from 'react';
import {HxPageRuntime} from '../../../runtime';

const WITH_LABEL_CACHE = new WeakMap<object, unknown>();

/**
 * Return a stable HxWithLabel-wrapped component. Caching keeps the wrapper
 * identity stable across renders so wrapped fields are not remounted.
 */
export const withLabelComponent = <C>(component: C): C => {
	const cached = WITH_LABEL_CACHE.get(component as object);
	if (cached != null) {
		return cached as C;
	}
	const wrapped = HxWithLabel(component as never) as unknown as C;
	WITH_LABEL_CACHE.set(component as object, wrapped);
	return wrapped;
};

export const hasWithLabel = (node: object): boolean => {
	const record = node as { $label?: unknown; $labelTooltip?: unknown };
	return !HxPageRuntime.isAbsent(record.$label) || !HxPageRuntime.isAbsent(record.$labelTooltip);
};

export const withLabelProps = (node: object): Record<string, unknown> => {
	const record = node as { $label?: unknown; $labelTooltip?: unknown; $labelBox?: unknown };
	if (!hasWithLabel(node)) {
		return {};
	}
	return HxPageRuntime.buildWithLabelProps(record as never);
};

export interface WithCheckNodeFields {
	readonly $check?: unknown;
	readonly alwaysKeepMessageDOM?: unknown;
	readonly $checkBox?: unknown;
	readonly $checkMsg?: unknown;
}

/** Build the HxWithCheck wrapper props from a page node. */
export const withCheckProps = (node: WithCheckNodeFields, options: {
	readonly hasBox?: boolean
} = {}): Record<string, unknown> => {
	const {$check, alwaysKeepMessageDOM, $checkBox, $checkMsg} = node;
	if ($check == null) {
		return {};
	}
	return {
		$check,
		...(alwaysKeepMessageDOM == null ? {} : {alwaysKeepMessageDOM}),
		...(options.hasBox === false || $checkBox == null ? {} : {$domCheckBox: HxPageRuntime.buildDomGroup($checkBox as never)}),
		...($checkMsg == null ? {} : {$domCheckMsg: HxPageRuntime.buildDomGroup($checkMsg as never)})
	};
};

/** Merge page DOM groups and render them as one flat component DOM props object. */
export const mergeDomGroupsToDomProps = (...groups: Array<unknown>): Record<string, unknown> => {
	const attrs: Record<string, unknown> = {};
	let style: Record<string, unknown> | undefined = (void 0);
	const events: Record<string, unknown> = {};
	let hasAny = false;
	groups.forEach((group) => {
		if (!HxPageRuntime.isObject(group)) {
			return;
		}
		hasAny = true;
		if (group.$attrs != null) {
			Object.assign(attrs, HxPageRuntime.resolveAttrs(group.$attrs));
		}
		if (HxPageRuntime.isObject(group.$style)) {
			style = {...style, ...group.$style};
		}
		if (HxPageRuntime.isObject(group.$events)) {
			Object.assign(events, group.$events);
		}
	});
	if (!hasAny) {
		return {};
	}
	return {
		...attrs,
		...(style == null ? {} : {style}),
		...events
	};
};

/** Render an optional page content value: arrays are mapped, page nodes rendered. */
export const renderContent = (value: unknown): unknown => {
	if (value === (void 0)) {
		return value;
	}
	return HxPageRuntime.renderContent(value as never);
};

export interface SelectOptionLike {
	readonly value?: unknown;
	readonly label?: unknown;
	readonly selectedLabel?: unknown;
	readonly [key: string]: unknown;
}

const SELECT_OPTIONS_CACHE = new WeakMap<object, unknown>();

/** Render page content inside option labels while keeping options functions dynamic. */
export const renderSelectOptions = <O>(options: unknown): O => {
	if (options == null || (typeof options !== 'object' && typeof options !== 'function')) {
		return options as O;
	}
	const cacheKey = options as object;
	const cached = SELECT_OPTIONS_CACHE.get(cacheKey);
	if (cached != null) {
		return cached as O;
	}
	const renderOption = (option: SelectOptionLike): SelectOptionLike => {
		const rendered: Record<string, unknown> = {...option};
		if ('label' in option) {
			rendered.label = renderContent(option.label);
		}
		if ('selectedLabel' in option) {
			rendered.selectedLabel = renderContent(option.selectedLabel);
		}
		return rendered;
	};
	const renderOptionArray = (list: unknown): unknown => {
		return Array.isArray(list) ? list.map((option) => renderOption(option as SelectOptionLike)) : list;
	};
	let result: unknown;
	if (typeof options === 'function') {
		const source = options as (...args: Array<unknown>) => unknown;
		result = (...args: Array<unknown>) => {
			const returned = source(...args);
			if (returned != null && typeof (returned as PromiseLike<unknown>).then === 'function') {
				return (returned as PromiseLike<unknown>).then((resolved) => renderOptionArray(resolved));
			}
			return renderOptionArray(returned);
		};
	} else {
		result = renderOptionArray(options);
	}
	SELECT_OPTIONS_CACHE.set(cacheKey, result);
	return result as O;
};

export type {ComponentType};
