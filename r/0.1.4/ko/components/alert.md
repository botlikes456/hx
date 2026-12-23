# Alert

## 기본 사용법

유형별 아이콘, 메시지, 푸터를 갖춘 모달 알림 다이얼로그입니다. `HxOverlay`를 기반으로 합니다.

알림은 **템플릿**입니다. `id`를 지정해 한 번 렌더링한 다음 `useHxOverlay().show(id, $model)`로 엽니다. `show`를 호출하기 전에는 아무것도 렌더링되지 않습니다.

```tsx
const overlay = useHxOverlay();

// Template (render anywhere once)
<HxAlert
  id="save-alert"
  kind="info"
  message="Record saved successfully."
  tailingFooter={<HxButton text="OK" onClick={close} />}
/>

// Open it
overlay.show('save-alert', form);
```

`kind`는 아이콘과 색상을 선택합니다. 일반 `HxAlert`는 `leadingFooter` / `tailingFooter`를 전달하지 않는 한 **버튼을 렌더링하지 않습니다**.

## 질문 알림

```tsx
<HxAlert
  id="delete-alert"
  kind="question"
  message="Delete this item?"
  leadingFooter={<HxButton text="No" variant="outline" onClick={close} />}
  tailingFooter={<HxButton text="Yes" color="danger" onClick={handleDelete} />}
/>
```

## 사전 구성된 변형

```tsx
// Single OK button
<HxInfoAlert id="info" message="Information message" confirm={close} />
<HxSuccessAlert id="success" message="Done!" confirm={close} />
<HxWarnAlert id="warn" message="Warning!" confirm={close} />
<HxErrorAlert id="error" message="Failed!" confirm={close} />

// Yes / No buttons
<HxQuestionAlert id="question" message="Are you sure?" yes={handleYes} no={handleNo} />
```

모든 콜백은 `(event, $model, context)`를 받으며, 콜백이 실행된 후 알림은 스스로 닫힙니다. `yes`는 필수이고 `no`는 선택입니다.

## Props

| Prop | Type | 기본값 | 설명 |
|------|------|---------|-------------|
| `id` | `string` | — | **필수.** `show()`에서 사용하는 템플릿 id |
| `kind` | `'info' \| 'success' \| 'question' \| 'warn' \| 'error' \| ReactNode` | — | 알림 유형 또는 사용자 지정 아이콘 요소 |
| `message` | `ReactNode` | — | 알림 본문 메시지 |
| `leadingFooter` | `ReactNode` | — | 왼쪽 푸터 콘텐츠 |
| `tailingFooter` | `ReactNode` | — | 오른쪽 푸터 콘텐츠 |

사전 구성된 변형은 다음을 추가합니다.

| 변형 | Prop | Type |
|---------|------|------|
| `HxInfoAlert` / `HxSuccessAlert` / `HxWarnAlert` / `HxErrorAlert` | `confirm` | `(ev, $model, context) => void` |
| `HxQuestionAlert` | `yes` (필수), `no` | `(ev, $model, context) => void` |

`HxAlertProps`는 오버레이 props에서 `role`, `maxHeight`, `hideOnClickBackdrop`, `hideOnEscape`, `children`을 생략합니다. `width`는 타입에서 허용되지만 항상 `"sm"`으로 강제됩니다. 배경 클릭과 Escape로는 알림이 닫히지 않습니다.

## 유형 매핑

| `kind` | 아이콘 | 색상 | 버튼 |
|--------|------|--------|---------|
| `'info'` | `Info` | `info` (파랑) | 일반 `HxAlert`에는 없음, `HxInfoAlert`에는 OK |
| `'success'` | `Success` | `success` (초록) | `HxSuccessAlert`에 OK |
| `'warn'` | `Exclamation` | `warn` (주황) | `HxWarnAlert`에 OK |
| `'error'` | `Error` | `danger` (빨강) | `HxErrorAlert`에 OK |
| `'question'` | `Question` | `info` (파랑) | `HxQuestionAlert`에 Yes / No |

## 확인

#### Demo: advanced

```tsx
import {useRef} from 'react';
import {ERO} from '@hxbl/data';
import {HxAlert, HxButton, useHxOverlay} from '@hxbl/components';

const model = ERO.reactive({});

export default () => {
	const overlay = useHxOverlay();
	const handle = useRef<Parameters<ReturnType<typeof useHxOverlay>['hide']>[0] | null>(null);
	const close = () => handle.current && overlay.hide(handle.current, () => void 0);
	return <>
		<HxButton text="Delete record" color="danger" onClick={() => {
			overlay.show('demo-alert-confirm', model, instance => {
				handle.current = instance;
			});
		}}/>
		<HxAlert id="demo-alert-confirm" kind="question" message="Delete this record? This cannot be undone."
			tailingFooter={<>
				<HxButton text="Cancel" variant="outline" onClick={close}/>
				<HxButton text="Delete" color="danger" onClick={close}/>
			</>}/>
	</>;
};
```


#### Demo: basic

```tsx
import {useRef} from 'react';
import {ERO} from '@hxbl/data';
import {HxAlert, HxButton, useHxOverlay} from '@hxbl/components';

const model = ERO.reactive({});

export default () => {
	const overlay = useHxOverlay();
	const handle = useRef<Parameters<ReturnType<typeof useHxOverlay>['hide']>[0] | null>(null);
	return <>
		<HxButton text="Show alert" onClick={() => {
			overlay.show('demo-alert', model, instance => {
				handle.current = instance;
			});
		}}/>
		<HxAlert
			id="demo-alert"
			kind="info"
			message="Record saved successfully."
			tailingFooter={<HxButton text="OK" onClick={() => {
				handle.current && overlay.hide(handle.current, () => void 0);
			}}/>}
		/>
	</>;
};
```
