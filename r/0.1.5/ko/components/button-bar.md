# ButtonBar

## 기본 사용법

버튼을 선행(왼쪽) 및 후행(오른쪽) 섹션으로 그룹화하는 가로 바입니다. `HxFlex`를 확장합니다.

```tsx
<HxButtonBar
  leading={
    <>
      <HxButton text="Save" onClick={save} />
      <HxButton text="Save & Close" onClick={saveClose} />
    </>
  }
  tailing={
    <HxButton text="Cancel" variant="outline" onClick={close} />
  }
/>

// Compact variant (no horizontal padding)
<HxCompactButtonBar
  leading={<HxButton text="Back" variant="ghost" />}
  tailing={<HxButton text="Next" />}
/>
```

## Props

| Prop | Type | 기본값 | 설명 |
|------|------|---------|-------------|
| `leading` | `ReactNode` | — | 왼쪽 버튼 |
| `tailing` | `ReactNode` | — | 오른쪽 버튼 |
| `gapX` | size token | `'xs'` | 버튼 간 가로 간격 |
| `gapY` | size token | `'xs'` | 버튼 간 세로 간격 |
| `paddingX` | size token | `'lg'` | 가로 패딩 |
| `paddingT` | size token | `'md'` | 위쪽 패딩 |
| `paddingB` | size token | `'md'` | 아래쪽 패딩 |

`justifyContent`와 `children`을 제외한 모든 `HxFlex` props를 상속합니다.

## 정렬 논리

| 상태 | `justify-content` |
|-------|-------------------|
| `leading`과 `tailing` 모두 있음 | `space-between` |
| `leading`만 있음 | `start` |
| `tailing`만 있음 | `end` |

값은 `data-hx-justify-content`로 기록됩니다(`flex-start` / `flex-end`가 아닌 `start` / `end`).

## HxCompactButtonBar

`HxButtonBar`와 동일하지만 `paddingX`, `paddingT`, `paddingB`가 모두 `'none'`으로 설정됩니다. `gapX` / `gapY`는 `'xs'`를 유지합니다.

## 네이티브 DOM 이벤트

`HxFlex`와 동일: 모든 `<div>` 이벤트가 전달되며 레이아웃 컨테이너에는 거의 필요하지 않습니다.

## 전역 설정

```ts
import { configHxButtonBar } from '@hxbl/components';
configHxButtonBar({ gap: 'xs', paddingX: 'lg', paddingY: 'md' }); // config keys still use gap/paddingY
```

## 그룹화된 버튼

#### Demo: advanced

```tsx
import {HxButton, HxButtonBar} from '@hxbl/components';

export default () => (
	<HxButtonBar
		leading={<>
			<HxButton text="New"/>
			<HxButton text="Import" variant="outline"/>
			<HxButton text="Export" variant="outline"/>
		</>}
		tailing={<>
			<HxButton text="Discard" variant="ghost"/>
			<HxButton text="Apply"/>
		</>}
	/>
);
```


#### Demo: basic

```tsx
import {HxButton, HxButtonBar} from '@hxbl/components';

export default () => (
	<HxButtonBar
		leading={<>
			<HxButton text="Save"/>
			<HxButton text="Save & Close" variant="outline"/>
		</>}
		tailing={<HxButton text="Cancel" variant="ghost"/>}
	/>
);
```
