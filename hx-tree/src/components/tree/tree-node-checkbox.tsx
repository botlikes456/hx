import {ERO, type ValueChangedEvent} from '@hxbl/data';
import {HxTriphaseCheckbox} from '@hxbl/components';
// @ts-expect-error import React
import React, {type ReactElement, useEffect, useState} from 'react';
import {
	TREE_CHECKBOX_CHECKED,
	TREE_CHECKBOX_UNCHECKED,
	TREE_CHECKBOX_VALUES
} from './tree-checkbox-values';
import {useHxTree} from './tree-provider';
import type {HxTreeKey} from './types';

export interface HxTreeNodeCheckboxProps {
	readonly nodeKey: HxTreeKey;
	readonly checked: number;
	readonly disabled: boolean;
}

/**
 * Tree row checkbox: binds a per-row reactive model to HxTriphaseCheckbox and
 * reports state changes to the tree controller through the tree event bus.
 */
export const HxTreeNodeCheckbox = (props: HxTreeNodeCheckboxProps): ReactElement => {
	const {nodeKey, checked, disabled} = props;
	const treeContext = useHxTree();
	const [model] = useState(() => ERO.reactive<{value: number}>({value: checked}));

	if (model.value !== checked) {
		ERO.setValueSilent(model, 'value', checked, 'mute-all');
	}

	useEffect(() => {
		const handle = (event: ValueChangedEvent): void => {
			if (event.newValue === TREE_CHECKBOX_CHECKED || event.newValue === TREE_CHECKBOX_UNCHECKED) {
				treeContext.check(nodeKey, event.newValue === TREE_CHECKBOX_CHECKED);
			}
		};
		ERO.on(model, 'value', handle);
		return () => {
			ERO.off(model, 'value', handle);
		};
	}, [model, nodeKey, treeContext]);

	return <HxTriphaseCheckbox $model={model} $field="value" $disabled={disabled} values={TREE_CHECKBOX_VALUES}/>;
};
