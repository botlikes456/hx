# 표시

표시 노드는 읽기 전용 콘텐츠를 렌더링합니다. 텍스트, 상태 태그, 콜아웃 배너, 옵션 표시 텍스트입니다. 기저 컴포넌트가 허용하는 범위에서 공유 `$model`/`$field` 바인딩, 반응형 상태, DOM 그룹을 지원합니다.

## `label`

생성자: `label(text?, options?)` 또는 `label(options)`. `$model`/`$field`를 통해 모델에 레이블이 바인딩될 때는 텍스트를 생략할 수 있습니다.

`label`은 `HxLabel`을 렌더링합니다. 정적 텍스트, 모델 값, 또는 중첩 페이지 노드/React 노드를 표시합니다.

| 옵션 | 타입 | 기본값 | 설명 |
| --- | --- | --- | --- |
| `text` | 페이지 콘텐츠 | — | 텍스트, 페이지 노드 또는 React 노드; `~`로 시작하는 문자열은 i18n 키입니다. |
| `color` | `HxColor` | — | 텍스트 색상 토큰 (`primary`, `success`, `warn`, `danger`, `info`, `waive`). |
| `opaque` | `boolean` | — | `color`를 사용한 불투명 배경 렌더링. |
| `clickable` | `boolean` | — | 클릭 가능 스타일 활성화. |
| `hoverable` | `boolean` | — | 호버 스타일 활성화. |
| `hovered` | `boolean` | — | 포인터와 무관하게 호버 상태 강제. |
| `active` | `boolean` | — | 레이블을 활성으로 표시. |
| `indent` | `boolean` | — | 양쪽에 인라인으로 콘텐츠 들여쓰기. |
| `valueUseI18N` | `boolean` | `false` | `$model`/`$field`로 바인딩된 값에 i18n 번역 실행. |
| `format` | `HxFormats` | — | 바인딩된 값 포맷 (`df`, `nf0`, `nf2`, ...); i18n 번역을 재정의합니다. |
| `$label`, `$labelTooltip`, `$labelBox` | with-label 필드 | — | `$label` 또는 `$labelTooltip`이 설정되면 `HxWithLabel`을 통해 레이블을 렌더링. |

모델 바인딩 레이블은 `$model`/`$field`를 받으며 `$disabled`, `$visible`, `$change`를 지원합니다. `data-hx-label-single-line-ellipsis` 같은 시나리오 스타일 훅은 `$attrs`로 전달하는 선택적 `data-hx-*` 속성입니다. 기저 컴포넌트의 자세한 내용은 [Label 컴포넌트](/components/label)를 참고하세요.

```ts
label('User name');
label('~Common.Save');
label({$field: 'createdAt', format: 'df', color: 'primary'});
label(createElement('em', null, 'Rich text'));
label('Reminder', {$label: 'Field', $labelTooltip: {content: 'Info', icon: 'info'}});
```

## `badge`

생성자: `badge(text?, options?)` 또는 `badge(options)`. `$model`/`$field`로 바인딩될 때는 텍스트를 생략할 수 있습니다.

상태 태그, 카운트, 주석을 위한 `HxLabel` 기반 배지입니다.

| 옵션 | 타입 | 기본값 | 설명 |
| --- | --- | --- | --- |
| `text` | 페이지 콘텐츠 | — | 배지 텍스트, 페이지 노드 또는 React 노드. `$model`과 `$field`가 설정되면 대신 모델 값에서 배지 텍스트를 가져옵니다. |
| `color` | `HxColor` | `'primary'` | 배지 색상 테마. |
| `variant` | `'solid' \| 'outline' \| 'dashed'` | `'solid'` | 시각 스타일. |
| `size` | `'sm' \| 'std'` | `'sm'` | 배지 크기. |
| `borderRadius` | `'none' \| 'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl' \| 'round'` | `'round'` | 모서리 반지름, 필 반지름 포함. |
| `paddingX` | `HxLabelPaddingX` | `'md'` | 가로 패딩, 레이블 들여쓰기에 맞추기 위한 `text-indent` 포함. |
| `clickable`, `hoverable`, `hovered`, `active` | `boolean` | — | 상호작용 스타일 플래그. |
| `indent` | `boolean` | — | 양쪽에 인라인으로 콘텐츠 들여쓰기. |
| `valueUseI18N` | `boolean` | `false` | `$model`/`$field`로 바인딩된 모델 값 번역. |
| `format` | `HxFormats` | — | 바인딩된 값 포맷; i18n 번역을 재정의합니다. |
| `$label`, `$labelTooltip`, `$labelBox` | with-label 필드 | — | `HxWithLabel`을 통해 감싸기. |

