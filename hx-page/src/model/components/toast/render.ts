import {
	HxErrorToast,
	HxInfoToast,
	HxQuestionToast,
	HxSuccessToast,
	HxToast,
	HxWarnToast
} from '@hxbl/components';
import {createElement, type ReactElement} from 'react';
import {HxPageRuntime, type PageContentNodeRenderer} from '../../../runtime';
import type {ToastNode} from './types';

export const renderToast: PageContentNodeRenderer<ToastNode> = (node): ReactElement => {
	const {variant, type, message, leadingFooter, tailingFooter, dismissDelay, onDismissed, ...rest} = node;
	let component: typeof HxToast;
	switch (variant) {
		case 'info': {
			component = HxInfoToast as unknown as typeof HxToast;
			break;
		}
		case 'success': {
			component = HxSuccessToast as unknown as typeof HxToast;
			break;
		}
		case 'question': {
			component = HxQuestionToast as unknown as typeof HxToast;
			break;
		}
		case 'warn': {
			component = HxWarnToast as unknown as typeof HxToast;
			break;
		}
		case 'error': {
			component = HxErrorToast as unknown as typeof HxToast;
			break;
		}
		default: {
			component = HxToast;
		}
	}
	const baseProps: Record<string, unknown> = {
		...HxPageRuntime.buildReactProps(rest),
		message: HxPageRuntime.renderContent(message),
		...(dismissDelay == null ? {} : {dismissDelay}),
		...(onDismissed == null ? {} : {onDismissed})
	};
	if (variant == null) {
		baseProps.type = HxPageRuntime.renderContent(type);
		if (leadingFooter != null) {
			baseProps.leadingFooter = HxPageRuntime.renderContent(leadingFooter);
		}
		if (tailingFooter != null) {
			baseProps.tailingFooter = HxPageRuntime.renderContent(tailingFooter);
		}
	}
	return createElement(component, baseProps as never);
};
