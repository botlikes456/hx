# Actions

## 기본 사용법

드롭다운 액션 메뉴 — 트리거 버튼과 액션 항목이 있는 팝업을 결합합니다.

`tailing`은 배열에 평탄하게 또는 중첩되어 있는 `HxButton` 요소만 받습니다. 평탄한 배열은 하나의 그룹이고, 중첩 배열은 구분선으로 구분된 그룹입니다. 다른 요소는 로그를 남기고 삭제됩니다. `leading`은 추가로 `HxLabel`(트리거 레이블로 렌더링됨) 또는 버튼 그룹(`fragment`가 아닌 `HxButton` 배열)을 받을 수 있으며, 이 경우 팝업을 여는 "More"(말줄임표) 아이콘 버튼이 추가됩니다.

```tsx
<HxActions
  $model={form}
  leading={<HxButton text="Actions" />}
  tailing={[
    <HxButton text="Edit" onClick={edit} />,
    <HxButton text="Duplicate" onClick={dup} />,
    [
      <HxButton text="Delete" color="danger" onClick={del} />
    ]
  ]}
  color="primary"
  variant="outline"
/>
```

팝업 버튼은 `variant="ghost"`로 강제됩니다. `color`는 항목이 지정하지 않은 경우에만 주입됩니다. 항목을 클릭하면 팝업이 자동으로 닫힙니다.

## Props

| Prop | Type | 기본값 | 설명 |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | 선택적 반응형 모델 |
| `$visible` | `VisiblePropValue<T>` | `true` | `$disabled`와 동일한 세 가지 형식 |
| `$disabled` | `DisabledPropValue<T>` | — | 트리거를 비활성화하고 탭 순서에서 제거 |
| `$change` | `ChangePropValue<T>` | — | 모니터링되는 경로가 변경될 때 `(event, model, context)`로 호출되는 리스너 |
| `color` | `HxColor` | `'primary'` | 트리거 버튼 색상 |
| `variant` | `Exclude<HxButtonVariant, 'link'>` | `'solid'` | 트리거 버튼 변형 |
| `leading` | `HxActionsLeading` | — | 트리거 콘텐츠 (클릭하면 팝업 토글); 생략하면 "More"(말줄임표) 버튼이 기본값 |
| `tailing` | `HxActionsTailing` | **필수** | 팝업 드롭다운 콘텐츠 |
| `zIndex` | `number` | `2000` | 팝업 z-index; `configHxActions({zIndex})`가 공유 팝업 기본값을 재정의 |
| `gapToEdge` | `number` | `5` | 팝업과 뷰포트 가장자리(트리거가 아님) 사이의 최소 간격(px); 공유 팝업 기본값을 사용하며 `configHxActions({gapToEdge})`가 재정의 |
| `popupPosition` | `'top' \| 'bottom'` | — | 자동 감지 대신 팝업을 트리거 아래 / 위로 강제 |
| `popupAlignTo` | `'left' \| 'right'` | — | 트리거와의 가로 정렬을 강제; 논리적이므로 RTL에서 미러링됨 |

또한 `HxFlex` 컨테이너 props(패딩 / 여백 / 테두리, `alignItems`, `alignContent`, `justifyContent`, `gapY`, flex / grid 셀 props; `direction`과 `wrap`은 트리거에서 `dir-x` / no-wrap으로 고정됨).

## 하위 컴포넌트

내부 `HxActionsLeadingContent` / `HxActionsTailingContent`는 패키지 진입점(barrel)에서 **내보내지 않습니다**. 역할: leading은 표시/숨기기, 외부 클릭 감지, 키보드 이벤트를 처리하고, tailing은 팝업을 렌더링하고 `data-hx-hover`를 통해 호버를 관리합니다.

키보드 탐색은 순환하며 비활성 항목을 건너뜁니다. 팝업은 트리거보다 최소한 넓습니다(`sameWidthAtMinimum`).

## 키보드 탐색

- **Escape** — 팝업 닫기
- **Enter / Space** — 팝업이 열린 상태에서 현재 호버된 항목 선택
- **Arrow Up / Down** — 팝업이 닫힌 상태에서는 열고, 열린 상태에서는 호버를 이전 / 다음 항목으로 이동

## 네이티브 DOM 이벤트

트리거 버튼과 팝업 콘텐츠의 모든 이벤트가 전달됩니다. 실제로 상호작용은 `leading`/`tailing` 콘텐츠 자체의 이벤트(메뉴 항목의 `onClick`)를 통하며, 키보드 탐색은 내부적으로 처리됩니다.

## 전역 설정

```ts
import { configHxActions } from '@hxbl/components';
configHxActions({ color: 'primary', variant: 'solid' });
```

## 그룹화된 액션

`leading`은 버튼 그룹을 받을 수 있으며, 팝업을 열 "More"(말줄임표) 트리거가 추가됩니다.

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxActions, HxButton} from '@hxbl/components';

const model = ERO.reactive({});

export default () => (
	<HxActions
		$model={model}
		leading={[
			<HxButton text="Save"/>,
			<HxButton text="Cancel" variant="outline"/>
		]}
		tailing={[
			<HxButton text="Edit"/>,
			<HxButton text="Duplicate"/>,
			[<HxButton text="Archive"/>],
			[<HxButton text="Delete" color="danger"/>]
		]}
		color="primary"
		variant="outline"
	/>
);
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxActions, HxButton} from '@hxbl/components';

const model = ERO.reactive({});

export default () => (
	<HxActions
		$model={model}
		leading={<HxButton text="Actions"/>}
		tailing={[
			<HxButton text="Edit"/>,
			<HxButton text="Duplicate"/>,
			[<HxButton text="Delete" color="danger"/>]
		]}
		color="primary"
		variant="outline"
	/>
);
```
