# Textarea

## 기본 사용법

여러 줄 텍스트 입력입니다. `<textarea>`를 렌더링합니다.

`HxWithCheckTextarea`는 검증을 추가합니다([WithCheck](/components/with-check) 참고).

```tsx
// Fixed rows
<HxTextarea $model={form} $field="desc" rows={8} placeholder="Enter description" />

// Auto-growing height, capped at 10 rows
<HxTextarea $model={form} $field="notes" autoRows={10} />

// With character counter
<HxTextarea $model={form} $field="bio" charLimit={500} />

// Resizable (dir-x is horizontal, dir-y is vertical)
<HxTextarea $model={form} $field="content" resize="dir-y" />

// Deferred update
<HxTextarea $model={form} $field="summary" emitChangeOnBlur />
```

## Props

| Prop | Type | 기본값 | 설명 |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | 반응형 모델 |
| `$field` | `ModelPath<T> \| HxDataPath` | — | 모델 필드 경로 |
| `selectAll` | `boolean` | `true` | 포커스 시 모든 텍스트 선택 |
| `autoRows` | `boolean \| number` | — | 콘텐츠에 맞게 자동 확장. `true`는 상한 없이 확장; 숫자는 높이를 해당 행 수로 제한하며 `rows`보다 클 때만 적용됨(그렇지 않으면 자동 확장 꺼짐). `true` 모드에서는 CSS `max-height`가 여전히 적용됨 |
| `rows` | `number` | `5` | 초기 표시 행 수. 인스턴스별로 클램프되지 않으며 전역 기본값은 최소 `1`로 클램프됨 |
| `resize` | `'none' \| 'dir-x' \| 'dir-y' \| 'both'` | `'none'` | 사용자 크기 조정 동작; `dir-x`는 가로, `dir-y`는 세로 |
| `placeholder` | `ReactNode` | — | 상자 내부에 렌더링되는 자리 표시자 오버레이이며 네이티브 `placeholder` 속성이 아님. 값이 비어 있는 동안 disabled 및 readonly 상태에서도 표시됨 |
| `charLimit` | `number` | — | textarea 옆에 `<count> / <limit>` 카운터 표시. 표시 전용이며 입력은 잘리지 않음. disabled 또는 readonly이면 숨겨짐 |
| `$domBox` | HTML attributes | — | 래퍼 `<div>`의 추가 속성 |
| `emitChangeOnBlur` | `boolean` | `false` | 모델은 각 변경 시 조용히 기록되며, 변경 이벤트는 blur 또는 Enter 시 발생 |
| `emitChangeDelay` | `number` | `150` | `emitChangeOnBlur`가 `false`일 때 변경 이벤트 발생 전 지연. 음수 값은 0으로 클램프됨 |

`name`은 생략 시 모델 경로를 기본값으로 합니다.

## 네이티브 DOM 이벤트

**자주 사용됨**: `onFocus`, `onBlur`, `onKeyDown`(예: 제출용 Ctrl+Enter).

**사용 가능하지만 보통 불필요함**: `onChange`, `onInput` — 값 변경은 `$model`/`$field` 반응형 바인딩으로 처리됨.

**필요 시 사용 가능**: `onBeforeInput`, `onKeyUp`, `onKeyPress`, `onClick`, `onMouseDown`, `onMouseUp`, `onMouseEnter`, `onMouseLeave`, `onCompositionStart`, `onCompositionEnd`, `onCompositionUpdate`(IME 이벤트는 내부적으로 처리됨), `onTouchStart`, `onTouchEnd`, `onPointerDown`, `onPointerUp`.

**제외된 네이티브 속성**: `disabled`(`$disabled` 사용), `value`, `placeholder`(컴포넌트 `placeholder` prop 사용), `readOnly`(`$readonly` 사용), `rows`(컴포넌트 `rows` prop 사용), `cols`, `wrap`, `children`, `minLength`, `maxLength`, `required`, `color`.

다른 모든 표준 `<textarea>` 속성(`autoFocus`, `spellCheck` 포함)은 전달됩니다.

## 전역 설정

```ts
import { configHxTextarea } from '@hxbl/components';
configHxTextarea({ rows: 5, resize: 'none', selectAll: true });
```

## 자동 확장

## 검증 포함

검증은 변경 시 실행됩니다. 10자 미만이 될 때까지 텍스트를 삭제하세요.

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxTextarea} from '@hxbl/components';

const model = ERO.reactive({notes: ''});

export default () => (
	<div style={{width: 300}}>
		<HxTextarea $model={model} $field="notes" autoRows={10} charLimit={500} placeholder="Type more…"/>
	</div>
);
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxTextarea} from '@hxbl/components';

const model = ERO.reactive({desc: '', bio: ''});

export default () => (
	<div style={{display: 'flex', flexDirection: 'column', gap: 10, width: 300}}>
		<HxTextarea $model={model} $field="desc" rows={4} placeholder="Enter description"/>
		<HxTextarea $model={model} $field="bio" charLimit={200} autoRows={6}/>
	</div>
);
```


#### Demo: with-check

```tsx
import {ERO} from '@hxbl/data';
import {HxWithCheckTextarea} from '@hxbl/components';

const model = ERO.reactive({bio: 'Hello there'});

export default () => (
	<div style={{width: 280}}>
		<HxWithCheckTextarea
			$model={model}
			$field="bio"
			rows={3} placeholder="Tell us about yourself"
			$check={{handle: (_event, m) => ((m as {bio?: string}).bio?.length ?? 0) >= 10 ? void 0 : 'Write at least 10 characters'}}
		/>
	</div>
);
```
