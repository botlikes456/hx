# 런타임과 검증

생성자는 평범한 데이터만 만듭니다. 런타임은 트리를 검증하고 HX React 요소로 렌더링합니다. 공개 진입점은 노드 타입 및 `HxPageRuntime` 클래스와 함께 패키지 루트에서 export됩니다.

## 렌더링

### `renderRoot(node, initializer?)`

트리를 검증하고 렌더링한 뒤 결과를 `HxRoot`로 감싸므로, 추가 provider 설정 없이 반환된 요소를 바로 마운트할 수 있습니다. 루트 노드는 `$hx-flex` 또는 `$hx-grid` 노드여야 합니다(페이지 루트로 표시하려면 `page.flex` 또는 `page.grid` 사용).

```tsx
import {page, button, renderRoot} from '@hxbl/page';
import {createRoot} from 'react-dom/client';

const element = renderRoot(page.flex.vertical({gapY: 'md'}, [button('Save')]));
createRoot(document.getElementById('root')!).render(element);
```

### `renderPage(node, initializer?)`

트리를 검증하고 `HxRoot`로 감싸지 않고 렌더링합니다. 애플리케이션이 이미 `HxRoot`를 제공할 때(예: 앱 셸이나 문서 데모 내부) 사용하세요. `renderRoot`와 `renderPage` 모두 선택적 [`PageInitOptions`](#page-initialization)를 받습니다. 트리가 유효하지 않으면 예외를 던지는 대신 `<pre>` 요소를 반환하며, 요소의 텍스트는 모든 검증 문제를 번호가 매겨진 `Path=..., Message=...` 줄로 나열합니다.

```text
1. Path=$hx-flex[0] > $hx-button, Message=Property[text] must be a non-empty string, a page node or a React element.
```

렌더링은 트리를 재귀적으로 순회합니다. 페이지 노드는 `$nodeType`에 등록된 렌더러로 디스패치되고, 배열과 콘텐츠 슬롯은 재귀적으로 렌더링되며, React 노드는 변경 없이 통과합니다.

### 페이지 초기화

`renderRoot(node, initializer?)`와 `renderPage(node, initializer?)`는 페이지 수준 비동기 설정을 위한 `PageInitOptions` 객체를 받습니다.

| 옵션 | 타입 | 동작 |
| --- | --- | --- |
| `authorize` | `() => Promise<PageAuthorization>` | 선택. 현재 권한을 해석하여 모델 fetch에 전달. |
| `params` | `() => PageParameters` | 선택. 페이지 파라미터를 동기적으로 읽어 모델 fetch에 전달. |
| `model` | `(params?, auth?) => Promise<M extends object>` | 선택. 페이지 모델을 fetch; 결과는 렌더링 전에 루트 `$model`로 연결됨. |
| `ReadyPage` | `FC<ReadyPageProps>` | 선택. 초기화가 대기 중일 때 `{page}`를 렌더링. |
| `ErrorPage` | `FC<ErrorPageProps>` | 선택. `authorize`, `params`, `model`이 예외를 던지면 `{page, error, reload}`를 렌더링; `reload()` 호출은 초기화를 재설정하고 재시도. |
| `Page` | `FC<PageProps>` | 선택. 기본 `PageWithHxRoot`(`renderRoot`용) 또는 `PageWithoutHxRoot`(`renderPage`용)를 대체하는 고급 래퍼; `{page, options}`를 받음. |

```tsx
import {ERO} from '@hxbl/data';
import {page, input, label, renderPage} from '@hxbl/page';

const tree = page.flex.vertical({gapY: 'md', $model: ERO.reactive({name: ''})}, [
	label({$field: 'name'}),
	input({$field: 'name'})
]);

const element = renderPage(tree, {
	authorize: () => authService.current(),
	params: () => ({orderId: 'SO-1001'}),
	model: async (params, auth) => {
		await Promise.resolve();
		return api.loadOrder(params.orderId, auth);
	},
	ReadyPage: () => label('Loading...'),
	ErrorPage: ({error, reload}) => button('Retry', {
		$events: {onClick: reload}
	})
});
```

초기화는 페이지가 마운트될 때 실행되고 `page` prop이 바뀔 때마다 재설정/재실행됩니다. `authorize`, `params`, `model`은 그 순서대로 실행되며, 실패하면 오류 상태를 설정하고 페이지 대신 `ErrorPage`를 렌더링합니다. 검증은 초기화 전에 실행되므로, 자손이 `$field`를 바인딩하는 페이지는 (위처럼) 자리 표시 루트 `$model`을 가져야 하거나 검증을 비활성화해야 합니다.

## 검증

### `validatePage(tree)`

생성자로 만든 트리나 일반 데이터로 작성한 트리를 검증하고 예외를 던지는 대신 모든 문제를 수집합니다. 반환된 수집기는 `result()`를 가집니다.

```ts
import {validatePage} from '@hxbl/page';

const {valid, errors} = validatePage({
	$nodeType: '$hx-flex',
	direction: 'dir-y',
	$children: [{$nodeType: '$hx-button'}]
}).result();

// valid === false
// errors === [{
//   path: '$hx-flex[0] > $hx-button',
//   message: 'Property[text] must be a non-empty string, a page node or a React element.'
// }]
```

`$nodeType`이 없는 노드는 노드 경로 자체를 보고합니다.

```ts
validatePage({
	$nodeType: '$hx-flex',
	direction: 'dir-y',
	$children: [{type: '$hx-button'}]
}).result();
// errors[0] === {path: '$hx-flex[0]', message: 'Node.$nodeType must be a non-empty string.'}
```

결과 형태는 다음과 같습니다.

```ts
interface PageContentNodeValidationResult {
	readonly valid: boolean;
	readonly errors: readonly {readonly path: string; readonly message: string;}[];
}
```

경로는 실패한 노드와 필드를 식별합니다. 루트 경로는 루트 `$nodeType`이고, 자식은 `parent[index] > $hx-child`로 주소가 지정되며, 중첩 필드는 `parent.field` 또는 `parent > $tooltip > $hx-child`를 사용합니다.

검증 검사:

- 노드 형태 및 `$nodeType` 존재 여부와 등록 여부; 알 수 없는 노드 타입은 `Unknown node type "..."`를 보고.
- 필수 필드, 필드 타입, 열거 값, 리터럴 값, 콘텐츠 값(비어 있지 않은 문자열, 페이지 노드, React 노드, 배열).
- 반응형 상태, 변경 규칙, 검증 규칙, 툴팁 키/위치/지연, DOM 그룹(`$attrs`/`$style`/`$events`), with-label/with-check 필드.
- 모델 바인딩: 조상 컨테이너가 모델 전파로 제공하지 않는 한 `$model`이 필요하며, 단일 필드 폼 노드에는 `$field`가 필요.
- 오버레이 템플릿 id: id는 전체 페이지 트리에서 고유해야 하며(같은 노드 객체가 두 번 참조되어도 중복으로 거부됨), 순회 중 모델 데이터와 React 요소는 무시.

### 구성 스위치

검증과 `[hx-page]` AI 안내 콘솔 메시지는 프로덕션 밖에서 기본적으로 활성화되고 프로덕션에서는 비활성화됩니다(`NODE_ENV=production` 또는 `import.meta.env.PROD` / `MODE=production`). 프로덕션에서 `validatePage(tree).result()`는 트리를 순회하지 않고 `{valid: true, errors: []}`를 반환하며, `renderPage` / `renderRoot`는 바로 렌더링합니다.

```ts
import {configHxPageAiGuidance, configHxPageValidation} from '@hxbl/page';

configHxPageValidation({enabled: true});   // force validation in production
configHxPageAiGuidance({enabled: false});  // silence console guidance
configHxPageValidation({enabled: undefined}); // restore the environment default
```

안내 메시지는 검증 성공 여부와 무관하게, 검증 스위치와 독립적으로 각 검증 또는 렌더링 시 기록됩니다.

## Export와 타입

패키지 루트(`@hxbl/page`)는 다음을 export합니다.

- 생성자: `page`, `flex`, `grid`, `box`, `separator`, `badge`, `callout`, `basic`, `icon`, `button`, `label`, `input`, `textarea`, `checkbox`, `radio`, `mCheckbox`, `mRadio`, `select`, `mSelect`, `optionsLabel`, `datetime`, `date`, `time`, `upload`, `actions`, `buttonBar`, `pagination`, `panel`, `tabs`, `table`, `overlay`, `dialog`, `drawer`, `alert`, `toast`, `rc`, `hxc`.
- 상수: `ICON_NAMES`.
- 런타임: `renderRoot`, `renderPage`, `validatePage`, `configHxPageValidation`, `configHxPageAiGuidance`, `HxPageRuntime`.
- 타입: `PageContentNode`, `PageContentOrReactNode`, `PageContentNodeValidationResult`, `PageContentNodeValidationError`, `PageInitOptions`, `PageProps`, `ReadyPageProps`, `ErrorPageProps`, `PageAuthorization`, `PageParameters`, `FlexNode`, `GridNode`, `InputNode`, `TableNode` 같은 노드 및 옵션 타입과 컴포넌트별 노드/옵션 타입.

`HxPageRuntime`은 export된 런타임 헬퍼 뒤의 클래스입니다. 노드 레지스트리(`register(type, render, validate)`), `validatePage` / `renderPage` / `renderRoot` / `renderContent` / `renderNode` 메서드, 노드 팩토리 헬퍼(`buildContentNode`, `isContentNode`, `isReactNode`, `isChildrenNodes`, `isNodeOptions`), 공유 헬퍼(`resolveAttrs`, `resolveDomAttrs`, `buildDomGroup`, `buildReactProps`, `renderTooltip`, `renderWithLabelTooltip`, `buildWithLabelProps`, `validateDomGroup`, `validateTooltip`, `validateContentValue`, `validateChildren`, ...)를 가집니다. 일반 페이지는 이를 직접 호출할 필요가 없으며, 고급 통합과 사용자 정의 노드 작업을 위해 공개되어 있습니다.

#### Demo: validation

```tsx
import {callout, flex, label, page, renderPage, validatePage} from '@hxbl/page';

const invalidResult = validatePage({
	$nodeType: '$hx-flex',
	direction: 'dir-y',
	$children: [{$nodeType: '$hx-button', text: ''}]
}).result();

const validResult = validatePage(
	page.flex.vertical([label('Valid page')])
).result();

export default () => renderPage(
	page.flex.vertical({gapY: 'sm', paddingX: 'md', paddingY: 'md'}, [
		label(`Valid tree: ${String(validResult.valid)}`),
		label(`Invalid tree: ${String(invalidResult.valid)}`),
		label(`Errors found: ${String(invalidResult.errors.length)}`),
		flex.vertical({gapY: 'xs'}, invalidResult.errors.map(error => callout.error({
			message: label(`${error.path} — ${error.message}`)
		})))
	])
);
```
