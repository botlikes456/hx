# Radio

## Utilizzo base

Radio singolo collegato a un campo del modello.

`HxWithCheckRadio` aggiunge la validazione (vedi [WithCheck](/components/with-check)).

```tsx
<HxRadio $model={form} $field="gender" values={['male', 'female']} text="Male" />

// Allow deselect by clicking the already-checked radio
<HxRadio
  $model={form} $field="option"
  values={['A', undefined]}
  allowUnchecked
  text="Option A"
/>
```

## Props

| Prop | Tipo | Predefinito | Descrizione |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | Modello reattivo |
| `$field` | `ModelPath<T> \| HxDataPath` | — | Percorso del campo del modello |
| `values` | `[checkedVal, uncheckedVal, checkFn?]` | `[true, false]` | Il 1° valore = selezionato, il 2° = non selezionato. Il 3° elemento facoltativo `(modelValue) => boolean` viene chiamato solo quando il valore del modello non è uguale a nessuno dei primi due |
| `allowUnchecked` | `boolean` | `false` | Consente di deselezionare un radio già selezionato; si applica a click e tastiera |
| `text` | `ReactNode` | — | Testo dell'etichetta accanto al radio |
| `enterToSwitchValue` | `boolean` | `false` | Invio attiva/disattiva |
| `spaceToSwitchValue` | `boolean` | `true` | Spazio attiva/disattiva |
| `$visible` | `VisiblePropValue<T>` | `true` | Stesse tre forme di `$disabled`, tramite `HxEditSingleFieldProps` |
| `$disabled` | `DisabledPropValue<T>` | — | Blocca click e tastiera e rimuove il controllo dall'ordine di tabulazione |
| `$change` | `ChangePropValue<T>` | — | Listener invocato con `(event, model, context)` quando un percorso monitorato cambia |

## Rendering ed eventi

Il controllo renderizza uno `<span role="radio">` ARIA, non un `<input>` nativo. Il toggle chiama solo `ERO.setValue` e ri-renderizza, quindi non viene emesso alcun evento `change` nativo — reagisci tramite `$model` / `$field` o `onClick` sulla radice.

## Configurazione globale

```ts
import { configHxRadio } from '@hxbl/components';
configHxRadio({ spaceToSwitchValue: true, allowUnchecked: false });
```

## Consenti deselezione

## Con validazione

La validazione viene eseguita al cambiamento. Clicca di nuovo il radio selezionato per deselezionarlo.

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxRadio} from '@hxbl/components';

const model = ERO.reactive({option: 'A'});

export default () => (
	<div style={{display: 'flex', gap: 16}}>
		<HxRadio $model={model} $field="option" values={['A', void 0]} allowUnchecked text="Option A"/>
		<HxRadio $model={model} $field="option" values={['B', void 0]} allowUnchecked text="Option B"/>
	</div>
);
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxRadio} from '@hxbl/components';

const model = ERO.reactive({gender: 'male'});

export default () => (
	<div style={{display: 'flex', gap: 16}}>
		<HxRadio $model={model} $field="gender" values={['male', void 0]} text="Male"/>
		<HxRadio $model={model} $field="gender" values={['female', void 0]} text="Female"/>
	</div>
);
```


#### Demo: with-check

```tsx
import {ERO} from '@hxbl/data';
import {HxWithCheckRadio} from '@hxbl/components';

const model = ERO.reactive({option: 'A'});

export default () => (
	<div style={{width: 280}}>
		<HxWithCheckRadio
			$model={model}
			$field="option"
			values={['A', void 0]} allowUnchecked text="Choose A"
			$check={{handle: (_event, m) => (m as {option?: string}).option ? void 0 : 'An option is required'}}
		/>
	</div>
);
```
