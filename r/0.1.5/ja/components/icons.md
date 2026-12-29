# アイコン

62 個の SVG アイコンコンポーネント。すべて `15×15` で、`viewBox="0 0 15 15"`、`fill="none"`、パスに `fill="currentColor"` を指定してレンダリングされ、親要素からテキスト色を継承します。例外は `SortAsc`、`SortDesc`、`Asterisk` で、これらは `15×15` の要素ボックスを維持しつつ `viewBox="0 0 24 24"` で描画します。

## インポート

```tsx
// Named import
import { Calendar, Check, MagnifyingGlass, Trash } from '@hxbl/components';

// Namespace import (there is no exported `Icons` object)
import * as Icons from '@hxbl/components';
// <Icons.Calendar />  <Icons.Check />
```

## Props

| Prop | 型 | デフォルト | 説明 |
|------|------|---------|-------------|
| `marginT` | `number` | — | 上方向の margin（ピクセル） |
| `marginR` | `number` | — | 右方向の margin（ピクセル） |
| `marginB` | `number` | — | 下方向の margin（ピクセル） |
| `marginL` | `number` | — | 左方向の margin（ピクセル） |
| `style` | `CSSProperties` | — | SVG 要素に適用されるインラインスタイル |
| `data-hx-*` | `string \| bigint \| number \| boolean` | — | デザイントークンによるスタイリング用のカスタム data 属性 |

## 使い方

```tsx
// As a button label icon (inherits button color)
<HxButton text={<><Plus marginR={4} />Add Item</>} />

// Standalone with styling
<Check style={{ color: 'green' }} marginR={8} />

// Inside input prefix (search icon) — prefix/suffix are arrays
<HxInput prefix={[<MagnifyingGlass />]} />
```

## アイコンカタログ

| 名前 | カテゴリ | 名前 | カテゴリ |
|------|----------|------|----------|
| `Archive` | アクション | `Calendar` | データ |
| `Asterisk` | ステータス | | |
| `ArrowBottomLeft` | ナビ | `ArrowBottomRight` | ナビ |
| `ArrowDown` | ナビ | `ArrowLeft` | ナビ |
| `ArrowRight` | ナビ | `ArrowTopLeft` | ナビ |
| `ArrowTopRight` | ナビ | `ArrowUp` | ナビ |
| `CaretDown` | ナビ | `CaretLeft` | ナビ |
| `CaretRight` | ナビ | `CaretUp` | ナビ |
| `Check` | ステータス | `ChevronDown` | ナビ |
| `ChevronLeft` | ナビ | `ChevronRight` | ナビ |
| `ChevronUp` | ナビ | `Clear` | アクション |
| `Clock` | データ | `Close` | アクション |
| `DoubleArrowDown` | ナビ | `DoubleArrowLeft` | ナビ |
| `DoubleArrowRight` | ナビ | `DoubleArrowUp` | ナビ |
| `Collapse` | アクション | `Cross1` | アクション |
| `DotsX` | アクション（水平） | `DotsY` | アクション（垂直） |
| `Download` | アクション | `Error` | ステータス |
| `Exclamation` | ステータス | `Expand` | アクション |
| `EyeClosed` | トグル | `EyeNone` | トグル |
| `EyeOpen` | トグル | `FileText` | ファイル |
| `Filter` | アクション | `Sort` | アクション |
| `SortAsc` | アクション | `SortDesc` | アクション |
| `House` | ナビ | `Info` | ステータス |
| `LinkBreak` | アクション | `Link2` | アクション |
| `MagnifyingGlass` | アクション | `Margin` | レイアウト |
| `Minus` | 演算 | `Plus` | 演算 |
| `Question` | ステータス | `Success` | ステータス |
| `Trash` | アクション | `TriangleDown` | ナビ |
| `TriangleLeft` | ナビ | `TriangleRight` | ナビ |
| `TriangleUp` | ナビ | `Update` | アクション |
| `Upload` | アクション | `ZoomIn` | アクション |
| `ZoomOut` | アクション | | |

## ネイティブ DOM イベント

すべての標準 `<svg>` イベントが転送されます。アイコンは通常表示専用で、インタラクティブ要素として使う場合に最も有用なイベントは `onClick` です。
