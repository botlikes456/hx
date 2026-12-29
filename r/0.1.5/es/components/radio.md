# Radio

## Uso básico

Botón de opción único vinculado a un campo del modelo.

`HxWithCheckRadio` añade validación (consulta [WithCheck](/components/with-check)).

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

| Prop | Tipo | Valor predeterminado | Descripción |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | Modelo reactivo |
| `$field` | `ModelPath<T> \| HxDataPath` | — | Ruta del campo del modelo |
| `values` | `[checkedVal, uncheckedVal, checkFn?]` | `[true, false]` | El 1.er valor = marcado, el 2.º = desmarcado. El 3.er elemento opcional `(modelValue) => boolean` solo se llama cuando el valor del modelo no coincide con ninguno de los dos primeros |
| `allowUnchecked` | `boolean` | `false` | Permite desmarcar un botón de opción ya marcado; se aplica al clic y al teclado |
| `text` | `ReactNode` | — | Texto de la etiqueta junto al botón de opción |
| `enterToSwitchValue` | `boolean` | `false` | La tecla Enter alterna |
| `spaceToSwitchValue` | `boolean` | `true` | La barra espaciadora alterna |
| `$visible` | `VisiblePropValue<T>` | `true` | Las mismas tres formas que `$disabled`, mediante `HxEditSingleFieldProps` |
| `$disabled` | `DisabledPropValue<T>` | — | Bloquea el clic y el teclado y elimina el control del orden de tabulación |
| `$change` | `ChangePropValue<T>` | — | Escucha(s) invocadas con `(event, model, context)` cuando cambia una ruta supervisada |

## Renderizado y eventos

El control renderiza un `<span role="radio">` ARIA, no un `<input>` nativo. Alternar solo llama a `ERO.setValue` y vuelve a renderizar, por lo que no se dispara ningún evento `change` nativo: reacciona mediante `$model` / `$field` o `onClick` en la raíz.

## Configuración global

```ts
import { configHxRadio } from '@hxbl/components';
configHxRadio({ spaceToSwitchValue: true, allowUnchecked: false });
```


## Permitir desmarcar

## Con validación

La validación se ejecuta al cambiar. Haz clic de nuevo en el botón de opción marcado para desmarcarlo.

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
