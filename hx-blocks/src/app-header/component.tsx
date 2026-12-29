// @ts-expect-error import react
import React, {forwardRef, type ForwardedRef} from 'react';
import {HxButton, HxFlex, HxLabel, HxSeparator} from '@hxbl/components';
import {HX_BLOCKS_HOME_KEY, HX_BLOCKS_SIGNOUT_KEY} from '../i18n';
import {HxAppHeaderDefaults} from './defaults';
import type {HxAppHeaderProps, HxAppHeaderType} from './types';

export const HxAppHeader =
	forwardRef(<T extends object>(props: HxAppHeaderProps<T>, ref: ForwardedRef<HTMLDivElement>) => {
		const {
			brandIcon, brandText, home, content, signout,
			sticky = HxAppHeaderDefaults.sticky,
			zIndex = HxAppHeaderDefaults.zIndex,
			style,
			...rest
		} = props;
		const rootStyle = sticky
			? {...(style as Record<string, unknown> | undefined), zIndex}
			: style;
		return <HxFlex
			ref={ref}
			direction="dir-y"
			{...rest}
			data-hx-app-header=""
			data-hx-app-header-sticky={sticky}
			{...(rootStyle === (void 0) ? {} : {style: rootStyle})}
		>
			<HxFlex
				direction="dir-x"
				alignItems="center"
				gapX="md"
				paddingX="xl"
				paddingT="sm"
				paddingB="sm"
			>
				{brandIcon == null && brandText == null ? null : <HxFlex
					direction="dir-x"
					alignItems="center"
					gapX="sm"
				>
					{brandIcon}
					{brandText == null ? null : <HxLabel text={brandText}/>}
				</HxFlex>}
				{home == null ? null : <HxLabel
					text={HX_BLOCKS_HOME_KEY}
					clickable
					hoverable
					onClick={home as never}
				/>}
				<HxFlex direction="dir-x" alignItems="center" gapX="sm" fGrow={1}>
					{content}
				</HxFlex>
				{signout == null ? null : <HxButton
					text={HX_BLOCKS_SIGNOUT_KEY}
					variant="ghost"
					onClick={signout as never}
				/>}
			</HxFlex>
			<HxSeparator/>
		</HxFlex>;
	}) as unknown as HxAppHeaderType;
// @ts-expect-error assign component name
HxAppHeader.displayName = 'HxAppHeader';
