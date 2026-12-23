# Panel

## Basisgebruik

Samenvouwbaar paneel met koptekst en inhoudsgebied in de body.

```tsx
// Simple panel
<HxPanel title="User Information" border borderRadius="md">
  <HxInput $model={form} $field="name" />
  <HxInput $model={form} $field="email" />
</HxPanel>

// Collapsible with scroll restoration
<HxPanel
  title="Advanced Settings"
  collapsible
  defaultCollapsed
  restoreScroll
>
  <HxInput $model={form} $field="apiKey" type="password" />
</HxPanel>

// Grid body layout
<HxPanel title="Details" bodyColumns={12}>
  <HxDiv style={{ gridColumn: 'span 6' }}>Left</HxDiv>
  <HxDiv style={{ gridColumn: 'span 6' }}>Right</HxDiv>
</HxPanel>
```

## Props

| Prop | Type | Standaard | Beschrijving |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | Reactief model |
| `$field` | `ModelPath<T> \| HxDataPath` | — | Pad naar een modelfeld |
| `title` | `ReactNode` | — | Inhoud van de koptekst |
| `border` | `boolean` | `true` | Paneelrand tonen |
| `borderRadius` | `HxBorderRadius` | `'md'` | Hoekradius |
| `collapsible` | `boolean` | `false` | Schakelen voor samenvouwen/uitvouwen inschakelen |
| `defaultCollapsed` | `boolean` | `false` | Start samengevouwen |
| `restoreScroll` | `boolean` | `true` | Scrollen van de body naar boven resetten wanneer het paneel wordt samengevouwen, zodat opnieuw uitvouwen begint bij de beginpositie |
| `bodyColumns` | `12 \| 15 \| 16` | `12` | CSS-gridkolommen voor body-inhoud |
| `$domHeader` | HTML attributes | — | Extra attributen op het headerelement |
| `$domBody` | HTML attributes | — | Extra attributen op het body-element |

Header-layoutprops: `headerJustifyContent` (standaard `'space-between'`), `headerAlignItems` (`'start'`), `headerAlignContent` (`'start'`), `headerGapX`, `headerGapY`, `headerPaddingX`, `headerPaddingT`, `headerPaddingB`. Body-layoutprops: `bodyJustifyItems`, `bodyJustifyContent`, `bodyAlignItems`, `bodyAlignContent` (alle `'normal'`), `bodyGapX`, `bodyGapY`, `bodyPaddingX`, `bodyPaddingT`, `bodyPaddingB`. Alle body-inhoud wordt in een CSS-grid van `bodyColumns` kolommen geplaatst.

`$visible` en `$change` worden geërfd van `HxStdProps`.

## Subcomponenten

Deze interne componenten worden **niet** geëxporteerd uit de package-barrel.

- **`HxPanelHeader`** — Koprij: titel plus een toegewijde ghost-knop voor samenvouwen (`data-hx-panel-collapse-button`). De kop/titel zelf is niet klikbaar en er wordt geen `aria-expanded` geschreven.
- **`HxPanelBody`** — Inhoudsgebied van de body. Het blijft gemount wanneer samengevouwen; de CSS van de root met `data-hx-panel-collapsed` verbergt het.
- **`HxPanelProvider`** — Eventgestuurde context: `checkCollapsed`, `collapse`, `expand`, elk met `on…` / `off…`-listeners.

## Toetsenbord (samenvouwbare modus)

- **Enter / Space** op de knop voor **samenvouwen** — Schakelen tussen samenvouwen/uitvouwen. De titel is geen knop en reageert niet op toetsen.

## Native DOM-events

De knop voor samenvouwen geeft knopevents door; de body geeft `<div>`-events door. Samenvouwen/uitvouwen wordt verder geactiveerd door de toegewijde knop.

## Globale configuratie

```ts
import { configHxPanel } from '@hxbl/components';
configHxPanel({ border: true, borderRadius: 'md', bodyColumns: 12, restoreScroll: true });
```

## Samenvouwbaar paneel

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxInput, HxPanel} from '@hxbl/components';

const model = ERO.reactive({name: ''});

export default () => (
	<div style={{width: 320}}>
		<HxPanel title="Advanced Settings" collapsible defaultCollapsed border borderRadius="md" bodyPaddingX="md" bodyPaddingT="md" bodyPaddingB="md">
			<HxInput $model={model} $field="name" placeholder="Name" gCols={12}/>
		</HxPanel>
	</div>
);
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxInput, HxPanel} from '@hxbl/components';

const model = ERO.reactive({name: '', email: ''});

export default () => (
	<div style={{width: 320}}>
		<HxPanel title="User Information" border borderRadius="md" bodyGapY="sm" bodyPaddingX="md" bodyPaddingT="md" bodyPaddingB="md">
			<HxInput $model={model} $field="name" placeholder="Name" gCols={12}/>
			<HxInput $model={model} $field="email" placeholder="Email" gCols={12}/>
		</HxPanel>
	</div>
);
```
