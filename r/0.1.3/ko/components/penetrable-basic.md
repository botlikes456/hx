# PenetrableBasic 컴포넌트

## 기본 사용법

네이티브 HTML 요소를 감싸고 `$model`을 자동 전파하는 팩토리 생성 컴포넌트입니다. 모든 추가 속성은 기본 DOM 요소에 스프레드됩니다.

```tsx
<HxMain $model={form}>
  <HxHeader>
    <HxH1>Dashboard</HxH1>
  </HxHeader>
  <HxSection style={{paddingInline: 16}}>
    <HxP>Welcome back.</HxP>
  </HxSection>
</HxMain>
```

## 공통 Props

| Prop | Type | 기본값 | 설명 |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | 반응형 모델 (자식에게 자동 전파) |

다른 모든 props는 해당 요소 유형의 네이티브 DOM 이벤트를 포함하여 기본 HTML 요소로 전달됩니다. `ref`도 기본 요소로 전달되므로 이 컴포넌트들을 포커스, 측정 또는 스크롤 대상으로 사용할 수 있습니다.

`paddingX` 같은 디자인 시스템 props는 여기서 **해석되지 않습니다**. `$model`만 소비되며 나머지는 모두 원시 DOM 속성이 됩니다. 레이아웃에는 `style` 또는 `className`을 사용하세요.

팩토리는 `PenetrableBasic(tag)`로 내보내지며, 동일한 `$model` 전파와 ref 전달을 가진 컴포넌트를 반환합니다. 아래 명명된 컴포넌트들은 그 사전 정의된 인스턴스입니다.

## 시맨틱 요소

| 컴포넌트 | 태그 | 컴포넌트 | 태그 |
|-----------|-----|-----------|-----|
| `HxMain` | `<main>` | `HxNav` | `<nav>` |
| `HxHeader` | `<header>` | `HxAside` | `<aside>` |
| `HxFooter` | `<footer>` | `HxSection` | `<section>` |
| `HxArticle` | `<article>` | `HxBlockquote` | `<blockquote>` |

## 일반 요소

| 컴포넌트 | 태그 | 컴포넌트 | 태그 |
|-----------|-----|-----------|-----|
| `HxDiv` | `<div>` | `HxSpan` | `<span>` |

## 제목 요소

| 컴포넌트 | 태그 | 컴포넌트 | 태그 |
|-----------|-----|-----------|-----|
| `HxH1` | `<h1>` | `HxH4` | `<h4>` |
| `HxH2` | `<h2>` | `HxH5` | `<h5>` |
| `HxH3` | `<h3>` | `HxH6` | `<h6>` |

## 텍스트 요소

| 컴포넌트 | 태그 | 컴포넌트 | 태그 |
|-----------|-----|-----------|-----|
| `HxP` | `<p>` | `HxPre` | `<pre>` |
| `HxCode` | `<code>` | | |

## 목록 요소

| 컴포넌트 | 태그 | 컴포넌트 | 태그 |
|-----------|-----|-----------|-----|
| `HxUl` | `<ul>` | `HxLi` | `<li>` |
| `HxOl` | `<ol>` | `HxDl` | `<dl>` |
| `HxDd` | `<dd>` | `HxDt` | `<dt>` |

## HxFragment

DOM 래퍼를 추가하지 않고 `$model`을 자식에게 전파합니다. 여기서 `$model`은 **필수**이며, 전파는 hx 컴포넌트에만 도달합니다. 네이티브 요소는 아무것도 받지 않습니다:

```tsx
<HxFragment $model={form}>
  <HxInput $field="name" />
  <HxInput $field="email" />
</HxFragment>
```

## 페이지 뼈대

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxButton, HxH1, HxHeader, HxMain, HxP, HxSection} from '@hxbl/components';

const model = ERO.reactive({});

export default () => (
	<HxMain $model={model} style={{width: 360}}>
		<HxHeader>
			<HxH1>Dashboard</HxH1>
		</HxHeader>
		<HxSection style={{paddingInline: 16, display: 'flex', flexDirection: 'column', gap: 8}}>
			<HxP>Everything below the header flows in normal document order.</HxP>
			<HxButton text="Get started"/>
		</HxSection>
	</HxMain>
);
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxH1, HxHeader, HxMain, HxP, HxSection} from '@hxbl/components';

const model = ERO.reactive({});

export default () => (
	<HxMain $model={model} style={{width: 360}}>
		<HxHeader>
			<HxH1>Dashboard</HxH1>
		</HxHeader>
		<HxSection style={{paddingInline: 16}}>
			<HxP>Welcome back.</HxP>
		</HxSection>
	</HxMain>
);
```
