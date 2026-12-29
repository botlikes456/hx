# Toast

## Grundlegende Verwendung

Nicht-blockierende Benachrichtigung mit optionalem automatischem Ausblenden. Basiert auf `HxOverlay` mit Positionierung für die Toast-Rolle.

Ein Toast ist eine **Vorlage**: Gib ihm eine `id`, rendere es einmal und öffne es dann mit `useHxOverlay().show(id, $model)`.

```tsx
const overlay = useHxOverlay();

// Plain toast: no auto-dismiss by default (dismissDelay is undefined → -1)
<HxToast id="processing-toast" type="info" message="Processing..." />

// Auto-dismiss after the global default (5000 ms)
<HxToast id="saved-toast" type="success" message="Saved!" dismissDelay />

// Custom dismiss delay (ms, minimum 2000)
<HxToast id="expiry-toast" type="warn" message="Session expires soon" dismissDelay={10000} />

// Screen position (default 'top-right', or toastPosition from config)
<HxToast id="low-disk" type="warn" message="Low disk space" position="bottom-right" />

// Dismiss callback
<HxToast id="refresh-toast" type="success" message="Saved!" onDismissed={refresh} />

overlay.show('saved-toast', form);
```

## Vorgefertigte Varianten

```tsx
<HxInfoToast id="info" message="Changes auto-saved" />
<HxSuccessToast id="success" message="Done!" />
<HxWarnToast id="warn" message="Low disk space" />
<HxErrorToast id="error" message="Upload failed" />
```

## Props

| Prop | Typ | Standard | Beschreibung |
|------|------|---------|-------------|
| `id` | `string` | — | **Erforderlich.** Vorlagen-ID, die von `show()` verwendet wird |
| `type` | `'info' \| 'success' \| 'question' \| 'warn' \| 'error' \| ReactNode` | — | Toast-Typ oder benutzerdefiniertes Symbol |
| `position` | `'top-left' \| 'top-right' \| 'bottom-left' \| 'bottom-right'` | `'top-right'` | Bildschirmecke, in der das Toast erscheint |
| `message` | `ReactNode` | — | Inhalt der Toast-Nachricht |
| `dismissDelay` | `boolean \| number` | — | `true` = globaler Standard (5000 ms); `number` = diese Verzögerung, mindestens 2000 ms; `false` oder weggelassen = kein automatisches Ausblenden |
| `leadingFooter` | `ReactNode` | — | Fußzeileninhalt links |
| `tailingFooter` | `ReactNode` | — | Fußzeileninhalt rechts |
| `onDismissed` | `($model, context) => void` | — | Wird ausgelöst, wenn das Toast ausgeblendet wird — durch die Schaltfläche „Ausblenden“ oder die Ausblendverzögerung (kein Event-Objekt, daher kein `ev`-Parameter). Über die Hide-Akzeptanzprüfung verdrahtet, sodass es höchstens einmal pro Toast-Instanz feuert |

`HxToastProps` lässt `role`, `width`, `maxHeight`, `hideOnClickBackdrop`, `hideOnEscape`, `tabTrap`, `autoGrabFocus` und `children` weg. Die Breite ist fest auf `"md"` gesetzt, und Klick auf den Backdrop / Escape schließen ein Toast nie.

## Vorgefertigte Verhaltensweisen

| Komponente | Automatisches Ausblenden | Standard-Schaltfläche |
|-----------|-------------|----------------|
| `HxInfoToast` | Ja (5000 ms) | Ausblenden |
| `HxSuccessToast` | Ja (5000 ms) | Ausblenden |
| `HxWarnToast` | Ja (5000 ms) | Ausblenden |
| `HxErrorToast` | Nein | Ausblenden |

Die vorgefertigten Varianten lassen `type`, `leadingFooter` und `tailingFooter` weg: Ihre Schaltfläche „Ausblenden“ kann nicht überschrieben werden.

## Schließverzögerung

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxButton, HxToast, useHxOverlay} from '@hxbl/components';

const model = ERO.reactive({});

export default () => {
	const overlay = useHxOverlay();
	return <>
		<HxButton text="Show 10s warning" color="warn" onClick={() => overlay.show('demo-toast-warn', model)}/>
		<HxToast id="demo-toast-warn" type="warn" message="Session expires soon" dismissDelay={10000}/>
	</>;
};
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxButton, HxFlex, HxToast, useHxOverlay} from '@hxbl/components';

const model = ERO.reactive({});

export default () => {
	const overlay = useHxOverlay();
	return <>
		<HxFlex direction="dir-x" gapX="sm">
			<HxButton text="Info toast" onClick={() => overlay.show('demo-toast-info', model)}/>
			<HxButton text="Success toast" color="success" onClick={() => overlay.show('demo-toast-success', model)}/>
		</HxFlex>
		<HxToast id="demo-toast-info" type="info" message="Processing..." dismissDelay/>
		<HxToast id="demo-toast-success" type="success" message="Saved!" dismissDelay/>
	</>;
};
```
