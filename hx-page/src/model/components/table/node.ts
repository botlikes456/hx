import {HxPageRuntime} from '../../../runtime';
import {renderTable} from './render';
import type {TableFactory, TableNode, TableOptions} from './types';
import {validateTable} from './validate';

/** Create a table bound to the reactive model. */
export const table: TableFactory = (options: TableOptions): TableNode => {
	return HxPageRuntime.buildContentNode<TableNode>('$hx-table', options);
};

HxPageRuntime.register('$hx-table', renderTable, validateTable);
