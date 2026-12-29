# Checkbox

## Uso básico

Checkbox único vinculado a um campo do modelo. O valor é comparado com um par de valores configurável.

`HxWithCheckCheckbox` adiciona validação (veja [WithCheck](/components/with-check)).

```tsx
// Boolean toggle (checked=true, unchecked=false)
<HxCheckbox $model={form} $field="agreed" text="I agree to the terms" />

// Custom value pair
<HxCheckbox $model={form} $field="status" values={['active', 'inactive']} text="Active" />

// Custom checked test as the 3rd element
<HxCheckbox
  $model={form}
  $field="selectAll"
  values={[true, false, (modelValue) => isPartialSelection(modelValue)]}
  text="Select All"
/>
```

## Props

| Prop | Tipo | Padrão | Descrição |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | Modelo reativo |
| `$field` | `ModelPath<T> \| HxDataPath` | — | Caminho do campo do modelo |
| `values` | `[checkedVal, uncheckedVal, checkFn?]` | `[true, false]` | O 1º valor = marcado, o 2º = desmarcado. O 3º elemento opcional `(modelValue) => boolean` só é chamado quando o valor do modelo não é igual a nenhum dos dois primeiros |
| `text` | `ReactNode` | — | Texto do rótulo exibido ao lado da checkbox |
| `enterToSwitchValue` | `boolean` | `false` | A tecla Enter alterna o valor |
| `spaceToSwitchValue` | `boolean` | `true` | A tecla Espaço alterna o valor |

## Renderização e eventos

O controle renderiza um `<span role="checkbox">` ARIA, não um `<input>` nativo; alternar chama `ERO.setValue` e re-renderiza. Consequentemente, nenhum evento `change` nativo é disparado — reaja via `$model` / `$field` ou `onClick` na raiz.

`$disabled` bloqueia clique e teclado e remove o controle da ordem de tabulação. `$visible` está disponível por meio de `HxEditSingleFieldProps`.

Todos os eventos padrão de `<div>` são encaminhados — comumente usados: `onKeyDown`, `onKeyUp`, `onFocus`, `onBlur`, `onClick`, `onMouseEnter`, `onMouseLeave`.

## Configuração global

```ts
import { configHxCheckbox } from '@hxbl/components';
configHxCheckbox({ spaceToSwitchValue: true });
```

## Par de valor personalizado

## Com validação

A validação é executada na alteração. Desmarque a caixa.

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxCheckbox} from '@hxbl/components';

const model = ERO.reactive({status: 'active'});

export default () => (
	<div style={{display: 'flex', flexDirection: 'column', gap: 8}}>
		<HxCheckbox $model={model} $field="status" values={['active', 'inactive']} text="Active"/>
		<HxCheckbox $model={model} $field="status" values={['inactive', 'active']} text="Inactive"/>
	</div>
);
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxCheckbox} from '@hxbl/components';

const model = ERO.reactive({agreed: true, subscribed: false});

export default () => (
	<div style={{display: 'flex', flexDirection: 'column', gap: 8}}>
		<HxCheckbox $model={model} $field="agreed" text="I agree to the terms"/>
		<HxCheckbox $model={model} $field="subscribed" text="Subscribe to updates"/>
	</div>
);
```


#### Demo: with-check

```tsx
import {ERO} from '@hxbl/data';
import {HxWithCheckCheckbox} from '@hxbl/components';

const model = ERO.reactive({agreed: true});

export default () => (
	<div style={{width: 280}}>
		<HxWithCheckCheckbox
			$model={model}
			$field="agreed"
			text="I agree to the terms"
			$check={{handle: (_event, m) => (m as {agreed?: boolean}).agreed ? void 0 : 'Please accept the terms'}}
		/>
	</div>
);
```
