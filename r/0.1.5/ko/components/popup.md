# Popup

## 기본 사용법

트리거 요소를 기준으로 위치가 지정되는 앵커 팝업 오버레이입니다. 공개 진입점은 `HxPopupProvider`로, `trigger` prop으로 트리거를 받고 팝업 본문을 `children`으로 받습니다. `HxPopup` 자체는 패키지 진입점(barrel)에서 내보내지지 않으므로 직접 렌더링하지 마세요.

뷰포트 경계를 자동으로 감지합니다. 아래를 선호하고 공간이 없으면 위로 폴백합니다. `position` / `alignTo`를 전달해 배치를 강제할 수 있습니다. RTL에서는 인라인 정렬이 미러링됩니다.

```tsx
// The provider renders the trigger but does not wire it: the trigger opens the popup
// through usePopupVisibleRef (outside-click / scroll handling included).
const MenuTrigger = () => {
  const triggerRef = useRef<HTMLDivElement>(null);
  const {visibleRef} = usePopupVisibleRef({elementRef: triggerRef});
  return (
    <div ref={triggerRef} style={{display: 'inline-flex'}}>
      <HxButton text="Open Menu" onClick={() => visibleRef.current.show(false, {position: 'bottom'})} />
    </div>
  );
};

<HxPopupProvider
  zIndex={2000}
  gapToEdge={5}
  sameWidthAtMinimum
  trigger={<MenuTrigger />}
>
  <HxFlex direction="dir-y">
    <HxButton text="Edit" variant="ghost" onClick={edit} />
    <HxButton text="Delete" variant="ghost" color="danger" onClick={del} />
  </HxFlex>
</HxPopupProvider>

// Match trigger width (sameWidthAtMinimum is required on the provider)
<HxPopupProvider sameWidthAtMinimum trigger={<HxInput $model={form} $field="search" />}>
  {/* Popup width >= input width */}
</HxPopupProvider>
```

## Props (HxPopupProvider)

| Prop | Type | 기본값 | 설명 |
|------|------|---------|-------------|
| `trigger` | `ReactNode` | — | **필수.** 트리거 요소 |
| `children` | `ReactNode` | — | **필수.** 팝업 콘텐츠 |
| `sameWidthAtMinimum` | `boolean` | — | **필수.** 팝업 최소 너비가 트리거 너비를 따름; `false`이면 `minWidth` 렌더 옵션이 무시됨 |
| `zIndex` | `number` | `2000` | CSS z-index, 최소 `20`으로 제한 |
| `gapToEdge` | `number` | `5` | 팝업과 **뷰포트** 가장자리 사이의 최소 간격(px), 최소 `2`로 제한 |
| `steady` | `ReactNode` | — | 팝업이 닫혀 있어도 유지되는 상시 상태 자식(예: 데이터 로더) |

데이터 속성(`data-hx-popup` / `data-hx-popup-state` 제외)은 팝업 루트로 통과됩니다.

## 렌더 옵션 (HxPopupRenderOptions)

`show()` / `relayout()`에 전달됩니다. `HxRectRange`를 확장합니다.

| 옵션 | Type | 기본값 | 설명 |
|--------|------|---------|-------------|
| `position` | `'top' \| 'bottom'` | auto | 팝업을 트리거 위 / 아래로 강제 |
| `alignTo` | `'left' \| 'right'` | auto | 트리거 기준 가로 정렬을 강제. 논리적: `left`는 인라인 시작을 의미하므로 RTL에서 미러링됨 |
| `minWidth` / `maxWidth` / `minHeight` / `maxHeight` | `number` | — | 크기 제약. `minWidth`는 프로바이더의 `sameWidthAtMinimum`이 `true`일 때만 적용됨 |

## 지연된 포털 렌더링

팝업 포털은 팝업이 표시될 때만 DOM에 렌더링됩니다. 숨겨져 있으면 포털 DOM 노드가 존재하지 않습니다. 표시 여부와 관계없이 마운트 상태를 유지해야 하는 컴포넌트(예: `HxSelectOptionsHolder`)에는 `steady`를 사용하세요.

## 수명 주기 상태 머신

```
hidden → prepare → prepared → active → hide → hidden
```

`hide → hidden` 단계는 닫기 전환(transition)에 의해 구동됩니다. 시간 기반 폴백이 항상 단계를 완료하므로 전환이 발생하지 않는 팝업이 `hide`에서 멈추는 일은 없습니다.

## 훅

`useHxPopup()` — 팝업 콘텐츠 내에서 사용 가능:

```ts
const {hide, show, relayout, isVisible, checkFocusElement, on, off, emit} = useHxPopup();
```

