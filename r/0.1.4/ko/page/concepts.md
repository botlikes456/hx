# 개념

페이지 DSL은 HX React 컴포넌트의 선언적 형태입니다. 모든 노드는 정확히 하나의 HX 컴포넌트를 렌더링하므로, 페이지 트리는 같은 컴포넌트를 React/JSX로 작성하는 것과 논리적으로 동일합니다. 이 페이지에서는 모든 노드가 공유하는 관례를 설명합니다.

## 페이지는 평범한 데이터 트리

생성자는 `$nodeType` 판별자를 가진 일반 객체를 반환합니다. 컨테이너 자식은 `$children`에 있으며 항상 마지막입니다. 어떤 생성자도 렌더링하지 않으며, 렌더링은 `renderRoot` / `renderPage`에서만 일어납니다.

```ts
page.flex.vertical({gapY: 'md'}, [button('Save')]);
// {
//   $nodeType: '$hx-flex',
//   direction: 'dir-y',
//   gapY: 'md',
//   $children: [{$nodeType: '$hx-button', text: 'Save'}]
// }
```

판별자는 `$` 접두사가 붙어 컴포넌트 prop이나 DOM 속성과 절대 충돌할 수 없습니다. `color`, `variant`, `$disabled` 같은 컴포넌트 prop은 노드의 최상위에 있습니다.

컨테이너 노드는 `flex`, `grid`, `box`, `panel`, `basic`, `overlay`, `dialog`, `drawer`입니다. 다른 컨테이너 유사 노드(`tabs`, 테이블 셀)는 대신 자신의 필드에 중첩 페이지 콘텐츠를 담습니다. 콘텐츠 슬롯은 필드 타입이 `PageContentOrReactNode`인 곳에서 문자열, 숫자, React 요소, 배열, 중첩 페이지 노드를 받습니다.

## 생성자 호출 관례

모든 생성자는 부모 옵션을 먼저, 자식을 마지막에 받습니다. 컴포넌트가 없어도 의미가 있으면 어느 쪽이든 생략할 수 있습니다.

```ts
flex.vertical([...]);                    // children only
flex.vertical({gapY: 'md'});             // options only
flex.vertical({gapY: 'md'}, [...]);      // options then children
```

콘텐츠 우선 인자가 있는 팩토리는 레이블이나 메시지에도 같은 원리를 따릅니다.

| 호출 | 첫 번째 인자 | 참고 |
| --- | --- | --- |
| `button(text, options?)` | 레이블 텍스트 또는 콘텐츠 | `text`는 필수입니다. |
| `label(text?, options?)` | 레이블 텍스트 또는 콘텐츠 | `$model`/`$field`로 바인딩할 때는 `text`를 생략하세요. `label(options)`도 유효합니다. |
| `badge(text?, options?)` | 배지 텍스트 또는 콘텐츠 | `$model`/`$field`로 바인딩할 때는 `text`를 생략하세요. `badge(options)`도 유효합니다. |
| `checkbox(text?, options?)` / `radio(text?, options?)` | 컨트롤 레이블 텍스트 또는 콘텐츠 | 컨트롤에 레이블이 없으면 텍스트를 생략하세요. `checkbox(options)`도 유효합니다. |
| `basic(tag, options?, children?)` | 시맨틱 태그 | `tag`는 `HxBasicTag` 값 중 하나 또는 `fragment`입니다. |
| `icon(name, options?)` | 프리셋 아이콘 이름 | 62개의 내장 아이콘 이름 중 하나를 사용합니다. |
| `input(options)` / `input.text(options)` / `input.pwd(options)` | 옵션만 | 형식 변형은 패턴을 먼저 받습니다: `input.number(pattern, options)`. |
| `callout({kind, message, ...})` | 옵션만 | `callout.<kind>({message, ...})`는 프리셋 종류를 제공합니다. |
| `page.flex.*` / `page.grid.*` | 옵션 및/또는 자식 | 구성된 노드를 페이지 루트로 표시합니다. |

