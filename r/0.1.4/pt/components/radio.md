# Radio

## Uso básico

Radio button único vinculado a um campo do modelo.

`HxWithCheckRadio` adiciona validação (veja [WithCheck](/components/with-check)).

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

| Prop | Tipo | Padrão | Descrição |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | Modelo reativo |
| `$field` | `ModelPath<T> \| HxDataPath` | — | Caminho do campo do modelo |
| `values` | `[checkedVal, uncheckedVal, checkFn?]` | `[true, false]` | O 1º valor = marcado, o 2º = desmarcado. O 3º elemento opcional `(modelValue) => boolean` só é chamado quando o valor do modelo não é igual a nenhum dos dois primeiros |
| `allowUnchecked` | `boolean` | `false` | Permite desmarcar um radio já marcado; aplica-se a clique e teclado |
| `text` | `ReactNode` | — | Texto do rótulo ao lado do radio button |
| `enterToSwitchValue` | `boolean` | `false` | A tecla Enter alterna |
| `spaceToSwitchValue` | `boolean` | `true` | A tecla Espaço alterna |
| `$visible` | `VisiblePropValue<T>` | `true` | As mesmas três formas de `$disabled`, via `HxEditSingleFieldProps` |
| `$disabled` | `DisabledPropValue<T>` | — | Bloqueia clique e teclado e remove o controle da ordem de tabulação |
| `$change` | `ChangePropValue<T>` | — | Ouvinte(s) invocado(s) com `(event, model, context)` quando um caminho monitorado muda |

## Renderização e eventos

O controle renderiza um `<span role="radio">` ARIA, não um `<input>` nativo. Alternar apenas chama `ERO.setValue` e re-renderiza, então nenhum evento `change` nativo é disparado — reaja via `$model` / `$field` ou `onClick` na raiz.

## Configuração global

```ts
import { configHxRadio } from '@hxbl/components';
configHxRadio({ spaceToSwitchValue: true, allowUnchecked: false });
```

## Permitir desmarcar

## Com validação

A validação é executada na alteração. Clique novamente no radio marcado para desmarcá-lo.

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
