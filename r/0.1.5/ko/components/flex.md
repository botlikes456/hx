# Flex

## 기본 사용법

방향, 정렬, 간격, 패딩을 제어할 수 있는 Flexbox 컨테이너입니다. `<div>`를 렌더링합니다.

```tsx
// Horizontal row, centered items
<HxFlex direction="dir-x" justifyContent="center" alignItems="center" gapX="md">
  <HxButton text="Cancel" />
  <HxButton text="Save" />
</HxFlex>

// Vertical stack with gap
<HxFlex direction="dir-y" gapY="sm" paddingX="lg">
  <HxInput $model={form} $field="name" />
  <HxInput $model={form} $field="email" />
</HxFlex>

// No-wrap, space-between
<HxFlex wrap={false} justifyContent="space-between" paddingX="md">
  <HxLabel text="Title" />
  <HxButton text="Edit" variant="ghost" />
</HxFlex>

// Alignment examples
<HxFlex alignItems="start">Top-aligned items</HxFlex>
<HxFlex alignItems="stretch">Full-height items</HxFlex>
<HxFlex alignItems="baseline">Baseline-aligned text</HxFlex>
```

## Props

| Prop | Type | 기본값 | 설명 |
|------|------|---------|-------------|
| `direction` | `'dir-x' \| 'dir-y'` | `'dir-x'` | Flex 방향 (행 / 열) |
| `wrap` | `boolean` | `true` | `flex-wrap` 활성화 |
| `justifyContent` | `'start' \| 'end' \| 'center' \| 'space-between' \| 'space-around' \| 'space-evenly' \| 'normal'` | `'normal'` | 주축 정렬 |
| `alignItems` | `'start' \| 'end' \| 'center' \| 'baseline' \| 'stretch' \| 'normal'` | `'normal'` | 교차축 정렬 |
| `alignContent` | `'normal' \| 'start' \| 'end' \| 'center' \| 'stretch' \| 'space-between' \| 'space-around'` | `'normal'` | 여러 줄 교차축 정렬 |
| `border` | `boolean` | `false` | 테두리 표시 |
| `borderRadius` | `HxBorderRadius` | — | 테두리 반경 |
| `gapX` | `HxGap` | — | 가로 간격 (`column-gap`) |
| `gapY` | `HxGap` | — | 세로 간격 (`row-gap`) |
| `paddingX` | `HxPadding` | — | 가로 패딩 |
| `paddingY` | `HxPadding` | — | 세로 패딩 |
| `paddingT` | `HxPadding` | — | 위쪽 패딩 |
| `paddingB` | `HxPadding` | — | 아래쪽 패딩 |

| `$model` | `HxObject<T>` | — | 반응형 모델 (자식에게 자동 전파) |
| `$field` | `ModelPath<T> \| HxDataPath` | — | 모델 필드 경로 |

모든 `HxCommonProps`도 허용됩니다: 너비/높이 제약, 여백, 테두리, flex/grid 셀 props(`fGrow`, `fAlignSelf`, `gRow`, `gRows`, `gCol`, `gCols`, `gJustifySelf`, `gAlignSelf`), `color`, `data-hx-*` 통과(pass-through).

## 네이티브 DOM 이벤트

모든 표준 `<div>` 이벤트가 전달됩니다. 레이아웃 컨테이너이므로 실제로 DOM 이벤트 리스너가 거의 필요하지 않습니다.

## 전역 설정

```ts
import { configHxFlex } from '@hxbl/components';
configHxFlex({ direction: 'dir-x', wrap: true, alignItems: 'center' });
```

## 세로 스택

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxFlex, HxInput} from '@hxbl/components';

const model = ERO.reactive({name: '', email: ''});

export default () => (
	<HxFlex direction="dir-y" gapY="sm" style={{width: 240}}>
		<HxInput $model={model} $field="name" placeholder="Name"/>
		<HxInput $model={model} $field="email" placeholder="Email"/>
	</HxFlex>
);
```


#### Demo: basic

```tsx
import {HxButton, HxFlex} from '@hxbl/components';

export default () => (
	<HxFlex direction="dir-x" gapX="sm" alignItems="center">
		<HxButton text="Cancel" variant="outline"/>
		<HxButton text="Save"/>
	</HxFlex>
);
```
