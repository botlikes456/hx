import {cleanup, render} from '@testing-library/react';
import {createElement} from 'react';
import {HxI18NDefaults, HxRoot, StdHxLanguages} from '@hxbl/components';
import {afterEach, describe, expect, it} from 'vitest';

StdHxLanguages.install('en', HxI18NDefaults);

import * as componentsStories from '../stories/components.stories';
import * as displayStories from '../stories/display.stories';
import * as formBasicStories from '../stories/form-basic.stories';
import * as formOptionsStories from '../stories/form-options.stories';
import * as initializerStories from '../stories/initializer.stories';
import * as layoutStories from '../stories/layout.stories';
import * as overlaysStories from '../stories/overlays.stories';
import * as pageExamplesStories from '../stories/page-examples.stories';
import * as reactiveStories from '../stories/reactive.stories';
import * as showcaseStories from '../stories/showcase.stories';
import * as staticPageFilesStories from '../stories/static-page-files.stories';
import * as structureStories from '../stories/structure.stories';

const storyModules: Record<string, Record<string, unknown>> = {
	'../stories/components.stories.tsx': componentsStories as unknown as Record<string, unknown>,
	'../stories/display.stories.tsx': displayStories as unknown as Record<string, unknown>,
	'../stories/form-basic.stories.tsx': formBasicStories as unknown as Record<string, unknown>,
	'../stories/form-options.stories.tsx': formOptionsStories as unknown as Record<string, unknown>,
	'../stories/initializer.stories.tsx': initializerStories as unknown as Record<string, unknown>,
	'../stories/layout.stories.tsx': layoutStories as unknown as Record<string, unknown>,
	'../stories/overlays.stories.tsx': overlaysStories as unknown as Record<string, unknown>,
	'../stories/page-examples.stories.tsx': pageExamplesStories as unknown as Record<string, unknown>,
	'../stories/reactive.stories.tsx': reactiveStories as unknown as Record<string, unknown>,
	'../stories/showcase.stories.tsx': showcaseStories as unknown as Record<string, unknown>,
	'../stories/static-page-files.stories.tsx': staticPageFilesStories as unknown as Record<string, unknown>,
	'../stories/structure.stories.tsx': structureStories as unknown as Record<string, unknown>
};

afterEach(cleanup);

describe('page stories', () => {
	it('loads story modules', () => {
		expect(Object.keys(storyModules).length).toBeGreaterThan(5);
	});

	for (const [path, module] of Object.entries(storyModules)) {
		const meta = module.default as {title?: string} | undefined;
		const entries = Object.entries(module).filter(([name]) => name !== 'default');
		it(`${meta?.title ?? path} stories render through renderPage`, () => {
			let renderedCount = 0;
			for (const [name, value] of entries) {
				if (typeof value !== 'object' || value == null) {
					continue;
				}
				const renderFn = (value as {render?: () => unknown}).render;
				if (typeof renderFn !== 'function') {
					continue;
				}
				const StoryComponent = () => renderFn() as never;
				expect(() => render(createElement(HxRoot, null, createElement(StoryComponent))), `${path} > ${name}`).not.toThrow();
				cleanup();
				renderedCount += 1;
			}
			expect(renderedCount, path).toBeGreaterThan(0);
		});
	}
});
