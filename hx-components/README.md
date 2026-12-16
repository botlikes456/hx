# HX Component Library

A lightweight, design-system driven React component library for enterprise applications.

HuangXie, 黄歇, 春申, 上海.

## Requirements

- React 18.3 or 19 (peer dependency)
- An ESM bundler (Vite, webpack, Rollup, ...)

## Installation

```bash
npm install @hxbl/components
# or
pnpm add @hxbl/components
```

`@hxbl/data` is pulled in automatically as a runtime dependency.

## Quick Start

Wrap your application in `HxRoot`, and import the stylesheet once before your own styles:

```tsx
import '@hxbl/components/hx-components.css';
import { HxButton, HxRoot } from '@hxbl/components';

export const App = () => (
  <HxRoot>
    <HxButton text="Hello" />
  </HxRoot>
);
```

## Styling

The stylesheet ships as a single `@layer hx` block, so unlayered application styles always win — overriding a component rule needs neither `!important` nor a stronger selector. Component variants are selected through `data-hx-*` attributes rather than class names, and every visual value is exposed as a `--hx-*` custom property, so restyling usually means redefining a token instead of patching a rule.

## Documentation

- English wiki: <https://github.com/botlikes456/hx/wiki>
- 中文 wiki: <https://github.com/botlikes456/hx/wiki/cn-Home>
- Sources for both are kept in the repository under `wiki/`.

## License

Non-commercial use is licensed under MIT terms. Commercial use requires free
registration and certification. Each commercial project must be registered
separately. See [LICENSE](./LICENSE).

To register, either:

- **WeChat (faster)**: search for the account `bradwoo8621` and put
  "request for HXBL" in the friend request.
- **GitHub issue**: open an issue at
  <https://github.com/botlikes456/hx/issues>. Issues are checked from time to
  time, so the WeChat route is usually quicker.

Commercial licensing contact: [bradwoo8621](https://github.com/bradwoo8621).

## References

### Icons

Certain icons used in this project are sourced from:

#### [Radix Icons](https://www.radix-ui.com/icons)

- License: MIT
- Usage: Direct copy of SVG source code

#### [Unicons Line Icons](https://www.svgrepo.com/collection/unicons-line-icons/)

- Usage: `Asterisk` icon path (see the collection page for license terms)

### Codes

#### [Body Scroll Lock](https://github.com/willmcpo/body-scroll-lock)

- License: MIT
- Usage: Based on it, code modifications and appropriate trimming/refactoring were performed.
