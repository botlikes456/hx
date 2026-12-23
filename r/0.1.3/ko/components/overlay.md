# Overlay

## 기본 사용법

기본 오버레이 컴포넌트 — 포털 기반 모달/드로어/토스트 시스템입니다. 콘텐츠는 포털 루트를 통해 `document.body`에 렌더링됩니다. 보통 상위 수준 컴포넌트(`HxAlert`, `HxToast`, `HxDialog`, `HxDrawer`)를 통해 사용됩니다.

오버레이는 트리에 `HxOverlayProvider`가 필요하며 `HxRoot`에 이미 포함되어 있습니다. 모든 오버레이는 **템플릿**입니다. `id`가 필수이며, `useHxOverlay().show(id, $model)`이 호출되기 전에는 컴포넌트가 아무것도 렌더링하지 않으며, 같은 id를 반복해서 표시하여 동시 인스턴스를 만들 수 있습니다. 위치 지정과 슬라이드인 애니메이션은 논리적 속성을 사용하므로 RTL 방향에서는 드로어와 토스트가 반대쪽 가장자리로 미러링됩니다.

```tsx
const overlay = useHxOverlay();

// Register the template
<HxDialog id="profile-dialog" width="md" hideOnClickBackdrop hideOnEscape>
  <h2>Dialog Title</h2>
  <p>Content here</p>
</HxDialog>

// Open it
overlay.show('profile-dialog', form);

// Thin wrappers
<HxDrawer id="side-drawer" position="right" width="xs">...</HxDrawer>
<HxToast id="saved-toast" message="Saved" />
```

## Props

| Prop | Type | 기본값 | 설명 |
|------|------|---------|-------------|
| `id` | `string` | — | **필수.** `show()`에서 사용하는 템플릿 id |
| `role` | `HxOverlayRole` | — | 오버레이 유형 (아래 참고) |
| `width` | `HxSize` (`'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'`) | — | 콘텐츠 너비 |
| `maxHeight` | `HxSize` (`'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'`) | — | 최대 콘텐츠 높이 |
| `zIndex` | `number` | `1000` | CSS z-index. 기본값(및 `configHxOverlay`로 설정한 값)은 최소 `10`으로 클램프됨; 인스턴스별 `zIndex` prop은 그대로 사용됨 |
| `hideOnClickBackdrop` | `boolean` | config (`false`) | 배경 클릭 시 오버레이 닫기 |
| `hideOnEscape` | `boolean` | config (`false`) | Escape 키로 오버레이 닫기 |
| `autoGrabFocus` | `boolean` | `true` | 열 때 `[data-hx-first-element]`(또는 첫 번째 포커스 가능 요소)에 포커스; 포커스 가능한 요소가 없으면 콘텐츠 컨테이너에 폴백 |
| `tabTrap` | `boolean` | `true` | `Tab` / `Shift+Tab`이 오버레이 안에서 순환하도록 유지 |

## 프로그래밍 방식 표시 및 숨기기

```tsx
const overlay = useHxOverlay();
overlay.show('confirm', model, handle => {
  // Called once after the instance is mounted; capture the handle here
});
```

- show 콜백은 인스턴스가 마운트되고 포털이 DOM에 존재한 후, 열기 애니메이션이 완료되기 전에 **한 번** 실행됩니다.
- `hide(handle, callback)`은 오버레이가 화면에 있을 때 허용됩니다. 콜백은 `accepted: boolean`을 받으며, 실제로 종료를 시작한 hide에만 `true`입니다. 마운트 프레임 동안(예: show 콜백 안에서) 발행한 hide는 콘솔 경고와 함께 거부되고 `accepted`는 `false`입니다. 열고 즉시 닫기보다 **`show()` 호출 전에** 데이터를 검증하세요.
- 오버레이 콘텐츠 내부에서는 `useHxOverlayInstance().hide(callback)`이 같은 규칙을 따릅니다. 어떤 hx 컨텍스트에서든 `findClosestHxOverlayInstance(useHxContext())?.hide(callback)`으로도 접근할 수 있습니다. 결과가 필요 없으면 패키지에서 내보내는 `AnyUtils.noop`을 전달하세요.

## 포커스와 키보드

열린 오버레이는 키보드를 소유합니다:

- 콘텐츠 컨테이너와 배경은 프로그래밍 방식으로 포커스 가능(`tabindex="-1"`)하므로 빈 영역을 클릭해도 포커스가 오버레이 안에 유지됩니다.
- `Escape`는 `hideOnEscape`가 켜져 있으면 포커스가 콘텐츠, 배경 또는 내부 컨트롤 중 어디에 있든 오버레이를 닫습니다.
- **포털 루트**가 `Tab` / `Shift+Tab` 트랩을 구현합니다(콘텐츠 컨테이너가 아님). 배경에서 앞으로 이동하면 `[data-hx-first-element]`(또는 첫 번째 포커스 가능 요소)로 들어가고, 뒤로 이동하면 마지막 포커스 가능 요소로 들어갑니다.
- 닫을 때 오버레이가 열릴 때 포커스가 있던 요소로 포커스가 돌아가며, 문서에 아직 있는 경우에 한합니다. `HxToast`는 이런 복원을 수행하지 않습니다.
- `HxToast`는 둘 다 옵트아웃합니다(`autoGrabFocus={false} tabTrap={false}`).

