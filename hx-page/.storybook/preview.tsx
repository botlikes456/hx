import type {Preview} from '@storybook/react-vite';
import '@hxbl/components/hx-components.css';
// @ts-expect-error import react
import React, {useEffect} from 'react';
import {HxConsole, HxRoot, HxI18NDefaults, HxThemeContext, StdHxLanguages} from '@hxbl/components';

StdHxLanguages.install('en', HxI18NDefaults);

const preview: Preview = {
	globalTypes: {
		direction: {
			description: 'Writing direction of the story canvas',
			toolbar: {
				title: 'Direction',
				items: [
					{value: 'ltr', title: 'LTR'},
					{value: 'rtl', title: 'RTL'}
				],
				dynamicTitle: true
			}
		},
		theme: {
			description: 'Color theme of the story canvas',
			toolbar: {
				title: 'Theme',
				items: [
					{value: 'light', title: 'Light'},
					{value: 'fresh', title: 'Fresh'},
					{value: 'dark', title: 'Dark'}
				],
				dynamicTitle: true
			}
		}
	},
	initialGlobals: {
		direction: 'ltr',
		theme: 'light'
	},
	parameters: {
		controls: {
			matchers: {
				color: /(background|color)$/i,
				date: /Date$/i
			}
		},

		a11y: {
			// 't odo' - show a11y violations in the test UI only
			// 'error' - fail CI on a11y violations
			// 'off' - skip a11y checks entirely
			test: 'todo'
		}
	},
	decorators: [
		(Story, context) => {
			useEffect(() => {
				document.documentElement.dir = context.globals.direction;
			}, [context.globals.direction]);

			useEffect(() => {
				// Sets data-hx-theme on every div[data-hx-root] / div[data-hx-portal-root] in the canvas
				HxThemeContext.switchTo(context.globals.theme);
			}, [context.globals.theme]);

			HxConsole.debugEnabled = true;
			HxConsole.logEnabled = true;
			return <HxRoot>
				<Story/>
			</HxRoot>;
		}
	]
};

export default preview;