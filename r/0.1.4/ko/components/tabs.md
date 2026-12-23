# Tabs

## 기본 사용법

헤더 탐색과 본문 전환이 있는 탭 콘텐츠입니다. 각 탭은 `content` 배열의 객체로 정의됩니다.

활성 탭 표시기와 헤더 스크롤은 논리적 오프셋을 사용합니다. RTL 방향에서는 탭이 오른쪽에서 왼쪽으로 배치되고, 표시기는 인라인 시작(오른쪽) 가장자리에서 위치하며, 오버플로 더 보기 탭 드롭다운은 인라인 끝(왼쪽) 가장자리에 고정됩니다.

```tsx
<HxTabs
  $model={form}
  content={[
    { mark: 'general', header: 'General', body: <GeneralTab />, defaultActive: true },
    { mark: 'security', header: 'Security', body: <SecurityTab /> },
    { mark: 'billing', header: 'Billing', body: <BillingTab />,
      $disabled: {on: 'canBill', handle: (_ev, m) => !m.canBill, default: (m) => !m.canBill} },
  ]}
  border
  borderRadius="md"
  contentPaddingX="lg"
  restoreScroll
/>
```

## Props

| Prop | Type | 기본값 | 설명 |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | 모든 탭 본문에 전달되는 반응형 모델 |
| `$field` | `ModelPath<T> \| HxDataPath` | — | 중첩 모델 필드 경로 |
| `content` | `HxTab[]` | **필수** | 탭 정의 배열 |
| `border` | `boolean` | `false` | 헤더 스트립과 콘텐츠 영역 주위에 테두리 표시; 켜면 슬라이딩 활성 표시기가 숨겨짐 |
| `borderRadius` | `HxTabsBorderRadius` | — | 테두리 반경 |
| `contentPaddingX` | `HxTabsPaddingX` | — | 본문 가로 패딩. 12px 폴백은 `padding-x`와 `padding-y`가 모두 설정되지 않은 경우에만 적용됨 |
| `contentPaddingT` | `HxTabsPaddingT` | — | 본문 위쪽 패딩 |
| `contentPaddingB` | `HxTabsPaddingB` | — | 본문 아래쪽 패딩 |
| `contentContainerType` | `'block' \| 'flex' \| 'grid'` | `'grid'` | 탭 본문 콘텐츠의 CSS display |
| `restoreScroll` | `boolean` | `true` | 이전에 본 탭으로 돌아갈 때 스크롤 위치 복원 |

## HxTab 정의

`content`의 각 요소:

| Prop | Type | 필수 | 설명 |
|------|------|----------|-------------|
| `mark` | `string` | 아니요 | 프로그래밍 방식 탐색에 사용되는 고유 식별자이자 `data-hx-tab-mark` 값 |
| `header` | `ReactNode` | 아니요 | 탭 헤더에 렌더링되는 콘텐츠 |
| `body` | `ReactNode` | 아니요 | 이 탭이 활성일 때 렌더링되는 콘텐츠 |
| `defaultActive` | `boolean` | 아니요 | 처음 활성인 탭; 그렇지 않으면 첫 번째 탭이 활성 |
| `$visible` | `VisiblePropValue<T>` | 아니요 | 불리언, 마운트 / 부모 재렌더링 시 평가되는 함수, 또는 `{on, handle}` 모니터. 숨겨진 탭은 `data-hx-visible="no"`로 계속 렌더링되며 본문은 마운트된 상태로 유지되어(비활성 본문은 `display: none`) 탭 상태가 보존됩니다. 숨겨진 탭은 오버플로 더 보기 드롭다운에 절대 포함되지 않으며 `active()`를 포함해 활성화할 수 없습니다. 활성 탭이 숨겨지면 활성화가 가장 가까운 사용 가능한 탭으로 자동 이동합니다 |
| `$disabled` | `DisabledPropValue<T>` | 아니요 | 불리언, 마운트 / 부모 재렌더링 시 평가되는 함수, 또는 `{on, handle}` 모니터 — 선택할 수 없음; 활성 탭이 비활성화되면 같은 방식으로 자동 이동 |

## 하위 컴포넌트

내부 `HxTabsHeader` / `HxTabsBody` / `HxTabHeader` / `HxTabBody`는 패키지 진입점(barrel)에서 **내보내지 않습니다**.

- **`HxTabsHeader`** — 슬라이딩 활성 표시기와 오버플로 "더 보기" 선택기를 포함한 탭 헤더 행
- **`HxTabsBody`** — 모든 탭 본문의 컨테이너
- **`HxTabHeader`** — 개별 탭 헤더 (클릭 또는 키보드로 전환)
- **`HxTabBody`** — 개별 탭 본문; 비활성 본문은 마운트된 상태로 유지되며 `display: none`으로 숨겨짐

## 키보드 탐색

- **Enter / Space** — 포커스된 탭 헤더 활성화
- **Tab** — 브라우저의 일반 순서를 사용해 헤더 행 / 활성 탭 콘텐츠로 포커스 이동

그룹 수준의 Arrow Left / Right 탐색은 없습니다. 각 헤더는 자체 탭 정지점입니다.

