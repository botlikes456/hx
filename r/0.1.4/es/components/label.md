# Label

## Uso básico

Etiqueta de texto con estilos que incluye estados hover/active y enlace opcional al modelo. Renderiza `<span>`.

```tsx
<HxLabel text="Username" />
<HxLabel text="~Common.Price" />

// Model-bound with value format converter
<HxLabel $model={form} $field="price" format="nf2" />

// Interactive states
<HxLabel text="Click me" clickable hoverable onClick={handleClick} />
<HxLabel text="Selected" active />
```

## Props

| Prop | Tipo | Valor predeterminado | Descripción |
|------|------|---------|-------------|
| `text` | `ReactNode` | — | Contenido de la etiqueta. Usa el prefijo `~` para las claves i18n; escribe `\~` para mostrar un `~` inicial literal. Se ignora cuando se especifican tanto `$model` como `$field` |
| `color` | `HxColor` | — | Color del texto |
| `opaque` | `boolean` | — | Mostrar un fondo opaco detrás del texto |
| `clickable` | `boolean` | — | Estilo `cursor: pointer` |
| `hoverable` | `boolean` | — | Activar el efecto visual hover |
| `hovered` | `boolean` | — | Forzar el estado hover (controlado) |
| `active` | `boolean` | — | Forzar el estado activo/presionado (controlado) |
| `borderRadius` | `HxBorderRadius` | — | Radio de borde |
| `valueUseI18N` | `boolean` | `false` | Aplicar i18n al valor leído de `$model` / `$field`. El `text` estático se resuelve a partir de su prefijo `~` en su lugar |
| `format` | `HxFormats` | — | Conversor de formato aplicado a cualquier texto de etiqueta, incluido el `text` estático. Un código predefinido (`ng` / `nf0`-`nf6` (agrupación en inglés), `df` / `tf` / `dtf`) o una función `(value) => ReactNode`; cualquier otro código, incluidas las variantes localizadas de los predefinidos, debe registrarse primero mediante `HxFmt.install(code, func, languageCode?)` |
| `paddingX` | `HxLabelPaddingX` | — | Relleno horizontal (`HxPadding` o `'text-indent'`) |
| `paddingY` | `HxPadding` | — | Relleno vertical |
| `indent` | `boolean` | — | Mantener el contenido con sangría inline en ambos lados, igual que `paddingX="text-indent"` |
| `singleLineEllipsis` *(atributo de datos)* | — | — | No es una prop; las entradas establecen `data-hx-label-single-line-ellipsis` en las etiquetas solo de texto para que se rendericen en una sola línea con puntos suspensivos al desbordarse (los elementos hijos conservan el diseño flex predeterminado) |
| `data-hx-label-input-embed` *(atributo de datos)* | — | — | Marcador establecido por el usuario para una etiqueta incrustada dentro del prefijo/sufijo de una caja de entrada; vincula la altura, el relleno y los colores de estado a la caja de entrada circundante (los componentes también lo establecen internamente para sus propias etiquetas incrustadas) |
| `data-hx-label-input-prefix` / `data-hx-label-input-suffix` *(atributo de datos)* | — | — | Marcador establecido por el usuario para etiquetas de texto incrustadas en el lado inicial/final de una entrada; requiere `data-hx-label-input-embed`, añade el relleno horizontal estándar (reducido a 4px en el lado orientado al icono junto a una etiqueta de icono) y elimina el relleno izquierdo duplicado entre etiquetas de texto consecutivas en el mismo lado. No usar en etiquetas de icono |
| `data-hx-label-svg-icon` *(atributo de datos)* | — | — | Marcador establecido por el usuario para una etiqueta incrustada solo de icono; dimensiona la etiqueta como un cuadrado y centra el icono. Requiere `data-hx-label-input-embed` y no debe combinarse con los marcadores de prefijo/sufijo |
| `$model` | `HxObject<T>` | — | Modelo reactivo |
| `$field` | `ModelPath<T> \| HxDataPath` | — | Cuando está enlazado, muestra el valor del campo del modelo en lugar de `text` |

## Eventos DOM nativos

Todos los eventos de `<span>` se reenvían. Útiles cuando `clickable` o `hoverable` están activados: `onClick`, `onMouseEnter`, `onMouseLeave`. De lo contrario, Label suele ser solo de visualización y no necesita escuchas de eventos.

## Configuración global

Establece los valores predeterminados para todos los `HxLabel`. Los valores predeterminados se leen en tiempo de renderizado, por lo que la configuración se aplica globalmente e inmediatamente; una prop pasada a una etiqueta siempre prevalece.

```ts
import { configHxLabel } from '@hxbl/components';

configHxLabel({
  valueUseI18N: true,       // default: false
  paddingX: 'md',           // default: none, HxPadding only (the 'text-indent' mode is a component-prop value)
  paddingY: 'xs',           // default: none, HxPadding
});
```


## Estados interactivos

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxFlex, HxLabel} from '@hxbl/components';

const model = ERO.reactive({price: 1234.5});

export default () => (
	<HxFlex direction="dir-y" gapY="xs" alignItems="start">
		<HxLabel $model={model} $field="price" format="nf2"/>
		<HxLabel text="Clickable" clickable/>
		<HxLabel text="Selected" active/>
	</HxFlex>
);
```


#### Demo: basic

```tsx
import {HxLabel} from '@hxbl/components';

export default () => (
	<div style={{display: 'flex', gap: 16, alignItems: 'center'}}>
		<HxLabel text="Username"/>
		<HxLabel text="Clickable" clickable/>
		<HxLabel text="Selected" active/>
	</div>
);
```
