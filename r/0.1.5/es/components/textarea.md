# Textarea

## Uso básico

Entrada de texto multilínea. Renderiza `<textarea>`.

`HxWithCheckTextarea` añade validación (consulta [WithCheck](/components/with-check)).

```tsx
// Fixed rows
<HxTextarea $model={form} $field="desc" rows={8} placeholder="Enter description" />

// Auto-growing height, capped at 10 rows
<HxTextarea $model={form} $field="notes" autoRows={10} />

// With character counter
<HxTextarea $model={form} $field="bio" charLimit={500} />

// Resizable (dir-x is horizontal, dir-y is vertical)
<HxTextarea $model={form} $field="content" resize="dir-y" />

// Deferred update
<HxTextarea $model={form} $field="summary" emitChangeOnBlur />
```

## Props

| Prop | Tipo | Valor predeterminado | Descripción |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | Modelo reactivo |
| `$field` | `ModelPath<T> \| HxDataPath` | — | Ruta del campo del modelo |
| `selectAll` | `boolean` | `true` | Seleccionar todo el texto al enfocar |
| `autoRows` | `boolean \| number` | — | Crecer automáticamente para ajustarse al contenido. `true` crece sin límite; un número limita la altura a ese número de filas y solo tiene efecto cuando es mayor que `rows` (de lo contrario, el crecimiento automático está desactivado). Un `max-height` de CSS sigue aplicándose en el modo `true` |
| `rows` | `number` | `5` | Número inicial de filas visibles. No se limita por instancia; el valor predeterminado global se limita a al menos `1` |
| `resize` | `'none' \| 'dir-x' \| 'dir-y' \| 'both'` | `'none'` | Comportamiento de redimensionamiento del usuario; `dir-x` es horizontal, `dir-y` es vertical |
| `placeholder` | `ReactNode` | — | Superposición de placeholder renderizada dentro de la caja, no el atributo `placeholder` nativo. También se muestra en los estados deshabilitado y de solo lectura mientras el valor está vacío |
| `charLimit` | `number` | — | Muestra un contador `<count> / <limit>` junto al textarea. Solo visualización, la entrada no se trunca. Se oculta cuando está deshabilitado o es de solo lectura |
| `$domBox` | HTML attributes | — | Atributos adicionales en el `<div>` contenedor |
| `emitChangeOnBlur` | `boolean` | `false` | El modelo se escribe silenciosamente en cada cambio; el evento de cambio se dispara al perder el foco o al pulsar Enter |
| `emitChangeDelay` | `number` | `150` | Cuando `emitChangeOnBlur` es `false`, retraso antes de emitir el evento de cambio. Los valores negativos se limitan a 0 |

`name` toma por defecto la ruta del modelo cuando se omite.

## Eventos DOM nativos

**De uso común**: `onFocus`, `onBlur`, `onKeyDown` (p. ej., Ctrl+Enter para enviar).

**Disponibles pero normalmente innecesarios**: `onChange`, `onInput` — los cambios de valor se gestionan mediante el enlace reactivo `$model`/`$field`.

**Disponibles si es necesario**: `onBeforeInput`, `onKeyUp`, `onKeyPress`, `onClick`, `onMouseDown`, `onMouseUp`, `onMouseEnter`, `onMouseLeave`, `onCompositionStart`, `onCompositionEnd`, `onCompositionUpdate` (eventos IME gestionados internamente), `onTouchStart`, `onTouchEnd`, `onPointerDown`, `onPointerUp`.

**Atributos nativos excluidos**: `disabled` (usa `$disabled`), `value`, `placeholder` (usa la prop `placeholder` del componente), `readOnly` (usa `$readonly`), `rows` (usa la prop `rows` del componente), `cols`, `wrap`, `children`, `minLength`, `maxLength`, `required`, `color`.

Todos los demás atributos estándar de `<textarea>` (incluidos `autoFocus`, `spellCheck`) se reenvían.

## Configuración global

```ts
import { configHxTextarea } from '@hxbl/components';
configHxTextarea({ rows: 5, resize: 'none', selectAll: true });
```


## Crecimiento automático

## Con validación

La validación se ejecuta al cambiar. Elimina texto suficiente para quedar por debajo de 10 caracteres.

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxTextarea} from '@hxbl/components';

const model = ERO.reactive({notes: ''});

export default () => (
	<div style={{width: 300}}>
		<HxTextarea $model={model} $field="notes" autoRows={10} charLimit={500} placeholder="Type more…"/>
	</div>
);
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxTextarea} from '@hxbl/components';

const model = ERO.reactive({desc: '', bio: ''});

export default () => (
	<div style={{display: 'flex', flexDirection: 'column', gap: 10, width: 300}}>
		<HxTextarea $model={model} $field="desc" rows={4} placeholder="Enter description"/>
		<HxTextarea $model={model} $field="bio" charLimit={200} autoRows={6}/>
	</div>
);
```


#### Demo: with-check

```tsx
import {ERO} from '@hxbl/data';
import {HxWithCheckTextarea} from '@hxbl/components';

const model = ERO.reactive({bio: 'Hello there'});

export default () => (
	<div style={{width: 280}}>
		<HxWithCheckTextarea
			$model={model}
			$field="bio"
			rows={3} placeholder="Tell us about yourself"
			$check={{handle: (_event, m) => ((m as {bio?: string}).bio?.length ?? 0) >= 10 ? void 0 : 'Write at least 10 characters'}}
		/>
	</div>
);
```