## Prop과 네 가지 그룹

컴포넌트 prop은 노드의 최상위에 평탄화됩니다. 네 가지 그룹은 컴포넌트 prop이 아니라 DOM 관심사나 페이지 수준 구성이므로 분리됩니다.

- `$attrs` — 렌더링된 요소의 통과 DOM 속성.
- `$style` — 인라인 CSS (`CSSProperties`).
- `$events` — `(event, model, context)` 시그니처의 DOM 이벤트 핸들러.
- `$tooltip` — 텍스트, 페이지 콘텐츠 또는 `{content, position, zIndex, showDelay, hideDelay}`.

```ts
button('Export', {
	color: 'primary',
	$attrs: {'data-testid': 'export', 'data-clicks': model => model.clicks ?? 0},
	$style: {letterSpacing: '0.02em'},
	$events: {onClick: (event, model, context) => (void 0)},
	$tooltip: {content: 'Download the current page', position: 'top', showDelay: 100}
});
```

### `$attrs`

`$attrs`는 객체 또는 속성 이름 배열을 받습니다.

- 객체 형태는 HTML 속성을 일반 값에 매핑합니다. `data-*` 속성은 추가로 `(model, context) => value` 함수를 받으며, 모델이 바뀔 때마다 다시 계산됩니다. `data-*` 값에서 `true`는 빈 속성 값으로 렌더링되고, `false`/`null`/`undefined`는 속성을 생략하며, 다른 값은 문자열화됩니다.
- 배열 형태는 모든 속성이 빈 문자열 플래그일 때의 단축형입니다(예: `$attrs: ['data-hx-label-input-embed', 'data-hx-label-input-prefix']`).
- 객체 형태 안에서 `emptyValued`는 빈 문자열로 쓰이는 속성을 나열하므로 한 객체에 플래그와 값 있는 속성을 섞을 수 있습니다.

```ts
$attrs: {
	emptyValued: ['data-hx-label-input-embed', 'data-hx-label-input-prefix'],
	'data-testid': 'price-prefix',
	'data-active': true
}
```

명시적 속성이 `emptyValued`의 같은 이름보다 우선합니다. 사용 가능한 속성 이름은 렌더링된 요소에 따라 다르며, 어휘의 `bases` 섹션이 요소 타입별로 나열합니다.

사용자 정의 스타일이나 컴포넌트 위치 지정에는 `className`보다 `data-*` 속성을 선호하세요. 컴포넌트는 자체 `data-hx-*` 속성도 자동으로 기록합니다(`data-hx-model-path`, `data-hx-visible`, `data-hx-disabled`, 래퍼 마커, 상태 마커, ...). 그렇게 생성된 속성을 `$attrs`로 전달하지 마세요.

### `$events`

핸들러는 `(event, model, context)`를 받습니다.

- `event`는 React 합성 이벤트입니다.
- `model`은 해석된 반응형 모델입니다(명시적 또는 상속; 없으면 `undefined`).
- `context`는 HX 컨텍스트입니다(`overlay`, `checks`, 툴팁, 계층, 테마, 언어).

사용 가능한 `onXxx` 이름은 렌더링된 요소에 따라 다릅니다. 버튼과 레이블의 `onClick` 핸들러는 컴포넌트의 반복 이벤트(AEMT) 가드로 보호됩니다. 핸들러가 아직 실행 중이면 두 번째 클릭은 무시되고, 프로미스를 반환하는 핸들러는 정착할 때까지 가드를 유지합니다.

### `$tooltip`

```ts
$tooltip: 'Plain text';
$tooltip: label('Rich tooltip content');
$tooltip: {content: label('Rich tooltip content'), position: 'top-left', showDelay: 100, hideDelay: 50};
```

객체 형태는 정확히 `content`, `position`, `zIndex`, `showDelay`, `hideDelay`만 받습니다. `content`는 텍스트, 페이지 노드 또는 React 노드일 수 있습니다. 아이콘과 기본 요소는 해당 컴포넌트가 지원하는 DOM 그룹만 받습니다. 자세한 내용은 해당 섹션을 참고하세요.