배지는 `$disabled`, `$visible`, `$change`를 지원합니다. [Badge 컴포넌트](/components/badge)를 참고하세요.

```ts
badge('Active', {color: 'success', variant: 'outline'});
badge({$field: 'status', color: 'info', variant: 'outline'});
badge('1,234', {format: 'nf0', color: 'warn'});
```

## `callout`

생성자: `callout({kind, message, ...options})`와 프리셋 팩토리 `callout.info`, `callout.success`, `callout.question`, `callout.warn`, `callout.error`.

아이콘과 메시지가 있는 배너입니다. 기본 형태는 `kind`가 필요하며, `HxCalloutKind` 프리셋 값(`info`, `success`, `question`, `warn`, `error`) 또는 사용자 정의 아이콘 페이지 노드/React 노드일 수 있습니다. 프리셋 팩토리는 kind를 채우고 `message`만 요구합니다.

| 옵션 | 타입 | 기본값 | 설명 |
| --- | --- | --- | --- |
| `kind` | `HxCalloutKind` \| 페이지 콘텐츠 | — | 기본 팩토리에서 필수. 프리셋 kind 또는 사용자 정의 아이콘 노드. |
| `message` | 페이지 콘텐츠 | — | 필수. 아이콘 옆에 표시되는 콘텐츠. |
| `justifyContent`, `alignItems`, `alignContent` | flex 정렬 값 | — | 콜아웃 컨테이너의 flex 정렬. |
| `gapX`, `gapY` | `HxGap` | — | 콜아웃 내부 간격. |

또한 표준 `HxFlex` 공통 prop(크기, 패딩, 마진, 테두리, 셀 배치), `$model`, DOM 그룹, `$tooltip`을 받습니다.

```ts
callout.info({message: 'Saved successfully.'});
callout({
	kind: icon('magnifying-glass'),
	message: label('Results are limited to the last 90 days'),
	border: true,
	borderRadius: 'md'
});
```

[Callout 컴포넌트](/components/callout)를 참고하세요.

## `optionsLabel`

생성자: `optionsLabel({options, $field, ...options})`. `options`와 `$field`는 필수이며 `$model`은 상속될 수 있습니다.

모델에서 선택된 옵션(또는 선택된 옵션 목록)의 표시 텍스트를 렌더링합니다. [폼 옵션과 피커](/page/form-options)에 설명된 공유 옵션 소스를 받습니다.

- `options` — `{value, label, selectedLabel?, $visible?, $disabled?}`의 정적 배열, 또는 동기/비동기 함수 `(model, context) => options`.
- `optionsDependsOn` — 변경 시 동적 옵션을 다시 불러오는 경로.
- `onOptionsChange` — `'none'` 또는 `'clear'` 또는 매핑 함수.
- `optionsOnLoadKey`, `noOptionsKey`, `optionNotFoundKey` — 로딩, 빈 상태, 찾을 수 없음 상태의 페이지 콘텐츠(기본값은 i18n 키 `~HxCommon.SelectOptionsOnLoad`, `~HxCommon.SelectNoOptions`, `~HxCommon.SelectOptionNotFound`).
- `$label`, `$labelTooltip`, `$labelBox` — with-label 래퍼.

```ts
optionsLabel({
	$field: 'status',
	options: [
		{value: 'open', label: 'Open'},
		{value: 'closed', label: 'Closed'}
	],
	$label: 'Status'
});
```

[Options Label 컴포넌트](/components/options-label)를 참고하세요.

#### Demo: display

```tsx
import {ERO} from '@hxbl/data';
import {badge, callout, flex, label, optionsLabel, page, renderPage} from '@hxbl/page';

const model = ERO.reactive({status: 'open', total: 1234});

export default () => renderPage(
	page.flex.vertical({gapY: 'md', paddingX: 'md', paddingY: 'md', $model: model}, [
		flex.horizontal({gapX: 'sm', wrap: true, alignItems: 'center'}, [
			label('Status:', {color: 'primary', opaque: true, paddingX: 'sm', borderRadius: 'sm'}),
			label({$field: 'status'}),
			badge({$field: 'status', color: 'info', variant: 'outline'}),
			badge({$field: 'total', format: 'nf0', color: 'warn'}),
			optionsLabel({
				$field: 'status',
				options: [
					{value: 'open', label: label('Open')},
					{value: 'closed', label: label('Closed')}
				],
				$label: 'Selected status'
			})
		]),
		callout.info({message: 'Preset callout built with callout.info.', border: true, borderRadius: 'md'}),
		callout.warn({message: label('Custom page content inside a callout banner.'), border: true, borderRadius: 'md'}),
		callout.success({message: 'Saved successfully.', border: true, borderRadius: 'md'})
	])
);
```
