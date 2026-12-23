# Icons

62 SVG-Icon-Komponenten. Alle rendern mit `15×15` und `viewBox="0 0 15 15"`, `fill="none"` und `fill="currentColor"` auf Pfaden — Die Textfarbe wird vom übergeordneten Element geerbt. Die Ausnahmen sind `SortAsc`, `SortDesc` und `Asterisk`, die auf `viewBox="0 0 24 24"` zeichnen und dabei das `15×15`-Elementkästchen beibehalten.

## Import

```tsx
// Named import
import { Calendar, Check, MagnifyingGlass, Trash } from '@hxbl/components';

// Namespace import (there is no exported `Icons` object)
import * as Icons from '@hxbl/components';
// <Icons.Calendar />  <Icons.Check />
```

## Props

| Prop | Typ | Standard | Beschreibung |
|------|------|---------|-------------|
| `marginT` | `number` | — | Oberer Margin in Pixeln |
| `marginR` | `number` | — | Rechter Margin in Pixeln |
| `marginB` | `number` | — | Unterer Margin in Pixeln |
| `marginL` | `number` | — | Linker Margin in Pixeln |
| `style` | `CSSProperties` | — | Inline-Stile auf das SVG-Element angewendet |
| `data-hx-*` | `string \| bigint \| number \| boolean` | — | Benutzerdefinierte Datenattribute für Design-Token-Styling |

## Verwendung

```tsx
// As a button label icon (inherits button color)
<HxButton text={<><Plus marginR={4} />Add Item</>} />

// Standalone with styling
<Check style={{ color: 'green' }} marginR={8} />

// Inside input prefix (search icon) — prefix/suffix are arrays
<HxInput prefix={[<MagnifyingGlass />]} />
```

## Icon-Katalog

| Name | Kategorie | Name | Kategorie |
|------|----------|------|----------|
| `Archive` | action | `Calendar` | data |
| `Asterisk` | status | | |
| `ArrowBottomLeft` | nav | `ArrowBottomRight` | nav |
| `ArrowDown` | nav | `ArrowLeft` | nav |
| `ArrowRight` | nav | `ArrowTopLeft` | nav |
| `ArrowTopRight` | nav | `ArrowUp` | nav |
| `CaretDown` | nav | `CaretLeft` | nav |
| `CaretRight` | nav | `CaretUp` | nav |
| `Check` | status | `ChevronDown` | nav |
| `ChevronLeft` | nav | `ChevronRight` | nav |
| `ChevronUp` | nav | `Clear` | action |
| `Clock` | data | `Close` | action |
| `DoubleArrowDown` | nav | `DoubleArrowLeft` | nav |
| `DoubleArrowRight` | nav | `DoubleArrowUp` | nav |
| `Collapse` | action | `Cross1` | action |
| `DotsX` | action (horizontal) | `DotsY` | action (vertical) |
| `Download` | action | `Error` | status |
| `Exclamation` | status | `Expand` | action |
| `EyeClosed` | toggle | `EyeNone` | toggle |
| `EyeOpen` | toggle | `FileText` | file |
| `Filter` | action | `Sort` | action |
| `SortAsc` | action | `SortDesc` | action |
| `House` | nav | `Info` | status |
| `LinkBreak` | action | `Link2` | action |
| `MagnifyingGlass` | action | `Margin` | layout |
| `Minus` | math | `Plus` | math |
| `Question` | status | `Success` | status |
| `Trash` | action | `TriangleDown` | nav |
| `TriangleLeft` | nav | `TriangleRight` | nav |
| `TriangleUp` | nav | `Update` | action |
| `Upload` | action | `ZoomIn` | action |
| `ZoomOut` | action | | |

## Native DOM-Events

Alle Standard-`<svg>`-Events werden durchgereicht. Icons sind typischerweise reine Anzeigeelemente; das nützlichste Event ist `onClick`, wenn sie als interaktives Element verwendet werden.
