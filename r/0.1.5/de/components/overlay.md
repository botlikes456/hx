# Overlay

## Grundlegende Verwendung

Basis-Overlay-Komponente — portal-basiertes Modal-/Drawer-/Toast-System. Inhalt wird über eine Portal-Wurzel in `document.body` gerendert. Wird meist über die höherstufigen Komponenten (`HxAlert`, `HxToast`, `HxDialog`, `HxDrawer`) verwendet.

Overlays erfordern den `HxOverlayProvider` im Baum; `HxRoot` enthält ihn bereits. Jedes Overlay ist eine **Vorlage**: `id` ist erforderlich, die Komponente rendert nichts, bis `useHxOverlay().show(id, $model)` aufgerufen wird, und dieselbe ID kann wiederholt angezeigt werden, um gleichzeitige Instanzen zu erzeugen. Positionierung und Einschubanimationen verwenden logische Eigenschaften, sodass Drawer und Toasts in RTL-Richtung auf die gegenüberliegende Kante spiegeln.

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

| Prop | Typ | Standard | Beschreibung |
|------|------|---------|-------------|
| `id` | `string` | — | **Erforderlich.** Vorlagen-ID, die von `show()` verwendet wird |
| `role` | `HxOverlayRole` | — | Overlay-Typ (siehe unten) |
| `width` | `HxSize` (`'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'`) | — | Inhaltsbreite |
| `maxHeight` | `HxSize` (`'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'`) | — | Maximale Inhaltshöhe |
| `zIndex` | `number` | `1000` | CSS-z-index. Der Standard (und der über `configHxOverlay` gesetzte Wert) wird auf mindestens `10` begrenzt; eine `zIndex`-Prop pro Instanz wird unverändert verwendet |
| `hideOnClickBackdrop` | `boolean` | Konfiguration (`false`) | Overlay beim Klick auf den Hintergrund schließen |
| `hideOnEscape` | `boolean` | Konfiguration (`false`) | Overlay bei Escape-Taste schließen |
| `autoGrabFocus` | `boolean` | `true` | Beim Öffnen `[data-hx-first-element]` (oder das erste fokussierbare Element) fokussieren; auf den Inhalts-Container zurückfallen, wenn nichts fokussierbar ist |
| `tabTrap` | `boolean` | `true` | `Tab` / `Shift+Tab` im Overlay zyklisch halten |

## Programmgesteuertes Anzeigen und Ausblenden

```tsx
const overlay = useHxOverlay();
overlay.show('confirm', model, handle => {
  // Called once after the instance is mounted; capture the handle here
});
```

- Der Show-Callback läuft **einmal**, nachdem die Instanz gemountet ist und ihr Portal im DOM existiert, aber bevor die Öffnen-Animation abgeschlossen ist.
- `hide(handle, callback)` wird akzeptiert, sobald das Overlay auf dem Bildschirm ist. Der Callback erhält `accepted: boolean` — `true` nur für das Ausblenden, das tatsächlich den Exit startet; ein Hide während des Mounting-Frames (zum Beispiel aus dem Show-Callback heraus) wird mit einer Konsolenwarnung abgelehnt und `accepted` ist `false`. Validiere die Daten **vor** dem Aufruf von `show()`, statt zu öffnen und sofort zu schließen.
- Innerhalb von Overlay-Inhalt folgt `useHxOverlayInstance().hide(callback)` derselben Regel; aus jedem hx-Kontext ist es auch über `findClosestHxOverlayInstance(useHxContext())?.hide(callback)` erreichbar. Übergib `AnyUtils.noop` (aus dem Paket exportiert), wenn das Ergebnis nicht gebraucht wird.

## Fokus und Tastatur

Ein offenes Overlay besitzt die Tastatur:

- Der Inhalts-Container und der Hintergrund sind programmatisch fokussierbar (`tabindex="-1"`), sodass ein Klick auf eine leere Fläche den Fokus im Overlay hält.
- `Escape` schließt das Overlay (wenn `hideOnEscape` aktiv ist), egal ob der Fokus auf dem Inhalt, dem Hintergrund oder einem Steuerelement darin liegt.
- Die **Portal-Wurzel** implementiert das `Tab` / `Shift+Tab`-Einfangen (nicht der Inhalts-Container). Vom Hintergrund aus treten sie vorwärts bei `[data-hx-first-element]` (oder dem ersten fokussierbaren Element) ein und rückwärts beim letzten fokussierbaren Element.
- Beim Schließen kehrt der Fokus zu dem Element zurück, das beim Öffnen des Overlays fokussiert war, sofern es noch im Dokument ist. `HxToast` führt keine solche Wiederherstellung durch.
- `HxToast` verzichtet auf beides (`autoGrabFocus={false} tabTrap={false}`).

## Rollenwerte

| Rolle | Verhalten |
|------|----------|
| `'alert'` | Zentriertes Modal mit Hintergrund |
| `'dialog'` | Zentriertes Modal mit Hintergrund |
| `'drawer-left'` | Schiebt sich von links ein |
| `'drawer-right'` | Schiebt sich von rechts ein |
| `'drawer-top'` | Schiebt sich von oben ein |
| `'drawer-bottom'` | Schiebt sich von unten ein |
| `'toast-tl'` | Fixiert, linke obere Ecke |
| `'toast-tr'` | Fixiert, rechte obere Ecke |
| `'toast-bl'` | Fixiert, linke untere Ecke |
| `'toast-br'` | Fixiert, rechte untere Ecke |

## Wrapper-Komponenten

| Komponente | Geschriebene Rolle | Zusätzliche Prop |
|-----------|--------------|------------|
| `HxDialog` | `role="dialog"` | — |
| `HxDrawer` | aus `position` gemappt | `position: 'top' \| 'right' \| 'bottom' \| 'left'` (Standard `'right'` oder `drawerPosition` aus der Konfiguration) |

Die Props von `HxDialog` / `HxDrawer` lassen `role` weg.

## Unterkomponenten

| Komponente | Rolle |
|-----------|------|
| `HxOverlayBackdrop` | Hintergrund mit animiertem Übergang; besitzt das Body-Scroll-Locking (bei Toast-Rollen übersprungen) |
| `HxOverlayContent` | Inhalts-Container; führt Auto-Fokus und Fokuswiederherstellung durch |
| `HxOverlayPortal` | Rendert eine Overlay-Instanz nach `document.body` |
| `HxOverlayPortalRoot` | Portal-Ziel pro Instanz; besitzt außerdem das Tab-Einfangen |
| `HxOverlayInternalContextProvider` | Instanz-Kontext: `hide`, `hideComplete`, `onHide` / `offHide` |

Der beobachtbare Lebenszyklus-Zustand wird in `data-hx-overlay-state` am Hintergrund geschrieben: `hidden → prepare → active → hide`. Es gibt keinen `HxOverlayInternalProvider`-Export und keine Zustandsmaschine `entering → entered → exiting → exited`.

## Native DOM-Events

Die Hintergrund- und Inhaltskomponenten akzeptieren nur Datenattribut-Props, keine Standard-Event-Handler. Das Overlay-Verhalten wird über Props gesteuert; `HxToast` akzeptiert zusätzlich `onDismissed`.

## Globale Konfiguration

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

## Benutzerdefinierter Inhalt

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