## 훅

- `useHxTabs()` — 이벤트 기반 컨테이너 컨텍스트: `getActiveMarkAndIndex`, `checkActive`, `checkActiveable`, `active`, `doActive`, `activeChanged`, 각각 `on…` / `off…` 리스너
- `useHxTabHeader()` — 이벤트 기반 탭 헤더 컨텍스트: `checkActive`, `active`, 리스너 등록만
- `useHxTabBody()` — 이벤트 기반 탭 본문 컨텍스트: `checkActive`, `checkActiveable`, `active({markOrIndex, activeCheck?, activeableCheck?})` — 탭 내부의 컴포넌트가 탭을 직접 활성화할 수 있게 함

이 훅들은 패키지 진입점(barrel)에서 내보냅니다. 탭 하위 트리 외부에서는 계층 구조를 통해 접근합니다: `findClosestHxTabs(useHxContext())` / `findClosestHxTabBody(useHxContext())` ([Hooks](/components/hooks#usehxhierarchy) 참고).

## 네이티브 DOM 이벤트

모든 이벤트가 전달됩니다. 실제로 탭 전환은 헤더 클릭과 키보드 탐색을 통해 내부적으로 처리됩니다. 탭 헤더의 `onClick`은 사용할 수 있지만 보통 필요하지 않습니다. 대신 `$model` 바인딩 또는 공유 컨텍스트를 통해 반응하세요.

## 전역 설정

```ts
import { configHxTabs } from '@hxbl/components';
configHxTabs({ restoreScroll: true, containerType: 'grid' });
```

## 비활성 탭

## 테두리 없음

`border`는 기본적으로 꺼져 있습니다. 슬라이딩 활성 표시기가 표시되고 헤더나 본문 주위에 테두리 프레임이 그려지지 않습니다.

## 오버플로 더 보기 탭

헤더 공간이 부족하면 나머지 탭이 인라인 끝(RTL에서는 왼쪽 가장자리)에 고정된 "더 보기" 드롭다운으로 접힙니다.

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxTabs} from '@hxbl/components';

const model = ERO.reactive({canBill: false});

export default () => (
	<HxTabs
		$model={model}
		content={[
			{mark: 'general', header: 'General', body: <div style={{padding: 12}}>General settings.</div>, defaultActive: true},
			{
				mark: 'billing',
				header: 'Billing',
				body: <div style={{padding: 12}}>Billing requires the billing role.</div>,
				$disabled: {on: 'canBill', handle: (_event, m) => !(m as {canBill?: boolean}).canBill, default: (m) => !(m as {canBill?: boolean}).canBill}
			}
		]}
		border
		borderRadius="md"
	/>
);
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxTabs} from '@hxbl/components';

const model = ERO.reactive({});

export default () => (
	<HxTabs
		$model={model}
		content={[
			{
				mark: 'general',
				header: 'General',
				body: <div style={{padding: 12}}>General settings.</div>,
				defaultActive: true
			},
			{
				mark: 'security',
				header: 'Security',
				body: <div style={{padding: 12}}>Security settings.</div>
			}
		]}
		border
		borderRadius="md"
	/>
);
```


#### Demo: borderless

```tsx
import {ERO} from '@hxbl/data';
import {HxTabs} from '@hxbl/components';

const model = ERO.reactive({});

export default () => (
	<HxTabs
		$model={model}
		content={[
			{mark: 'general', header: 'General', body: <div style={{padding: 12}}>General settings.</div>, defaultActive: true},
			{mark: 'security', header: 'Security', body: <div style={{padding: 12}}>Security settings.</div>},
			{mark: 'billing', header: 'Billing', body: <div style={{padding: 12}}>Billing settings.</div>}
		]}
	/>
);
```


#### Demo: overflow

```tsx
import {ERO} from '@hxbl/data';
import {HxTabs} from '@hxbl/components';

const model = ERO.reactive({});

export default () => (
	<div style={{width: 420}}>
		<HxTabs
			$model={model}
			content={[
			{mark: 'tab-0', header: 'Overview', body: <div style={{padding: 12}}>Overview content.</div>, defaultActive: true},
			{mark: 'tab-1', header: 'Members', body: <div style={{padding: 12}}>Members content.</div>},
			{mark: 'tab-2', header: 'Billing', body: <div style={{padding: 12}}>Billing content.</div>},
			{mark: 'tab-3', header: 'Security', body: <div style={{padding: 12}}>Security content.</div>},
			{mark: 'tab-4', header: 'Integrations', body: <div style={{padding: 12}}>Integrations content.</div>},
			{mark: 'tab-5', header: 'Notifications', body: <div style={{padding: 12}}>Notifications content.</div>},
			{mark: 'tab-6', header: 'Audit log', body: <div style={{padding: 12}}>Audit log content.</div>},
			{mark: 'tab-7', header: 'API keys', body: <div style={{padding: 12}}>API keys content.</div>},
			{mark: 'tab-8', header: 'Danger zone', body: <div style={{padding: 12}}>Danger zone content.</div>}
			]}
		/>
	</div>
);
```
