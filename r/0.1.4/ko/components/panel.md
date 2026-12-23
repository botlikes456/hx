# Panel

## 기본 사용법

헤더 제목과 본문 콘텐츠 영역을 갖춘 접을 수 있는 패널입니다.

```tsx
// Simple panel
<HxPanel title="User Information" border borderRadius="md">
  <HxInput $model={form} $field="name" />
  <HxInput $model={form} $field="email" />
</HxPanel>

// Collapsible with scroll restoration
<HxPanel
  title="Advanced Settings"
  collapsible
  defaultCollapsed
  restoreScroll
>
  <HxInput $model={form} $field="apiKey" type="password" />
</HxPanel>

// Grid body layout
<HxPanel title="Details" bodyColumns={12}>
  <HxDiv style={{ gridColumn: 'span 6' }}>Left</HxDiv>
  <HxDiv style={{ gridColumn: 'span 6' }}>Right</HxDiv>
</HxPanel>
```

## Props

| Prop | Type | 기본값 | 설명 |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | 반응형 모델 |
| `$field` | `ModelPath<T> \| HxDataPath` | — | 모델 필드 경로 |
| `title` | `ReactNode` | — | 헤더 제목 콘텐츠 |
| `border` | `boolean` | `true` | 패널 테두리 표시 |
| `borderRadius` | `HxBorderRadius` | `'md'` | 테두리 반경 |
| `collapsible` | `boolean` | `false` | 접기/펼치기 토글 활성화 |
| `defaultCollapsed` | `boolean` | `false` | 접힌 상태로 시작 |
| `restoreScroll` | `boolean` | `true` | 패널이 접힐 때 본문 스크롤을 맨 위로 초기화하여, 다시 펼치면 초기 스크롤 위치에서 시작 |
| `bodyColumns` | `12 \| 15 \| 16` | `12` | 본문 콘텐츠의 CSS 그리드 컬럼 수 |
| `$domHeader` | HTML 속성 | — | 헤더 요소의 추가 속성 |
| `$domBody` | HTML 속성 | — | 본문 요소의 추가 속성 |

헤더 레이아웃 props: `headerJustifyContent`(기본값 `'space-between'`), `headerAlignItems`(`'start'`), `headerAlignContent`(`'start'`), `headerGapX`, `headerGapY`, `headerPaddingX`, `headerPaddingT`, `headerPaddingB`. 본문 레이아웃 props: `bodyJustifyItems`, `bodyJustifyContent`, `bodyAlignItems`, `bodyAlignContent`(모두 `'normal'`), `bodyGapX`, `bodyGapY`, `bodyPaddingX`, `bodyPaddingT`, `bodyPaddingB`. 모든 본문 콘텐츠는 `bodyColumns`개의 컬럼을 가진 CSS 그리드에 배치됩니다.

`$visible`과 `$change`는 `HxStdProps`에서 상속됩니다.

## 하위 컴포넌트

이 내부 컴포넌트들은 패키지 진입점(barrel)에서 **내보내지 않습니다**.

- **`HxPanelHeader`** — 헤더 행: 제목과 전용 고스트 접기 버튼(`data-hx-panel-collapse-button`)이 있습니다. 헤더/제목 자체는 클릭할 수 없으며 `aria-expanded`가 작성되지 않습니다.
- **`HxPanelBody`** — 본문 콘텐츠 영역입니다. 접혀도 계속 마운트된 상태로 유지되며, 루트의 `data-hx-panel-collapsed` CSS가 이를 숨깁니다.
- **`HxPanelProvider`** — 이벤트 기반 컨텍스트: `checkCollapsed`, `collapse`, `expand`, 각각 `on…` / `off…` 리스너가 있습니다.

## 키보드 (접기 모드)

- 접기 **버튼**에서 **Enter / Space** — 접기/펼치기 토글. 제목은 버튼이 아니며 키에 반응하지 않습니다.

## 네이티브 DOM 이벤트

접기 버튼은 버튼 이벤트를 전달하고, 본문은 `<div>` 이벤트를 전달합니다. 그 외의 접기/펼치기는 전용 버튼으로 트리거됩니다.

## 전역 설정

```ts
import { configHxPanel } from '@hxbl/components';
configHxPanel({ border: true, borderRadius: 'md', bodyColumns: 12, restoreScroll: true });
```

## 접을 수 있는 패널

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxInput, HxPanel} from '@hxbl/components';

const model = ERO.reactive({name: ''});

export default () => (
	<div style={{width: 320}}>
		<HxPanel title="Advanced Settings" collapsible defaultCollapsed border borderRadius="md" bodyPaddingX="md" bodyPaddingT="md" bodyPaddingB="md">
			<HxInput $model={model} $field="name" placeholder="Name" gCols={12}/>
		</HxPanel>
	</div>
);
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxInput, HxPanel} from '@hxbl/components';

const model = ERO.reactive({name: '', email: ''});

export default () => (
	<div style={{width: 320}}>
		<HxPanel title="User Information" border borderRadius="md" bodyGapY="sm" bodyPaddingX="md" bodyPaddingT="md" bodyPaddingB="md">
			<HxInput $model={model} $field="name" placeholder="Name" gCols={12}/>
			<HxInput $model={model} $field="email" placeholder="Email" gCols={12}/>
		</HxPanel>
	</div>
);
```
