# Iconos

62 componentes de icono SVG. Todos se renderizan a `15×15` con `viewBox="0 0 15 15"`, `fill="none"` y `fill="currentColor"` en los trazados — heredando el color del texto del elemento padre. Las excepciones son `SortAsc`, `SortDesc` y `Asterisk`, que se dibujan en `viewBox="0 0 24 24"` manteniendo la caja de elemento `15×15`.

## Importación

```tsx
// Named import
import { Calendar, Check, MagnifyingGlass, Trash } from '@hxbl/components';

// Namespace import (there is no exported `Icons` object)
import * as Icons from '@hxbl/components';
// <Icons.Calendar />  <Icons.Check />
```

## Props

| Prop | Tipo | Valor predeterminado | Descripción |
|------|------|---------|-------------|
| `marginT` | `number` | — | Margen superior en píxeles |
| `marginR` | `number` | — | Margen derecho en píxeles |
| `marginB` | `number` | — | Margen inferior en píxeles |
| `marginL` | `number` | — | Margen izquierdo en píxeles |
| `style` | `CSSProperties` | — | Estilos en línea aplicados al elemento SVG |
| `data-hx-*` | `string \| bigint \| number \| boolean` | — | Atributos de datos personalizados para la estilización con tokens de diseño |

## Uso

```tsx
// As a button label icon (inherits button color)
<HxButton text={<><Plus marginR={4} />Add Item</>} />

// Standalone with styling
<Check style={{ color: 'green' }} marginR={8} />

// Inside input prefix (search icon) — prefix/suffix are arrays
<HxInput prefix={[<MagnifyingGlass />]} />
```

## Catálogo de iconos

| Nombre | Categoría | Nombre | Categoría |
|------|----------|------|----------|
| `Archive` | acción | `Calendar` | datos |
| `Asterisk` | estado | | |
| `ArrowBottomLeft` | navegación | `ArrowBottomRight` | navegación |
| `ArrowDown` | navegación | `ArrowLeft` | navegación |
| `ArrowRight` | navegación | `ArrowTopLeft` | navegación |
| `ArrowTopRight` | navegación | `ArrowUp` | navegación |
| `CaretDown` | navegación | `CaretLeft` | navegación |
| `CaretRight` | navegación | `CaretUp` | navegación |
| `Check` | estado | `ChevronDown` | navegación |
| `ChevronLeft` | navegación | `ChevronRight` | navegación |
| `ChevronUp` | navegación | `Clear` | acción |
| `Clock` | datos | `Close` | acción |
| `DoubleArrowDown` | navegación | `DoubleArrowLeft` | navegación |
| `DoubleArrowRight` | navegación | `DoubleArrowUp` | navegación |
| `Collapse` | acción | `Cross1` | acción |
| `DotsX` | acción (horizontal) | `DotsY` | acción (vertical) |
| `Download` | acción | `Error` | estado |
| `Exclamation` | estado | `Expand` | acción |
| `EyeClosed` | alternancia | `EyeNone` | alternancia |
| `EyeOpen` | alternancia | `FileText` | archivo |
| `Filter` | acción | `Sort` | acción |
| `SortAsc` | acción | `SortDesc` | acción |
| `House` | navegación | `Info` | estado |
| `LinkBreak` | acción | `Link2` | acción |
| `MagnifyingGlass` | acción | `Margin` | maquetación |
| `Minus` | matemáticas | `Plus` | matemáticas |
| `Question` | estado | `Success` | estado |
| `Trash` | acción | `TriangleDown` | navegación |
| `TriangleLeft` | navegación | `TriangleRight` | navegación |
| `TriangleUp` | navegación | `Update` | acción |
| `Upload` | acción | `ZoomIn` | acción |
| `ZoomOut` | acción | | |

## Eventos DOM nativos

Todos los eventos estándar de `<svg>` se reenvían. Los iconos suelen ser solo de visualización; el evento más útil es `onClick` cuando se usan como elemento interactivo.

