# Actions

## Utilizzo base

Menu di azioni a discesa — combina un bottone trigger con un popup che contiene voci di azione.

`tailing` accetta solo elementi `HxButton`, piatti o annidati in array. Un array piatto è un gruppo; gli array annidati sono gruppi separati da un divisore. Qualsiasi altro elemento viene registrato e scartato. `leading` accetta anche un `HxLabel` (renderizzato come etichetta del trigger) o un gruppo di bottoni (un array di `HxButton`, non un fragment), nel qual caso viene aggiunto un bottone icona "More" (puntini) per aprire il popup.

```tsx
<HxActions
  $model={form}
  leading={<HxButton text="Actions" />}
  tailing={[
    <HxButton text="Edit" onClick={edit} />,
    <HxButton text="Duplicate" onClick={dup} />,
    [
      <HxButton text="Delete" color="danger" onClick={del} />
    ]
  ]}
  color="primary"
  variant="outline"
/>
```

I bottoni del popup sono forzati a `variant="ghost"`; `color` viene iniettato solo quando la voce non ne imposta uno. Cliccare una voce chiude automaticamente il popup.

## Props

| Prop | Tipo | Predefinito | Descrizione |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | Modello reattivo facoltativo |
| `$visible` | `VisiblePropValue<T>` | `true` | Stesse tre forme di `$disabled` |
| `$disabled` | `DisabledPropValue<T>` | — | Disabilita il trigger e lo rimuove dall'ordine di tabulazione |
| `$change` | `ChangePropValue<T>` | — | Listener invocato con `(event, model, context)` quando un percorso monitorato cambia |
| `color` | `HxColor` | `'primary'` | Colore del bottone trigger |
| `variant` | `Exclude<HxButtonVariant, 'link'>` | `'solid'` | Variante del bottone trigger |
| `leading` | `HxActionsLeading` | — | Contenuto del trigger (clicca per aprire/chiudere il popup); predefinito un bottone "More" (puntini) quando omesso |
| `tailing` | `HxActionsTailing` | **obbligatorio** | Contenuto del menu a discesa del popup |
| `zIndex` | `number` | `2000` | z-index del popup; `configHxActions({zIndex})` sovrascrive il valore predefinito condiviso del popup |
| `gapToEdge` | `number` | `5` | Spazio minimo tra il popup e il bordo della viewport (px), non il trigger; condivide i valori predefiniti del popup, `configHxActions({gapToEdge})` lo sovrascrive |
| `popupPosition` | `'top' \| 'bottom'` | — | Forza il popup sotto / sopra il trigger invece del rilevamento automatico |
| `popupAlignTo` | `'left' \| 'right'` | — | Forza l'allineamento orizzontale con il trigger; logico, quindi si rispecchia in RTL |

Più le prop del contenitore `HxFlex` (padding / margin / border, `alignItems`, `alignContent`, `justifyContent`, `gapY` e le prop di cella flex / grid; `direction` e `wrap` sono fissi a `dir-x` / no-wrap sul trigger).

## Sotto-componenti

Gli interni `HxActionsLeadingContent` / `HxActionsTailingContent` **non** sono esportati dal barrel del pacchetto. I loro compiti: leading gestisce mostra/nascondi, rilevamento del click esterno ed eventi da tastiera; tailing renderizza il popup e gestisce l'hover tramite `data-hx-hover`.

La navigazione da tastiera va a capo e salta le voci disabilitate. Il popup è almeno largo quanto il trigger (`sameWidthAtMinimum`).

## Navigazione da tastiera

- **Esc** — Chiude il popup
- **Invio / Spazio** — Con il popup aperto, seleziona la voce attualmente in hover
- **Freccia su / giù** — Con il popup chiuso, lo apre; con il popup aperto, sposta l'hover alla voce precedente / successiva

## Eventi DOM nativi

Tutti gli eventi sul bottone trigger e sul contenuto del popup vengono inoltrati. Nella pratica, l'interazione avviene tramite gli eventi propri del contenuto `leading`/`tailing` (`onClick` sulle voci del menu), con la navigazione da tastiera gestita internamente.

## Configurazione globale

```ts
import { configHxActions } from '@hxbl/components';
configHxActions({ color: 'primary', variant: 'solid' });
```

## Azioni raggruppate

`leading` accetta un gruppo di bottoni; viene aggiunto un trigger More (puntini) per aprire il popup.

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxActions, HxButton} from '@hxbl/components';

const model = ERO.reactive({});

export default () => (
	<HxActions
		$model={model}
		leading={[
			<HxButton text="Save"/>,
			<HxButton text="Cancel" variant="outline"/>
		]}
		tailing={[
			<HxButton text="Edit"/>,
			<HxButton text="Duplicate"/>,
			[<HxButton text="Archive"/>],
			[<HxButton text="Delete" color="danger"/>]
		]}
		color="primary"
		variant="outline"
	/>
);
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxActions, HxButton} from '@hxbl/components';

const model = ERO.reactive({});

export default () => (
	<HxActions
		$model={model}
		leading={<HxButton text="Actions"/>}
		tailing={[
			<HxButton text="Edit"/>,
			<HxButton text="Duplicate"/>,
			[<HxButton text="Delete" color="danger"/>]
		]}
		color="primary"
		variant="outline"
	/>
);
```
