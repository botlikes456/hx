# Visualizzazione

I nodi di visualizzazione renderizzano contenuto di sola lettura: testo, tag di stato, banner callout e testo visualizzato delle opzioni. Supportano il binding condiviso `$model`/`$field`, lo stato reattivo e i gruppi DOM laddove il componente sottostante lo consenta.

## `label`

Costruttore: `label(text?, options?)` o `label(options)`. Il testo può essere omesso quando l'etichetta è collegata al modello tramite `$model`/`$field`.

`label` renderizza `HxLabel`: testo statico, un valore del modello o un nodo di pagina/nodo React annidato.

| Opzione | Tipo | Predefinito | Descrizione |
| --- | --- | --- | --- |
| `text` | contenuto di pagina | — | Testo, nodo di pagina o nodo React; le stringhe che iniziano con `~` sono chiavi i18n. |
| `color` | `HxColor` | — | Token di colore del testo (`primary`, `success`, `warn`, `danger`, `info`, `waive`). |
| `opaque` | `boolean` | — | Renderizza uno sfondo opaco usando `color`. |
| `clickable` | `boolean` | — | Abilita lo stile cliccabile. |
| `hoverable` | `boolean` | — | Abilita lo stile hover. |
| `hovered` | `boolean` | — | Forza lo stato hover indipendentemente dal puntatore. |
| `active` | `boolean` | — | Marca l'etichetta come attiva. |
| `indent` | `boolean` | — | Indenta il contenuto inline su entrambi i lati. |
| `valueUseI18N` | `boolean` | `false` | Esegue la traduzione i18n sul valore collegato tramite `$model`/`$field`. |
| `format` | `HxFormats` | — | Formatta il valore collegato (`df`, `nf0`, `nf2`, ...); sovrascrive la traduzione i18n. |
| `$label`, `$labelTooltip`, `$labelBox` | campi with-label | — | Renderizza l'etichetta tramite `HxWithLabel` quando `$label` o `$labelTooltip` è impostato. |

Le etichette collegate al modello accettano `$model`/`$field`; sono supportati `$disabled`, `$visible` e `$change`. Gli hook di stile per scenari come `data-hx-label-single-line-ellipsis` sono attributi `data-hx-*` opt-in passati tramite `$attrs`. Vedi [Componente Label](/components/label) per i dettagli del componente sottostante.

```ts
label('User name');
label('~Common.Save');
label({$field: 'createdAt', format: 'df', color: 'primary'});
label(createElement('em', null, 'Rich text'));
label('Reminder', {$label: 'Field', $labelTooltip: {content: 'Info', icon: 'info'}});
```

## `badge`

Costruttore: `badge(text?, options?)` o `badge(options)`. Il testo può essere omesso quando è collegato tramite `$model`/`$field`.

Un badge costruito su `HxLabel` per tag di stato, conteggi e annotazioni.

| Opzione | Tipo | Predefinito | Descrizione |
| --- | --- | --- | --- |
| `text` | contenuto di pagina | — | Testo del badge, nodo di pagina o nodo React. Quando `$model` e `$field` sono impostati, il testo del badge proviene invece dal valore del modello. |
| `color` | `HxColor` | `'primary'` | Tema di colore del badge. |
| `variant` | `'solid' \| 'outline' \| 'dashed'` | `'solid'` | Stile visivo. |
| `size` | `'sm' \| 'std'` | `'sm'` | Dimensione del badge. |
| `borderRadius` | `'none' \| 'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl' \| 'round'` | `'round'` | Raggio degli angoli, incluso il raggio a pillola. |
| `paddingX` | `HxLabelPaddingX` | `'md'` | Padding orizzontale, incluso `text-indent` per l'allineamento con gli indent delle etichette. |
| `clickable`, `hoverable`, `hovered`, `active` | `boolean` | — | Flag di stile interattivo. |
| `indent` | `boolean` | — | Indenta il contenuto inline su entrambi i lati. |
| `valueUseI18N` | `boolean` | `false` | Traduce il valore del modello collegato tramite `$model`/`$field`. |
| `format` | `HxFormats` | — | Formatta il valore collegato; sovrascrive la traduzione i18n. |
| `$label`, `$labelTooltip`, `$labelBox` | campi with-label | — | Avvolge tramite `HxWithLabel`. |

I badge supportano `$disabled`, `$visible` e `$change`. Vedi [Componente Badge](/components/badge).

