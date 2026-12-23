# 오버레이

오버레이 노드는 `HxOverlay`, `HxDialog`, `HxDrawer`, `HxAlert`, `HxToast` 템플릿을 설명합니다. 표시될 때까지 보이지 않습니다. 모든 템플릿은 고유한 문자열 id로 등록되며 `validatePage`는 중복 id를 보고합니다.

## 템플릿과 명명된 핸들

- 직접 생성자는 명시적 `id`를 받습니다: `dialog({id: 'edit', ...}, children)`.
- 명명된 핸들 단축형은 id를 메서드 이름으로 고정합니다: `dialog.edit(options, children?)`는 id `'edit'`를, `drawer.filters(...)`는 `'filters'`를, `overlay.detail(...)`은 `'detail'`을 등록합니다.
- 기본 alert와 toast 핸들도 같은 방식입니다: `alert.confirm(...)`과 `toast.notice(...)`는 해당 메서드 이름을 등록합니다.
- 프리셋 alert와 toast 핸들은 중첩 메서드를 사용합니다: `alert.question.deleteConfirm(...)`은 id `'deleteConfirm'`을, `toast.info.infoToast(...)`는 id `'infoToast'`를 등록합니다. 프리셋의 별칭 지정도 동작을 유지합니다: `const infoToast = toast.info; infoToast.customHandle(...)`.
- 직접 프리셋 호출(예: `alert.question({...})` 또는 `toast.success({...})`)은 여러 인스턴스가 충돌하지 않도록 여전히 명시적이고 고유한 `id`가 필요합니다.

이벤트 핸들러에서 템플릿을 트리거하세요. 세 번째 인자가 `HxContext`입니다.

```ts
button('Edit', {
	$events: {
		onClick: (_event, model, context) => context.overlay.show('edit', model)
	}
});

dialog.edit({width: 'md', hideOnEscape: true}, [
	input({$field: 'name', $label: 'Name'}),
	button('Save', {
		$events: {
			onClick: (_event, _model, context) => findClosestHxOverlayInstance(context)?.hide(() => (void 0))
		}
	})
]);
```

- `context.overlay.show(id, model)`는 템플릿을 렌더링하고 콘텐츠에 `model`을 전달합니다. 모델이 콘텐츠로 전파되므로 오버레이 안의 페이지 노드는 `$model`을 생략하고 표시된 모델 기준 상대 `$field`를 바인딩할 수 있습니다.
- 외부에서는 show 콜백에 전달된 네이티브 인스턴스 핸들을 사용해 `context.overlay.hide(instanceHandle, callback?)`로 숨깁니다.
- 오버레이 콘텐츠 안에 렌더링되는 닫기 액션은 `@hxbl/components`에서 `findClosestHxOverlayInstance`를 import하고 `findClosestHxOverlayInstance(context)?.hide(...)`를 호출하세요. 컨텍스트 계층을 가장 가까운 오버레이 인스턴스까지 탐색하므로 오버레이 콘텐츠 안에서만 동작하고 오버레이 밖에서는 `undefined`를 반환합니다. 네이티브 인스턴스 핸들의 일반적인 대체재로 사용하지 마세요.

오버레이 노드는 렌더링된 콘텐츠가 지원하는 범위에서 DOM 그룹과 `$tooltip`을 받으며, 템플릿 노드에서 `$model`을 사용할 수 있습니다. `HxCommonProps` 크기/간격 토큰은 상속하지 않습니다.

## `overlay`

생성자: `overlay({id, role, ...options}, children?)` 또는 `overlay.<handle>({role, ...options}, children?)`. 기본 팩토리에서 `id`와 `role`은 필수이며, 핸들 단축형이 `id`를 제공합니다.

명시적 role이 있는 기본 오버레이 템플릿. 필드:

| 옵션 | 타입 | 설명 |
| --- | --- | --- |
| `id` | `string` | 직접 호출 시 필수인 고유 템플릿 id. |
| `role` | `HxOverlayRole` | 필수 role: `alert`, `dialog`, `drawer-top`/`drawer-left`/`drawer-right`/`drawer-bottom`, `toast-tl`/`toast-tr`/`toast-br`/`toast-bl`. |
| `width` | `HxSize` | 오버레이 너비 토큰. |
| `maxHeight` | `HxSize` | 오버레이 최대 높이 토큰. |
| `autoGrabFocus` | `boolean` | 열릴 때 포커스 가져오기. |
| `zIndex` | `number` | 포털 스택 순서. |
| `hideOnClickBackdrop` | `boolean` | 배경 클릭 시 닫기. |
| `hideOnEscape` | `boolean` | Escape로 닫기. |
| `tabTrap` | `boolean` | 오버레이 안에 키보드 포커스 가두기. |

