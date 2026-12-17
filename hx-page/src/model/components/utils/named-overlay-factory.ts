import type {PageContentOrReactNode} from '../../../runtime';

type OverlayChildren = readonly PageContentOrReactNode[];

/**
 * Wrap an overlay node constructor with named handle factories: accessing an
 * unknown property `factory.<handle>` returns a factory that builds the same
 * node with `id` fixed to the property name (the handle string).
 */
export const withNamedOverlayFactory = <O extends { readonly id: string }, N>(
	factory: (options: O, $children?: OverlayChildren) => N,
	build: (handle: string, options: Omit<O, 'id'> | undefined, $children?: OverlayChildren) => N
): ((options: O, $children?: OverlayChildren) => N) & Record<string, (options?: Omit<O, 'id'>, $children?: OverlayChildren) => N> => {
	return new Proxy(factory, {
		get(target, property, receiver) {
			if (typeof property === 'string' && property !== 'then' && !(property in target)) {
				return (options?: Omit<O, 'id'>, $children?: OverlayChildren) => build(property, options, $children);
			}
			return Reflect.get(target, property, receiver);
		}
	}) as ((options: O, $children?: OverlayChildren) => N) & Record<string, (options?: Omit<O, 'id'>, $children?: OverlayChildren) => N>;
};
