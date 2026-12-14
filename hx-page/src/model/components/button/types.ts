import type {HxButtonProps, HxExtButtonProps} from '@hxbl/components';
import type {PageContentNode} from '../../../runtime';

/** Button options; text is provided as the constructor argument. */
export type ButtonOptions = Omit<HxExtButtonProps<object>, 'text'> & {
	readonly onClick?: HxButtonProps<object>['onClick'];
};

/** Button element. */
export type ButtonNode = ButtonOptions & PageContentNode & {
	readonly type: '$hx-button';
	readonly text: PageContentNode | string;
};