자식은 페이지 콘텐츠를 받고 표시된 모델을 받습니다. DOM 그룹과 `$tooltip`은 오버레이 콘텐츠 컨테이너에 적용됩니다.

```ts
overlay.detail({role: 'dialog', width: 'md', hideOnEscape: true}, [
	flex.vertical({gapY: 'sm'}, [label({$field: 'name'}), button('Close', {$events: {onClick: close}})])
]);
```

## `dialog`

생성자: `dialog({id, ...options}, children?)` 또는 `dialog.<handle>({...options}, children?)`. 직접 호출 시 `id`는 필수입니다.

역할이 `"dialog"`인 모달 대화상자 템플릿. `HxDialog`를 렌더링하며 `width`, `maxHeight`, `autoGrabFocus`, `zIndex`, `hideOnClickBackdrop`, `hideOnEscape`, `tabTrap`을 받습니다. 자식은 표시된 모델을 받으며 DOM 그룹과 `$tooltip`이 대화상자 콘텐츠 컨테이너에 적용됩니다.

```ts
dialog.edit({width: 'md', hideOnClickBackdrop: true}, [
	flex.vertical({gapY: 'sm'}, [
		input({$field: 'name', $label: 'Name'}),
		button('Save', {$events: {onClick: save}})
	])
]);
```

## `drawer`

생성자: `drawer({id, position?, ...options}, children?)` 또는 `drawer.<handle>({position?, ...options}, children?)`. 직접 호출 시 `id`는 필수입니다.

`HxDrawer`로 렌더링되는 가장자리 드로어 템플릿. `dialog`와 같은 표시 필드에 `position`을 더해 받습니다.

| 옵션 | 타입 | 기본값 | 설명 |
| --- | --- | --- | --- |
| `position` | `'top' \| 'right' \| 'bottom' \| 'left'` | `'right'` | 드로어 가장자리. |

```ts
drawer.filters({position: 'bottom', width: 'lg', hideOnClickBackdrop: true}, [
	flex.horizontal({gapX: 'md'}, [label('Filters'), button('Apply', {color: 'primary'})])
]);
```

## `alert`

생성자: `alert({id, kind, message, ...options})`, `alert.<handle>({kind, message, ...options})`, 프리셋 `alert.<preset>({id, message, ...options})`, 프리셋 핸들 `alert.<preset>.<handle>({message, ...options})`.

경고 오버레이 템플릿: 기본 `HxAlert` 또는 미리 만들어진 `HxInfoAlert`, `HxSuccessAlert`, `HxWarnAlert`, `HxErrorAlert`, `HxQuestionAlert` 변형. 프리셋은 `info`, `success`, `warn`, `error`, `question`입니다. 직접 호출에는 `id`가 필요하며, 명명된 기본 및 프리셋 핸들 메서드는 메서드 이름을 id로 사용합니다.

| 옵션 | 타입 | 설명 |
| --- | --- | --- |
| `id` | `string` | 직접 호출 시 필수인 고유 id. |
| `kind` | `HxCalloutKind \| 페이지 콘텐츠` | 프리셋 kind 또는 사용자 정의 아이콘; 기본 팩토리에서 필수. |
| `message` | 페이지 콘텐츠 | 필수 기본 메시지. |
| `leadingFooter`, `tailingFooter` | 페이지 콘텐츠 | 사용자 정의 푸터 버튼; 기본 팩토리 전용. |
| `confirm` | function | `info`, `success`, `warn`, `error` 프리셋의 확인 콜백. |
| `yes` | function | `alert.question`의 필수 확인 콜백. |
| `no` | function | `alert.question`의 선택적 취소 콜백. |
| `width`, `autoGrabFocus`, `zIndex`, `tabTrap` | 오버레이 표시 필드 | 크기, 포커스, 스태킹 옵션. |

alert 닫기는 컴포넌트 의미론을 따릅니다. alert는 배경 클릭이나 Escape로 닫히지 않습니다. 프리셋 변형은 직접 만든 푸터를 대체합니다. 확인에는 `alert.question`을 사용하세요.

```ts
alert.question.deleteConfirm({
	width: 'sm',
	message: 'Delete this order?',
	yes: (_event, model) => remove(model),
	no: () => (void 0)
});
```

## `toast`

생성자: `toast({id, type, message, ...options})`, `toast.<handle>({type, message, ...options})`, 프리셋 `toast.<preset>({id, message, ...options})`, 프리셋 핸들 `toast.<preset>.<handle>({message, ...options})`.

