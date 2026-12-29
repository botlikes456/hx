# Badge

## 기본 사용법

상태 표시용 작은 태그/필입니다. `<span>`을 렌더링합니다.

```tsx
<HxBadge text="New" color="success" />
<HxBadge text="Draft" color="warn" variant="outline" size="std" />
<HxBadge text="Archived" color="waive" variant="dashed" />
<HxBadge text="~Status.Active" />

// Model-bound — text reflects field value
<HxBadge $model={form} $field="status" color="primary" />
```

## Props

| Prop | Type | 기본값 | 설명 |
|------|------|---------|-------------|
| `text` | `ReactNode` | — | 배지 콘텐츠 |
| `color` | `HxColor` | `'primary'` | 텍스트 및 배경색 |
| `variant` | `'solid' \| 'outline' \| 'dashed'` | `'solid'` | 시각적 스타일 |
| `size` | `'sm' \| 'std'` | `'sm'` | 크기 변형 |
| `borderRadius` | `HxBadgeBorderRadius` | `'round'` | 모서리 반경. `'round'` = 완전히 둥근 필 |
| `paddingX` | `HxLabelPaddingX` | `'md'` | 가로 패딩 |
| `valueUseI18N` | `boolean` | `false` | `$model` / `$field`에서 읽은 값에 i18n 적용 |
| `$model` | `HxObject<T>` | — | 반응형 모델 |
| `$field` | `ModelPath<T> \| HxDataPath` | — | 반응형 텍스트를 위한 모델 필드 경로 |

또한 `opaque`, `borderRadius`를 제외한 모든 `HxLabel` props. `variant="solid"`(기본값)는 기본 레이블을 불투명하게 렌더링하므로 색상이 배지를 채웁니다. `outline`과 `dashed`는 그렇지 않습니다.

## 네이티브 DOM 이벤트

모든 표준 `<span>` 이벤트가 전달됩니다: `onClick`, `onMouseDown`, `onMouseUp`, `onMouseEnter`, `onMouseLeave`, `onMouseMove`, `onFocus`, `onBlur`. 실제로 Badge는 보통 표시 전용 요소입니다.

## 전역 설정

모든 `HxBadge`의 기본값을 설정합니다. 기본값은 렌더링 시점에 읽히므로 구성이 전역적으로 즉시 적용됩니다. 배지에 전달된 prop이 항상 우선합니다.

```ts
import { configHxBadge } from '@hxbl/components';

configHxBadge({
  color: 'primary',       // default: primary
  variant: 'solid',       // default: solid
  size: 'sm',             // default: sm
  borderRadius: 'round',  // default: round
  paddingX: 'md',         // default: md
});
```

## 상태 변형

#### Demo: advanced

```tsx
import {HxBadge, HxFlex} from '@hxbl/components';

export default () => (
	<HxFlex direction="dir-y" gapY="xs" alignItems="start">
		<HxBadge text="Active" color="success"/>
		<HxBadge text="Pending" color="warn" variant="outline"/>
		<HxBadge text="Archived" color="waive" variant="dashed"/>
		<HxBadge text="Failed" color="danger"/>
	</HxFlex>
);
```


#### Demo: basic

```tsx
import {HxBadge} from '@hxbl/components';

export default () => (
	<div style={{display: 'flex', flexWrap: 'wrap', gap: 8}}>
		<HxBadge text="New" color="success"/>
		<HxBadge text="Draft" color="warn" variant="outline"/>
		<HxBadge text="Archived" color="waive" variant="dashed"/>
		<HxBadge text="Primary" color="primary"/>
		<HxBadge text="Danger" color="danger"/>
	</div>
);
```
