# Label

## 기본 사용법

호버/활성 상태와 선택적 모델 바인딩이 있는 스타일 지정 텍스트 레이블입니다. `<span>`을 렌더링합니다.

```tsx
<HxLabel text="Username" />
<HxLabel text="~Common.Price" />

// Model-bound with value format converter
<HxLabel $model={form} $field="price" format="nf2" />

// Interactive states
<HxLabel text="Click me" clickable hoverable onClick={handleClick} />
<HxLabel text="Selected" active />
```

## Props

| Prop | Type | 기본값 | 설명 |
|------|------|---------|-------------|
| `text` | `ReactNode` | — | 레이블 콘텐츠. i18n 키에는 `~` 접두사 사용; 리터럴 앞 `~`를 표시하려면 `\~`로 작성. `$model`과 `$field`가 모두 지정되면 무시됨 |
| `color` | `HxColor` | — | 텍스트 색상 |
| `opaque` | `boolean` | — | 텍스트 뒤에 불투명 배경 표시 |
| `clickable` | `boolean` | — | `cursor: pointer` 스타일 |
| `hoverable` | `boolean` | — | 호버 시각 효과 활성화 |
| `hovered` | `boolean` | — | 호버 상태 강제 (제어됨) |
| `active` | `boolean` | — | 활성/눌림 상태 강제 (제어됨) |
| `borderRadius` | `HxBorderRadius` | — | 테두리 반경 |
| `valueUseI18N` | `boolean` | `false` | `$model` / `$field`에서 읽은 값에 i18n 적용. 정적 `text`는 대신 `~` 접두사로 해석됨 |
| `format` | `HxFormats` | — | 모든 레이블 텍스트(정적 `text` 포함)에 적용되는 포맷 변환기. 사전 정의된 코드(`ng` / `nf0`-`nf6`(영어 그룹화), `df` / `tf` / `dtf`) 또는 `(value) => ReactNode` 함수; 사전 정의된 코드의 로컬라이즈된 변형을 포함한 다른 모든 코드는 먼저 `HxFmt.install(code, func, languageCode?)`로 등록해야 함 |
| `paddingX` | `HxLabelPaddingX` | — | 가로 패딩 (`HxPadding` 또는 `'text-indent'`) |
| `paddingY` | `HxPadding` | — | 세로 패딩 |
| `indent` | `boolean` | — | `paddingX="text-indent"`와 동일하게 콘텐츠를 양쪽에 인라인 들여쓰기 유지 |
| `singleLineEllipsis` *(데이터 속성)* | — | — | prop이 아님; 입력은 텍스트 전용 레이블에 `data-hx-label-single-line-ellipsis`를 설정하여 넘칠 때 한 줄 + 말줄임표로 렌더링되도록 함(요소 자식은 기본 flex 레이아웃 유지) |
| `data-hx-label-input-embed` *(데이터 속성)* | — | — | 입력 상자 접두사/접미사 내부에 임베드된 레이블용 사용자 설정 마커; 높이, 패딩, 상태 색상을 주변 입력 상자에 연결(컴포넌트도 자체 임베드 레이블을 위해 내부적으로 설정) |
| `data-hx-label-input-prefix` / `data-hx-label-input-suffix` *(데이터 속성)* | — | — | 입력의 선행/후행 측에 임베드된 텍스트 레이블용 사용자 설정 마커; `data-hx-label-input-embed`가 필요하며 표준 가로 패딩을 추가(아이콘 레이블 옆 아이콘을 향하는 측에서는 4px로 축소)하고 같은 측의 연속 텍스트 레이블 간 중복된 왼쪽 패딩을 제거. 아이콘 레이블에는 사용하지 마세요 |
| `data-hx-label-svg-icon` *(데이터 속성)* | — | — | 아이콘 전용 임베드 레이블용 사용자 설정 마커; 레이블을 정사각형으로 크기 지정하고 아이콘을 가운데 정렬. `data-hx-label-input-embed`가 필요하며 접두사/접미사 마커와 함께 사용하면 안 됨 |
| `$model` | `HxObject<T>` | — | 반응형 모델 |
| `$field` | `ModelPath<T> \| HxDataPath` | — | 바인딩되면 `text` 대신 모델 필드 값을 표시 |

## 네이티브 DOM 이벤트

모든 `<span>` 이벤트가 전달됩니다. `clickable` 또는 `hoverable`이 활성화된 경우 유용합니다: `onClick`, `onMouseEnter`, `onMouseLeave`. 그렇지 않으면 Label은 보통 표시 전용이며 이벤트 리스너가 필요하지 않습니다.

## 전역 설정

모든 `HxLabel`의 기본값을 설정합니다. 기본값은 렌더링 시점에 읽히므로 구성이 전역적으로 즉시 적용됩니다. 레이블에 전달된 prop이 항상 우선합니다.

```ts
import { configHxLabel } from '@hxbl/components';

configHxLabel({
  valueUseI18N: true,       // default: false
  paddingX: 'md',           // default: none, HxPadding only (the 'text-indent' mode is a component-prop value)
  paddingY: 'xs',           // default: none, HxPadding
});
```

## 상호작용 상태

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxFlex, HxLabel} from '@hxbl/components';

const model = ERO.reactive({price: 1234.5});

export default () => (
	<HxFlex direction="dir-y" gapY="xs" alignItems="start">
		<HxLabel $model={model} $field="price" format="nf2"/>
		<HxLabel text="Clickable" clickable/>
		<HxLabel text="Selected" active/>
	</HxFlex>
);
```


#### Demo: basic

```tsx
import {HxLabel} from '@hxbl/components';

export default () => (
	<div style={{display: 'flex', gap: 16, alignItems: 'center'}}>
		<HxLabel text="Username"/>
		<HxLabel text="Clickable" clickable/>
		<HxLabel text="Selected" active/>
	</div>
);
```
