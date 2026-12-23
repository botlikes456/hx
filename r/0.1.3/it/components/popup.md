# Popup

## Utilizzo base

Overlay popup ancorato posizionato rispetto a un elemento trigger. Il punto di ingresso pubblico è `HxPopupProvider`: riceve il trigger tramite la prop `trigger` e il corpo del popup come `children`. `HxPopup` stesso non è esportato dal barrel del pacchetto, quindi non renderizzarlo direttamente.

Rileva automaticamente i confini della viewport — preferisce sotto, ripiega sopra. Passa `position` / `alignTo` per forzare il posizionamento. In RTL l'allineamento inline si rispecchia.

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

| Prop | Tipo | Predefinito | Descrizione |
|------|------|---------|-------------|
| `trigger` | `ReactNode` | — | **Obbligatorio.** Elemento trigger |
| `children` | `ReactNode` | — | **Obbligatorio.** Contenuto del popup |
| `sameWidthAtMinimum` | `boolean` | — | **Obbligatorio.** La min-width del popup segue la larghezza del trigger; quando è `false`, l'opzione di rendering `minWidth` viene ignorata |
| `zIndex` | `number` | `2000` | z-index CSS, limitato ad almeno `20` |
| `gapToEdge` | `number` | `5` | Spazio minimo tra il popup e il bordo della **viewport** (px), limitato ad almeno `2` |
| `steady` | `ReactNode` | — | Figli in stato stabile che persistono anche quando il popup è chiuso (ad esempio caricatori di dati) |

Gli attributi data (diversi da `data-hx-popup` / `data-hx-popup-state`) passano alla radice del popup.

## Opzioni di rendering (HxPopupRenderOptions)

Passate a `show()` / `relayout()`. Estende `HxRectRange`.

| Opzione | Tipo | Predefinito | Descrizione |
|--------|------|---------|-------------|
| `position` | `'top' \| 'bottom'` | auto | Forza il popup sopra / sotto il trigger |
| `alignTo` | `'left' \| 'right'` | auto | Forza l'allineamento orizzontale rispetto al trigger. Logico: `left` significa inline-start, quindi si rispecchia in RTL |
| `minWidth` / `maxWidth` / `minHeight` / `maxHeight` | `number` | — | Vincoli di dimensione. `minWidth` si applica solo quando `sameWidthAtMinimum` del provider è `true` |

## Rendering ritardato del portale

Il portale del popup viene renderizzato nel DOM solo quando il popup è mostrato. Quando è nascosto, non esistono nodi DOM del portale. Usa `steady` per i componenti che devono restare montati indipendentemente dalla visibilità (ad esempio `HxSelectOptionsHolder`).

## Macchina a stati del ciclo di vita

```
hidden → prepare → prepared → active → hide → hidden
```

Il passaggio `hide → hidden` è guidato dalla transizione di chiusura. Un fallback basato sul tempo completa sempre il passaggio, quindi un popup la cui transizione non scatta mai non resta mai bloccato in `hide`.

## Hook

`useHxPopup()` — accessibile all'interno del contenuto del popup:

```ts
const {hide, show, relayout, isVisible, checkFocusElement, on, off, emit} = useHxPopup();
```

`hide()` chiude il popup; `relayout(triggerEl, options)` ricalcola la sua posizione; `show(triggerEl, options)` richiede l'elemento trigger. `isVisible(callback)` risponde in modo sincrono dallo stato del ciclo di vita del portale.

## Il comportamento del trigger vive in `usePopupVisibleRef`

Il popup **non** installa da solo il rilevamento di click esterni/focus o il relayout allo scorrimento/ridimensionamento degli antenati. Un trigger personalizzato deve usare `usePopupVisibleRef` per questi; altrimenti il popup resta aperto.

I popup annidati contano come interni: un `HxPopupProvider` renderizzato nel contenuto di questo popup registra il proprio elemento popup con l'antenato più vicino, quindi cliccare un'opzione di una `HxSelect` (o di qualsiasi altro controllo con popup) dentro il contenuto non chiude il popup esterno. I popup fratelli restano indipendenti e si chiudono comunque a vicenda.

```ts
const {context, visibleRef} = usePopupVisibleRef({elementRef: triggerRef});
visibleRef.current.show(disabled, {position: 'bottom'});
visibleRef.current.hide();
```

Vedi [Hooks](/components/hooks#usepopupvisibleref).

## Eventi DOM nativi

`HxPopup` accetta solo prop di attributi data (più le prop di dimensionamento elencate sopra), non gestori di eventi DOM standard. Collega i gestori al trigger o agli elementi dentro il contenuto del popup.

## Configurazione globale

| Impostazione | Tipo | Predefinito | Descrizione |
|---------|------|---------|-------------|
| `zIndex` | `number` | `2000` | z-index di base dei livelli del popup, minimo `20` |
| `gapToEdge` | `number` | `5` | Spazio minimo tra popup e bordo della viewport (px), minimo `2` |
| `showAnimationTime` | `number` | `200` | Attesa di fallback in ms durante la visualizzazione. Usata solo quando non è dichiarata alcuna transizione o animazione |
| `closeAnimationTime` | `number` | `50` | Attesa di fallback in ms durante la chiusura |

```ts
import { configHxWithPopup } from '@hxbl/components';
configHxWithPopup({zIndex: 2000, gapToEdge: 5, showAnimationTime: 200, closeAnimationTime: 50});
```

## Trigger personalizzato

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