## 공유 Hx Prop

각 노드는 해당 컴포넌트가 실제로 받는 공유 prop만 나열합니다. 모든 노드에서 사용할 수 있는 것은 아닙니다.

| Prop | 형식 | 의미 |
| --- | --- | --- |
| `$model` | `HxObject` | 노드가 읽고 쓰는 반응형 모델. 컨테이너는 이를(또는 자체 `$field`에서 해석한 하위 모델을) 직계 자식에게 전파합니다. |
| `$field` | 경로 문자열 | 노드의 `$model` 기준 상대 필드 경로; `a.b`, `a.b.[0]`, `./`, `../`, `/abs`를 지원합니다. 해석된 경로는 자동으로 `data-hx-model-path`로 노출됩니다. |
| `$visible` | boolean \| `(model) => boolean` \| monitor | 요소 표시 여부 (기본값 `true`). 숨겨진 요소는 `data-hx-visible="no"`를 받습니다. |
| `$disabled` | boolean \| `(model) => boolean` \| monitor | 요소 비활성화 여부 (기본값 `false`). |
| `$readonly` | boolean \| `(model) => boolean` \| monitor | 입력, 형식 입력, textarea, 날짜시간 피커의 읽기 전용 상태. |
| `$change` | `{on, handle}` \| 규칙 배열 | 모델 변경 리스너; 다시 그리기를 요청하려면 `'repaint'`(또는 이를 포함한 배열)를 반환합니다. |
| 크기 | `minWidth`, `width`, `maxWidth`, `minHeight`, `height`, `maxHeight` | 크기 토큰 (`xs`, `sm`, `md`, `lg`, `xl`). |
| 패딩 | `paddingX`, `paddingY`, `paddingT`, `paddingB` | 패딩 토큰 (`xs`, `sm`, `md`, `lg`, `xl`, `none`). |
| 마진 | `marginX`, `marginY`, `marginT`, `marginR`, `marginB`, `marginL` | 마진 토큰 (`xs`, `sm`, `md`, `lg`, `xl`, `none`). |
| 테두리 | `border`, `borderRadius` | 테두리 플래그와 반지름 토큰. |
| 셀 배치 | `flexGrow`, `flexAlignSelf`, `gridRow`, `gridRowSpan`, `gridColumn`, `gridColumnSpan`, `gridJustifySelf`, `gridAlignSelf` | flex 또는 grid 부모 안에서의 셀 배치. 내부적으로 컴포넌트의 `fGrow` / `gCol` 스타일 prop에 매핑됩니다. |

적용 참고 사항:

- `HxStdProps` 컴포넌트는 `$visible` + `$change`를 추가하고, `HxEditProps`는 `$disabled`를 추가하며, 읽기 전용 필드는 `$readonly`를 추가하고, 단일 필드 폼 컴포넌트는 `$field`가 필수인 `$model`/`$field`를 추가합니다.
- `HxCommonProps`는 크기, 간격, 테두리, 셀 배치 prop을 추가합니다. 노드는 필드 집합에 나열된 대로 DOM 그룹과 `$tooltip`도 받을 수 있습니다.
- `$disabled`는 `flex`, `grid`, `panel`, `tabs`, `table`, `pagination`에 없습니다. 오버레이 노드는 크기/간격 토큰을 받지 않으며 대신 오버레이 전용 필드를 노출합니다.
- `basic` 요소는 `$model`과 DOM 그룹만 받고, `icon`은 마진, `$style`, `data-hx-*` `$attrs`만 받습니다.
- `$model` 전파는 `flex`, `grid`, `box`, `panel`, `tabs`, `basic`을 통과합니다. 명시적 자식 `$model`은 상속된 것을 재정의합니다. 오버레이 템플릿은 `context.overlay.show(id, model)`에 전달된 모델을 받습니다.

### 반응형 상태 형식