토스트 알림 템플릿: 기본 `HxToast` 또는 미리 만들어진 `HxInfoToast`, `HxSuccessToast`, `HxQuestionToast`, `HxWarnToast`, `HxErrorToast` 변형. 프리셋은 `info`, `success`, `question`, `warn`, `error`입니다. 직접 호출에는 `id`가 필요하며, 핸들 메서드는 메서드 이름을 id로 사용합니다.

| 옵션 | 타입 | 기본값 | 설명 |
| --- | --- | --- | --- |
| `id` | `string` | 직접 호출 시 required | 고유 id. |
| `type` | `HxCalloutKind \| 페이지 콘텐츠` | — | 기본 팩토리의 프리셋 타입 또는 사용자 정의 아이콘. |
| `message` | 페이지 콘텐츠 | — | 필수 메시지. |
| `position` | `'top-left' \| 'top-right' \| 'bottom-left' \| 'bottom-right'` | `'top-right'` | 토스트 모서리. |
| `dismissDelay` | `boolean \| number` | — | 자동 닫기 토글 또는 지연. |
| `onDismissed` | function | — | 닫힘 콜백. |
| `leadingFooter`, `tailingFooter` | 페이지 콘텐츠 | — | 사용자 정의 푸터; 기본 팩토리 전용. |
| `zIndex` | `number` | — | 포털 스택 순서. |

프리셋 토스트는 Dismiss 버튼을 렌더링합니다. `info`, `success`, `question`, `warn`은 기본적으로 자동으로 닫히며 `error`는 열린 상태로 유지됩니다. Toast는 공통 레이아웃 prop을 지원하지 않습니다.

```ts
toast.success.saved({message: 'Order saved'});
toast.error.saveFailed({message: 'Could not save the order'});
```

Toast에는 `width`/`maxHeight`/`hideOnClickBackdrop`/`hideOnEscape`/`tabTrap`/`autoGrabFocus` 필드가 없습니다. [Overlay](/components/overlay), [Alert](/components/alert), [Toast](/components/toast)를 참고하세요.

#### Demo: overlays

```tsx
import {ERO} from '@hxbl/data';
import {findClosestHxOverlayInstance, type HxContext} from '@hxbl/components';
import {alert, button, dialog, flex, input, label, page, renderPage, toast} from '@hxbl/page';

const model = ERO.reactive({
	customer: {name: 'Ada Lovelace', email: 'ada@example.com'},
	lastAction: 'None'
});

const show = (id: string) => (_event: unknown, boundModel: unknown, context: HxContext) => {
	context.overlay.show(id, (boundModel ?? model) as never);
};

const record = (name: string) => (_event: unknown, boundModel: unknown) => {
	if (boundModel != null) {
		const target = boundModel as {lastAction?: string};
		target.lastAction = name;
	}
};

export default () => renderPage(
	page.flex.vertical({gapY: 'md', paddingX: 'md', paddingY: 'md', $model: model}, [
		flex.horizontal({gapX: 'sm', wrap: true, alignItems: 'center'}, [
			button('Edit customer', {$events: {onClick: show('edit')}}),
			button('Delete', {color: 'danger', $events: {onClick: show('deleteConfirm')}}),
			button('Show toast', {variant: 'outline', $events: {onClick: show('savedToast')}})
		]),
		flex.horizontal({gapX: 'sm', alignItems: 'center'}, [
			label('Last action:'),
			label({$field: 'lastAction', color: 'success', opaque: true, paddingX: 'sm', borderRadius: 'sm'})
		]),
		dialog.edit({width: 'md', hideOnClickBackdrop: true, hideOnEscape: true}, [
			flex.vertical({gapY: 'sm'}, [
				input({$field: 'customer.name', $label: 'Name'}),
				input({$field: 'customer.email', $label: 'Email'}),
				flex.horizontal({gapX: 'sm', justifyContent: 'end'}, [
					button('Cancel', {
						variant: 'ghost',
						$events: {onClick: (_event, _model, context) => findClosestHxOverlayInstance(context)?.hide(() => (void 0))}
					}),
					button('Save', {
						color: 'primary',
						$events: {onClick: (_event, _model, context) => findClosestHxOverlayInstance(context)?.hide(() => (void 0))}
					})
				])
			])
		]),
		alert.question.deleteConfirm({
			width: 'sm',
			message: label('Delete this customer?'),
			yes: record('deleted'),
			no: record('kept')
		}),
		toast.success.savedToast({message: label('Customer saved'), onDismissed: record('toast dismissed')})
	])
);
```
