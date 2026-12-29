# Ícones

62 componentes de ícones SVG. Todos renderizam em `15×15` com `viewBox="0 0 15 15"`, `fill="none"` e `fill="currentColor"` nos paths — herdando a cor do texto do elemento pai. As exceções são `SortAsc`, `SortDesc` e `Asterisk`, que desenham em `viewBox="0 0 24 24"` mantendo a caixa de elemento `15×15`.

## Importação

```tsx
// Named import
import { Calendar, Check, MagnifyingGlass, Trash } from '@hxbl/components';

// Namespace import (there is no exported `Icons` object)
import * as Icons from '@hxbl/components';
// <Icons.Calendar />  <Icons.Check />
```

## Props

| Prop | Tipo | Padrão | Descrição |
|------|------|---------|-------------|
| `marginT` | `number` | — | Margem superior em pixels |
| `marginR` | `number` | — | Margem direita em pixels |
| `marginB` | `number` | — | Margem inferior em pixels |
| `marginL` | `number` | — | Margem esquerda em pixels |
| `style` | `CSSProperties` | — | Estilos inline aplicados ao elemento SVG |
| `data-hx-*` | `string \| bigint \| number \| boolean` | — | Atributos de dados personalizados para estilização com tokens de design |

## Uso

```tsx
// As a button label icon (inherits button color)
<HxButton text={<><Plus marginR={4} />Add Item</>} />

// Standalone with styling
<Check style={{ color: 'green' }} marginR={8} />

// Inside input prefix (search icon) — prefix/suffix are arrays
<HxInput prefix={[<MagnifyingGlass />]} />
```

## Catálogo de ícones

| Nome | Categoria | Nome | Categoria |
|------|----------|------|----------|
| `Archive` | ação | `Calendar` | dados |
| `Asterisk` | status | | |
| `ArrowBottomLeft` | navegação | `ArrowBottomRight` | navegação |
| `ArrowDown` | navegação | `ArrowLeft` | navegação |
| `ArrowRight` | navegação | `ArrowTopLeft` | navegação |
| `ArrowTopRight` | navegação | `ArrowUp` | navegação |
| `CaretDown` | navegação | `CaretLeft` | navegação |
| `CaretRight` | navegação | `CaretUp` | navegação |
| `Check` | status | `ChevronDown` | navegação |
| `ChevronLeft` | navegação | `ChevronRight` | navegação |
| `ChevronUp` | navegação | `Clear` | ação |
| `Clock` | dados | `Close` | ação |
| `DoubleArrowDown` | navegação | `DoubleArrowLeft` | navegação |
| `DoubleArrowRight` | navegação | `DoubleArrowUp` | navegação |
| `Collapse` | ação | `Cross1` | ação |
| `DotsX` | ação (horizontal) | `DotsY` | ação (vertical) |
| `Download` | ação | `Error` | status |
| `Exclamation` | status | `Expand` | ação |
| `EyeClosed` | alternância | `EyeNone` | alternância |
| `EyeOpen` | alternância | `FileText` | arquivo |
| `Filter` | ação | `Sort` | ação |
| `SortAsc` | ação | `SortDesc` | ação |
| `House` | navegação | `Info` | status |
| `LinkBreak` | ação | `Link2` | ação |
| `MagnifyingGlass` | ação | `Margin` | layout |
| `Minus` | matemática | `Plus` | matemática |
| `Question` | status | `Success` | status |
| `Trash` | ação | `TriangleDown` | navegação |
| `TriangleLeft` | navegação | `TriangleRight` | navegação |
| `TriangleUp` | navegação | `Update` | ação |
| `Upload` | ação | `ZoomIn` | ação |
| `ZoomOut` | ação | | |

## Eventos DOM nativos

Todos os eventos padrão de `<svg>` são encaminhados. Ícones costumam ser apenas de exibição; o evento mais útil é `onClick` quando usado como elemento interativo.