boolean, 함수, 모니터 형식은 `$visible`, `$disabled`, `$readonly`에 대해 같은 방식으로 동작합니다.

```ts
$disabled: true;
$disabled: model => model.locked === true;
$disabled: {
	on: 'locked',
	handle: (event, model) => model.locked === true,
	default: false
};
```

함수 형식은 마운트 시와 함수 식별자가 바뀔 때 평가되지만 모델이 바뀔 때는 다시 평가되지 않습니다. 모델 기반 상태에는 모니터 형식을 사용하세요. 모니터에서 `on`은 `$model` 기준 경로 또는 경로 배열이고, `handle`은 새 boolean을 반환하며, `default`는 `handle`을 호출하지 않고 초기 값을 제공합니다. `undefined` 반환은 `$visible`에서는 `true`로, `$disabled`/`$readonly`에서는 `false`로 취급됩니다.

### `$change`

```ts
$change: {
	on: ['order.locked', 'order.status'],
	handle: (event, model, context) => {
		// side effects here
		return 'repaint';
	}
};
```

`$change`는 규칙 또는 규칙 배열을 받습니다. 경로를 구독하려면 `$model`이 해석되어야 합니다. 다시 그리기를 원하지 않으면 `null`, `undefined`, 아무것도 반환하지 않거나 다른 값을 반환하세요.

## 모델 바인딩과 상속

[`@hxbl/data`](/data/overview)의 `ERO.reactive`로 모델을 만들고, 루트 컨테이너를 `$model`로 바인딩한 뒤 자손이 `$field`를 사용하게 합니다.

```ts
const form = ERO.reactive({customer: {name: '', email: ''}});

page.flex.vertical({$model: form}, [
	flex.vertical({$field: 'customer'}, [
		input({$field: 'name', $label: 'Name'}),
		input({$field: 'email', $label: 'Email'})
	])
]);
```

`$field`가 있는 컨테이너는 그 경로를 하위 모델로 해석한 뒤 자식에게 전달하며, 중첩 컨테이너가 전파를 이어 갑니다. 따라서 자손 노드는 `$model`을 생략하고 상속된 모델 기준 `$field`를 사용할 수 있습니다. 경로 문법은 점 경로, 배열 인덱스(`items.[0].name`), 점 상대 경로(`./name`), 부모 상대 경로(`../name`), 절대 경로(`/customer.name`) 형식을 지원합니다.

모델이 바인딩되면 렌더링된 요소는 해석된 경로와 함께 `data-hx-model-path`를 받습니다(예: `data-hx-model-path="customer.name"`). 반응형 모델이 바인딩되지 않으면 생략됩니다.

## With-Label 및 With-Check 래퍼

레이블과 검증을 지원하는 폼 노드는 추가 레이아웃 노드를 요구하는 대신 래퍼 필드를 직접 받습니다.

### With-label 필드

`$label`, `$labelTooltip`, `$labelBox`는 레이블과 배지, 그리고 지원되는 폼 필드에 있습니다. `$label` 또는 `$labelTooltip`이 있으면 노드는 `HxWithLabel`을 통해 렌더링되어 컴포넌트 위에 레이블 행을 추가합니다. 둘 다 없으면 일반 컴포넌트가 렌더링되고 `$labelBox`는 무시됩니다.

```ts
input({
	$field: 'email',
	$label: 'Email',
	$labelTooltip: {content: 'Used for order updates', icon: 'info'},
	$labelBox: {$attrs: {'data-testid': 'email-label-box'}}
});
```

`$labelTooltip.content`는 페이지 콘텐츠입니다. `icon`은 `'required'`(기본값), `'info'`, `'question'` 또는 임의의 사용자 정의 페이지 콘텐츠/React 노드를 선택합니다.

### With-check 필드

`$check`, `alwaysKeepMessageDOM`, `$checkBox`, `$checkMsg`는 with-check 래퍼가 있는 폼 노드에 있습니다. upload는 `$check`와 `$checkMsg`를 지원하지만 `$checkBox`는 지원하지 않습니다.