```ts
badge('Active', {color: 'success', variant: 'outline'});
badge({$field: 'status', color: 'info', variant: 'outline'});
badge('1,234', {format: 'nf0', color: 'warn'});
```

## `callout`

Costruttori: `callout({kind, message, ...options})` e le factory predefinite `callout.info`, `callout.success`, `callout.question`, `callout.warn`, `callout.error`.

Un banner con un'icona e un messaggio. La forma base richiede `kind`, che può essere un valore predefinito `HxCalloutKind` (`info`, `success`, `question`, `warn`, `error`) o un nodo di pagina/nodo React per un'icona personalizzata. Le factory predefinite impostano il tipo e richiedono solo `message`.

| Opzione | Tipo | Predefinito | Descrizione |
| --- | --- | --- | --- |
| `kind` | `HxCalloutKind` \| contenuto di pagina | — | Obbligatorio sulla factory base. Tipo predefinito o nodo icona personalizzato. |
| `message` | contenuto di pagina | — | Obbligatorio. Contenuto mostrato accanto all'icona. |
| `justifyContent`, `alignItems`, `alignContent` | valori flex align | — | Allineamento flex del contenitore del callout. |
| `gapX`, `gapY` | `HxGap` | — | Spazi all'interno del callout. |

Accetta anche le prop comuni standard di `HxFlex` (dimensione, padding, margine, bordo, posizionamento nella cella), `$model`, i gruppi DOM e `$tooltip`.

```ts
callout.info({message: 'Saved successfully.'});
callout({
	kind: icon('magnifying-glass'),
	message: label('Results are limited to the last 90 days'),
	border: true,
	borderRadius: 'md'
});
```

Vedi [Componente Callout](/components/callout).

## `optionsLabel`

Costruttore: `optionsLabel({options, $field, ...options})`. `options` e `$field` sono obbligatori; `$model` può essere ereditato.

Renderizza il testo visualizzato dell'opzione selezionata nel modello (o un elenco di opzioni selezionate). Accetta la sorgente di opzioni condivisa descritta in [Opzioni e selettori di form](/page/form-options):

- `options` — un array statico di `{value, label, selectedLabel?, $visible?, $disabled?}` o una funzione sincrona/asincrona `(model, context) => options`.
- `optionsDependsOn` — percorso/i il cui cambiamento ricarica le opzioni dinamiche.
- `onOptionsChange` — `'none'`, `'clear'` o una funzione di mappatura.
- `optionsOnLoadKey`, `noOptionsKey`, `optionNotFoundKey` — contenuto di pagina per gli stati di caricamento, vuoto e non trovato (i valori predefiniti sono le chiavi i18n `~HxCommon.SelectOptionsOnLoad`, `~HxCommon.SelectNoOptions` e `~HxCommon.SelectOptionNotFound`).
- `$label`, `$labelTooltip`, `$labelBox` — wrapper with-label.

```ts
optionsLabel({
	$field: 'status',
	options: [
		{value: 'open', label: 'Open'},
		{value: 'closed', label: 'Closed'}
	],
	$label: 'Status'
});
```

Vedi [Componente OptionsLabel](/components/options-label).

#### Demo: display

```tsx
import {ERO} from '@hxbl/data';
import {badge, callout, flex, label, optionsLabel, page, renderPage} from '@hxbl/page';

const model = ERO.reactive({status: 'open', total: 1234});

export default () => renderPage(
	page.flex.vertical({gapY: 'md', paddingX: 'md', paddingY: 'md', $model: model}, [
		flex.horizontal({gapX: 'sm', wrap: true, alignItems: 'center'}, [
			label('Status:', {color: 'primary', opaque: true, paddingX: 'sm', borderRadius: 'sm'}),
			label({$field: 'status'}),
			badge({$field: 'status', color: 'info', variant: 'outline'}),
			badge({$field: 'total', format: 'nf0', color: 'warn'}),
			optionsLabel({
				$field: 'status',
				options: [
					{value: 'open', label: label('Open')},
					{value: 'closed', label: label('Closed')}
				],
				$label: 'Selected status'
			})
		]),
		callout.info({message: 'Preset callout built with callout.info.', border: true, borderRadius: 'md'}),
		callout.warn({message: label('Custom page content inside a callout banner.'), border: true, borderRadius: 'md'}),
		callout.success({message: 'Saved successfully.', border: true, borderRadius: 'md'})
	])
);
```
