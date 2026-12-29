# Callout

## 기본 사용법

아이콘과 텍스트가 있는 인라인 알림 메시지입니다.

```tsx
<HxCallout kind="info" message="Changes saved." />
<HxCallout kind="success" message="Operation completed." />
<HxCallout kind="warn" message="Subscription expires in 3 days." />
<HxCallout kind="error" message="Payment failed." />
<HxCallout kind="question" message="Proceed with deletion?" />

// Custom icon
<HxCallout kind={<CustomWarning />} message="Custom callout" />
```

## Props

| Prop | Type | 기본값 | 설명 |
|------|------|---------|-------------|
| `kind` | `HxCalloutKind \| ReactNode` | — | `'info'`, `'success'`, `'question'`, `'warn'`, `'error'`, 또는 사용자 지정 아이콘 요소 |
| `message` | `ReactNode` | — | 메시지 콘텐츠 |

`HxCalloutProps`는 (`direction`, `wrap`, `children`을 제외한) `HxFlexProps`를 확장하므로 `$model`, `$field`, `justifyContent`, `alignItems`, `alignContent`, `gapX`, `gapY`, `border`, `borderRadius`, `paddingX/T/B`, flex/grid 셀 props, 데이터 속성 통과(pass-through)가 모두 허용됩니다. `configHxCallout`은 `border`, `borderRadius`, 패딩의 기본값을 제공합니다.

## 유형 매핑

| `kind` | 아이콘 | 색상 |
|--------|------|-------|
| `'info'` | `Info` | 파랑 |
| `'success'` | `Success` | 초록 |
| `'question'` | `Question` | primary (파랑) |
| `'warn'` | `Exclamation` | 노랑 |
| `'error'` | `Error` | 빨강 |

## 네이티브 DOM 이벤트

모든 표준 `<div>` 이벤트가 전달됩니다. Callout은 표시 전용 요소이므로 실제로 이벤트 리스너가 거의 필요하지 않습니다.

## 전역 설정

```ts
import { configHxCallout } from '@hxbl/components';
configHxCallout({border: false, borderRadius: 'lg', paddingX: 'xl', paddingT: 'xl', paddingB: 'xl'});
```

## 질문 유형

#### Demo: advanced

```tsx
import {HxCallout} from '@hxbl/components';

export default () => (
	<div style={{width: 360}}>
		<HxCallout kind="question" message="Proceed with deletion?"/>
	</div>
);
```


#### Demo: basic

```tsx
import {HxCallout} from '@hxbl/components';

export default () => (
	<div style={{display: 'flex', flexDirection: 'column', gap: 8, width: 360}}>
		<HxCallout kind="info" message="Changes saved."/>
		<HxCallout kind="success" message="Operation completed."/>
		<HxCallout kind="warn" message="Subscription expires in 3 days."/>
		<HxCallout kind="error" message="Payment failed."/>
	</div>
);
```
