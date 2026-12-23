# 폼 입력

폼 컨트롤 노드는 반응형 모델에 직접 바인딩됩니다. `$field`는 필수이며 읽고 쓸 경로를 지정하고, `$model`은 조상 컨테이너(`flex`, `grid`, `box`, `panel`, `tabs`, `basic`)에서 상속될 때 생략할 수 있습니다. 달리 명시하지 않는 한 모두 `$visible`, `$disabled`, `$change`, [개념](/page/concepts)에 설명된 with-label 필드와 with-check 필드를 지원합니다.

## `input`

생성자: `input(options)`, `input.text(options)`, `input.pwd(options)`.

- `input`은 `type`을 `HxInput`에 맡기고, `input.text`는 `text`를 쓰며, `input.pwd`는 `password`를 씁니다.
- `input.number(pattern, options)`, `input.integer(pattern, options)`, `input.datetime(pattern, options)`는 아래에 설명하는 형식 입력 팩토리이며, 같은 `input` 네임스페이스 객체에서도 사용할 수 있습니다.

| 옵션 | 타입 | 기본값 | 설명 |
| --- | --- | --- | --- |
| `$model` | `HxObject` | — | 반응형 모델; 상속될 수 있음. |
| `$field` | string | required | 바인딩할 필드 경로. |
| `placeholder` | 페이지 콘텐츠 | — | 비어 있을 때 표시되는 플레이스홀더; 문자열은 `~key` i18n 의미를 유지합니다. |
| `prefix`, `suffix` | 페이지 콘텐츠 배열 | — | HxInputBox 래퍼 안에서 입력 앞/뒤에 표시되는 콘텐츠. |
| `selectAll` | `boolean` | `true` | 포커스 시 모든 텍스트 선택. |
| `emitChangeOnBlur` | `boolean` | `false` | 블러 또는 Enter에서만 모델 갱신; 그 외에는 `emitChangeDelay` 적용. |
| `emitChangeDelay` | `number` | `150` | 커밋 전 디바운스 지연(밀리초); 음수 값은 `0`으로 고정. |
| `toModel` | `(value, context) => any` | — | 표시 값을 저장 모델 값으로 변환. |
| `fromModel` | `(value, context) => string` | — | 모델 값을 표시 값으로 변환. |
| `$box` | DOM 그룹 객체 | — | HxInputBox 래퍼 div의 `$attrs` / `$style` / `$events`. |
| `$check`, `alwaysKeepMessageDOM`, `$checkBox`, `$checkMsg` | with-check 필드 | — | with-check 래퍼와 검증 메시지. |
| `$label`, `$labelTooltip`, `$labelBox` | with-label 필드 | — | 입력 위의 레이블 행. |

렌더링은 올바른 HX 컴포넌트를 자동으로 선택합니다. 일반 `HxInput`, `HxWithCheckInput`, 또는 해당하는 `HxWithLabel` / `HxWithLabel(HxWithCheckInput)` 조합입니다.

### 내장 접두/접미 레이블

내장 장식에는 콘텐츠를 `label(...)`로 감싸고 선택적 스타일 훅을 `$attrs`로 전달합니다.

```ts
input.number('@ngd8f2x', {
	$field: 'price',
	$label: 'Price',
	prefix: [
		label(icon('house'), {$attrs: ['data-hx-label-input-embed', 'data-hx-label-svg-icon']}),
		label('$', {$attrs: ['data-hx-label-input-embed', 'data-hx-label-input-prefix']})
	],
	suffix: [
		label('USD', {$attrs: ['data-hx-label-input-embed', 'data-hx-label-input-suffix']})
	]
});
```

- `data-hx-label-input-embed` — 접두/접미 안의 모든 내장 `HxLabel`.
- `data-hx-label-input-prefix` / `data-hx-label-input-suffix` — 해당 방향의 텍스트 레이블만 (아이콘 레이블은 제외). 같은 방향의 인접 텍스트 레이블은 중복 패딩을 자동으로 제거합니다.
- `data-hx-label-svg-icon` — 아이콘 전용 내장 레이블; `data-hx-label-input-embed`하고만 결합하세요.
- 속성에 값이 필요하면 플래그에 `emptyValued`를 사용하는 객체 형태를 쓰세요.

같은 속성은 모두 `HxInputBox`를 통해 렌더링되므로 `input`과 형식 입력 노드에서도 동작합니다. [Input 컴포넌트](/components/input)와 [Format Input](/components/format-input)을 참고하세요.

## 형식 입력

생성자:

```ts
input.number(pattern, options);    // @n... number pattern or parsed number pattern
input.integer(pattern, options);   // @i... integer pattern or parsed integer pattern
input.datetime(pattern, options);  // @d... datetime pattern or parsed datetime pattern
```

