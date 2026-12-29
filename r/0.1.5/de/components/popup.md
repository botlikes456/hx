# Popup

## Grundlegende Verwendung

Verankertes Popup-Overlay, das relativ zu einem Trigger-Element positioniert wird. Der öffentliche Einstiegspunkt ist `HxPopupProvider`: Er erhält den Trigger über die `trigger`-Prop und den Popup-Inhalt als `children`. `HxPopup` selbst wird nicht aus dem Paket-Barrel exportiert, rendere es daher nicht direkt.

Erkennt Viewport-Grenzen automatisch — bevorzugt unten, fällt andernfalls auf oben zurück. Übergib `position` / `alignTo`, um die Platzierung zu erzwingen. In RTL spiegelt sich die Inline-Ausrichtung.

```tsx
// The provider renders the trigger but does not wire it: the trigger opens the popup
// through usePopupVisibleRef (outside-click / scroll handling included).
const MenuTrigger = () => {
  const triggerRef = useRef<HTMLDivElement>(null);
  const {visibleRef} = usePopupVisibleRef({elementRef: triggerRef});
  return (
    <div ref={triggerRef} style={{display: 'inline-flex'}}>
      <HxButton text="Open Menu" onClick={() => visibleRef.current.show(false, {position: 'bottom'})} />
    </div>
  );
};

<HxPopupProvider
  zIndex={2000}
  gapToEdge={5}
  sameWidthAtMinimum
  trigger={<MenuTrigger />}
>
  <HxFlex direction="dir-y">
    <HxButton text="Edit" variant="ghost" onClick={edit} />
    <HxButton text="Delete" variant="ghost" color="danger" onClick={del} />
  </HxFlex>
</HxPopupProvider>

// Match trigger width (sameWidthAtMinimum is required on the provider)
<HxPopupProvider sameWidthAtMinimum trigger={<HxInput $model={form} $field="search" />}>
  {/* Popup width >= input width */}
</HxPopupProvider>
```

## Props (HxPopupProvider)

| Prop | Typ | Standard | Beschreibung |
|------|------|---------|-------------|
| `trigger` | `ReactNode` | — | **Erforderlich.** Trigger-Element |
| `children` | `ReactNode` | — | **Erforderlich.** Popup-Inhalt |
| `sameWidthAtMinimum` | `boolean` | — | **Erforderlich.** Die Popup-Mindestbreite folgt der Trigger-Breite; bei `false` wird die Render-Option `minWidth` ignoriert |
| `zIndex` | `number` | `2000` | CSS-z-index, auf mindestens `20` begrenzt |
| `gapToEdge` | `number` | `5` | Mindestabstand zwischen Popup und **Viewport**-Rand (px), auf mindestens `2` begrenzt |
| `steady` | `ReactNode` | — | Kinder im Dauerzustand, die auch bei geschlossenem Popup bestehen bleiben (z. B. Datenlader) |

Datenattribute (außer `data-hx-popup` / `data-hx-popup-state`) werden an das Popup-Wurzelelement durchgereicht.

## Render-Optionen (HxPopupRenderOptions)

Werden an `show()` / `relayout()` übergeben. Erweitert `HxRectRange`.

| Option | Typ | Standard | Beschreibung |
|--------|------|---------|-------------|
| `position` | `'top' \| 'bottom'` | automatisch | Erzwingt das Popup über/unter dem Trigger |
| `alignTo` | `'left' \| 'right'` | automatisch | Erzwingt die horizontale Ausrichtung am Trigger. Logisch: `left` bedeutet Inline-Start, daher spiegelt es sich in RTL |
| `minWidth` / `maxWidth` / `minHeight` / `maxHeight` | `number` | — | Größenbeschränkungen. `minWidth` gilt nur, wenn `sameWidthAtMinimum` des Providers `true` ist |

## Verzögertes Portal-Rendering

Das Popup-Portal wird erst dann ins DOM gerendert, wenn das Popup angezeigt wird. Im verborgenen Zustand existieren keine Portal-DOM-Knoten. Verwende `steady` für Komponenten, die unabhängig von der Sichtbarkeit gemountet bleiben müssen (z. B. `HxSelectOptionsHolder`).

## Lebenszyklus-Zustandsmaschine

```
hidden → prepare → prepared → active → hide → hidden
```

Der Schritt `hide → hidden` wird durch die Schließ-Transition gesteuert. Ein zeitbasierter Fallback schließt den Schritt immer ab, sodass ein Popup, dessen Transition nie feuert, nie in `hide` hängen bleibt.

## Hook

`useHxPopup()` — innerhalb des Popup-Inhalts verfügbar:

