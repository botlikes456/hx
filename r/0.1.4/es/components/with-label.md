# WithLabel

## Uso básico

Etiqueta HOC que coloca una fila de etiqueta sobre cualquier componente reactivo. La etiqueta se renderiza mediante `HxLabel`, por lo que las cadenas que empiezan por `~` se traducen como claves i18n. Un tooltip opcional se adjunta a un icono junto a la etiqueta.

---

## HxWithLabel (HOC)

Envuelve cualquier componente reactivo con una fila de etiqueta: la primera fila contiene `$label` y el icono del tooltip, la segunda contiene el componente envuelto. El contenedor es un contenedor flex vertical; el componente envuelto ocupa todo el ancho. El HOC resuelve `$visible`, `$disabled` y `$readonly` y pasa los booleanos resueltos al componente envuelto, y consume él mismo las props de maquetación (`fGrow`, `fAlignSelf`, `gRow`, `gRows`, `gCol`, `gCols`, `gJustifySelf`, `gAlignSelf`), escribiéndolas en el `<div data-hx-with-label-box="">` contenedor.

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

| Prop | Tipo | Valor predeterminado | Descripción |
|------|------|---------|-------------|
| `$label` | `ReactNode` | — | Contenido de la etiqueta renderizado mediante `HxLabel`. Usa el prefijo `~` para las claves i18n |
| `$labelTooltip` | `HxWithLabelTooltipProps` | — | Tooltip mostrado en el icono de la etiqueta; omítelo para ocultar el icono |
| `$domLabelBox` | HTML attributes | — | Atributos adicionales en el `<div>` contenedor |

### `$labelTooltip`

Extiende las opciones compartidas del tooltip (`content`, `position`, `zIndex`, `showDelay`, `hideDelay`) con un campo `icon`. El tooltip se adjunta solo al icono.

| `icon` | Icono renderizado | Color |
|--------|---------------|-------|
| `'required'` (predeterminado) | `Asterisk` | `danger` |
| `'info'` | `Info` | `info` |
| `'question'` | `Question` | `primary` |
| cualquier `ReactNode` | renderizado tal cual | — |

`info` y `question` reciben un margen extra al inicio en línea para que su silueta circular no quede demasiado cerca del texto de la etiqueta.

### Atributos de datos

| Atributo | Uso |
|-----------|-------|
| `data-hx-with-label-box` | `<div>` contenedor; recibe las props de maquetación y las props HTML del contenedor |
| `data-hx-with-label-row` | `<div>` de la primera fila que contiene la etiqueta y el icono |
| `data-hx-with-label-text` | El span `HxLabel` de la etiqueta |
| `data-hx-with-label-icon` | El span `HxLabel` del icono |
| `data-hx-with-label-icon-kind` | Tipo de icono predefinido: `required` / `info` / `question`; ausente para un icono personalizado |

---

## Crear un componente etiquetado

```tsx
import { HxWithLabel } from '@hxbl/components';

const LabeledSelect = HxWithLabel(HxSelect);
const LabeledTextarea = HxWithLabel(HxTextarea);
```

Mantén un componente envuelto por módulo (o por `const`) en lugar de llamar a `HxWithLabel` dentro de una función de renderizado, para que React mantenga estable la identidad del componente.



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
