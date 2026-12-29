# Grid

## 기본 사용법

CSS Grid 컨테이너입니다. `<div>`를 렌더링합니다. 자식은 `gCols`(span), `gCol`(start), `gRow`, `gRows`, `gJustifySelf`, `gAlignSelf`로 셀 배치를 설정합니다. 동등한 `data-hx-grid-cell-*` 속성도 작동합니다.

```tsx
// Standard 12-column layout
<HxGrid columns={12} gapX="md" gapY="md">
  <HxDiv gCols={4}>Sidebar</HxDiv>
  <HxDiv gCols={8}>Main Content</HxDiv>
</HxGrid>

// 15-column with center alignment
<HxGrid columns={15} gapX="sm" justifyContent="center">
  <HxDiv gCols={5}>Column A</HxDiv>
  <HxDiv gCols={10}>Column B</HxDiv>
</HxGrid>

// With border, centered items
<HxGrid columns={12} border borderRadius="md" gapX="md" gapY="md">
  <HxDiv gCols={6}>Left</HxDiv>
  <HxDiv gCols={6}>Right</HxDiv>
</HxGrid>
```

## Props

| Prop | Type | 기본값 | 설명 |
|------|------|---------|-------------|
| `columns` | `12 \| 15 \| 16` | `12` | 그리드 컬럼 수 |
| `justifyItems` | `'normal' \| 'start' \| 'end' \| 'center' \| 'stretch'` | `'normal'` | 자체 셀 내부 아이템의 인라인축 정렬 |
| `justifyContent` | `'normal' \| 'start' \| 'end' \| 'center' \| 'stretch' \| 'space-between' \| 'space-around' \| 'space-evenly'` | `'normal'` | 그리드 트랙의 인라인축 분배 |
| `alignItems` | `'normal' \| 'start' \| 'end' \| 'center' \| 'stretch' \| 'baseline'` | `'normal'` | 행 내부 아이템의 블록축 정렬 |
| `alignContent` | `'normal' \| 'start' \| 'end' \| 'center' \| 'stretch' \| 'space-between' \| 'space-around' \| 'space-evenly'` | `'normal'` | 행의 블록축 분배 |
| `border` | `boolean` | `false` | 테두리 표시 |
| `borderRadius` | `HxBorderRadius` | — | 테두리 반경 |
| `gapX` | `HxGap` | `'md'` | 가로 간격 |
| `gapY` | `HxGap` | — | 세로 간격 |
| `paddingX` / `paddingY` | `HxPadding` | — | 가로 / 세로 패딩 |
| `paddingT` | `HxPadding` | — | 위쪽 패딩 |
| `paddingB` | `HxPadding` | — | 아래쪽 패딩 |
| `$model` | `HxObject<T>` | — | 반응형 모델 (자식에게 자동 전파) |
| `$field` | `ModelPath<T> \| HxDataPath` | — | 모델 필드 경로 |

## 네이티브 DOM 이벤트

모든 표준 `<div>` 이벤트가 전달됩니다. 레이아웃 컨테이너이므로 실제로 DOM 이벤트 리스너가 거의 필요하지 않습니다.

## 전역 설정

```ts
import { configHxGrid } from '@hxbl/components';
configHxGrid({ columns: 12, gapX: 'md', borderRadius: 'md' });
```

## 가운데 정렬된 컬럼

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxGrid} from '@hxbl/components';

const model = ERO.reactive({});
const cell = {background: 'var(--hx-bg-color-hover)', padding: '8px 12px', borderRadius: 4};

export default () => (
	<HxGrid $model={model} columns={15} gapX="sm" justifyContent="center" style={{width: 420}}>
		<div data-hx-grid-cell-cols="5" style={cell}>5 / 15</div>
		<div data-hx-grid-cell-cols="10" style={cell}>10 / 15</div>
	</HxGrid>
);
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxGrid} from '@hxbl/components';

const model = ERO.reactive({});
const cell = {
	background: 'var(--hx-bg-color-hover)',
	padding: '8px 12px',
	borderRadius: 4
};

export default () => (
	<HxGrid $model={model} columns={12} gapX="sm" gapY="sm" style={{width: 420}}>
		<div data-hx-grid-cell-cols="4" style={cell}>4 / 12</div>
		<div data-hx-grid-cell-cols="8" style={cell}>8 / 12</div>
		<div data-hx-grid-cell-cols="6" style={cell}>6 / 12</div>
		<div data-hx-grid-cell-cols="6" style={cell}>6 / 12</div>
	</HxGrid>
);
```
