import type {IconProps, SvgIconDefaultProps} from './types';

export const computeSvgIconDefaults = (props: IconProps): SvgIconDefaultProps => {
	const {marginT, marginR, marginB, marginL, ...rest} = props;
	return {
		width: 15,
		height: 15,
		viewBox: `0 0 15 15`,
		fill: 'none',
		xmlns: 'http://www.w3.org/2000/svg',
		'data-hx-svg-icon': '',
		...rest,
		...(marginT === (void 0) ? {} : {'data-hx-margin-t': marginT}),
		...(marginR === (void 0) ? {} : {'data-hx-margin-r': marginR}),
		...(marginB === (void 0) ? {} : {'data-hx-margin-b': marginB}),
		...(marginL === (void 0) ? {} : {'data-hx-margin-l': marginL})
	};
};
