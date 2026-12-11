import {flex, grid} from './components';

/**
 * Page entry point. Choose the root layout: flex or grid.
 *
 * The root itself is a plain `$hx-flex` or `$hx-grid` node; `page` does not
 * introduce a separate node type.
 */
export const page = {flex, grid} as const;