```ts
const {hide, show, relayout, isVisible, checkFocusElement, on, off, emit} = useHxPopup();
```

`hide()` schließt das Popup; `relayout(triggerEl, options)` berechnet seine Position neu; `show(triggerEl, options)` erfordert das Trigger-Element. `isVisible(callback)` antwortet synchron aus dem Lebenszyklus-Zustand des Portals.

## Das Trigger-Verhalten lebt in `usePopupVisibleRef`

Das Popup **installiert** nicht selbst die Erkennung von Klicks außerhalb, Fokusverlust oder das Neu-Layout bei Scroll/Resize von Vorfahren. Ein benutzerdefinierter Trigger muss dafür `usePopupVisibleRef` verwenden; andernfalls bleibt das Popup geöffnet.

Verschachtelte Popups zählen als innerhalb: Ein `HxPopupProvider`, der im Inhalt dieses Popups gerendert wird, registriert sein Popup-Element beim nächsten Vorfahren, sodass das Klicken auf eine Option eines `HxSelect` (oder eines anderen Popup-fähigen Steuerelements) im Inhalt das äußere Popup nicht schließt. Geschwister-Popups bleiben unabhängig und schließen sich weiterhin gegenseitig.

```ts
const {context, visibleRef} = usePopupVisibleRef({elementRef: triggerRef});
visibleRef.current.show(disabled, {position: 'bottom'});
visibleRef.current.hide();
```

Siehe [Hooks](/components/hooks#usepopupvisibleref).

## Native DOM-Events

`HxPopup` akzeptiert nur Props für Datenattribute (plus die oben aufgeführten Größen-Props), keine standardmäßigen DOM-Event-Handler. Hänge Handler an den Trigger oder an Elemente innerhalb des Popup-Inhalts.

## Globale Konfiguration

| Einstellung | Typ | Standard | Beschreibung |
|---------|------|---------|-------------|
| `zIndex` | `number` | `2000` | Basis-z-index der Popup-Ebenen, Minimum `20` |
| `gapToEdge` | `number` | `5` | Mindestabstand zwischen Popup und Viewport-Rand (px), Minimum `2` |
| `showAnimationTime` | `number` | `200` | Fallback-Wartezeit in ms beim Anzeigen. Wird nur verwendet, wenn keine Transition und keine Animation deklariert ist |
| `closeAnimationTime` | `number` | `50` | Fallback-Wartezeit in ms beim Schließen |

```ts
import { configHxWithPopup } from '@hxbl/components';
configHxWithPopup({zIndex: 2000, gapToEdge: 5, showAnimationTime: 200, closeAnimationTime: 50});
```

## Benutzerdefinierter Trigger

#### Demo: advanced

```tsx
import {useRef} from 'react';
import {HxButton, HxFlex, HxPopupProvider, usePopupVisibleRef} from '@hxbl/components';

const ActionTrigger = () => {
	const triggerRef = useRef<HTMLDivElement>(null);
	const {visibleRef} = usePopupVisibleRef({elementRef: triggerRef});
	return (
		<div ref={triggerRef} style={{display: 'inline-flex'}}>
			<HxButton text="Select action" color="primary" onClick={() => visibleRef.current.show(false, {position: 'bottom'})}/>
		</div>
	);
};

export default () => (
	<HxPopupProvider sameWidthAtMinimum trigger={<ActionTrigger/>}>
		<HxFlex direction="dir-y" gapY="xs">
			<HxButton text="Open" variant="ghost"/>
			<HxButton text="Rename" variant="ghost"/>
			<HxButton text="Delete" variant="ghost" color="danger"/>
		</HxFlex>
	</HxPopupProvider>
);
```


#### Demo: basic

```tsx
import {useRef} from 'react';
import {HxButton, HxFlex, HxPopupProvider, usePopupVisibleRef} from '@hxbl/components';

const MenuTrigger = () => {
	const triggerRef = useRef<HTMLDivElement>(null);
	const {visibleRef} = usePopupVisibleRef({elementRef: triggerRef});
	return (
		<div ref={triggerRef} style={{display: 'inline-flex'}}>
			<HxButton text="Open menu" onClick={() => visibleRef.current.show(false, {position: 'bottom'})}/>
		</div>
	);
};

export default () => (
	<HxPopupProvider sameWidthAtMinimum trigger={<MenuTrigger/>}>
		<HxFlex direction="dir-y" gapY="xs">
			<HxButton text="Edit" variant="ghost"/>
			<HxButton text="Delete" variant="ghost" color="danger"/>
		</HxFlex>
	</HxPopupProvider>
);
```
