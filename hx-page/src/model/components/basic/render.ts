import {
	HxArticle,
	HxAside,
	HxBlockquote,
	HxCode,
	HxDiv,
	HxDd,
	HxDl,
	HxDt,
	HxFooter,
	HxFragment,
	HxH1,
	HxH2,
	HxH3,
	HxH4,
	HxH5,
	HxH6,
	HxHeader,
	HxLi,
	HxMain,
	HxNav,
	HxOl,
	HxP,
	HxPre,
	HxSection,
	HxSpan,
	HxUl,
	useHxContext,
	type HxObject
} from '@hxbl/components';
import {Children, createElement, type ComponentType, type HTMLAttributes, type ReactElement, type ReactNode} from 'react';
import {HxPageRuntime, type PageContentNodeRenderer} from '../../../runtime';
import type {BasicNode, BasicTag} from './types';

const BASIC_COMPONENTS: Record<BasicTag, ComponentType<Record<string, unknown>>> = {
	main: HxMain as unknown as ComponentType<Record<string, unknown>>,
	header: HxHeader as unknown as ComponentType<Record<string, unknown>>,
	footer: HxFooter as unknown as ComponentType<Record<string, unknown>>,
	nav: HxNav as unknown as ComponentType<Record<string, unknown>>,
	aside: HxAside as unknown as ComponentType<Record<string, unknown>>,
	section: HxSection as unknown as ComponentType<Record<string, unknown>>,
	article: HxArticle as unknown as ComponentType<Record<string, unknown>>,
	blockquote: HxBlockquote as unknown as ComponentType<Record<string, unknown>>,
	div: HxDiv as unknown as ComponentType<Record<string, unknown>>,
	span: HxSpan as unknown as ComponentType<Record<string, unknown>>,
	h1: HxH1 as unknown as ComponentType<Record<string, unknown>>,
	h2: HxH2 as unknown as ComponentType<Record<string, unknown>>,
	h3: HxH3 as unknown as ComponentType<Record<string, unknown>>,
	h4: HxH4 as unknown as ComponentType<Record<string, unknown>>,
	h5: HxH5 as unknown as ComponentType<Record<string, unknown>>,
	h6: HxH6 as unknown as ComponentType<Record<string, unknown>>,
	p: HxP as unknown as ComponentType<Record<string, unknown>>,
	pre: HxPre as unknown as ComponentType<Record<string, unknown>>,
	code: HxCode as unknown as ComponentType<Record<string, unknown>>,
	ul: HxUl as unknown as ComponentType<Record<string, unknown>>,
	ol: HxOl as unknown as ComponentType<Record<string, unknown>>,
	li: HxLi as unknown as ComponentType<Record<string, unknown>>,
	dl: HxDl as unknown as ComponentType<Record<string, unknown>>,
	dd: HxDd as unknown as ComponentType<Record<string, unknown>>,
	dt: HxDt as unknown as ComponentType<Record<string, unknown>>,
	fragment: HxFragment as unknown as ComponentType<Record<string, unknown>>
};

interface BasicContentProps {
	readonly tag: BasicTag;
	readonly $model?: HxObject<object>;
	readonly $attrs?: object | readonly string[];
	readonly $style?: object;
	readonly $events?: object;
	readonly children: ReactNode;
}

const BasicContent = (props: BasicContentProps): ReactElement => {
	const {tag, $model, $attrs, $style, $events, children} = props;
	const context = useHxContext();
	const attrs: Record<string, unknown> = {};
	Object.entries(HxPageRuntime.resolveAttrs($attrs)).forEach(([key, value]) => {
		attrs[key] = typeof value === 'function' ? (value as (model: unknown, context: unknown) => unknown)($model, context) : value;
	});
	const events: Record<string, (event: unknown) => unknown> = {};
	Object.entries($events ?? {}).forEach(([key, handler]) => {
		const callback = handler as (event: unknown, model: unknown, context: unknown) => unknown;
		events[key] = (event: unknown) => callback(event, $model, context);
	});
	const Component = BASIC_COMPONENTS[tag];
	const componentProps: Record<string, unknown> = {
		...attrs,
		...events,
		...($style == null ? {} : {style: $style as HTMLAttributes<HTMLElement>['style']}),
		...($model == null ? {} : {$model})
	};
	return createElement(
		Component,
		componentProps,
		...Children.toArray(children)
	);
};

export const renderBasic: PageContentNodeRenderer<BasicNode> = (node): ReactElement => {
	const {tag, $children, $attrs, $style, $events, $model} = node;
	return createElement(
		BasicContent,
		{
			tag,
			...(HxPageRuntime.isAbsent($model) ? {} : {$model}),
			$attrs,
			$style,
			$events,
			children: HxPageRuntime.renderChildren($children ?? [])
		}
	);
};
