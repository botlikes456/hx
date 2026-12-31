import type {Preview} from '@storybook/react-vite';
import '@hxbl/components/hx-components.css';
import '../src/styles/index.css';
// @ts-expect-error import React
import React, {useEffect} from 'react';
import {HxConsole, HxI18NDefaults, HxRoot, HxThemeContext, StdHxLanguages} from '@hxbl/components';
import {HxTreeI18NDefaults} from '../src/settings';

StdHxLanguages.install('en', HxI18NDefaults);
StdHxLanguages.merge('en', HxTreeI18NDefaults);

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
