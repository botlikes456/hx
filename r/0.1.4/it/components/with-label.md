# WithLabel

## Utilizzo base

HOC di etichetta che posiziona una riga di etichetta sopra qualsiasi componente reattivo. L'etichetta viene renderizzata tramite `HxLabel`, quindi le stringhe che iniziano con `~` sono tradotte come chiavi i18n. Un tooltip facoltativo si attacca a un'icona accanto all'etichetta.

---

## HxWithLabel (HOC)

Avvolge qualsiasi componente reattivo con una riga di etichetta: la prima riga contiene `$label` e l'icona del tooltip, la seconda riga contiene il componente avvolto. Il wrapper è un contenitore flex verticale; il componente avvolto occupa l'intera larghezza. L'HOC risolve `$visible`, `$disabled` e `$readonly` e passa i booleani risolti al componente avvolto, e consuma esso stesso le prop di layout (`fGrow`, `fAlignSelf`, `gRow`, `gRows`, `gCol`, `gCols`, `gJustifySelf`, `gAlignSelf`), scrivendole sul wrapper `<div data-hx-with-label-box="">`.

```tsx
import { HxWithLabel, HxInput } from '@hxbl/components';

const LabeledInput = HxWithLabel(HxInput);

<LabeledInput
  $model={form}
  $field="email"
  $label="Email"
  $labelTooltip={{ content: 'This field is required' }}
  placeholder="you@example.com"
/>
```

### Props

| Prop | Tipo | Predefinito | Descrizione |
|------|------|---------|-------------|
| `$label` | `ReactNode` | — | Contenuto dell'etichetta renderizzato tramite `HxLabel`. Prefisso `~` per le chiavi i18n |
| `$labelTooltip` | `HxWithLabelTooltipProps` | — | Tooltip mostrato sull'icona dell'etichetta; ometti per nascondere l'icona |
| `$domLabelBox` | attributi HTML | — | Attributi extra sul wrapper `<div>` |

### `$labelTooltip`

Estende le opzioni condivise del tooltip (`content`, `position`, `zIndex`, `showDelay`, `hideDelay`) con un campo `icon`. Il tooltip è attaccato solo all'icona.

| `icon` | Icona renderizzata | Colore |
|--------|---------------|-------|
| `'required'` (predefinito) | `Asterisk` | `danger` |
| `'info'` | `Info` | `info` |
| `'question'` | `Question` | `primary` |
| qualsiasi `ReactNode` | renderizzato così com'è | — |

`info` e `question` ricevono un margine inline-start extra, così la loro sagoma circolare non sta troppo vicina al testo dell'etichetta.

### Attributi data

| Attributo | Uso |
|-----------|-------|
| `data-hx-with-label-box` | Wrapper `<div>`; riceve le prop di layout e le prop HTML del wrapper |
| `data-hx-with-label-row` | `<div>` della prima riga che contiene l'etichetta e l'icona |
| `data-hx-with-label-text` | Lo span `HxLabel` dell'etichetta |
| `data-hx-with-label-icon` | Lo span `HxLabel` dell'icona |
| `data-hx-with-label-icon-kind` | Tipo predefinito dell'icona: `required` / `info` / `question`; assente per un'icona personalizzata |

---

## Creazione di un componente con etichetta

```tsx
import { HxWithLabel } from '@hxbl/components';

const LabeledSelect = HxWithLabel(HxSelect);
const LabeledTextarea = HxWithLabel(HxTextarea);
```

Mantieni un componente avvolto per modulo (o per `const`) invece di chiamare `HxWithLabel` dentro una funzione di render, così React mantiene stabile l'identità del componente.


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxInput, HxWithLabel} from '@hxbl/components';

const LabeledInput = HxWithLabel(HxInput);
const model = ERO.reactive({email: '', nickname: ''});

export default () => (
	<div style={{display: 'flex', flexDirection: 'column', gap: 16, width: 280}}>
		<LabeledInput
			$model={model}
			$field="email"
			$label="Email"
			$labelTooltip={{content: 'This field is required'}}
			placeholder="you@example.com"
		/>
		<LabeledInput
			$model={model}
			$field="nickname"
			$label="Nickname"
			$labelTooltip={{content: 'Shown to other users', icon: 'info'}}
			placeholder="Your nickname"
		/>
	</div>
);
```