패턴이 첫 번째 인자이며 `options`에서 `$field`가 필수입니다. `input`과 같은 공통 입력 옵션(`placeholder`, `prefix`, `suffix`, `selectAll`, `emitChangeOnBlur`, `emitChangeDelay`, `toModel`, `fromModel`, `$box`, `$check` 필드, `$label` 필드)을 받고 다음을 추가합니다.

| 옵션 | 타입 | 기본값 | 설명 |
| --- | --- | --- | --- |
| `pattern` | 패턴 문자열 또는 파싱된 패턴 | required | `@n...`, `@i...`, `@d...` 패턴. |
| `valueFormat` | `HxDateTimeRelatedFormat` | — | 날짜시간 패턴 모델 값 형식; 날짜시간 패턴에서만 유효. |
| `defaultValue` | 시간 기본값 | — | 날짜시간 패턴 기본 부분; 날짜시간 패턴에서만 유효. |
| `charPlaceholderOnEmpty` | `boolean` | — | 날짜시간 패턴 입력이 비어 있을 때 밑줄 플레이스홀더 표시; 날짜시간 패턴에서만 유효. |

검증은 패턴별 옵션도 확인합니다. `valueFormat`, `defaultValue`, `charPlaceholderOnEmpty`는 숫자 및 정수 패턴에서 거부됩니다. 노드는 `HxFormatInput` 또는 필요에 따라 with-check / with-label 조합을 렌더링합니다.

```ts
input.number('@ngd8f2x', {$field: 'price', $label: 'Unit price'});
input.integer({type: 'integer', min: 0, max: 999, padZero: true}, {$field: 'quantity', $label: 'Quantity'});
input.datetime('@d/ymd :hns', {
	$field: 'createdAt',
	valueFormat: 'y-m-dTh:n:s',
	defaultValue: 'y2026m1d1h0n0s0',
	charPlaceholderOnEmpty: true
});
```

패턴 문법은 [Format Input](/components/format-input) 문서를 참고하세요.

## `textarea`

생성자: `textarea(options)`. `$field`는 필수이며 `$model`은 상속될 수 있습니다.

| 옵션 | 타입 | 기본값 | 설명 |
| --- | --- | --- | --- |
| `rows` | `number` | `5` | 초기 표시 행 수. |
| `autoRows` | `boolean \| number` | — | 자동 확장 동작; 숫자는 행 상한을 설정. |
| `resize` | `'none' \| 'both' \| 'dir-x' \| 'dir-y'` | `'none'` | CSS 크기 조정 동작. |
| `charLimit` | `number` | — | 최대 문자 수. |
| `placeholder` | 페이지 콘텐츠 | — | 플레이스홀더 텍스트. |
| `selectAll` | `boolean` | `true` | 포커스 시 모든 텍스트 선택. |
| `emitChangeOnBlur` | `boolean` | `false` | 블러/Enter에서만 커밋. |
| `emitChangeDelay` | `number` | `150` | 디바운스 지연(밀리초). |
| `$box` | DOM 그룹 객체 | — | 래퍼 div의 DOM 그룹; 검증이 있으면 `$checkBox`가 여기에 병합됩니다. |
| `$check`, `alwaysKeepMessageDOM`, `$checkBox`, `$checkMsg` | with-check 필드 | — | 검증 래퍼와 메시지. |
| `$label`, `$labelTooltip`, `$labelBox` | with-label 필드 | — | 레이블 행. |

`HxTextarea`, `HxWithCheckTextarea`, 또는 with-label 조합을 렌더링합니다. [Textarea](/components/textarea)를 참고하세요.

## `checkbox`

생성자: `checkbox(text?, options?)` 또는 `checkbox(options)`. `$field`는 필수이며 `$model`은 상속될 수 있습니다.

| 옵션 | 타입 | 기본값 | 설명 |
| --- | --- | --- | --- |
| `text` | 페이지 콘텐츠 | — | 레이블 텍스트, 페이지 노드 또는 React 노드; 선택적 첫 생성자 인자. |
| `values` | `HxCheckboxValuePair` | `[true, false]` | 체크/해제 값 쌍. 세 번째 요소는 모델 값이 체크되었는지 판정하는 술어입니다. |
| `enterToSwitchValue` | `boolean` | `false` | Enter가 값을 토글하는지 여부. |
| `spaceToSwitchValue` | `boolean` | `true` | Space가 값을 토글하는지 여부. |
| `$check` 필드 | with-check 필드 | — | 검증 래퍼와 메시지. |
| `$label` 필드 | with-label 필드 | — | 레이블 행. |

