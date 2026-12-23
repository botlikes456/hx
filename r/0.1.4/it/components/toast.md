# Toast

## Utilizzo base

Notifica non bloccante con chiusura automatica facoltativa. Costruita su `HxOverlay` con posizionamento per ruolo toast.

Un toast è un **modello**: dagli un `id`, renderizzalo una volta, poi aprilo con `useHxOverlay().show(id, $model)`.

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

## Varianti predefinite

```tsx
<HxInfoToast id="info" message="Changes auto-saved" />
<HxSuccessToast id="success" message="Done!" />
<HxWarnToast id="warn" message="Low disk space" />
<HxErrorToast id="error" message="Upload failed" />
```

## Props

| Prop | Tipo | Predefinito | Descrizione |
|------|------|---------|-------------|
| `id` | `string` | — | **Obbligatorio.** Id del modello usato da `show()` |
| `type` | `'info' \| 'success' \| 'question' \| 'warn' \| 'error' \| ReactNode` | — | Tipo di toast o icona personalizzata |
| `position` | `'top-left' \| 'top-right' \| 'bottom-left' \| 'bottom-right'` | `'top-right'` | Angolo dello schermo in cui appare il toast |
| `message` | `ReactNode` | — | Contenuto del messaggio del toast |
| `dismissDelay` | `boolean \| number` | — | `true` = predefinito globale (5000 ms); `number` = quel ritardo, minimo 2000 ms; `false` o omesso = nessuna chiusura automatica |
| `leadingFooter` | `ReactNode` | — | Contenuto del piè di pagina a sinistra |
| `tailingFooter` | `ReactNode` | — | Contenuto del piè di pagina a destra |
| `onDismissed` | `($model, context) => void` | — | Eseguito quando il toast viene chiuso — dal bottone Dismiss o dal ritardo di chiusura (nessun oggetto evento, quindi nessun parametro `ev`). Collegato al controllo di accettazione di hide, quindi scatta al massimo una volta per istanza di toast |

`HxToastProps` omette `role`, `width`, `maxHeight`, `hideOnClickBackdrop`, `hideOnEscape`, `tabTrap`, `autoGrabFocus` e `children`. La larghezza è fissa a `"md"` e click sullo sfondo / Esc non chiudono mai un toast.

## Comportamenti predefiniti

| Componente | Chiusura automatica | Bottone predefinito |
|-----------|-------------|----------------|
| `HxInfoToast` | Sì (5000 ms) | Dismiss |
| `HxSuccessToast` | Sì (5000 ms) | Dismiss |
| `HxWarnToast` | Sì (5000 ms) | Dismiss |
| `HxErrorToast` | No | Dismiss |

Le varianti predefinite omettono `type`, `leadingFooter` e `tailingFooter`: il loro bottone Dismiss non può essere sostituito.

## Ritardo di chiusura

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
