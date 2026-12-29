# Checkbox

## Uso básico

Casilla de verificación única vinculada a un campo del modelo. El valor se compara con un par de valores configurable.

`HxWithCheckCheckbox` añade validación (consulta [WithCheck](/components/with-check)).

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

| Prop | Tipo | Valor predeterminado | Descripción |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | Modelo reactivo |
| `$field` | `ModelPath<T> \| HxDataPath` | — | Ruta del campo del modelo |
| `values` | `[checkedVal, uncheckedVal, checkFn?]` | `[true, false]` | El 1.er valor = marcado, el 2.º = desmarcado. El 3.er elemento opcional `(modelValue) => boolean` solo se llama cuando el valor del modelo no coincide con ninguno de los dos primeros |
| `text` | `ReactNode` | — | Texto de la etiqueta mostrado junto a la casilla de verificación |
| `enterToSwitchValue` | `boolean` | `false` | La tecla Enter alterna el valor |
| `spaceToSwitchValue` | `boolean` | `true` | La barra espaciadora alterna el valor |

## Renderizado y eventos

El control renderiza un `<span role="checkbox">` ARIA, no un `<input>` nativo; alternar llama a `ERO.setValue` y vuelve a renderizar. En consecuencia, no se dispara ningún evento `change` nativo: reacciona mediante `$model` / `$field` o `onClick` en la raíz.

`$disabled` bloquea el clic y el teclado y elimina el control del orden de tabulación. `$visible` está disponible a través de `HxEditSingleFieldProps`.

Todos los eventos estándar de `<div>` se reenvían; de uso común: `onKeyDown`, `onKeyUp`, `onFocus`, `onBlur`, `onClick`, `onMouseEnter`, `onMouseLeave`.

## Configuración global

```ts
import { configHxCheckbox } from '@hxbl/components';
configHxCheckbox({ spaceToSwitchValue: true });
```


## Par de valores personalizado

## Con validación

La validación se ejecuta al cambiar. Desmarca la casilla.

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
