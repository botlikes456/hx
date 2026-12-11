import type {HxButtonVariant, HxColor} from '@hxbl/components';
import type {PageContentNode} from '../../../runtime';

/** Button element. */
export interface ButtonNode extends PageContentNode {
	readonly type: '$hx-button';
	readonly text: string;
	readonly variant?: HxButtonVariant;
	readonly color?: HxColor;
	readonly disabled?: boolean;
	readonly onPress?: () => void;
}

export interface ButtonOptions {
	readonly variant?: HxButtonVariant;
	readonly color?: HxColor;
	readonly disabled?: boolean;
	readonly onPress?: () => void;
}
