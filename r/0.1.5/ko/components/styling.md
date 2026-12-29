# 스타일링 시스템

hx 스타일은 일반 CSS 사용자 지정 속성이며, 토큰, 요소별 슬롯, 데이터 속성 기반 상태로 구성됩니다. CSS-in-JS, 런타임 스타일 생성, 클래스 이름 API는 없습니다. 컴포넌트의 공개 스타일링 표면은 **데이터 속성**과 **그들이 읽는 사용자 지정 속성**입니다.

이 페이지는 그 구조를 설명합니다. 색상 값과 테마 파일은 [Theming](/components/theming)을 참고하세요.

---

## 캐스케이드와 범위

라이브러리의 모든 스타일시트는 캐스케이드 레이어 안에서 가져옵니다:

```css
@layer hx;
```

레이어 안에서 `src/styles/`는 네 부분으로 나뉩니다:

| 부분 | 역할 |
|------|------|
| `variables/` | `div[data-hx-root], div[data-hx-portal-root]`에 선언된 디자인 토큰 |
| `common/` | 모든 컴포넌트가 공유하는 요소별 슬롯 규칙 (색상, 배경, 테두리, 패딩, 여백, 간격, 너비, 높이, 전환, 가시성) |
| `components/<name>/` | 컴포넌트별 모듈(`base`, `hover`, `active`, `focus`, `disabled`, `readonly`, ...) |
| `reset/` | 두 루트에 대한 범위 지정 리셋과 `data-hx-reset-styles`로 활성화되는 선택적 페이지 리셋 |

라이브러리가 `@layer hx`에 있으므로 **레이어가 없는** 애플리케이션 규칙은 특이도 트릭이나 `!important` 없이도 모든 hx 규칙을 이깁니다. 앱도 레이어를 사용한다면 `hx` 뒤에 선언하여 같은 결과를 얻으세요.

`div[data-hx-root]`와 `div[data-hx-portal-root]` 바깥의 어떤 것도 라이브러리가 스타일링하지 않으며, 포털은 루트와 함께 테마가 적용됩니다.

---

## 토큰

모든 디자인 결정은 토큰입니다. 토큰은 두 루트에 선언된 일반 사용자 지정 속성이므로 어디서나 상속되며 어떤 조상에서든 읽거나 재정의할 수 있습니다.

| 그룹 | 예시 |
|-------|----------|
| 테마 색상 6종 (`primary` `success` `danger` `warn` `info` `waive`) | `--hx-color-primary`, `--hx-color-hover-danger`, `--hx-color-contrast-warn`, `--hx-border-color-focus-info` |
| 표면 | `--hx-bg-color`, `-hover`, `-active`, `-disabled`, `-readonly`, `-empty-table-cell`, `-shade` |
| 텍스트 | `--hx-text-color`, `-strong`, `-placeholder`, `-assistant`, `-disabled`, `-readonly`, `-weekend` |
| 테두리와 반경 | `--hx-border-color`, `-light`, `-fix`, `--hx-border-radius-*`, `--hx-border-width-*` |
| 간격 | `--hx-padding-x-*`, `--hx-padding-y-*`, `--hx-margin-*`, `--hx-gap-*` |
| 크기 | `--hx-size-*`, `--hx-width-*`, `--hx-height-*` |
| 타이포그래피 | `--hx-font-*`, `--hx-line-height-*`, `--hx-text-height-*` |
| 모션 | `--hx-transition-*`, `--hx-animation-*` |
| 오버레이 | `--hx-bg-color-backdrop`, `--hx-color-backdrop-contrast`, `--hx-color-box-shadow` |

파생 토큰은 입력을 자동으로 따릅니다: `--hx-border-color-hover`는 `var(--hx-border-color-hover-primary)`로 정의되고, disabled/readonly 테두리 색상은 런타임에 `--hx-border-color`와 `--hx-text-color-disabled`를 혼합하여 생성됩니다.

---

## 슬롯: `--hx-*-this`와 `--hx-*-this-default`

스타일링 슬롯에 참여하는 각 요소는 다음 순서로 세 수준에서 슬롯을 파생합니다:

```css
color: var(--hx-color-this, var(--hx-color-this-default, revert));
```

1. `--hx-color-this` — **소비자 재정의**. 한 요소만 컴포넌트 CSS를 건드리지 않고 재정의하려면 요소(인라인 또는 클래스)에 설정합니다.
2. `--hx-color-this-default` — **컴포넌트 기본값**. 컴포넌트 자체 규칙이 설정하며, 이것이 `primary` 버튼을 파란색으로 만듭니다.
3. 폴백 — 색상은 `revert`(상속), 배경은 `transparent`, 간격은 `0` 등.

같은 패턴이 배경(`--hx-bg-color-this`), 테두리 색상(`--hx-border-color-this`), 패딩, 여백, 간격, 너비, 높이, 테두리 반경, 테두리 너비, 전환, display에 존재합니다. 아이콘 유사 내부는 크기 슬롯을 사용합니다.

기억할 두 가지 결과:

- 컴포넌트 변형은 `-this-default`를 할당하는 규칙일 뿐입니다. 요소의 `-this`를 재정의하면 변형과 무관하게 이깁니다.
- disabled 상태는 자체 쌍인 `--hx-color-disabled-this` / `-default`를 사용하므로 요소를 비활성화해도 활성 색상을 잃지 않습니다.

---

## 상태는 데이터 속성에서 옵니다

props는 컴포넌트별 `HxDataPropToAttrValueComputer`에 의해 `data-hx-*` 속성으로 컴파일됩니다. CSS는 클래스 이름을 절대 읽지 않으며 속성을 키로 사용합니다:

