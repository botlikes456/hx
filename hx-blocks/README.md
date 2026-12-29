# @hxbl/blocks

> This project is written by AI.

Composite page blocks for the HX design system. `@hxbl/blocks` builds on the
`@hxbl/page` node DSL and React components, and ships two reusable blocks:
`HxAppHeader` (`$hx-app-header`) for the application-level top bar and
`HxPageHeader` (`$hx-page-header`) for page titles, breadcrumbs, descriptions
and action buttons.

## For AI agents

**Before writing, reviewing or fixing code that uses `@hxbl/blocks`, read the
AI assets in this order:**

- `@hxbl/blocks/ai/vocabulary.json` — nodes, fields, types, defaults and a
  complete example.
- `@hxbl/blocks/ai/patterns.json` — recipes for app shells and page headers.
- `@hxbl/blocks/ai/reference.json` — defaults, i18n keys, layout and model
  propagation rules.
- `@hxbl/blocks/ai/page-examples.json` — complete page DSL examples.
- `@hxbl/blocks/ai/api.json` — every public runtime export of the package.

The assets are generated from `ai/spec.ts` into `dist/ai/` during the build. In
this monorepo they live at `hx-blocks/dist/ai/`; run `vp run build:blocks` to
regenerate them. Also read [`AGENTS.md`](./AGENTS.md) for the workflow
checklist. Do not guess node names or fields from memory: blocks follow the
`@hxbl/page` conventions and are validated by `validatePage` from
`@hxbl/page`.

## Install

```bash
npm install @hxbl/blocks
# or
pnpm add @hxbl/blocks
```

`@hxbl/components`, `@hxbl/data` and `@hxbl/page` are installed automatically
as dependencies. Import the component stylesheet and the blocks stylesheet once
in your app entry:

```ts
import '@hxbl/components/hx-components.css';
import '@hxbl/blocks/hx-blocks.css';
```

## Quick Start

### React

```tsx
import '@hxbl/components/hx-components.css';
import '@hxbl/blocks/hx-blocks.css';
import {HxAppHeader, HxPageHeader} from '@hxbl/blocks';

export const OrdersPage = () => (
	<div>
		<HxAppHeader
			brandText="HX Admin"
			home={() => (void 0)}
			content={<span>Orders</span>}
			signout={() => (void 0)}
		/>
		<HxPageHeader
			breadcrumb={[{text: 'Orders', clickable: true}, {text: 'SO-1001'}]}
			title="Order SO-1001"
			description="Created 2026-12-20 · 12 items · Pending approval"
			actions={[
				{text: 'Export', variant: 'outline'},
				{text: 'Approve', color: 'primary'}
			]}
		/>
	</div>
);
```

### Page DSL

```ts
import '@hxbl/components/hx-components.css';
import '@hxbl/blocks/hx-blocks.css';
import {page, label, button, renderRoot} from '@hxbl/page';
import {appHeader, pageHeader} from '@hxbl/blocks';

const ordersPage = page.flex.vertical({gapY: 'md'}, [
	appHeader({
		brandText: 'HX Admin',
		home: () => (void 0),
		content: [
			label('Orders', {active: true, clickable: true, $events: {onClick: () => (void 0)}})
		],
		signout: () => (void 0)
	}),
	pageHeader({
		breadcrumb: [label('Orders', {clickable: true}), label('SO-1001')],
		title: 'Order SO-1001',
		description: 'Created 2026-12-20 · 12 items · Pending approval',
		actions: [
			button('Export', {variant: 'outline'}),
			button('Approve', {color: 'primary'})
		]
	})
]);

const element = renderRoot(ordersPage);
```

Importing `appHeader` and `pageHeader` registers `$hx-app-header` and
`$hx-page-header` with the `@hxbl/page` runtime, so they can be used anywhere
inside a page tree and validated with `validatePage`.

`appHeader` has no `$children`; put navigation or other content in its
`content` field. The `home` and `signout` entries render only when their
callbacks are provided. `pageHeader` requires `title`; the last `breadcrumb`
entry is always rendered as the current page (primary color, not clickable).

### Defaults

```ts
import {configHxAppHeader} from '@hxbl/blocks';

configHxAppHeader({sticky: false, zIndex: 50});
```

`appHeader` defaults to `sticky: true` and `zIndex: 100`.

### Internationalization

The Home and Sign out entries use the `HxBlocks.Home` and `HxBlocks.Signout`
keys. Install or merge `HxBlocksI18NDefaults` with `StdHxLanguages`:

```ts
import {HxI18NDefaults, StdHxLanguages} from '@hxbl/components';
import {HxBlocksI18NDefaults} from '@hxbl/blocks';

StdHxLanguages.install('en', HxI18NDefaults);
StdHxLanguages.merge('en', HxBlocksI18NDefaults);
```

### Builder

The visual block builder is available from the `./builder` entry:

```ts
import {HxBlockBuilder} from '@hxbl/blocks/builder';
```

## For AI

The AI assets are shipped as plain JSON and are available without running the
library:

```
@hxbl/blocks/ai/vocabulary.json      # nodes, fields, types, defaults, example
@hxbl/blocks/ai/patterns.json        # recipes for composing blocks
@hxbl/blocks/ai/reference.json       # defaults, i18n, layout, model propagation
@hxbl/blocks/ai/page-examples.json   # complete page examples
@hxbl/blocks/ai/api.json             # public runtime exports
```

Each file has its own `version`, `description` and `how_to_use`.

## Documentation

- Site: <https://hxbl.vercel.app/>
- Documentation: <https://botlikes456.github.io/hx/>
- Storybook: <https://hxbl-storybook.vercel.app/>

## License

Non-commercial use is licensed under MIT terms. Commercial use requires free
registration and certification. See [LICENSE](./LICENSE) for details.
