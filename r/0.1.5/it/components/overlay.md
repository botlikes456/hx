# Overlay

## Utilizzo base

Componente overlay di base — sistema modale/drawer/toast basato su portale. Il contenuto viene renderizzato in `document.body` tramite una radice portale. Di solito viene consumato tramite i componenti di livello superiore (`HxAlert`, `HxToast`, `HxDialog`, `HxDrawer`).

Gli overlay richiedono `HxOverlayProvider` nell'albero; `HxRoot` lo include già. Ogni overlay è un **modello**: `id` è obbligatorio, il componente non renderizza nulla finché non viene chiamato `useHxOverlay().show(id, $model)` e lo stesso id può essere mostrato ripetutamente per produrre istanze simultanee. Il posizionamento e le animazioni di scorrimento usano proprietà logiche, quindi in direzione RTL drawer e toast si rispecchiano al bordo opposto.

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

| Prop | Tipo | Predefinito | Descrizione |
|------|------|---------|-------------|
| `id` | `string` | — | **Obbligatorio.** Id del modello usato da `show()` |
| `role` | `HxOverlayRole` | — | Tipo di overlay (vedi sotto) |
| `width` | `HxSize` (`'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'`) | — | Larghezza del contenuto |
| `maxHeight` | `HxSize` (`'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'`) | — | Altezza massima del contenuto |
| `zIndex` | `number` | `1000` | z-index CSS. Il predefinito (e il valore impostato tramite `configHxOverlay`) è limitato ad almeno `10`; una prop `zIndex` per istanza viene usata così com'è |
| `hideOnClickBackdrop` | `boolean` | config (`false`) | Chiude l'overlay al click sullo sfondo |
| `hideOnEscape` | `boolean` | config (`false`) | Chiude l'overlay con il tasto Esc |
| `autoGrabFocus` | `boolean` | `true` | All'apertura, focalizza `[data-hx-first-element]` (o il primo elemento focalizzabile); ripiega sul contenitore del contenuto quando nulla è focalizzabile |
| `tabTrap` | `boolean` | `true` | Mantiene `Tab` / `Shift+Tab` in ciclo all'interno dell'overlay |

## Mostra e nascondi programmatici

```tsx
const overlay = useHxOverlay();
overlay.show('confirm', model, handle => {
  // Called once after the instance is mounted; capture the handle here
});
```

- La callback di show viene eseguita **una volta**, dopo che l'istanza è montata e il suo portale esiste nel DOM, ma prima del completamento dell'animazione di apertura.
- `hide(handle, callback)` è accettato una volta che l'overlay è sullo schermo. La callback riceve `accepted: boolean` — `true` solo per la hide che avvia effettivamente l'uscita; una hide emessa durante il frame di montaggio (ad esempio dall'interno della callback di show) viene rifiutata con un avviso in console e `accepted` è `false`. Valida i dati **prima** di chiamare `show()` invece di aprire e chiudere subito.
- Dentro il contenuto dell'overlay, `useHxOverlayInstance().hide(callback)` segue la stessa regola; da qualsiasi contesto hx è anche raggiungibile come `findClosestHxOverlayInstance(useHxContext())?.hide(callback)`. Passa `AnyUtils.noop` (esportato dal pacchetto) quando il risultato non è necessario.

## Focus e tastiera

Un overlay aperto possiede la tastiera:

- Il contenitore del contenuto e lo sfondo sono focalizzabili programmaticamente (`tabindex="-1"`), così cliccare un'area vuota mantiene il focus all'interno dell'overlay.
- `Escape` chiude l'overlay (quando `hideOnEscape` è attivo) sia che il focus sia sul contenuto, sullo sfondo o su qualsiasi controllo interno.
- La **radice del portale** implementa l'intrappolamento di `Tab` / `Shift+Tab` (non il contenitore del contenuto). Dallo sfondo entrano su `[data-hx-first-element]` (o sul primo elemento focalizzabile) andando avanti, e sull'ultimo elemento focalizzabile andando indietro.
- Alla chiusura, il focus torna all'elemento focalizzato quando l'overlay è stato aperto, purché sia ancora nel documento. `HxToast` non esegue questo ripristino.
- `HxToast` disattiva entrambi (`autoGrabFocus={false} tabTrap={false}`).

## Valori di role

| Role | Comportamento |
|------|----------|
| `'alert'` | Modale centrato con sfondo |
| `'dialog'` | Modale centrato con sfondo |
| `'drawer-left'` | Scorre da sinistra |
| `'drawer-right'` | Scorre da destra |
| `'drawer-top'` | Scorre dall'alto |
| `'drawer-bottom'` | Scorre dal basso |
| `'toast-tl'` | Fisso, angolo in alto a sinistra |
| `'toast-tr'` | Fisso, angolo in alto a destra |
| `'toast-bl'` | Fisso, angolo in basso a sinistra |
| `'toast-br'` | Fisso, angolo in basso a destra |

## Componenti wrapper

| Componente | Role scritto | Prop extra |
|-----------|--------------|------------|
| `HxDialog` | `role="dialog"` | — |
| `HxDrawer` | mappato da `position` | `position: 'top' \| 'right' \| 'bottom' \| 'left'` (predefinito `'right'` o `drawerPosition` dalla configurazione) |

Le prop di `HxDialog` / `HxDrawer` omettono `role`.

## Sotto-componenti

| Componente | Ruolo |
|-----------|------|
| `HxOverlayBackdrop` | Sfondo con transizione animata; possiede il blocco dello scorrimento del body (saltato per i ruoli toast) |
| `HxOverlayContent` | Contenitore del contenuto; esegue auto-focus e ripristino del focus |
| `HxOverlayPortal` | Renderizza un'istanza di overlay in `document.body` |
| `HxOverlayPortalRoot` | Destinazione del portale per istanza; possiede anche il tab trap |
| `HxOverlayInternalContextProvider` | Contesto a livello di istanza: `hide`, `hideComplete`, `onHide` / `offHide` |

Lo stato osservabile del ciclo di vita viene scritto in `data-hx-overlay-state` sullo sfondo: `hidden → prepare → active → hide`. Non esiste un export `HxOverlayInternalProvider` né una macchina a stati `entering → entered → exiting → exited`.

## Eventi DOM nativi

I componenti sfondo e contenuto accettano solo prop di attributi data, non gestori di eventi standard. Il comportamento dell'overlay è controllato tramite prop; `HxToast` accetta inoltre `onDismissed`.

## Configurazione globale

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

## Contenuto personalizzato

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
