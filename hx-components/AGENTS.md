# @hxbl/components AI Agent Guide

`@hxbl/components` is a design-system-driven React component library for
enterprise applications. Before writing or reviewing code that uses this
package, read the relevant sections below and confirm every export in
`@hxbl/page/ai/api/index.json` -> `api/components.json` (when `@hxbl/page` is
installed) or in the package README.

## Setup

```tsx
import '@hxbl/components/hx-components.css';
import {HxRoot, HxButton} from '@hxbl/components';

export const App = () => (
  <HxRoot>
    <HxButton color="primary">Save</HxButton>
  </HxRoot>
);
```

- Import `@hxbl/components/hx-components.css` once in the app entry, before
  application styles. The stylesheet is one `@layer hx` block, so unlayered
  application styles win.
- Wrap the React tree in `HxRoot` (providers for theme, language, checks,
  overlays, tooltips). `HxSettings` / `configHx*` configure project-wide
  defaults; `configHxRoot()` settings are read when `HxRoot` initializes, so
  configure them before mount.
- `@hxbl/data` is a runtime dependency. React 18.3+ or 19 is a peer dependency.

## Component conventions

- Components accept shared HX prop blocks (`size`/spacing/border/flex-cell/
  grid-cell tokens, `$visible`/`$change`, `$disabled`/`$readonly` where
  supported, and `$model`/`$field` for form controls).
- Most text props render through a component-owned `HxLabel`, so pass plain
  strings or `~i18n` keys rather than label nodes/components.
- Components generate `data-hx-*` attributes and CSS custom properties
  (`--hx-*`) for styling hooks; do not rely on internal class names. User
  styling hooks go through `data-hx-*` attributes or token overrides.
- For form controls bind `$model` and `$field` instead of controlled
  `value`/`onChange` pairs; use `$check` for validation and `$label`/
  `$labelTooltip` for labels. `$visible`/`$disabled`/`$readonly` accept
  booleans, `(model) => boolean` functions or `{on, handle, default}` monitors
  (monitors subscribe to model changes; plain functions do not).
- Event handlers receive `(event, model, context)` where `context` provides
  `overlay`, `checks`, `language`, `theme`, `tooltip` and `forceUpdate`. Use
  `context` instead of React hooks inside page handlers.
- Theme switching uses `HxThemeContext`; language switching uses
  `HxLanguageContext` after installing the language packs.
- Overlays render through overlay contexts/providers; alerts do not dismiss on
  backdrop/Escape by default.

## Pages vs direct React

- Inside `@hxbl/page` page trees, prefer the semantic page constructors
  (`page.flex`, `input`, `table`, `button`, ...) documented in the page AI
  vocabulary; fields, defaults, validation and model propagation are checked
  by `validatePage`. Use `$attrs`/`$style`/`$events`/`$tooltip` groups rather
  than passing arbitrary props.
- In direct React code or React content inside `rc(...)`, use the exported
  `Hx*` components and hooks. For an HX component without a page constructor
  use `hxc(Component, options?, children?)` in page code.

## AI assets and docs

- Page DSL AI assets (including the complete runtime export catalog):
  `node_modules/@hxbl/page/dist/ai/bootstrap.md`,
  `nodes/index.json` -> `nodes/<name>.json`, `api/index.json` ->
  `api/components.json`. In the hx monorepo they live under `hx-page/dist/ai/`.
- When validation fails in page code, strict unknown-field validation reports
  valid fields and suggestions; run `hx-page-ai validate page.json` for JSON
  page trees.
- Package README: `./README.md`
- Documentation site: <https://hxbl.vercel.app/>
- Reference docs: <https://botlikes456.github.io/hx/>
