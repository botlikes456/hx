import type {SVGProps} from 'react';
import type {HxDomDataAttrName} from '../../types';

export type SvgIconDataAttributeKey = Exclude<HxDomDataAttrName, 'data-hx-svg-icon' | 'data-hx-svg-icon-name'>;

export interface SvgIconDefaultProps extends SVGProps<SVGSVGElement> {
	'data-hx-svg-icon': '';
	[key: SvgIconDataAttributeKey]: string | bigint | number | boolean | undefined;
}

export interface IconProps extends SVGProps<SVGSVGElement> {
	marginT?: number;
	marginR?: number;
	marginB?: number;
	marginL?: number;
	[key: SvgIconDataAttributeKey]: string | bigint | number | boolean | undefined;
}