## 역할 값

| 역할 | 동작 |
|------|----------|
| `'alert'` | 배경이 있는 중앙 모달 |
| `'dialog'` | 배경이 있는 중앙 모달 |
| `'drawer-left'` | 왼쪽에서 슬라이드인 |
| `'drawer-right'` | 오른쪽에서 슬라이드인 |
| `'drawer-top'` | 위에서 슬라이드인 |
| `'drawer-bottom'` | 아래에서 슬라이드인 |
| `'toast-tl'` | 고정, 왼쪽 위 모서리 |
| `'toast-tr'` | 고정, 오른쪽 위 모서리 |
| `'toast-bl'` | 고정, 왼쪽 아래 모서리 |
| `'toast-br'` | 고정, 오른쪽 아래 모서리 |

## 래퍼 컴포넌트

| 컴포넌트 | 기록되는 역할 | 추가 prop |
|-----------|--------------|------------|
| `HxDialog` | `role="dialog"` | — |
| `HxDrawer` | `position`에서 매핑 | `position: 'top' \| 'right' \| 'bottom' \| 'left'`(기본값 `'right'` 또는 설정의 `drawerPosition`) |

`HxDialog` / `HxDrawer` props는 `role`을 생략합니다.

## 하위 컴포넌트

| 컴포넌트 | 역할 |
|-----------|------|
| `HxOverlayBackdrop` | 애니메이션 전환이 있는 배경; 본문 스크롤 잠금 소유(토스트 역할에서는 건너뜀) |
| `HxOverlayContent` | 콘텐츠 컨테이너; 자동 포커스와 포커스 복원 수행 |
| `HxOverlayPortal` | 오버레이 인스턴스 하나를 `document.body`에 렌더링 |
| `HxOverlayPortalRoot` | 인스턴스별 포털 대상; 탭 트랩도 소유 |
| `HxOverlayInternalContextProvider` | 인스턴스 수준 컨텍스트: `hide`, `hideComplete`, `onHide` / `offHide` |

관찰 가능한 수명 주기 상태는 배경의 `data-hx-overlay-state`에 기록됩니다: `hidden → prepare → active → hide`. `HxOverlayInternalProvider` 내보내기는 없으며 `entering → entered → exiting → exited` 상태 머신도 없습니다.

## 네이티브 DOM 이벤트

배경과 콘텐츠 컴포넌트는 표준 이벤트 핸들러가 아닌 데이터 속성 props만 받습니다. 오버레이 동작은 props로 제어되며, `HxToast`는 추가로 `onDismissed`를 받습니다.

## 전역 설정

```ts
import { configHxOverlay } from '@hxbl/components';
configHxOverlay({
  zIndex: 1000,               // min 10
  hideOnClickBackdrop: false,
  hideOnEscape: false,
  toastDismissDelay: 5000,    // min 2000
  toastPosition: 'top-right',
  drawerPosition: 'right'
});
```

## 사용자 지정 콘텐츠

#### Demo: advanced

```tsx
import {useRef} from 'react';
import {ERO} from '@hxbl/data';
import {HxButton, HxDialog, HxFlex, HxInput, HxLabel, HxPanel, useHxOverlay} from '@hxbl/components';

const model = ERO.reactive({name: ''});

export default () => {
	const overlay = useHxOverlay();
	const handle = useRef<Parameters<ReturnType<typeof useHxOverlay>['hide']>[0] | null>(null);
	const close = () => handle.current && overlay.hide(handle.current, () => void 0);
	return <>
		<HxButton text="Open form dialog" onClick={() => {
			overlay.show('demo-dialog-form', model, instance => {
				handle.current = instance;
			});
		}}/>
		<HxDialog id="demo-dialog-form" width="sm">
			<HxPanel title="Rename" bodyGapY="sm">
				<HxLabel text="New name" gCols={12}/>
				<HxInput $model={model} $field="name" gCols={12}/>
				<HxFlex justifyContent="end" gapX="sm" gCols={12}>
					<HxButton text="Cancel" variant="outline" onClick={close}/>
					<HxButton text="Save" onClick={close}/>
				</HxFlex>
			</HxPanel>
		</HxDialog>
	</>;
};
```


#### Demo: basic

```tsx
import {useRef} from 'react';
import {ERO} from '@hxbl/data';
import {HxButton, HxDialog, HxLabel, useHxOverlay} from '@hxbl/components';

const model = ERO.reactive({});

export default () => {
	const overlay = useHxOverlay();
	const handle = useRef<Parameters<ReturnType<typeof useHxOverlay>['hide']>[0] | null>(null);
	return <>
		<HxButton text="Open dialog" onClick={() => {
			overlay.show('demo-dialog', model, instance => {
				handle.current = instance;
			});
		}}/>
		<HxDialog id="demo-dialog" width="sm" hideOnClickBackdrop hideOnEscape>
			<div style={{display: 'flex', flexDirection: 'column', gap: 12, padding: 20}}>
				<HxLabel text="Dialog content"/>
				<HxButton text="Close" onClick={() => {
					handle.current && overlay.hide(handle.current, () => void 0);
				}}/>
			</div>
		</HxDialog>
	</>;
};
```
