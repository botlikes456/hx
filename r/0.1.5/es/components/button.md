# Button

## Uso básico

Renderiza `<button type="button">`. El disparador de acción principal en formularios y diálogos.

```tsx
// Basic click handler
<HxButton text="Submit" onClick={() => submit()} />

// Variants
<HxButton text="Delete" color="danger" variant="outline" onClick={remove} />
<HxButton text="Cancel" variant="ghost" onClick={close} />
<HxButton text="Learn More" variant="link" />

// i18n: static text only resolves with the ~ prefix
<HxButton text="~Common.Save" />

// Model value translated (valueUseI18N only applies when the text comes from $field)
<HxButton $model={form} $field="label" valueUseI18N />

// Reactive disabled
<HxButton text="Save"
          $disabled={{on: 'dirty', handle: (_ev, m) => !m.dirty, default: (m) => !m.dirty}} />

// Model-bound text
<HxButton $model={form} $field="submitLabel" onClick={submit} />
```

## Props

| Prop | Tipo | Valor predeterminado | Descripción |
|------|------|---------|-------------|
| `text` | `ReactNode` | — | Contenido de la etiqueta del botón |
| `color` | `HxColor` | `'primary'` | Esquema de color |
| `variant` | `'solid' \| 'outline' \| 'ghost' \| 'link'` | `'solid'` | Estilo visual |
| `uppercase` | `boolean` | `true` | CSS `text-transform: uppercase`. Cuando el texto proviene de `$field`, se desactiva forzosamente salvo que se establezca `valueUseI18N` |
| `valueUseI18N` | `boolean` | `false` | Aplica la traducción i18n al valor del campo del modelo cuando se establece `$field`. No tiene efecto cuando se usa `text` |
| `$model` | `HxObject<T>` | — | Modelo reactivo para el enlace de valor/deshabilitado |
| `$field` | `ModelPath<T> \| HxDataPath` | — | Cuando se establece, el texto del botón se lee de este campo del modelo y se ignora `text`; `uppercase` se desactiva forzosamente salvo que se establezca `valueUseI18N` |
| `$visible` | `VisiblePropValue<T>` | `true` | Las mismas tres formas que `$disabled` |
| `$disabled` | `DisabledPropValue<T>` | — | Booleano, función evaluada al montar / al volver a renderizar el padre, o monitor `{on, handle}` para estado controlado por el modelo |
| `$change` | `ChangePropValue<T>` | — | Escucha(s) invocadas con `(event, model, context)` cuando cambia una ruta supervisada |

## Eventos DOM nativos

`onClick` es el evento principal de Button. Todos los demás eventos estándar de `<button>` se reenvían, pero rara vez son necesarios:

`onClick` está protegido por el mecanismo de eventos repetidos (AEMT): mientras un
manejador sigue ejecutándose, se ignora un segundo `click` en el mismo botón. Un
manejador síncrono libera la protección al retornar; un manejador que devuelve una
promesa la mantiene hasta que esa promesa se resuelve. Consulta
[Utilities](/components/utilities#repeated-event-guard) para las reglas de la protección.

**De uso común**: `onClick`.

**Disponibles pero normalmente innecesarios** (el componente los gestiona internamente): valor/deshabilitado mediante `$model`/`$disabled`.

**Disponibles si es necesario**: `onFocus`, `onBlur`, `onKeyDown`, `onKeyUp`, `onMouseEnter`, `onMouseLeave`, `onMouseDown`, `onMouseUp`, `onMouseMove`, `onMouseOver`, `onMouseOut`, `onTouchStart`, `onTouchEnd`, `onTouchMove`, `onPointerDown`, `onPointerUp`, `onPointerEnter`, `onPointerLeave`.

**Atributos nativos excluidos**: `disabled` (usa `$disabled`), `type` (fijado a `"button"`), `value`, `color`, `children`, `defaultValue`, `defaultChecked`, `radioGroup`, `prefix`.

Todos los demás atributos estándar de `<button>` (incluidos `autoFocus`, `form`, `name`) se reenvían.

## Configuración global

```ts
import { configHxButton } from '@hxbl/components';
configHxButton({ color: 'primary', variant: 'solid', uppercase: true });
```


## Estado reactivo

## Todos los estilos

Cada combinación de `color` × `variant`. Los botones están en mayúsculas por defecto (prop `uppercase`); `link` ignora el relleno y se comporta como texto en línea.

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxButton, HxFlex} from '@hxbl/components';

const model = ERO.reactive({locked: true});

export default () => (
	<HxFlex direction="dir-x" gapX="sm">
		<HxButton $model={model} text="Save" $disabled={{on: 'locked', handle: (_event, m) => Boolean((m as {locked?: boolean}).locked), default: (m) => Boolean((m as {locked?: boolean}).locked)}}/>
		<HxButton text="Force save" variant="outline"/>
	</HxFlex>
);
```


#### Demo: basic

```tsx
import {HxButton} from '@hxbl/components';

export default () => (
	<div style={{display: 'flex', flexWrap: 'wrap', gap: 8}}>
		<HxButton text="Primary"/>
		<HxButton text="Danger" color="danger" variant="outline"/>
		<HxButton text="Ghost" variant="ghost"/>
		<HxButton text="Link" variant="link"/>
		<HxButton text="Disabled" $disabled/>
	</div>
);
```


#### Demo: styles

```tsx
import {Fragment} from 'react';
import {HxButton, HxLabel} from '@hxbl/components';

const colors = ['primary', 'success', 'danger', 'warn', 'info', 'waive'] as const;
const variants = ['solid', 'outline', 'ghost', 'link'] as const;

export default () => (
	<div style={{display: 'grid', gridTemplateColumns: '80px repeat(4, auto)', gap: 8, alignItems: 'center'}}>
		<span/>
		{variants.map(variant => <HxLabel key={variant} text={variant}/>)}
		{colors.map(color => { return <Fragment key={color}>
			<HxLabel text={color}/>
			{variants.map(variant => (
				<HxButton key={variant} text={color} color={color} variant={variant}/>
			))}
		</Fragment>; })}
	</div>
);
```
