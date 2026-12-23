# Separator

## 기본 사용법

시각적 구분선입니다. `<div>`를 렌더링합니다.

```tsx
// Horizontal divider with vertical margin
<HxSeparator direction="dir-x" color="waive" marginY="md" />

// Vertical divider between inline elements
<HxFlex direction="dir-x" alignItems="center">
  <span>Left</span>
  <HxSeparator direction="dir-y" marginX="sm" />
  <span>Right</span>
</HxFlex>
```

## Props

| Prop | Type | 기본값 | 설명 |
|------|------|---------|-------------|
| `direction` | `'dir-x' \| 'dir-y'` | `'dir-x'` | 방향. `'dir-x'` = 가로, `'dir-y'` = 세로 |
| `color` | `HxColor` | — | 선 색상 |
| `size` | size token | — | 선 길이(가로) 또는 높이(세로). 두께는 1px로 고정 |
| `marginX` | size token | `none` | 가로 여백 |
| `marginY` | size token | `none` | 세로 여백 |
| `$model` | `HxObject<T>` | — | 반응형 모델 |

## 네이티브 DOM 이벤트

모든 표준 `<div>` 이벤트가 전달됩니다. 시각적 구분선이므로 실제로 DOM 이벤트 리스너가 거의 필요하지 않습니다.

## 전역 설정

```ts
import { configHxSeparator } from '@hxbl/components';
configHxSeparator({ color: 'waive' });
```

## 세로 구분선

#### Demo: advanced

```tsx
import {HxFlex, HxSeparator} from '@hxbl/components';

export default () => (
	<HxFlex direction="dir-x" alignItems="center" gapX="sm" style={{width: 240}}>
		<span>Left</span>
		<HxSeparator direction="dir-y"/>
		<span>Middle</span>
		<HxSeparator direction="dir-y"/>
		<span>Right</span>
	</HxFlex>
);
```


#### Demo: basic

```tsx
import {HxFlex, HxSeparator} from '@hxbl/components';

export default () => (
	<div style={{display: 'flex', flexDirection: 'column', gap: 12, width: 240}}>
		<span>Above</span>
		<HxSeparator direction="dir-x" color="waive"/>
		<HxFlex direction="dir-x" alignItems="center" gapX="sm">
			<span>Left</span>
			<HxSeparator direction="dir-y"/>
			<span>Right</span>
		</HxFlex>
	</div>
);
```
