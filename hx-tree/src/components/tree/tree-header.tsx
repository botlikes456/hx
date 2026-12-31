import {ERO} from '@hxbl/data';
// @ts-expect-error import React
import React, {type ReactElement, useState} from 'react';
import {CollapseV, ExpandV, HxInput, HxLabel, MagnifyingGlass} from '@hxbl/components';
import {useHxTree} from './tree-provider';

export interface HxTreeHeaderProps {
	readonly searchable: boolean;
	readonly expandCollapseAll: boolean;
	readonly keyword: string;
	readonly searchPlaceholder: string;
}

/** Tree header row with the search input and expand/collapse all actions. */
export const HxTreeHeader = (props: HxTreeHeaderProps): ReactElement => {
	const {searchable, expandCollapseAll, keyword, searchPlaceholder} = props;
	const treeContext = useHxTree();
	const [searchModel] = useState(() => ERO.reactive<{value: string}>({value: keyword}));

	if (searchModel.value !== keyword) {
		ERO.setValueSilent(searchModel, 'value', keyword, 'mute-all');
	}

	return <div data-hx-tree-header="">
		{searchable
			? <HxInput data-hx-tree-search-input=""
			           $model={searchModel}
			           $field="value"
			           prefix={[<HxLabel data-hx-label-input-embed=""
			                             data-hx-label-svg-icon=""
			                             text={<MagnifyingGlass/>}/>]}
			           placeholder={searchPlaceholder}
			           emitChangeDelay={0}
			           autoComplete="off"
			           onChange={(ev) => {
				           treeContext.searchValueChange(ev.target.value);
			           }}/>
			: (void 0)}
		{expandCollapseAll
			? <>
				<button type="button"
				        data-hx-tree-header-button=""
				        title="Expand all"
				        onClick={() => treeContext.expandAll()}>
					<ExpandV/>
				</button>
				<button type="button"
				        data-hx-tree-header-button=""
				        title="Collapse all"
				        onClick={() => treeContext.collapseAll()}>
					<CollapseV/>
				</button>
			</>
			: (void 0)}
	</div>;
};
