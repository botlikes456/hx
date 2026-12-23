# Alert

## Utilizzo base

Finestra di dialogo di avviso modale con icona specifica per tipo, messaggio e piè di pagina. Costruita su `HxOverlay`.

Un alert è un **modello**: dagli un `id`, renderizzalo una volta, poi apri con `useHxOverlay().show(id, $model)`. Nulla viene renderizzato finché `show` non viene chiamato.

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

`kind` seleziona icona e colore; un semplice `HxAlert` non renderizza **nessun bottone** a meno che tu non passi `leadingFooter` / `tailingFooter`.

## Alert di domanda

```tsx
<HxAlert
  id="delete-alert"
  kind="question"
  message="Delete this item?"
  leadingFooter={<HxButton text="No" variant="outline" onClick={close} />}
  tailingFooter={<HxButton text="Yes" color="danger" onClick={handleDelete} />}
/>
```

## Varianti predefinite

```tsx
// Single OK button
<HxInfoAlert id="info" message="Information message" confirm={close} />
<HxSuccessAlert id="success" message="Done!" confirm={close} />
<HxWarnAlert id="warn" message="Warning!" confirm={close} />
<HxErrorAlert id="error" message="Failed!" confirm={close} />

// Yes / No buttons
<HxQuestionAlert id="question" message="Are you sure?" yes={handleYes} no={handleNo} />
```

Tutte le callback ricevono `(event, $model, context)` e l'alert si chiude da solo dopo l'esecuzione della callback. `yes` è obbligatorio; `no` è facoltativo.

## Props

| Prop | Tipo | Predefinito | Descrizione |
|------|------|---------|-------------|
| `id` | `string` | — | **Obbligatorio.** Id del modello usato da `show()` |
| `kind` | `'info' \| 'success' \| 'question' \| 'warn' \| 'error' \| ReactNode` | — | Tipo di alert o elemento icona personalizzato |
| `message` | `ReactNode` | — | Messaggio del corpo dell'alert |
| `leadingFooter` | `ReactNode` | — | Contenuto del piè di pagina a sinistra |
| `tailingFooter` | `ReactNode` | — | Contenuto del piè di pagina a destra |

Le varianti predefinite aggiungono:

| Variante | Prop | Tipo |
|---------|------|------|
| `HxInfoAlert` / `HxSuccessAlert` / `HxWarnAlert` / `HxErrorAlert` | `confirm` | `(ev, $model, context) => void` |
| `HxQuestionAlert` | `yes` (obbligatorio), `no` | `(ev, $model, context) => void` |

`HxAlertProps` omette `role`, `maxHeight`, `hideOnClickBackdrop`, `hideOnEscape` e `children` dalle prop dell'overlay. `width` è accettato dal tipo ma sempre forzato a `"sm"`. Il click sullo sfondo e Esc non chiudono un alert.

## Mappature dei tipi

| `kind` | Icona | Colore | Bottoni |
|--------|------|--------|---------|
| `'info'` | `Info` | `info` (blu) | nessuno su `HxAlert` semplice; OK su `HxInfoAlert` |
| `'success'` | `Success` | `success` (verde) | OK su `HxSuccessAlert` |
| `'warn'` | `Exclamation` | `warn` (arancione) | OK su `HxWarnAlert` |
| `'error'` | `Error` | `danger` (rosso) | OK su `HxErrorAlert` |
| `'question'` | `Question` | `info` (blu) | Sì / No su `HxQuestionAlert` |

## Conferma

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
