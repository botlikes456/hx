# Icone

62 componenti icona SVG. Tutti renderizzano a `15×15` con `viewBox="0 0 15 15"`, `fill="none"` e `fill="currentColor"` sui path — ereditando il colore del testo dall'elemento genitore. Fanno eccezione `SortAsc`, `SortDesc` e `Asterisk`, che disegnano su `viewBox="0 0 24 24"` mantenendo il box dell'elemento `15×15`.

## Import

```tsx
// Named import
import { Calendar, Check, MagnifyingGlass, Trash } from '@hxbl/components';

// Namespace import (there is no exported `Icons` object)
import * as Icons from '@hxbl/components';
// <Icons.Calendar />  <Icons.Check />
```

## Props

| Prop | Tipo | Predefinito | Descrizione |
|------|------|---------|-------------|
| `marginT` | `number` | — | Margine superiore in pixel |
| `marginR` | `number` | — | Margine destro in pixel |
| `marginB` | `number` | — | Margine inferiore in pixel |
| `marginL` | `number` | — | Margine sinistro in pixel |
| `style` | `CSSProperties` | — | Stili inline applicati all'elemento SVG |
| `data-hx-*` | `string \| bigint \| number \| boolean` | — | Attributi data personalizzati per lo stile con token di design |

## Uso

```tsx
// As a button label icon (inherits button color)
<HxButton text={<><Plus marginR={4} />Add Item</>} />

// Standalone with styling
<Check style={{ color: 'green' }} marginR={8} />

// Inside input prefix (search icon) — prefix/suffix are arrays
<HxInput prefix={[<MagnifyingGlass />]} />
```

## Catalogo delle icone

| Nome | Categoria | Nome | Categoria |
|------|----------|------|----------|
| `Archive` | azione | `Calendar` | dati |
| `Asterisk` | stato | | |
| `ArrowBottomLeft` | navigazione | `ArrowBottomRight` | navigazione |
| `ArrowDown` | navigazione | `ArrowLeft` | navigazione |
| `ArrowRight` | navigazione | `ArrowTopLeft` | navigazione |
| `ArrowTopRight` | navigazione | `ArrowUp` | navigazione |
| `CaretDown` | navigazione | `CaretLeft` | navigazione |
| `CaretRight` | navigazione | `CaretUp` | navigazione |
| `Check` | stato | `ChevronDown` | navigazione |
| `ChevronLeft` | navigazione | `ChevronRight` | navigazione |
| `ChevronUp` | navigazione | `Clear` | azione |
| `Clock` | dati | `Close` | azione |
| `DoubleArrowDown` | navigazione | `DoubleArrowLeft` | navigazione |
| `DoubleArrowRight` | navigazione | `DoubleArrowUp` | navigazione |
| `Collapse` | azione | `Cross1` | azione |
| `DotsX` | azione (orizzontale) | `DotsY` | azione (verticale) |
| `Download` | azione | `Error` | stato |
| `Exclamation` | stato | `Expand` | azione |
| `EyeClosed` | toggle | `EyeNone` | toggle |
| `EyeOpen` | toggle | `FileText` | file |
| `Filter` | azione | `Sort` | azione |
| `SortAsc` | azione | `SortDesc` | azione |
| `House` | navigazione | `Info` | stato |
| `LinkBreak` | azione | `Link2` | azione |
| `MagnifyingGlass` | azione | `Margin` | layout |
| `Minus` | matematica | `Plus` | matematica |
| `Question` | stato | `Success` | stato |
| `Trash` | azione | `TriangleDown` | navigazione |
| `TriangleLeft` | navigazione | `TriangleRight` | navigazione |
| `TriangleUp` | navigazione | `Update` | azione |
| `Upload` | azione | `ZoomIn` | azione |
| `ZoomOut` | azione | | |

## Eventi DOM nativi

Tutti gli eventi standard di `<svg>` vengono inoltrati. Le icone sono tipicamente solo visualizzazione; l'evento più utile è `onClick` quando sono usate come elemento interattivo.
