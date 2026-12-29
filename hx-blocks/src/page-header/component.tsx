// @ts-expect-error import react
import React, {forwardRef, type ForwardedRef, type ReactNode} from 'react';
import {HxButton, HxFlex, HxLabel, type HxButtonProps, type HxLabelProps} from '@hxbl/components';
import type {HxPageHeaderProps, HxPageHeaderType} from './types';

export const HxPageHeader =
	forwardRef(<T extends object>(props: HxPageHeaderProps<T>, ref: ForwardedRef<HTMLDivElement>) => {
		const {breadcrumb, title, description, actions = [], ...rest} = props;
		const lastIndex = breadcrumb == null ? -1 : breadcrumb.length - 1;
		const crumbs: ReactNode[] = [];
		breadcrumb?.forEach((crumb, index) => {
			if (index > 0) {
				crumbs.push(<HxLabel key={`slash-${index}`} text="/"/>);
			}
			const crumbProps = crumb as HxLabelProps<T>;
			if (index === lastIndex) {
				crumbs.push(<HxLabel
					key={`crumb-${index}`}
					{...crumbProps}
					color="primary"
					clickable={false}
					hoverable={false}
					onClick={void 0}
				/>);
			} else {
				crumbs.push(<HxLabel key={`crumb-${index}`} {...crumbProps}/>);
			}
		});
		const titleChildren: ReactNode[] = [
			<HxLabel key="title" text={title} data-hx-page-header-title=""/>
		];
		if (actions.length > 0) {
			titleChildren.push(<HxFlex
				key="actions"
				direction="dir-x"
				alignItems="center"
				gapX="sm"
				wrap
			>
				{actions.map((action, index) => <HxButton key={index} {...(action as HxButtonProps<T>)}/>)}
			</HxFlex>);
		}
		return <HxFlex
			ref={ref}
			direction="dir-y"
			paddingX="xl"
			paddingT="lg"
			paddingB="md"
			gapY="sm"
			{...rest}
			data-hx-page-header=""
		>
			{breadcrumb == null || breadcrumb.length === 0 ? null : <HxFlex
				direction="dir-x"
				alignItems="center"
				gapX="sm"
			>
				{crumbs}
			</HxFlex>}
			<HxFlex
				direction="dir-x"
				justifyContent="space-between"
				alignItems="center"
				wrap
				gapX="md"
				gapY="sm"
			>
				{titleChildren}
			</HxFlex>
			{description == null ? null : <HxLabel text={description} color="waive"/>}
		</HxFlex>;
	}) as unknown as HxPageHeaderType;
// @ts-expect-error assign component name
HxPageHeader.displayName = 'HxPageHeader';