| 속성 | 기록 주체 | 소비 방식 |
|-----------|------------|-------------|
| `data-hx-color`, `data-hx-variant` | `color` / `variant` props | `--hx-color-polychrome-this`를 일치하는 역할 토큰에 매핑 |
| `data-hx-padding-x`, `-padding-y`, `-padding-t`, `-padding-b`, `-margin-*`, `-gap-*` | 간격 props | 해당 요소의 슬롯 값 할당 |
| `data-hx-disabled`, `data-hx-readonly` | `$disabled` / `$readonly` | disabled/readonly 슬롯 값으로 교체 |
| `data-hx-visible` | `$visible` | 언마운트 없이 숨김 |
| `data-hx-focus` | 포커스 관리 | 포커스 링 규칙 |
| `data-hx-theme` | 테마 컨텍스트 | 테마 파일의 토큰 블록 선택 |

속성 계약은 단방향입니다. 라이브러리가 설정하고, 애플리케이션 CSS가 이를 매칭할 수 있습니다. 앱 코드에서 이름을 바꾸지 마세요.

상호작용 상태는 속성 또는 의사 클래스 기반입니다: `:hover`, `:focus`, `:active`, `[data-hx-disabled]`, `[data-hx-readonly]`, `[data-hx-focus]`. 컴포넌트별 상태 모듈은 `base.css` 옆에 있습니다(`hover.css`, `active.css`, `focus.css`, `disabled.css`, `readonly.css`).

---

## 재정의: 세 가지 수준

작업을 수행하는 가장 좁은 수준을 선택하세요.

**1. 토큰 수준(전역 또는 하위 트리).** 사용자 지정 속성은 상속되므로 래퍼 하나가 내부의 모든 색조를 바꿉니다:

```tsx
<div style={{'--hx-color-primary': '#7c3aed'}}>
  <HxButton text="Solid" />
  <HxButton text="Outline" variant="outline" />
</div>
```

**2. 슬롯 수준(요소 하나).** 한 요소만 변경해야 할 때 `-this` 슬롯을 직접 재정의하세요:

```tsx
<HxButton text="Solid" style={{'--hx-color-primary': '#7c3aed'}} />
```

**3. 규칙 수준(구조).** 토큰이 다루지 않는 것에는 데이터 속성과 매칭되는 레이어 없는 CSS를 작성하세요:

```css
div[data-hx-root] div[data-hx-table] div[data-hx-table-header-cell] {
  font-size: 13px;
}
```

처음 두 가지를 선호하세요. 토큰과 슬롯은 내부 마크업 변경에도 살아남지만 규칙 수준 선택자는 그렇지 않을 수 있습니다.

---

## `configHx*`를 통한 전역 기본값

컴포넌트 기본값은 CSS 없이도 구성할 수 있습니다. 각 컴포넌트는 `configHx<Name>` 함수를 내보내며, 레이아웃/스타일 기본값이 속성 컴퓨터에 적용됩니다:

```ts
import {configHxButton, configHxBox} from '@hxbl/components';

configHxButton({variant: 'outline', uppercase: false});
configHxBox({border: true});
```

프로젝트 전반의 관례에는 이것을, 시각적 값에는 토큰/슬롯을 사용하세요.

---

## RTL과 논리적 속성

모든 간격 및 위치 지정 규칙은 논리적 속성(`margin-inline-start`, `padding-block-end`, `inset-inline-end`, ...)을 사용합니다. 같은 스타일시트가 LTR과 RTL을 모두 구동하며, 쓰기 방향은 문서(`dir`)에서 오고 포털이 이를 상속합니다. 테마 파일과 컴포넌트 규칙은 왼쪽/오른쪽을 하드코딩하지 않습니다.

---

## 테마 연결

테마는 `data-hx-theme`으로 게이트된 토큰 재정의 블록입니다. 슬롯이 토큰을 지연적으로 읽으므로 속성을 전환하면 React를 다시 렌더링하지 않고 모든 컴포넌트의 색조가 바뀝니다. 기본 제공 테마, 사용자 지정 테마 골격, `HxThemeContext`는 [Theming](/components/theming)을 참고하세요.

---

## 함정

- `!important`를 사용하지 마세요. 캐스케이드 레이어가 이미 레이어 없는 규칙에 우선권을 줍니다.
- 내부 DOM 구조(클래스, 중첩 깊이)에 의존하지 마세요. 대신 데이터 속성을 대상으로 하세요.
- `paddingY` / `marginY` 단축 props는 컴포넌트가 자체 위/아래 기본값을 선언하는 곳에서 가려집니다. `HxBox`에서는 `paddingT`와 `paddingB`를 함께 사용하세요.
- 테마 토큰 파일은 값만 재정의합니다. 컴포넌트가 `variables/` 밖에 리터럴을 하드코딩하면 테마가 닿을 수 없습니다. 테마별로 패치하기보다 이런 누수를 보고하세요.


#### Demo: token-override

```tsx
import type {CSSProperties} from 'react';
import {HxButton, HxFlex, HxLabel} from '@hxbl/components';

const brand = {'--hx-color-primary': '#7c3aed'} as CSSProperties;

export default () => (
	<HxFlex direction="dir-y" gapY="sm" alignItems="start">
		<HxLabel text="Default primary"/>
		<HxFlex direction="dir-x" gapX="sm">
			<HxButton text="Solid"/>
			<HxButton text="Outline" variant="outline"/>
		</HxFlex>
		<HxLabel text="Same buttons inside a wrapper with --hx-color-primary overridden"/>
		<div style={brand}>
			<HxFlex direction="dir-x" gapX="sm">
				<HxButton text="Solid"/>
				<HxButton text="Outline" variant="outline"/>
			</HxFlex>
		</div>
	</HxFlex>
);
```
