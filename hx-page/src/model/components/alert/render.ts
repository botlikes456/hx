import {
	HxAlert,
	HxErrorAlert,
	HxInfoAlert,
	HxQuestionAlert,
	HxSuccessAlert,
	HxWarnAlert
} from '@hxbl/components';
import {createElement, type ReactElement} from 'react';
import {HxPageRuntime, type PageContentNodeRenderer} from '../../../runtime';
import type {AlertNode} from './types';

export const renderAlert: PageContentNodeRenderer<AlertNode> = (node): ReactElement => {
	const {variant, kind, message, leadingFooter, tailingFooter, confirm, yes, no, ...rest} = node;
	let component: typeof HxAlert = HxAlert;
	let extraProps: Record<string, unknown>;
	switch (variant) {
		case 'info': {
			component = HxInfoAlert as unknown as typeof HxAlert;
			extraProps = confirm == null ? {} : {confirm};
			break;
		}
		case 'success': {
			component = HxSuccessAlert as unknown as typeof HxAlert;
			extraProps = confirm == null ? {} : {confirm};
			break;
		}
		case 'warn': {
			component = HxWarnAlert as unknown as typeof HxAlert;
			extraProps = confirm == null ? {} : {confirm};
			break;
		}
		case 'error': {
			component = HxErrorAlert as unknown as typeof HxAlert;
			extraProps = confirm == null ? {} : {confirm};
			break;
		}
		case 'question': {
			component = HxQuestionAlert as unknown as typeof HxAlert;
			extraProps = {yes, ...(no == null ? {} : {no})};
			break;
		}
		default: {
			extraProps = {
				...(kind == null ? {} : {kind: HxPageRuntime.renderContent(kind)}),
				...(leadingFooter == null ? {} : {leadingFooter: HxPageRuntime.renderContent(leadingFooter)}),
				...(tailingFooter == null ? {} : {tailingFooter: HxPageRuntime.renderContent(tailingFooter)})
			};
		}
	}
	return createElement(component, {
		...HxPageRuntime.buildReactProps<Record<string, unknown>>(rest),
		...extraProps,
		message: HxPageRuntime.renderContent(message)
	} as never);
};
