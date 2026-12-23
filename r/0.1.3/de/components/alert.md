# Alert

## Grundlegende Verwendung

Modaler Alert-Dialog mit typspezifischem Icon, Nachricht und Fußzeile. Basiert auf `HxOverlay`.

Ein Alert ist eine **Vorlage**: Gib ihm eine `id`, rendere ihn einmal und öffne ihn dann mit `useHxOverlay().show(id, $model)`. Nichts wird gerendert, bis `show` aufgerufen wird.

```tsx
const overlay = useHxOverlay();

// Template (render anywhere once)
<HxAlert
  id="save-alert"
  kind="info"
  message="Record saved successfully."
  tailingFooter={<HxButton text="OK" onClick={close} />}
/>

// Open it
overlay.show('save-alert', form);
```

`kind` wählt Icon und Farbe; ein einfaches `HxAlert` rendert **keine Buttons**, es sei denn, du übergibst `leadingFooter` / `tailingFooter`.

## Frage-Alert

```tsx
<HxAlert
  id="delete-alert"
  kind="question"
  message="Delete this item?"
  leadingFooter={<HxButton text="No" variant="outline" onClick={close} />}
  tailingFooter={<HxButton text="Yes" color="danger" onClick={handleDelete} />}
/>
```

## Vorgefertigte Varianten

```tsx
// Single OK button
<HxInfoAlert id="info" message="Information message" confirm={close} />
<HxSuccessAlert id="success" message="Done!" confirm={close} />
<HxWarnAlert id="warn" message="Warning!" confirm={close} />
<HxErrorAlert id="error" message="Failed!" confirm={close} />

// Yes / No buttons
<HxQuestionAlert id="question" message="Are you sure?" yes={handleYes} no={handleNo} />
```

Alle Callbacks erhalten `(event, $model, context)` und der Alert schließt sich selbst, nachdem der Callback gelaufen ist. `yes` ist erforderlich; `no` ist optional.

## Props

| Prop | Typ | Standard | Beschreibung |
|------|------|---------|-------------|
| `id` | `string` | — | **Erforderlich.** Vorlagen-ID, die von `show()` verwendet wird |
| `kind` | `'info' \| 'success' \| 'question' \| 'warn' \| 'error' \| ReactNode` | — | Alert-Typ oder ein benutzerdefiniertes Icon-Element |
| `message` | `ReactNode` | — | Nachricht des Alert-Bodys |
| `leadingFooter` | `ReactNode` | — | Fußzeileninhalt links |
| `tailingFooter` | `ReactNode` | — | Fußzeileninhalt rechts |

Die vorgefertigten Varianten ergänzen:

| Variante | Prop | Typ |
|---------|------|------|
| `HxInfoAlert` / `HxSuccessAlert` / `HxWarnAlert` / `HxErrorAlert` | `confirm` | `(ev, $model, context) => void` |
| `HxQuestionAlert` | `yes` (erforderlich), `no` | `(ev, $model, context) => void` |

`HxAlertProps` lässt `role`, `maxHeight`, `hideOnClickBackdrop`, `hideOnEscape` und `children` aus den Overlay-Props weg. `width` wird vom Typ akzeptiert, aber immer auf `"sm"` gezwungen. Hintergrundklick und Escape schließen einen Alert nicht.

## Typzuordnungen

| `kind` | Icon | Farbe | Buttons |
|--------|------|--------|---------|
| `'info'` | `Info` | `info` (blau) | keine bei einfachem `HxAlert`; OK bei `HxInfoAlert` |
| `'success'` | `Success` | `success` (grün) | OK bei `HxSuccessAlert` |
| `'warn'` | `Exclamation` | `warn` (orange) | OK bei `HxWarnAlert` |
| `'error'` | `Error` | `danger` (rot) | OK bei `HxErrorAlert` |
| `'question'` | `Question` | `info` (blau) | Ja / Nein bei `HxQuestionAlert` |

## Bestätigung

#### Demo: advanced

```tsx
import {useRef} from 'react';
import {ERO} from '@hxbl/data';
import {HxAlert, HxButton, useHxOverlay} from '@hxbl/components';

const model = ERO.reactive({});

export default () => {
	const overlay = useHxOverlay();
	const handle = useRef<Parameters<ReturnType<typeof useHxOverlay>['hide']>[0] | null>(null);
	const close = () => handle.current && overlay.hide(handle.current, () => void 0);
	return <>
		<HxButton text="Delete record" color="danger" onClick={() => {
			overlay.show('demo-alert-confirm', model, instance => {
				handle.current = instance;
			});
		}}/>
		<HxAlert id="demo-alert-confirm" kind="question" message="Delete this record? This cannot be undone."
			tailingFooter={<>
				<HxButton text="Cancel" variant="outline" onClick={close}/>
				<HxButton text="Delete" color="danger" onClick={close}/>
			</>}/>
	</>;
};
```


#### Demo: basic

```tsx
import {useRef} from 'react';
import {ERO} from '@hxbl/data';
import {HxAlert, HxButton, useHxOverlay} from '@hxbl/components';

const model = ERO.reactive({});

export default () => {
	const overlay = useHxOverlay();
	const handle = useRef<Parameters<ReturnType<typeof useHxOverlay>['hide']>[0] | null>(null);
	return <>
		<HxButton text="Show alert" onClick={() => {
			overlay.show('demo-alert', model, instance => {
				handle.current = instance;
			});
		}}/>
		<HxAlert
			id="demo-alert"
			kind="info"
			message="Record saved successfully."
			tailingFooter={<HxButton text="OK" onClick={() => {
				handle.current && overlay.hide(handle.current, () => void 0);
			}}/>}
		/>
	</>;
};
```
