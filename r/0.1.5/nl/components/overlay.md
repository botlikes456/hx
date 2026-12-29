# Overlay

## Basisgebruik

Basis-overlaycomponent — portaalgebaseerd modal/drawer/toast-systeem. Inhoud wordt in `document.body` gerenderd via een portaalroot. Meestal gebruikt via de hogere componenten (`HxAlert`, `HxToast`, `HxDialog`, `HxDrawer`).

Overlays vereisen de `HxOverlayProvider` in de boom; `HxRoot` bevat deze al. Elke overlay is een **sjabloon**: `id` is vereist, de component rendert niets tot `useHxOverlay().show(id, $model)` wordt aangeroepen, en dezelfde id kan herhaaldelijk worden getoond om gelijktijdige instanties te maken. Positionering en inschuifanimaties gebruiken logische eigenschappen, dus in RTL-richting spiegelen drawers en toasts naar de tegenoverliggende rand.

```tsx
const overlay = useHxOverlay();

// Register the template
<HxDialog id="profile-dialog" width="md" hideOnClickBackdrop hideOnEscape>
  <h2>Dialog Title</h2>
  <p>Content here</p>
</HxDialog>

// Open it
overlay.show('profile-dialog', form);

// Thin wrappers
<HxDrawer id="side-drawer" position="right" width="xs">...</HxDrawer>
<HxToast id="saved-toast" message="Saved" />
```

## Props

| Prop | Type | Standaard | Beschrijving |
|------|------|---------|-------------|
| `id` | `string` | — | **Vereist.** Sjabloon-id gebruikt door `show()` |
| `role` | `HxOverlayRole` | — | Overlaytype (zie hieronder) |
| `width` | `HxSize` (`'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'`) | — | Inhoudsbreedte |
| `maxHeight` | `HxSize` (`'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'`) | — | Maximale inhoudshoogte |
| `zIndex` | `number` | `1000` | CSS z-index. De standaard (en de waarde ingesteld via `configHxOverlay`) wordt afgekapt op minstens `10`; een `zIndex`-prop per instantie wordt ongewijzigd gebruikt |
| `hideOnClickBackdrop` | `boolean` | config (`false`) | Overlay sluiten bij klikken op de backdrop |
| `hideOnEscape` | `boolean` | config (`false`) | Overlay sluiten met Escape |
| `autoGrabFocus` | `boolean` | `true` | Bij openen focus op `[data-hx-first-element]` (of het eerste focusbare element); val terug op de inhoudscontainer wanneer niets focusbaar is |
| `tabTrap` | `boolean` | `true` | Houd `Tab` / `Shift+Tab` cyclisch binnen de overlay |

## Programmatisch tonen en verbergen

```tsx
const overlay = useHxOverlay();
overlay.show('confirm', model, handle => {
  // Called once after the instance is mounted; capture the handle here
});
```

- De toon-callback wordt **één keer** uitgevoerd, nadat de instantie is gemount en het portaal in de DOM bestaat, maar voordat de openanimatie is voltooid.
- `hide(handle, callback)` wordt geaccepteerd zodra de overlay op het scherm staat. De callback ontvangt `accepted: boolean` — `true` alleen voor de hide die daadwerkelijk de exit start; een hide tijdens het mountframe (bijvoorbeeld vanuit de toon-callback) wordt afgewezen met een consolewaarschuwing en `accepted` is `false`. Valideer de gegevens **vóór** het aanroepen van `show()` in plaats van te openen en direct te sluiten.
- Binnen overlayinhoud volgt `useHxOverlayInstance().hide(callback)` dezelfde regel; vanuit elke hx-context is het ook bereikbaar als `findClosestHxOverlayInstance(useHxContext())?.hide(callback)`. Geef `AnyUtils.noop` (geëxporteerd uit de package) mee wanneer het resultaat niet nodig is.

## Focus en toetsenbord

Een open overlay bezit het toetsenbord:

- De inhoudscontainer en de backdrop zijn programmatisch focusbaar (`tabindex="-1"`), zodat op een leeg gebied klikken de focus binnen de overlay houdt.
- `Escape` sluit de overlay (wanneer `hideOnEscape` aan staat), ongeacht of de focus op de inhoud, de backdrop of een ander besturingselement binnen de overlay staat.
- De **portaalroot** implementeert `Tab` / `Shift+Tab`-opsluiting (niet de inhoudscontainer). Vanaf de backdrop komen ze vooruit binnen bij `[data-hx-first-element]` (of het eerste focusbare element), en achteruit bij het laatste focusbare element.
- Bij sluiten keert de focus terug naar het element dat gefocust was toen de overlay opende, mits het nog in het document staat. `HxToast` voert zo'n herstel niet uit.
- `HxToast` schakelt beide uit (`autoGrabFocus={false} tabTrap={false}`).

## Rolwaarden

