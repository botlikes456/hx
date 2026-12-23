# Label

## Utilizzo base

Etichetta di testo con stile e stati hover/active e collegamento facoltativo al modello. Renderizza `<span>`.

```tsx
<HxLabel text="Username" />
<HxLabel text="~Common.Price" />

// Model-bound with value format converter
<HxLabel $model={form} $field="price" format="nf2" />

// Interactive states
<HxLabel text="Click me" clickable hoverable onClick={handleClick} />
<HxLabel text="Selected" active />
```

## Props

| Prop | Tipo | Predefinito | Descrizione |
|------|------|---------|-------------|
| `text` | `ReactNode` | — | Contenuto dell'etichetta. Prefisso `~` per le chiavi i18n; scrivi `\~` per visualizzare un `~` iniziale letterale. Ignorato quando sia `$model` sia `$field` sono specificati |
| `color` | `HxColor` | — | Colore del testo |
| `opaque` | `boolean` | — | Mostra uno sfondo opaco dietro il testo |
| `clickable` | `boolean` | — | Stile `cursor: pointer` |
| `hoverable` | `boolean` | — | Abilita l'effetto visivo hover |
| `hovered` | `boolean` | — | Forza lo stato hover (controllato) |
| `active` | `boolean` | — | Forza lo stato active/premuto (controllato) |
| `borderRadius` | `HxBorderRadius` | — | Raggio del bordo |
| `valueUseI18N` | `boolean` | `false` | Applica i18n al valore letto da `$model` / `$field`. Il `text` statico viene invece risolto dal suo prefisso `~` |
| `format` | `HxFormats` | — | Convertitore di formato applicato a qualsiasi testo dell'etichetta, incluso `text` statico. Un codice predefinito (`ng` / `nf0`-`nf6` (raggruppamento inglese), `df` / `tf` / `dtf`) o una funzione `(value) => ReactNode`; ogni altro codice, incluse le varianti localizzate di quelli predefiniti, deve essere prima registrato tramite `HxFmt.install(code, func, languageCode?)` |
| `paddingX` | `HxLabelPaddingX` | — | Padding orizzontale (`HxPadding` o `'text-indent'`) |
| `paddingY` | `HxPadding` | — | Padding verticale |
| `indent` | `boolean` | — | Mantiene il contenuto indentato inline su entrambi i lati, come `paddingX="text-indent"` |
| `singleLineEllipsis` *(attr. data)* | — | — | Non è una prop; gli input impostano `data-hx-label-single-line-ellipsis` sulle etichette di solo testo così vengono renderizzate su una riga con puntini di sospensione se vanno in overflow (i figli elemento mantengono il layout flex predefinito) |
| `data-hx-label-input-embed` *(attr. data)* | — | — | Marcatore impostato dall'utente per un'etichetta embedded dentro un prefisso/suffisso di un input; collega altezza, padding e colori di stato al box dell'input circostante (i componenti lo impostano anche internamente per le proprie etichette embedded) |
| `data-hx-label-input-prefix` / `data-hx-label-input-suffix` *(attr. data)* | — | — | Marcatore impostato dall'utente per etichette di testo embedded sul lato iniziale/finale di un input; richiede `data-hx-label-input-embed`, aggiunge il padding orizzontale standard (ridotto a 4px sul lato rivolto all'icona quando accanto a un'etichetta icona) e rimuove il padding sinistro duplicato tra etichette di testo successive sullo stesso lato. Non usare sulle etichette icona |
| `data-hx-label-svg-icon` *(attr. data)* | — | — | Marcatore impostato dall'utente per un'etichetta embedded solo icona; dimensiona l'etichetta come un quadrato e centra l'icona. Richiede `data-hx-label-input-embed` e non deve essere combinato con i marcatori prefix/suffix |
| `$model` | `HxObject<T>` | — | Modello reattivo |
| `$field` | `ModelPath<T> \| HxDataPath` | — | Quando collegato, visualizza il valore del campo del modello invece di `text` |

## Eventi DOM nativi

Tutti gli eventi di `<span>` vengono inoltrati. Utili quando `clickable` o `hoverable` è abilitato: `onClick`, `onMouseEnter`, `onMouseLeave`. Altrimenti Label è tipicamente solo visualizzazione e non ha bisogno di listener di eventi.

## Configurazione globale

Imposta i valori predefiniti per ogni `HxLabel`. I valori predefiniti vengono letti al momento del render, quindi la configurazione si applica globalmente e immediatamente; una prop passata a un'etichetta vince sempre.

```ts
import { configHxLabel } from '@hxbl/components';

configHxLabel({
  valueUseI18N: true,       // default: false
  paddingX: 'md',           // default: none, HxPadding only (the 'text-indent' mode is a component-prop value)
  paddingY: 'xs',           // default: none, HxPadding
});
```

## Stati interattivi

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxFlex, HxLabel} from '@hxbl/components';

const model = ERO.reactive({price: 1234.5});

export default () => (
	<HxFlex direction="dir-y" gapY="xs" alignItems="start">
		<HxLabel $model={model} $field="price" format="nf2"/>
		<HxLabel text="Clickable" clickable/>
		<HxLabel text="Selected" active/>
	</HxFlex>
);
```


#### Demo: basic

```tsx
import {HxLabel} from '@hxbl/components';

export default () => (
	<div style={{display: 'flex', gap: 16, alignItems: 'center'}}>
		<HxLabel text="Username"/>
		<HxLabel text="Clickable" clickable/>
		<HxLabel text="Selected" active/>
	</div>
);
```
