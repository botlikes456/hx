import {cleanup, render} from '@testing-library/react';
import {createElement} from 'react';
import {HxRoot} from '@hxbl/components';
import {afterEach, describe, expect, it} from 'vitest';
import * as appHeaderStories from '../stories/app-header.stories';
import * as pageHeaderStories from '../stories/page-header.stories';
import * as pageDslStories from '../stories/page-dsl.stories';
import * as builderStories from '../stories/builder.stories';

const storyModules: Record<string, Record<string, unknown>> = {
	'../stories/app-header.stories.tsx': appHeaderStories as unknown as Record<string, unknown>,
	'../stories/page-header.stories.tsx': pageHeaderStories as unknown as Record<string, unknown>,
	'../stories/page-dsl.stories.tsx': pageDslStories as unknown as Record<string, unknown>,
	'../stories/builder.stories.tsx': builderStories as unknown as Record<string, unknown>
};

afterEach(cleanup);

describe('blocks stories', () => {
	for (const [path, module] of Object.entries(storyModules)) {
		const meta = module.default as {title?: string} | undefined;
		const entries = Object.entries(module).filter(([name]) => name !== 'default');
		it(`${meta?.title ?? path} stories render`, () => {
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