| Rol | Gedrag |
|------|----------|
| `'alert'` | Gecentreerde modal met backdrop |
| `'dialog'` | Gecentreerde modal met backdrop |
| `'drawer-left'` | Schuift in van links |
| `'drawer-right'` | Schuift in van rechts |
| `'drawer-top'` | Schuift in van boven |
| `'drawer-bottom'` | Schuift in van onder |
| `'toast-tl'` | Vast, hoek linksboven |
| `'toast-tr'` | Vast, hoek rechtsboven |
| `'toast-bl'` | Vast, hoek linksonder |
| `'toast-br'` | Vast, hoek rechtsonder |

## Wrappercomponenten

| Component | Geschreven rol | Extra prop |
|-----------|--------------|------------|
| `HxDialog` | `role="dialog"` | — |
| `HxDrawer` | gekoppeld aan `position` | `position: 'top' \| 'right' \| 'bottom' \| 'left'` (standaard `'right'`, of `drawerPosition` uit config) |

`HxDialog` / `HxDrawer`-props laten `role` weg.

## Subcomponenten

| Component | Rol |
|-----------|------|
| `HxOverlayBackdrop` | Backdrop met de geanimeerde overgang; bezit het vergrendelen van body-scroll (overgeslagen voor toast-rollen) |
| `HxOverlayContent` | Inhoudscontainer; voert autofocus en focusherstel uit |
| `HxOverlayPortal` | Rendert één overlay-instantie naar `document.body` |
| `HxOverlayPortalRoot` | Portaalbewerkingen per instantie; bezit ook de tab-opsluiting |
| `HxOverlayInternalContextProvider` | Context op instantieniveau: `hide`, `hideComplete`, `onHide` / `offHide` |

De waarneembare lifecycle-status wordt geschreven naar `data-hx-overlay-state` op de backdrop: `hidden → prepare → active → hide`. Er is geen export `HxOverlayInternalProvider` en geen statusmachine `entering → entered → exiting → exited`.

## Native DOM-events

De backdrop- en inhoudscomponenten accepteren alleen data-attribuutprops, geen standaard eventhandlers. Overlaygedrag wordt aangestuurd via props; `HxToast` accepteert daarnaast `onDismissed`.

## Globale configuratie

```ts
import { configHxOverlay } from '@hxbl/components';
configHxOverlay({
  zIndex: 1000,               // min 10
  hideOnClickBackdrop: false,
  hideOnEscape: false,
  toastDismissDelay: 5000,    // min 2000
  toastPosition: 'top-right',
  drawerPosition: 'right'
});
```

## Aangepaste inhoud

#### Demo: advanced

```tsx
import {useRef} from 'react';
import {ERO} from '@hxbl/data';
import {HxButton, HxDialog, HxFlex, HxInput, HxLabel, HxPanel, useHxOverlay} from '@hxbl/components';

const model = ERO.reactive({name: ''});

export default () => {
	const overlay = useHxOverlay();
	const handle = useRef<Parameters<ReturnType<typeof useHxOverlay>['hide']>[0] | null>(null);
	const close = () => handle.current && overlay.hide(handle.current, () => void 0);
	return <>
		<HxButton text="Open form dialog" onClick={() => {
			overlay.show('demo-dialog-form', model, instance => {
				handle.current = instance;
			});
		}}/>
		<HxDialog id="demo-dialog-form" width="sm">
			<HxPanel title="Rename" bodyGapY="sm">
				<HxLabel text="New name" gCols={12}/>
				<HxInput $model={model} $field="name" gCols={12}/>
				<HxFlex justifyContent="end" gapX="sm" gCols={12}>
					<HxButton text="Cancel" variant="outline" onClick={close}/>
					<HxButton text="Save" onClick={close}/>
				</HxFlex>
			</HxPanel>
		</HxDialog>
	</>;
};
```


#### Demo: basic

```tsx
import {useRef} from 'react';
import {ERO} from '@hxbl/data';
import {HxButton, HxDialog, HxLabel, useHxOverlay} from '@hxbl/components';

const model = ERO.reactive({});

export default () => {
	const overlay = useHxOverlay();
	const handle = useRef<Parameters<ReturnType<typeof useHxOverlay>['hide']>[0] | null>(null);
	return <>
		<HxButton text="Open dialog" onClick={() => {
			overlay.show('demo-dialog', model, instance => {
				handle.current = instance;
			});
		}}/>
		<HxDialog id="demo-dialog" width="sm" hideOnClickBackdrop hideOnEscape>
			<div style={{display: 'flex', flexDirection: 'column', gap: 12, padding: 20}}>
				<HxLabel text="Dialog content"/>
				<HxButton text="Close" onClick={() => {
					handle.current && overlay.hide(handle.current, () => void 0);
				}}/>
			</div>
		</HxDialog>
	</>;
};
```
