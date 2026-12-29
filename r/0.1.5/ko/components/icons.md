# 아이콘

62개의 SVG 아이콘 컴포넌트입니다. 모두 `15×15`로 렌더링되며 `viewBox="0 0 15 15"`, `fill="none"`, 경로에 `fill="currentColor"`를 사용하여 부모 요소의 텍스트 색상을 상속합니다. 예외는 `SortAsc`, `SortDesc`, `Asterisk`로, `15×15` 요소 상자를 유지하면서 `viewBox="0 0 24 24"`로 그립니다.

## 가져오기

```tsx
// Named import
import { Calendar, Check, MagnifyingGlass, Trash } from '@hxbl/components';

// Namespace import (there is no exported `Icons` object)
import * as Icons from '@hxbl/components';
// <Icons.Calendar />  <Icons.Check />
```

## Props

| Prop | Type | 기본값 | 설명 |
|------|------|---------|-------------|
| `marginT` | `number` | — | 위쪽 여백(픽셀) |
| `marginR` | `number` | — | 오른쪽 여백(픽셀) |
| `marginB` | `number` | — | 아래쪽 여백(픽셀) |
| `marginL` | `number` | — | 왼쪽 여백(픽셀) |
| `style` | `CSSProperties` | — | SVG 요소에 적용할 인라인 스타일 |
| `data-hx-*` | `string \| bigint \| number \| boolean` | — | 디자인 토큰 스타일링용 사용자 지정 데이터 속성 |

## 사용법

```tsx
// As a button label icon (inherits button color)
<HxButton text={<><Plus marginR={4} />Add Item</>} />

// Standalone with styling
<Check style={{ color: 'green' }} marginR={8} />

// Inside input prefix (search icon) — prefix/suffix are arrays
<HxInput prefix={[<MagnifyingGlass />]} />
```

## 아이콘 카탈로그

| 이름 | 카테고리 | 이름 | 카테고리 |
|------|----------|------|----------|
| `Archive` | 액션 | `Calendar` | 데이터 |
| `Asterisk` | 상태 | | |
| `ArrowBottomLeft` | 탐색 | `ArrowBottomRight` | 탐색 |
| `ArrowDown` | 탐색 | `ArrowLeft` | 탐색 |
| `ArrowRight` | 탐색 | `ArrowTopLeft` | 탐색 |
| `ArrowTopRight` | 탐색 | `ArrowUp` | 탐색 |
| `CaretDown` | 탐색 | `CaretLeft` | 탐색 |
| `CaretRight` | 탐색 | `CaretUp` | 탐색 |
| `Check` | 상태 | `ChevronDown` | 탐색 |
| `ChevronLeft` | 탐색 | `ChevronRight` | 탐색 |
| `ChevronUp` | 탐색 | `Clear` | 액션 |
| `Clock` | 데이터 | `Close` | 액션 |
| `DoubleArrowDown` | 탐색 | `DoubleArrowLeft` | 탐색 |
| `DoubleArrowRight` | 탐색 | `DoubleArrowUp` | 탐색 |
| `Collapse` | 액션 | `Cross1` | 액션 |
| `DotsX` | 액션 (가로) | `DotsY` | 액션 (세로) |
| `Download` | 액션 | `Error` | 상태 |
| `Exclamation` | 상태 | `Expand` | 액션 |
| `EyeClosed` | 토글 | `EyeNone` | 토글 |
| `EyeOpen` | 토글 | `FileText` | 파일 |
| `Filter` | 액션 | `Sort` | 액션 |
| `SortAsc` | 액션 | `SortDesc` | 액션 |
| `House` | 탐색 | `Info` | 상태 |
| `LinkBreak` | 액션 | `Link2` | 액션 |
| `MagnifyingGlass` | 액션 | `Margin` | 레이아웃 |
| `Minus` | 수학 | `Plus` | 수학 |
| `Question` | 상태 | `Success` | 상태 |
| `Trash` | 액션 | `TriangleDown` | 탐색 |
| `TriangleLeft` | 탐색 | `TriangleRight` | 탐색 |
| `TriangleUp` | 탐색 | `Update` | 액션 |
| `Upload` | 액션 | `ZoomIn` | 액션 |
| `ZoomOut` | 액션 | | |

## 네이티브 DOM 이벤트

모든 표준 `<svg>` 이벤트가 전달됩니다. 아이콘은 일반적으로 표시 전용입니다. 상호작용 요소로 사용할 때 가장 유용한 이벤트는 `onClick`입니다.
