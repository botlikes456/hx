# 탈출구

대부분의 HX 컴포넌트에는 전용 페이지 노드가 있습니다. 나머지는 두 탈출구가 담당합니다. `hxc`는 HX prop 관례를 따르는 HX 컴포넌트용이고, `rc`는 표준 React 컴포넌트나 네이티브 태그용입니다.

## `hxc`

생성자: `hxc(component, options?, children?)`.

페이지 공유 prop을 가진 HX React 컴포넌트를 렌더링합니다. `component`는 필수입니다(컴포넌트 타입 또는 태그 이름). 옵션은 자동으로 나뉩니다.

- 노드에 저장되는 공유 HX 필드: `$model`, `$field`, `$visible`, `$change`, `$disabled`, `$readonly`, `minWidth`/`width`/`maxWidth`/`minHeight`/`height`/`maxHeight`, `paddingX`/`paddingY`/`paddingT`/`paddingB`, `marginX`/`marginY`/`marginT`/`marginR`/`marginB`/`marginL`, `border`, `borderRadius`, `flexGrow`/`flexAlignSelf`, `gridRow`/`gridRowSpan`/`gridColumn`/`gridColumnSpan`/`gridJustifySelf`/`gridAlignSelf`, `$attrs`, `$style`, `$events`, `$tooltip`.
- 그 밖의 모든 옵션은 `props`에 남아 변경 없이 컴포넌트에 전달됩니다.

컴포넌트는 HX 스타일 prop을 받습니다. `$model`/`$field`, 반응형 상태, HX 공통 레이아웃 토큰, DOM 그룹, 렌더링된 툴팁입니다. `$children`은 페이지 콘텐츠로 렌더링되어 React children으로 전달됩니다. `$model`을 생략하면 부모 HX 레이아웃 컨테이너가 일반적인 모델 전파를 통해 제공할 수 있습니다. `hxc` 자체는 전파 경계가 아니지만 스스로 전파를 추가하지도 않습니다.

```ts
import {HxInput} from '@hxbl/components';
import {hxc, page} from '@hxbl/page';

const tree = page.flex.vertical({$model: form}, [
	hxc(HxInput, {$field: 'name', placeholder: 'Name', paddingX: 'sm'})
]);
```

`hxc`는 시맨틱 생성자가 없는 HX 컴포넌트에만 사용하세요. `hxc`는 공유 필드, 컴포넌트 존재 여부, `props` 형태, DOM 그룹을 검증합니다. `input(...)` 같은 시맨틱 생성자가 항상 더 낫습니다. 노드를 문서화하고, 올바른 래퍼를 선택하고, 컴포넌트별 prop을 최상위에 노출합니다.

## `rc`

생성자: `rc(component, props?, children?)`.

HX prop 처리가 없는 표준 React 컴포넌트나 네이티브 태그를 위한 고급 탈출구입니다. `props`는 그대로 전달되며, children은 페이지 콘텐츠로 렌더링되어 위치 인자 children으로 전달됩니다. `component`는 필수입니다(컴포넌트 타입, `forwardRef`/`memo` 컴포넌트 또는 태그 이름).

```ts
import {button, rc, page} from '@hxbl/page';

const tree = page.flex.vertical([
	rc('span', {className: 'muted', 'data-testid': 'muted-text'}, ['Rendered by React']),
	button(rc('strong', null, ['Bold label']))
]);
```

`rc`는 HX prop, `$model`/`$field`, `$attrs`, `$style`, `$events`, `$tooltip`을 해석하지 않습니다. `props`와 렌더링된 children만 전달합니다. HX 컴포넌트에는 `hxc`를 쓰고, 시맨틱 생성자가 있는 HX 컴포넌트에는 그 생성자를 우선하세요.

#### Demo: escape

```tsx
import {ERO} from '@hxbl/data';
import {HxInput} from '@hxbl/components';
import {flex, hxc, label, page, rc, renderPage} from '@hxbl/page';

const model = ERO.reactive({name: 'Ada Lovelace'});

export default () => renderPage(
	page.flex.vertical({gapY: 'md', paddingX: 'md', paddingY: 'md', $model: model}, [
		hxc(HxInput, {
			$field: 'name',
			placeholder: 'Name',
			paddingX: 'sm',
			$attrs: {'data-testid': 'escape-hx-input'}
		}),
		flex.horizontal({gapX: 'xs', alignItems: 'center'}, [
			label('Rendered by rc:'),
			rc('strong', {'data-testid': 'escape-rc-text'}, ['rich React content'])
		])
	])
);
```
