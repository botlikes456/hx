# Tabs

## Basisgebruik

Tabbladinhoud met kopnavigatie en bodywisseling. Elk tabblad wordt gedefinieerd als een object in de `content`-array.

De indicator van het actieve tabblad en het scrollen van de kop gebruiken logische offsets. In RTL-richting worden tabbladen van rechts naar links gelegd, positioneert de indicator vanaf de inline-start-rand (rechts) en plakt de overflow-dropdown "meer tabbladen" aan de inline-end-rand (links).

```tsx
<HxTabs
  $model={form}
  content={[
    { mark: 'general', header: 'General', body: <GeneralTab />, defaultActive: true },
    { mark: 'security', header: 'Security', body: <SecurityTab /> },
    { mark: 'billing', header: 'Billing', body: <BillingTab />,
      $disabled: {on: 'canBill', handle: (_ev, m) => !m.canBill, default: (m) => !m.canBill} },
  ]}
  border
  borderRadius="md"
  contentPaddingX="lg"
  restoreScroll
/>
```

## Props

| Prop | Type | Standaard | Beschrijving |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | Reactief model, doorgegeven aan alle tabbody's |
| `$field` | `ModelPath<T> \| HxDataPath` | — | Pad naar een genest modelfeld |
| `content` | `HxTab[]` | **Vereist** | Array van tabbladdefinities |
| `border` | `boolean` | `false` | Een rand rond de kopstrip en het inhoudsgebied tonen; wanneer aan, wordt de schuivende actieve indicator verborgen |
| `borderRadius` | `HxTabsBorderRadius` | — | Hoekradius |
| `contentPaddingX` | `HxTabsPaddingX` | — | Horizontale padding van de body. De terugval van 12px geldt alleen wanneer noch `padding-x` noch `padding-y` is ingesteld |
| `contentPaddingT` | `HxTabsPaddingT` | — | Bovenste padding van de body |
| `contentPaddingB` | `HxTabsPaddingB` | — | Onderste padding van de body |
| `contentContainerType` | `'block' \| 'flex' \| 'grid'` | `'grid'` | CSS-display voor inhoud van de tabbody |
| `restoreScroll` | `boolean` | `true` | Scrollpositie herstellen bij terugkeer naar een eerder bekeken tabblad |

## HxTab-definitie

Elk element in `content`:

| Prop | Type | Vereist | Beschrijving |
|------|------|----------|-------------|
| `mark` | `string` | nee | Unieke identificatie voor programmatische navigatie en als waarde van `data-hx-tab-mark` |
| `header` | `ReactNode` | nee | Inhoud gerenderd in de kop van het tabblad |
| `body` | `ReactNode` | nee | Inhoud gerenderd wanneer dit tabblad actief is |
| `defaultActive` | `boolean` | nee | Initiëel actief tabblad; anders is het eerste tabblad actief |
| `$visible` | `VisiblePropValue<T>` | nee | Booleaanse waarde, functie die wordt geëvalueerd bij mount / opnieuw renderen van de parent, of `{on, handle}`-monitor. Verborgen tabbladen worden nog steeds gerenderd met `data-hx-visible="no"`; hun bodies blijven gemount (inactieve bodies zijn `display: none`), zodat de tabbladstatus behouden blijft. Verborgen tabbladen komen nooit in de overflow-dropdown "meer" en kunnen niet worden geactiveerd, ook niet via `active()`. Wanneer het actieve tabblad verborgen wordt, schuift de activering automatisch door naar het dichtstbijzijnde beschikbare tabblad |
| `$disabled` | `DisabledPropValue<T>` | nee | Booleaanse waarde, functie die wordt geëvalueerd bij mount / opnieuw renderen van de parent, of `{on, handle}`-monitor — kan niet worden geselecteerd; een actief tabblad dat uitgeschakeld wordt, schuift op dezelfde manier automatisch door |

## Subcomponenten

De interne `HxTabsHeader` / `HxTabsBody` / `HxTabHeader` / `HxTabBody` worden **niet** geëxporteerd uit de package-barrel.

- **`HxTabsHeader`** — Rij tabbladkoppen, inclusief de schuivende actieve indicator en de overflow-selector "meer"
- **`HxTabsBody`** — Container voor alle tabbody's
- **`HxTabHeader`** — Individuele tabbladkop (klik of toetsenbord om te wisselen)
- **`HxTabBody`** — Individuele tabbody; inactieve bodies blijven gemount en worden verborgen met `display: none`

## Toetsenbordnavigatie

- **Enter / Space** — De gefocuste tabbladkop activeren
- **Tab** — Focus verplaatsen naar de koprij / actieve tabinhoud volgens de normale browsertabvolgorde

Er is geen navigatie met pijltjes links/rechts op groepsniveau. Elke kop is een eigen tabstop.

## Hooks

