# Theming

All colors in hx components are CSS custom properties declared on `div[data-hx-root]` and `div[data-hx-portal-root]`. A theme is just a set of values for those properties, activated by the `data-hx-theme` attribute on the root elements. There is no CSS-in-JS and no runtime style computation — switching a theme writes one attribute and everything follows.

> **The bundled themes are examples, not a design statement.** The `dark` and `fresh` palettes exist to prove the token system works end to end. The tokens are the product; treat every shipped color as a placeholder and restyle to your own taste — a full custom palette is one CSS file.

---

## Built-in Themes

| Code | Palette | Notes |
|------|---------|-------|
| `light` | Base | The default; no theme file needed, tokens live in `styles/variables/` |
| `dark` | "Graphite" | Graphite surfaces, 400-weight accents, dark ink on accent fills |
| `fresh` | "Mint" | Teal primary, green-gray neutrals, near-white surfaces |
| `system` | — | Follows `prefers-color-scheme`, resolving to `light` or `dark` |

### Switching

```ts
import { HxThemeContext } from '@hxbl/components';

HxThemeContext.switchTo('dark');   // explicit code, stops system monitor
HxThemeContext.dark();             // shorthand for switchTo('dark')
HxThemeContext.light();
HxThemeContext.system();           // follow the OS setting
HxThemeContext.clear();            // back to the configured default
HxThemeContext.current();          // 'light' | 'dark' | 'system' | custom code
```

`switchTo` accepts any string, so a custom theme code works the same way. Switching updates the `data-hx-theme` attribute on **every** `div[data-hx-root]` and `div[data-hx-portal-root]` in the document — portals included — without re-rendering anything. The choice persists to `localStorage` (key `HX-THEME`) and syncs across browser tabs.

The default can be set globally:

```ts
import { configHxRoot } from '@hxbl/components';

configHxRoot({ themeCode: 'dark' });
```

Inside the React tree, `useHxTheme()` exposes the same methods.

---

## Custom Themes

A theme file is a plain CSS file gated by the attribute. Copy `styles/variables/theme-dark.css` as the skeleton and replace values:

```css
/* my-theme.css */
div[data-hx-root][data-hx-theme="my-brand"],
div[data-hx-portal-root][data-hx-theme="my-brand"] {
    --hx-color-primary: #7c5cff;
    --hx-color-hover-primary: #9b7dff;
    --hx-color-focus-primary: #6a48e8;
    --hx-color-contrast-primary: #ffffff;
    --hx-bg-color: #ffffff;
    /* override as many or as few tokens as you like */
}
```

Import it anywhere after the component styles and switch: `HxThemeContext.switchTo('my-brand')`.

Override only the leaf tokens you want to change — derived tokens follow automatically. For example `--hx-border-color-hover` derives from `--hx-border-color-hover-primary`, and the disabled/readonly border colors are mixed from `--hx-border-color` + `--hx-text-color-disabled` at runtime.

If your surfaces are dark, lift `--hx-opacity-muted` (the light default is `0.5`; dark ships `0.75`). Opacity blends toward whatever surface is behind, so dimmed-at-rest affordances (the clear icons in select / datetime-picker) go illegible on dark surfaces unless raised.

### Subtree Overrides

Tokens are inherited custom properties, so you can re-skin a region without a theme:

```css
aside.cool-region {
    --hx-bg-color: #f6f8fc;
    --hx-text-color: #4a5560;
}
```

Every hx element inside `aside.cool-region` picks these up. Note `--hx-bg-color` also paints the root canvas itself, so overriding it at the root re-tints the whole surface.

---

## Token Reference

| Group | Tokens |
|-------|--------|
| Theme colors ×6 (`primary` `success` `danger` `warn` `info` `waive`) | `--hx-color-{role}`, `--hx-color-hover-{role}`, `--hx-color-focus-{role}`, `--hx-color-contrast-{role}`, `--hx-border-color-{role}`, `--hx-border-color-hover-{role}`, `--hx-border-color-focus-{role}` |
| Surfaces | `--hx-bg-color`, `-hover`, `-active`, `-disabled`, `-readonly`, `-empty-table-cell`, `-shade`, `--hx-bg-color-toast-dismiss-bar-from` / `-to` |
| Text | `--hx-text-color-strong`, `--hx-text-color`, `-placeholder`, `-assistant`, `-disabled`, `-readonly`, `-weekend` |
| Borders | `--hx-border-color`, `-light`, `-fix` (`-atomic` / `-container` / `-disabled` / `-readonly` derive) |
| Opacity | `--hx-opacity-muted` |
| Backdrop | `--hx-bg-color-backdrop`, `--hx-color-backdrop-contrast` |
| Shadow | `--hx-color-box-shadow` (`--hx-box-shadow` derives) |

Contrast tokens are per color role, not one global value — e.g. warn ships dark ink because white fails on amber. Pick each role's contrast for its own fill.

---

## Data Attributes

| Attribute | Set on | Value |
|-----------|--------|-------|
| `data-hx-theme` | `[data-hx-root]`, `[data-hx-portal-root]` | Resolved theme code (`"light"`, `"dark"`, or a custom code) |

Use it for your own theme-gated CSS:

```css
div[data-hx-root][data-hx-theme="my-brand"] div[data-hx-button] {
    /* your styles */
}
```

## Live examples

Real hx components running on this page, restyled entirely by the active theme. Switch between the built-in themes and watch every color follow - this is the same `HxThemeContext.switchTo()` API described above, driven by the demo itself.

#### Demo: theme-toggle

```tsx
import {HxButton, HxThemeContext} from '@hxbl/components';
import {useEffect} from 'react';

const colors = ['primary', 'success', 'danger', 'warn', 'info', 'waive'] as const;

export default () => {
	// The docs site itself is rendered by hx components, so switching the theme restyles
	// this whole page. Restore the site default when the demo unmounts.
	useEffect(() => () => HxThemeContext.clear(), []);

	return (
		<div style={{display: 'flex', flexWrap: 'wrap', gap: 12, justifyContent: 'center', alignItems: 'center'}}>
			{colors.map(color => (
				<HxButton key={color} color={color} text={color}/>
			))}
			<HxButton
				variant="outline"
				text="Mint theme"
				onClick={() => HxThemeContext.switchTo('fresh')}
			/>
			<HxButton
				variant="outline"
				text="Default theme"
				onClick={() => HxThemeContext.clear()}
			/>
		</div>
	);
};
```
