import {render, type RenderOptions, type RenderResult} from '@testing-library/react';
import type {ReactElement} from 'react';
import {HxRoot} from '@hxbl/components';

/** Render a component inside the hx context provider, which every hx component needs. */
export const renderWithProvider = (
	ui: ReactElement,
	options?: Omit<RenderOptions, 'wrapper'>
): RenderResult => {
	return render(ui, {wrapper: HxRoot, ...options});
};

/** Find the tree node row with the given key. */
export const queryTreeNode = (container: HTMLElement, key: string): HTMLElement | null => {
	return container.querySelector<HTMLElement>(`[data-hx-tree-node-key="${key}"]`);
};