```ts
input({
	$field: 'email',
	$check: {
		on: 'email',
		handle: (event, model) =>
			model.email ? (model.email.includes('@') ? undefined : 'Invalid email') : 'Email is required'
	},
	alwaysKeepMessageDOM: true
});
```

`$check`는 단일 규칙입니다.

- `on` — 모니터링할 경로; 기본값은 노드의 `$field`입니다. `handle`이 읽는 모든 필드를 나열하세요.
- `handle(event, model, context)` — 통과하려면 `undefined`, 오류 메시지로 문자열, 또는 `{level: 'warn' | 'error', message: ReactNode}`를 반환합니다.
- `scopes` — 수동 `context.checks.check(...)` 디스패치 중 규칙을 실행할 범위를 제한합니다. 값 변경에는 적용되지 않습니다.
- `alwaysKeepMessageDOM` — 레이아웃 흔들림을 막기 위해 메시지 요소를 항상 렌더링합니다.

한 필드의 여러 검사를 하나의 `handle` 안에서 실행하고 첫 번째 실패를 반환하세요.

## 국제화

컴포넌트에 전달되는 문자열은 `~` 접두사가 붙으면 i18n 키입니다(예: `label('~Common.Save')`). `~` 접두사는 설치된 HX 언어 팩을 통해 해석됩니다. 리터럴 물결표는 `\~`로 이스케이프하세요. 모델 바인딩 값은 레이블, 배지, 버튼의 `valueUseI18N`으로 번역을 선택할 수 있습니다.

## 검증과 렌더링

`validatePage(tree)`는 예외를 던지는 대신 발견한 모든 문제를 수집합니다. `renderRoot`와 `renderPage`는 먼저 검증하고, 트리가 유효하지 않으면 모든 문제를 나열하는 `<pre>` 오류 요소를 반환합니다. [런타임과 검증](/page/runtime)을 참고하세요.

#### Demo: model

```tsx
import {ERO} from '@hxbl/data';
import {button, flex, grid, input, label, page, renderPage} from '@hxbl/page';

const model = ERO.reactive({
	customer: {name: 'Ada Lovelace', email: 'ada@example.com', locked: false},
	submitted: false
});

const toggleLock = (_event: unknown, boundModel: unknown) => {
	if (boundModel != null) {
		const target = boundModel as {customer?: {locked?: boolean}};
		if (target.customer != null) {
			target.customer.locked = !target.customer.locked;
		}
	}
};

export default () => renderPage(
	page.flex.vertical({gapY: 'md', paddingX: 'md', paddingY: 'md', $model: model}, [
		flex.horizontal({gapX: 'sm', wrap: true, alignItems: 'center'}, [
			button('Toggle lock', {$events: {onClick: toggleLock}}),
			label('Customer:'),
			label({$field: 'customer.name', color: 'primary', opaque: true, paddingX: 'sm', borderRadius: 'sm'})
		]),
		grid.c12({gapX: 'md', gapY: 'sm', $field: 'customer'}, [
			input({
				$field: 'name',
				gridColumnSpan: 6,
				$label: 'Customer name',
				$labelTooltip: {content: 'Legal name', icon: 'required'},
				$readonly: {on: 'locked', handle: (_event, m) => Boolean((m as {locked?: boolean}).locked), default: false},
				$check: {
					handle: (_event, m) => {
						const name = (m as {name?: string}).name ?? '';
						return name.trim().length >= 3 ? (void 0) : 'At least 3 characters';
					}
				},
				alwaysKeepMessageDOM: true
			}),
			input({
				$field: 'email',
				gridColumnSpan: 6,
				$label: 'Email',
				$disabled: {on: 'locked', handle: (_event, m) => Boolean((m as {locked?: boolean}).locked), default: false},
				$check: {
					handle: (_event, m) => {
						const email = (m as {email?: string}).email ?? '';
						return email.includes('@') ? (void 0) : 'Enter a valid email';
					}
				},
				alwaysKeepMessageDOM: true
			})
		])
	])
);
```
