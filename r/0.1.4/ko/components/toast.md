# Toast

## 기본 사용법

선택적 자동 해제 기능이 있는 비차단 알림입니다. 토스트 역할 위치 지정을 사용하는 `HxOverlay`를 기반으로 합니다.

토스트는 **템플릿**입니다. `id`를 지정해 한 번 렌더링한 다음 `useHxOverlay().show(id, $model)`로 엽니다.

```tsx
const overlay = useHxOverlay();

// Plain toast: no auto-dismiss by default (dismissDelay is undefined → -1)
<HxToast id="processing-toast" type="info" message="Processing..." />

// Auto-dismiss after the global default (5000 ms)
<HxToast id="saved-toast" type="success" message="Saved!" dismissDelay />

// Custom dismiss delay (ms, minimum 2000)
<HxToast id="expiry-toast" type="warn" message="Session expires soon" dismissDelay={10000} />

// Screen position (default 'top-right', or toastPosition from config)
<HxToast id="low-disk" type="warn" message="Low disk space" position="bottom-right" />

// Dismiss callback
<HxToast id="refresh-toast" type="success" message="Saved!" onDismissed={refresh} />

overlay.show('saved-toast', form);
```

## 사전 구성된 변형

```tsx
<HxInfoToast id="info" message="Changes auto-saved" />
<HxSuccessToast id="success" message="Done!" />
<HxWarnToast id="warn" message="Low disk space" />
<HxErrorToast id="error" message="Upload failed" />
```

## Props

| Prop | Type | 기본값 | 설명 |
|------|------|---------|-------------|
| `id` | `string` | — | **필수.** `show()`에서 사용하는 템플릿 id |
| `type` | `'info' \| 'success' \| 'question' \| 'warn' \| 'error' \| ReactNode` | — | 토스트 유형 또는 사용자 지정 아이콘 |
| `position` | `'top-left' \| 'top-right' \| 'bottom-left' \| 'bottom-right'` | `'top-right'` | 토스트가 나타나는 화면 모서리 |
| `message` | `ReactNode` | — | 토스트 메시지 콘텐츠 |
| `dismissDelay` | `boolean \| number` | — | `true` = 전역 기본값(5000ms); `number` = 해당 지연(최소 2000ms); `false` 또는 생략 = 자동 해제 없음 |
| `leadingFooter` | `ReactNode` | — | 왼쪽 푸터 콘텐츠 |
| `tailingFooter` | `ReactNode` | — | 오른쪽 푸터 콘텐츠 |
| `onDismissed` | `($model, context) => void` | — | 토스트가 해제될 때 실행됨 — 해제 버튼 또는 해제 지연에 의해(이벤트 객체가 없으므로 `ev` 매개변수도 없음). 숨기기 수락 검사를 통해 연결되므로 토스트 인스턴스당 최대 한 번 실행됨 |

`HxToastProps`는 `role`, `width`, `maxHeight`, `hideOnClickBackdrop`, `hideOnEscape`, `tabTrap`, `autoGrabFocus`, `children`을 생략합니다. 너비는 `"md"`로 고정되며, 배경 클릭 / Escape로 토스트가 닫히지 않습니다.

## 사전 정의된 동작

| 컴포넌트 | 자동 해제 | 기본 버튼 |
|-----------|-------------|----------------|
| `HxInfoToast` | 예 (5000 ms) | 해제 |
| `HxSuccessToast` | 예 (5000 ms) | 해제 |
| `HxWarnToast` | 예 (5000 ms) | 해제 |
| `HxErrorToast` | 아니요 | 해제 |

사전 구성된 변형은 `type`, `leadingFooter`, `tailingFooter`를 생략합니다. 해제 버튼은 재정의할 수 없습니다.

## 해제 지연

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxButton, HxToast, useHxOverlay} from '@hxbl/components';

const model = ERO.reactive({});

export default () => {
	const overlay = useHxOverlay();
	return <>
		<HxButton text="Show 10s warning" color="warn" onClick={() => overlay.show('demo-toast-warn', model)}/>
		<HxToast id="demo-toast-warn" type="warn" message="Session expires soon" dismissDelay={10000}/>
	</>;
};
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxButton, HxFlex, HxToast, useHxOverlay} from '@hxbl/components';

const model = ERO.reactive({});

export default () => {
	const overlay = useHxOverlay();
	return <>
		<HxFlex direction="dir-x" gapX="sm">
			<HxButton text="Info toast" onClick={() => overlay.show('demo-toast-info', model)}/>
			<HxButton text="Success toast" color="success" onClick={() => overlay.show('demo-toast-success', model)}/>
		</HxFlex>
		<HxToast id="demo-toast-info" type="info" message="Processing..." dismissDelay/>
		<HxToast id="demo-toast-success" type="success" message="Saved!" dismissDelay/>
	</>;
};
```
