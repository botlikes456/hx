# Iconen

62 SVG-pictogramcomponenten. Allemaal renderen ze op `15×15` met `viewBox="0 0 15 15"`, `fill="none"` en `fill="currentColor"` op paden — die de tekstkleur van het parentelement erven. De uitzonderingen zijn `SortAsc`, `SortDesc` en `Asterisk`, die tekenen op `viewBox="0 0 24 24"` terwijl ze het elementvak van `15×15` behouden.

## Import

```tsx
// Named import
import { Calendar, Check, MagnifyingGlass, Trash } from '@hxbl/components';

// Namespace import (there is no exported `Icons` object)
import * as Icons from '@hxbl/components';
// <Icons.Calendar />  <Icons.Check />
```

## Props

| Prop | Type | Standaard | Beschrijving |
|------|------|---------|-------------|
| `marginT` | `number` | — | Bovenmarge in pixels |
| `marginR` | `number` | — | Rechtermarge in pixels |
| `marginB` | `number` | — | Ondermarge in pixels |
| `marginL` | `number` | — | Linkermarge in pixels |
| `style` | `CSSProperties` | — | Inline-stijlen toegepast op het SVG-element |
| `data-hx-*` | `string \| bigint \| number \| boolean` | — | Aangepaste data-attributen voor design-token-styling |

## Gebruik

```tsx
// As a button label icon (inherits button color)
<HxButton text={<><Plus marginR={4} />Add Item</>} />

// Standalone with styling
<Check style={{ color: 'green' }} marginR={8} />

// Inside input prefix (search icon) — prefix/suffix are arrays
<HxInput prefix={[<MagnifyingGlass />]} />
```

## Pictogramcatalogus

| Naam | Categorie | Naam | Categorie |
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
| `DotsX` | action (horizontaal) | `DotsY` | action (verticaal) |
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

## Native DOM-events

Alle standaard `<svg>`-events worden doorgegeven. Pictogrammen zijn meestal alleen voor weergave; het nuttigste event is `onClick` wanneer ze als interactief element worden gebruikt.