```ts
checkbox('Accept terms', {
	$field: 'accepted',
	$check: {handle: (_event, model) => (model.accepted ? undefined : 'Required')}
});
checkbox('Newsletter', {$field: 'newsletter', values: ['Y', 'N']});
```

`HxCheckbox` 또는 `HxWithCheckCheckbox`를 선택적 with-label 감싸기와 함께 렌더링합니다. [Checkbox](/components/checkbox)를 참고하세요.

## `radio`

생성자: `radio(text?, options?)` 또는 `radio(options)`. `$field`는 필수이며 `$model`은 상속될 수 있습니다.

| 옵션 | 타입 | 기본값 | 설명 |
| --- | --- | --- | --- |
| `text` | 페이지 콘텐츠 | — | 레이블 텍스트, 페이지 노드 또는 React 노드; 선택적 첫 생성자 인자. |
| `values` | `HxRadioValuePair` | `[true, false]` | 체크/해제 값 쌍, 선택적으로 술어 포함. |
| `allowUnchecked` | `boolean` | `false` | 이미 선택된 라디오를 해제할 수 있게 허용. |
| `enterToSwitchValue` | `boolean` | `false` | Enter가 라디오를 선택하는지 여부. |
| `spaceToSwitchValue` | `boolean` | `true` | Space가 라디오를 선택하는지 여부. |
| `$check` 필드 | with-check 필드 | — | 검증 래퍼와 메시지. |
| `$label` 필드 | with-label 필드 | — | 레이블 행. |

```ts
radio('Standard', {$field: 'tier', values: ['standard', 'gold']});
radio('Gold', {$field: 'tier', values: ['gold', 'standard'], allowUnchecked: true});
```

`HxRadio` 또는 `HxWithCheckRadio`를 선택적 with-label 감싸기와 함께 렌더링합니다. [Radio](/components/radio)를 참고하세요.

#### Demo: inputs

```tsx
import {ERO} from '@hxbl/data';
import {checkbox, flex, grid, icon, input, label, page, radio, renderPage, textarea} from '@hxbl/page';

const model = ERO.reactive({
	name: 'Ada Lovelace',
	password: 'hunter2',
	price: 1234.5,
	quantity: 12,
	createdAt: '2026-01-15T10:30:00',
	notes: '',
	accepted: true,
	newsletter: 'Y',
	tier: 'gold'
});

export default () => renderPage(
	page.flex.vertical({gapY: 'md', paddingX: 'md', paddingY: 'md', $model: model}, [
		grid.c12({gapX: 'md', gapY: 'md'}, [
			input({$field: 'name', gridColumnSpan: 6, $label: 'Name', placeholder: 'Your name'}),
			input.pwd({$field: 'password', gridColumnSpan: 6, $label: 'Password', placeholder: 'Password'}),
			input.number('@ngd8f2x', {
				$field: 'price',
				gridColumnSpan: 6,
				$label: 'Price',
				$labelTooltip: {content: 'Formatted amount', icon: 'info'},
				prefix: [
					label(icon('house'), {$attrs: ['data-hx-label-input-embed', 'data-hx-label-svg-icon']}),
					label('$', {$attrs: ['data-hx-label-input-embed', 'data-hx-label-input-prefix']})
				],
				suffix: [label('USD', {$attrs: ['data-hx-label-input-embed', 'data-hx-label-input-suffix']})]
			}),
			input.integer({type: 'integer', min: 0, max: 999}, {
				$field: 'quantity',
				gridColumnSpan: 6,
				$label: 'Quantity'
			}),
			input.datetime('@d/ymd :hns', {
				$field: 'createdAt',
				gridColumnSpan: 6,
				valueFormat: 'y-m-dTh:n:s',
				charPlaceholderOnEmpty: true,
				$label: 'Created at'
			}),
			textarea({
				$field: 'notes',
				gridColumnSpan: 6,
				rows: 3,
				autoRows: 6,
				resize: 'dir-y',
				placeholder: 'Add notes',
				$label: 'Notes'
			})
		]),
		flex.horizontal({gapX: 'lg', wrap: true, alignItems: 'center'}, [
			checkbox('Accept terms', {
				$field: 'accepted',
				$check: {handle: (_event, m) => ((m as {accepted?: boolean}).accepted ? (void 0) : 'Required')},
				alwaysKeepMessageDOM: true
			}),
			checkbox('Newsletter', {$field: 'newsletter', values: ['Y', 'N']}),
			radio('Standard', {$field: 'tier', values: ['standard', 'gold']}),
			radio('Gold', {$field: 'tier', values: ['gold', 'standard'], allowUnchecked: true})
		])
	])
);
```
