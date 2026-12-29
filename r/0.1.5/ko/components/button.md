# Button

## 기본 사용법

`<button type="button">`을 렌더링합니다. 폼과 대화상자의 기본 액션 트리거입니다.

```tsx
// Basic click handler
<HxButton text="Submit" onClick={() => submit()} />

// Variants
<HxButton text="Delete" color="danger" variant="outline" onClick={remove} />
<HxButton text="Cancel" variant="ghost" onClick={close} />
<HxButton text="Learn More" variant="link" />

// i18n: static text only resolves with the ~ prefix
<HxButton text="~Common.Save" />

// Model value translated (valueUseI18N only applies when the text comes from $field)
<HxButton $model={form} $field="label" valueUseI18N />

// Reactive disabled
<HxButton text="Save"
          $disabled={{on: 'dirty', handle: (_ev, m) => !m.dirty, default: (m) => !m.dirty}} />

// Model-bound text
<HxButton $model={form} $field="submitLabel" onClick={submit} />
```

## Props

| Prop | Type | 기본값 | 설명 |
|------|------|---------|-------------|
| `text` | `ReactNode` | — | 버튼 레이블 콘텐츠 |
| `color` | `HxColor` | `'primary'` | 색상 구성 |
| `variant` | `'solid' \| 'outline' \| 'ghost' \| 'link'` | `'solid'` | 시각적 스타일 |
| `uppercase` | `boolean` | `true` | CSS `text-transform: uppercase`. 텍스트가 `$field`에서 오면 `valueUseI18N`이 설정되지 않는 한 강제로 꺼짐 |
| `valueUseI18N` | `boolean` | `false` | `$field`가 설정된 경우 모델 필드 값에 i18n 번역 적용. `text` 사용 시 효과 없음 |
| `$model` | `HxObject<T>` | — | 값/disabled 바인딩용 반응형 모델 |
| `$field` | `ModelPath<T> \| HxDataPath` | — | 설정되면 버튼 텍스트를 이 모델 필드에서 읽고 `text`는 무시됨; `valueUseI18N`이 설정되지 않는 한 `uppercase`가 강제로 꺼짐 |
| `$visible` | `VisiblePropValue<T>` | `true` | `$disabled`와 동일한 세 가지 형식 |
| `$disabled` | `DisabledPropValue<T>` | — | 불리언, 마운트 / 부모 재렌더링 시 평가되는 함수, 또는 모델 기반 상태용 `{on, handle}` 모니터 |
| `$change` | `ChangePropValue<T>` | — | 모니터링되는 경로가 변경될 때 `(event, model, context)`로 호출되는 리스너 |

## 네이티브 DOM 이벤트

`onClick`은 Button의 기본 이벤트입니다. 다른 모든 표준 `<button>` 이벤트는 전달되지만 거의 필요하지 않습니다:

`onClick`은 반복 이벤트(AEMT) 메커니즘으로 보호됩니다. 핸들러가 아직 실행 중인 동안 같은 버튼의 두 번째 `click`은 무시됩니다. 동기 핸들러는 반환 시 가드를 해제하고, promise를 반환하는 핸들러는 그 promise가 정착할 때까지 가드를 유지합니다. 가드 규칙은 [Utilities](/components/utilities#repeated-event-guard)를 참고하세요.

**자주 사용됨**: `onClick`.

**사용 가능하지만 보통 불필요함**(컴포넌트가 내부적으로 처리): `$model`/`$disabled`를 통한 value/disabled.

**필요 시 사용 가능**: `onFocus`, `onBlur`, `onKeyDown`, `onKeyUp`, `onMouseEnter`, `onMouseLeave`, `onMouseDown`, `onMouseUp`, `onMouseMove`, `onMouseOver`, `onMouseOut`, `onTouchStart`, `onTouchEnd`, `onTouchMove`, `onPointerDown`, `onPointerUp`, `onPointerEnter`, `onPointerLeave`.

**제외된 네이티브 속성**: `disabled`(`$disabled` 사용), `type`(`"button"`으로 하드코딩), `value`, `color`, `children`, `defaultValue`, `defaultChecked`, `radioGroup`, `prefix`.

다른 모든 표준 `<button>` 속성(`autoFocus`, `form`, `name` 포함)은 전달됩니다.

## 전역 설정

```ts
import { configHxButton } from '@hxbl/components';
configHxButton({ color: 'primary', variant: 'solid', uppercase: true });
```

## 반응형 상태

## 모든 스타일

모든 `color` × `variant` 조합입니다. 버튼은 기본적으로 대문자입니다(`uppercase` prop). `link`는 채우기를 무시하고 인라인 텍스트처럼 동작합니다.

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxButton, HxFlex} from '@hxbl/components';

const model = ERO.reactive({locked: true});

export default () => (
	<HxFlex direction="dir-x" gapX="sm">
		<HxButton $model={model} text="Save" $disabled={{on: 'locked', handle: (_event, m) => Boolean((m as {locked?: boolean}).locked), default: (m) => Boolean((m as {locked?: boolean}).locked)}}/>
		<HxButton text="Force save" variant="outline"/>
	</HxFlex>
);
```


#### Demo: basic

```tsx
import {HxButton} from '@hxbl/components';

export default () => (
	<div style={{display: 'flex', flexWrap: 'wrap', gap: 8}}>
		<HxButton text="Primary"/>
		<HxButton text="Danger" color="danger" variant="outline"/>
		<HxButton text="Ghost" variant="ghost"/>
		<HxButton text="Link" variant="link"/>
		<HxButton text="Disabled" $disabled/>
	</div>
);
```


#### Demo: styles

```tsx
import {Fragment} from 'react';
import {HxButton, HxLabel} from '@hxbl/components';

const colors = ['primary', 'success', 'danger', 'warn', 'info', 'waive'] as const;
const variants = ['solid', 'outline', 'ghost', 'link'] as const;

export default () => (
	<div style={{display: 'grid', gridTemplateColumns: '80px repeat(4, auto)', gap: 8, alignItems: 'center'}}>
		<span/>
		{variants.map(variant => <HxLabel key={variant} text={variant}/>)}
		{colors.map(color => { return <Fragment key={color}>
			<HxLabel text={color}/>
			{variants.map(variant => (
				<HxButton key={variant} text={color} color={color} variant={variant}/>
			))}
		</Fragment>; })}
	</div>
);
```
