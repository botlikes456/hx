# Badge

## Utilizzo base

Piccolo tag/pill per l'indicazione di stato. Renderizza `<span>`.

```tsx
<HxBadge text="New" color="success" />
<HxBadge text="Draft" color="warn" variant="outline" size="std" />
<HxBadge text="Archived" color="waive" variant="dashed" />
<HxBadge text="~Status.Active" />

// Model-bound — text reflects field value
<HxBadge $model={form} $field="status" color="primary" />
```

## Props

| Prop | Tipo | Predefinito | Descrizione |
|------|------|---------|-------------|
| `text` | `ReactNode` | — | Contenuto del badge |
| `color` | `HxColor` | `'primary'` | Colore di testo e sfondo |
| `variant` | `'solid' \| 'outline' \| 'dashed'` | `'solid'` | Stile visivo |
| `size` | `'sm' \| 'std'` | `'sm'` | Variante di dimensione |
| `borderRadius` | `HxBadgeBorderRadius` | `'round'` | Raggio degli angoli. `'round'` = pill completamente arrotondata |
| `paddingX` | `HxLabelPaddingX` | `'md'` | Padding orizzontale |
| `valueUseI18N` | `boolean` | `false` | Applica i18n al valore letto da `$model` / `$field` |
| `$model` | `HxObject<T>` | — | Modello reattivo |
| `$field` | `ModelPath<T> \| HxDataPath` | — | Percorso del campo del modello per il testo reattivo |

Più tutte le prop di `HxLabel` tranne `opaque`, `borderRadius`. `variant="solid"` (il predefinito) renderizza opaca l'etichetta sottostante, così il colore riempie il badge; `outline` e `dashed` no.

## Eventi DOM nativi

Tutti gli eventi standard di `<span>` vengono inoltrati: `onClick`, `onMouseDown`, `onMouseUp`, `onMouseEnter`, `onMouseLeave`, `onMouseMove`, `onFocus`, `onBlur`. Nella pratica, Badge è di solito un elemento solo di visualizzazione.

## Configurazione globale

Imposta i valori predefiniti per ogni `HxBadge`. I valori predefiniti vengono letti al momento del render, quindi la configurazione si applica globalmente e immediatamente; una prop passata a un badge vince sempre.

```ts
import { configHxBadge } from '@hxbl/components';

configHxBadge({
  color: 'primary',       // default: primary
  variant: 'solid',       // default: solid
  size: 'sm',             // default: sm
  borderRadius: 'round',  // default: round
  paddingX: 'md',         // default: md
});
```

## Varianti di stato

#### Demo: advanced

```tsx
import {HxBadge, HxFlex} from '@hxbl/components';

export default () => (
	<HxFlex direction="dir-y" gapY="xs" alignItems="start">
		<HxBadge text="Active" color="success"/>
		<HxBadge text="Pending" color="warn" variant="outline"/>
		<HxBadge text="Archived" color="waive" variant="dashed"/>
		<HxBadge text="Failed" color="danger"/>
	</HxFlex>
);
```


#### Demo: basic

```tsx
import {HxBadge} from '@hxbl/components';

export default () => (
	<div style={{display: 'flex', flexWrap: 'wrap', gap: 8}}>
		<HxBadge text="New" color="success"/>
		<HxBadge text="Draft" color="warn" variant="outline"/>
		<HxBadge text="Archived" color="waive" variant="dashed"/>
		<HxBadge text="Primary" color="primary"/>
		<HxBadge text="Danger" color="danger"/>
	</div>
);
```
