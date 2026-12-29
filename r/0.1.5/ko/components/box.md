# Box

## 기본 사용법

가장 단순한 레이아웃 컨테이너로, 테두리, 패딩, 테두리 반경을 구성할 수 있는 `<div>`입니다.

```tsx
<HxBox border borderRadius="md" paddingX="lg" paddingT="md" paddingB="md">
  <p>Boxed content</p>
</HxBox>

<HxBox paddingX="sm">
  <HxLabel text="Padded content" />
</HxBox>
```

## Props

| Prop | Type | 기본값 | 설명 |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | 반응형 모델 (자식에게 자동 전파) |
| `$field` | `ModelPath<T> \| HxDataPath` | — | 모델 필드 경로 |
| `border` | `boolean` | `false` | 테두리 표시 |
| `borderRadius` | `HxBorderRadius` | — | 테두리 반경 크기 토큰 |
| `paddingX` | `HxPadding` | — | 가로 패딩 |
| `paddingY` | `HxPadding` | — | 세로 패딩 |
| `paddingT` | `HxPadding` | — | 위쪽 패딩 |
| `paddingB` | `HxPadding` | — | 아래쪽 패딩 |

Box는 자체적인 위/아래 패딩 기본값을 선언하므로 `paddingY`가 그에 의해 가려집니다. 대신 `paddingT`와 `paddingB`를 함께 사용하세요.

모든 `HxCommonProps`도 허용됩니다: 너비/높이 제약, 여백, flex/grid 셀 props, `color`, `data-hx-*` 통과(pass-through).

## 네이티브 DOM 이벤트

모든 표준 `<div>` 이벤트가 전달됩니다: `onClick`, `onScroll`, `onMouseDown`, `onMouseUp`, `onMouseEnter`, `onMouseLeave`, `onMouseMove`, `onMouseOver`, `onMouseOut`, `onKeyDown`, `onKeyUp`, `onFocus`, `onBlur`, `onTouchStart`, `onTouchEnd`, `onTouchMove`, `onPointerDown`, `onPointerUp`, `onPointerEnter`, `onPointerLeave`.

실제로 레이아웃 컨테이너에는 DOM 이벤트 리스너가 거의 필요하지 않습니다.

## 전역 설정

```ts
import { configHxBox } from '@hxbl/components';
configHxBox({ border: false });
```

## 카드 레이아웃

#### Demo: advanced

```tsx
import {HxBox, HxButton, HxFlex, HxLabel} from '@hxbl/components';

export default () => (
	<HxBox border borderRadius="md" paddingX="md" paddingT="md" paddingB="md" style={{width: 260}}>
		<HxFlex direction="dir-y" gapY="sm" alignItems="start">
			<HxLabel text="Project settings"/>
			<HxLabel text="Manage members and permissions."/>
			<HxButton text="Open"/>
		</HxFlex>
	</HxBox>
);
```


#### Demo: basic

```tsx
import {HxBox, HxLabel} from '@hxbl/components';

export default () => (
	<HxBox border borderRadius="md" paddingX="md" paddingT="md" paddingB="md" style={{width: 240}}>
		<HxLabel text="Boxed content"/>
	</HxBox>
);
```