- `useHxTabs()` — eventgestuurde containercontext: `getActiveMarkAndIndex`, `checkActive`, `checkActiveable`, `active`, `doActive`, `activeChanged`, elk met `on…` / `off…`-listeners
- `useHxTabHeader()` — eventgestuurde tabbladkopcontext: `checkActive`, `active`, alleen listenerregistratie
- `useHxTabBody()` — eventgestuurde tabbody-context: `checkActive`, `checkActiveable`, `active({markOrIndex, activeCheck?, activeableCheck?})` — laat een component in een tabblad zelf een tabblad activeren

Deze hooks worden geëxporteerd uit de package-barrel. Vanuit buiten een tabs-subtree bereik je ze via de hiërarchie: `findClosestHxTabs(useHxContext())` / `findClosestHxTabBody(useHxContext())` (zie [Hooks](/components/hooks#usehxhierarchy)).

## Native DOM-events

Alle events worden doorgegeven. In de praktijk wordt tabbladwisseling intern afgehandeld via klikken op koppen en toetsenbordnavigatie. `onClick` op tabbladkoppen is beschikbaar maar meestal overbodig — reageer via `$model`-bindingen of de gedeelde context.

## Globale configuratie

```ts
import { configHxTabs } from '@hxbl/components';
configHxTabs({ restoreScroll: true, containerType: 'grid' });
```

## Uitgeschakeld tabblad

## Zonder rand

`border` staat standaard uit: de schuivende actieve indicator wordt getoond en er wordt geen kader rond de kop of body getekend.

## Overflow: meer tabbladen

Wanneer de kop geen ruimte meer heeft, klappen de resterende tabbladen samen in een "meer"-dropdown die aan de inline-end is vastgezet (de linkerrand in RTL).

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxTabs} from '@hxbl/components';

const model = ERO.reactive({canBill: false});

export default () => (
	<HxTabs
		$model={model}
		content={[
			{mark: 'general', header: 'General', body: <div style={{padding: 12}}>General settings.</div>, defaultActive: true},
			{
				mark: 'billing',
				header: 'Billing',
				body: <div style={{padding: 12}}>Billing requires the billing role.</div>,
				$disabled: {on: 'canBill', handle: (_event, m) => !(m as {canBill?: boolean}).canBill, default: (m) => !(m as {canBill?: boolean}).canBill}
			}
		]}
		border
		borderRadius="md"
	/>
);
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxTabs} from '@hxbl/components';

const model = ERO.reactive({});

export default () => (
	<HxTabs
		$model={model}
		content={[
			{
				mark: 'general',
				header: 'General',
				body: <div style={{padding: 12}}>General settings.</div>,
				defaultActive: true
			},
			{
				mark: 'security',
				header: 'Security',
				body: <div style={{padding: 12}}>Security settings.</div>
			}
		]}
		border
		borderRadius="md"
	/>
);
```


#### Demo: borderless

```tsx
import {ERO} from '@hxbl/data';
import {HxTabs} from '@hxbl/components';

const model = ERO.reactive({});

export default () => (
	<HxTabs
		$model={model}
		content={[
			{mark: 'general', header: 'General', body: <div style={{padding: 12}}>General settings.</div>, defaultActive: true},
			{mark: 'security', header: 'Security', body: <div style={{padding: 12}}>Security settings.</div>},
			{mark: 'billing', header: 'Billing', body: <div style={{padding: 12}}>Billing settings.</div>}
		]}
	/>
);
```


#### Demo: overflow

```tsx
import {ERO} from '@hxbl/data';
import {HxTabs} from '@hxbl/components';

const model = ERO.reactive({});

export default () => (
	<div style={{width: 420}}>
		<HxTabs
			$model={model}
			content={[
			{mark: 'tab-0', header: 'Overview', body: <div style={{padding: 12}}>Overview content.</div>, defaultActive: true},
			{mark: 'tab-1', header: 'Members', body: <div style={{padding: 12}}>Members content.</div>},
			{mark: 'tab-2', header: 'Billing', body: <div style={{padding: 12}}>Billing content.</div>},
			{mark: 'tab-3', header: 'Security', body: <div style={{padding: 12}}>Security content.</div>},
			{mark: 'tab-4', header: 'Integrations', body: <div style={{padding: 12}}>Integrations content.</div>},
			{mark: 'tab-5', header: 'Notifications', body: <div style={{padding: 12}}>Notifications content.</div>},
			{mark: 'tab-6', header: 'Audit log', body: <div style={{padding: 12}}>Audit log content.</div>},
			{mark: 'tab-7', header: 'API keys', body: <div style={{padding: 12}}>API keys content.</div>},
			{mark: 'tab-8', header: 'Danger zone', body: <div style={{padding: 12}}>Danger zone content.</div>}
			]}
		/>
	</div>
);
```
