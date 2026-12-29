# Tooltip

## 기본 사용법

독립형 컴포넌트가 아닌 보조 기능으로, 공통 props를 받는 모든 컴포넌트가 공유 `tooltip` prop을 통해 연결할 수 있습니다. 12개의 배치 위치, 뷰포트 인식 플립, RTL 미러링을 지원합니다. `HxRoot`에 이미 포함된 `HxTooltipProvider`가 포털에 렌더링합니다.

## 사용법

공통 props를 받는 모든 컴포넌트는 `tooltip` prop을 연결할 수 있습니다. `usePropsToDomExpose`가 `onMouseEnter` / `onMouseLeave`를 자동으로 연결합니다. 포커스 기반 툴팁 연결은 없습니다.

```tsx
// Plain string content, default position 'top'
<HxButton text="Hover" tooltip="A short hint" />

// Any ReactNode as the content
<HxButton text="Hover" tooltip={<em>A short hint</em>} />

// Explicit options as an object
<HxButton text="Hover" tooltip={{ content: 'Below the button', position: 'bottom' }} />
```

`tooltip`은 문자열, 임의의 `ReactNode`, 또는 옵션 객체를 받습니다. 객체 필드: `content`(필수), `position`, `zIndex`, `showDelay`, `hideDelay`. 지연 시간은 인스턴스별로 재정의됩니다. `showDelay`는 최소 100ms로 제한됩니다. 표시된 툴팁은 `hideDelay`(기본값 5초) 후에, 또는 조상 요소의 스크롤이나 크기 조정 시 자동으로 숨겨집니다.

## 위치

`HxTooltipPosition` — 12개 배치:

| 계열 | 위치 |
|--------|-----------|
| 위 | `top` `top-left` `top-right` |
| 아래 | `bottom` `bottom-left` `bottom-right` |
| 왼쪽 | `left` `left-top` `left-bottom` |
| 오른쪽 | `right` `right-top` `right-bottom` |

요청한 위치에 공간이 없으면 툴팁이 반대편(`top`↔`bottom`, `left`↔`right`)으로 한 번 뒤집힙니다. 양쪽 모두 맞지 않으면 요청한 위치에 유지됩니다. 위/아래 변형은 세로 공간만 확인하고, 왼쪽/오른쪽 변형은 가로 공간만 확인합니다.

## 컨텍스트 API

완전한 제어가 필요한 컴포넌트는 툴팁 컨텍스트(`HxTooltipProvider`가 제공하거나 `HxRoot` 내부에 중첩됨)를 사용할 수 있습니다.

```tsx
const TooltipDemo = () => {
	const tooltip = useHxTooltip();
	const handleRef = useRef<HxTooltipInstanceHandle | undefined>(void 0);

	const show = (ev: MouseEvent<HTMLElement>) => {
		tooltip.show(
			{targetEl: ev.currentTarget, props: {content: 'Hello', position: 'top'}},
			handle => { handleRef.current = handle; }
		);
	};
	const hide = () => {
		if (handleRef.current != null) {
			tooltip.hide(handleRef.current);
			handleRef.current = (void 0);
		}
	};

	return <div onMouseEnter={show} onMouseLeave={hide}>Hover me</div>;
};
```

컨텍스트는 또한 제네릭 `emit(type, ...args)` / `on(type, listener)` / `off(type, listener)`와, 툴팁 수명 주기를 관찰하기 위한 `onShow` / `offShow` 및 `onHide` / `offHide`를 노출합니다.

## 설정

`configHxTooltip`은 전역 기본값을 조정합니다:

| 설정 | 기본값 | 참고 |
|---------|---------|-------|
| `zIndex` | `1500` | 최소 15 |
| `showDelay` | `300` | ms, 최소 100 |
| `hideDelay` | `5000` | ms, 최소 1000 |
| `paddingX` / `paddingY` | `'sm'` / `'xs'` | 디자인 시스템 패딩 토큰 |
| `arrowSize` | `8` | px, 최소 0 |
| `minTriggerSize` | `40` | px, 최소 0; 어깨 정렬 화살표를 안내 |
| `animationGapSize` | `16` | px, 최소 0; ready/located 모션의 간격 |
| `gapToEdge` | `0` | px, 최소 0; 뷰포트 가장자리와의 최소 거리 |

## 배치

#### Demo: advanced

```tsx
import {HxButton, HxFlex} from '@hxbl/components';

export default () => (
	<HxFlex direction="dir-x" gapX="sm">
		<HxButton text="Top" tooltip={{content: 'Top side', position: 'top'}}/>
		<HxButton text="Right" tooltip={{content: 'Right side', position: 'right'}}/>
		<HxButton text="Bottom" tooltip={{content: 'Bottom side', position: 'bottom'}}/>
		<HxButton text="Left" tooltip={{content: 'Left side', position: 'left'}}/>
	</HxFlex>
);
```


#### Demo: basic

```tsx
import {HxButton, HxFlex} from '@hxbl/components';

export default () => (
	<HxFlex direction="dir-x" gapX="sm">
		<HxButton text="Top" tooltip="A short hint"/>
		<HxButton text="Bottom" tooltip={{content: 'Below the button', position: 'bottom'}}/>
	</HxFlex>
);
```