`hide()`는 팝업을 닫고, `relayout(triggerEl, options)`는 위치를 다시 계산하며, `show(triggerEl, options)`는 트리거 요소가 필요합니다. `isVisible(callback)`은 포털의 수명 주기 상태에서 동기적으로 답을 반환합니다.

## 트리거 동작은 `usePopupVisibleRef`에 있습니다

팝업은 외부 클릭/포커스 감지나 조상 스크롤/크기 조정 시 재배치를 스스로 설치하지 **않습니다**. 사용자 지정 트리거는 이를 위해 `usePopupVisibleRef`를 사용해야 합니다. 그렇지 않으면 팝업이 열린 상태로 유지됩니다.

중첩 팝업은 내부로 간주됩니다. 이 팝업의 콘텐츠에 렌더링된 `HxPopupProvider`는 자신의 팝업 요소를 가장 가까운 조상에 등록하므로, 콘텐츠 내부의 `HxSelect`(또는 기타 팝업을 가진 컨트롤)의 옵션을 클릭해도 바깥쪽 팝업이 닫히지 않습니다. 형제 팝업은 독립적으로 유지되며 여전히 서로를 닫습니다.

```ts
const {context, visibleRef} = usePopupVisibleRef({elementRef: triggerRef});
visibleRef.current.show(disabled, {position: 'bottom'});
visibleRef.current.hide();
```

[Hooks](/components/hooks#usepopupvisibleref) 참고.

## 네이티브 DOM 이벤트

`HxPopup`은 데이터 속성 props(및 위에 나열된 크기 props)만 허용하며 표준 DOM 이벤트 핸들러는 받지 않습니다. 핸들러는 트리거 또는 팝업 콘텐츠 내부 요소에 연결하세요.

## 전역 설정

| 설정 | Type | 기본값 | 설명 |
|---------|------|---------|-------------|
| `zIndex` | `number` | `2000` | 팝업 레이어의 기본 z-index, 최소 `20` |
| `gapToEdge` | `number` | `5` | 팝업과 뷰포트 가장자리 사이의 최소 간격(px), 최소 `2` |
| `showAnimationTime` | `number` | `200` | 표시할 때의 폴백 대기 시간(ms). 전환이나 애니메이션이 선언되지 않은 경우에만 사용 |
| `closeAnimationTime` | `number` | `50` | 닫을 때의 폴백 대기 시간(ms) |

```ts
import { configHxWithPopup } from '@hxbl/components';
configHxWithPopup({zIndex: 2000, gapToEdge: 5, showAnimationTime: 200, closeAnimationTime: 50});
```

## 사용자 지정 트리거

#### Demo: advanced

```tsx
import {useRef} from 'react';
import {HxButton, HxFlex, HxPopupProvider, usePopupVisibleRef} from '@hxbl/components';

const ActionTrigger = () => {
	const triggerRef = useRef<HTMLDivElement>(null);
	const {visibleRef} = usePopupVisibleRef({elementRef: triggerRef});
	return (
		<div ref={triggerRef} style={{display: 'inline-flex'}}>
			<HxButton text="Select action" color="primary" onClick={() => visibleRef.current.show(false, {position: 'bottom'})}/>
		</div>
	);
};

export default () => (
	<HxPopupProvider sameWidthAtMinimum trigger={<ActionTrigger/>}>
		<HxFlex direction="dir-y" gapY="xs">
			<HxButton text="Open" variant="ghost"/>
			<HxButton text="Rename" variant="ghost"/>
			<HxButton text="Delete" variant="ghost" color="danger"/>
		</HxFlex>
	</HxPopupProvider>
);
```


#### Demo: basic

```tsx
import {useRef} from 'react';
import {HxButton, HxFlex, HxPopupProvider, usePopupVisibleRef} from '@hxbl/components';

const MenuTrigger = () => {
	const triggerRef = useRef<HTMLDivElement>(null);
	const {visibleRef} = usePopupVisibleRef({elementRef: triggerRef});
	return (
		<div ref={triggerRef} style={{display: 'inline-flex'}}>
			<HxButton text="Open menu" onClick={() => visibleRef.current.show(false, {position: 'bottom'})}/>
		</div>
	);
};

export default () => (
	<HxPopupProvider sameWidthAtMinimum trigger={<MenuTrigger/>}>
		<HxFlex direction="dir-y" gapY="xs">
			<HxButton text="Edit" variant="ghost"/>
			<HxButton text="Delete" variant="ghost" color="danger"/>
		</HxFlex>
	</HxPopupProvider>
);
```
