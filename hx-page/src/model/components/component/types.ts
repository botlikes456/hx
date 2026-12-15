import type {ElementType} from 'react';
import type {PageContainerNode} from '../../../runtime';

/**
 * Advanced escape hatch for a component that does not have a dedicated
 * constructor yet. It is deliberately kept out of the main vocabulary.
 */
export interface ComponentNode extends PageContainerNode {
	readonly $nodeType: 'component';
	readonly component: ElementType;
	readonly props?: Readonly<Record<string, unknown>>;
}
