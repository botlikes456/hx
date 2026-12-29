# 사용자 정의 컴포넌트

페이지 DSL은 레이아웃, 텍스트, 버튼 노드를 제공합니다. 사용자 정의 페이지 컴포넌트는 그 노드들로 조립한 `FlexNode`를 반환하는 함수일 뿐이며, 페이지 노드를 받는 어디에서든 재사용하거나 배치할 수 있습니다. 아래에 자주 쓰는 사용자 정의 컴포넌트 예시를 보여 줍니다.

## 앱 헤더

앱 헤더는 가로 행과 하단 구분선으로 이루어진 세로 flex입니다. 행에는 브랜드 그룹, 클릭 가능한 Home 레이블(`paddingX: 'lg'`를 지정하면 호버 영역의 좌우 여백이 버튼과 같아집니다), ghost 내비게이션 버튼을 담는 `flexGrow: 1` 콘텐츠 영역, Sign out 버튼이 들어갑니다. sticky로 만들려면 `$style` 또는 CSS 클래스를 사용하세요.

```ts
const appHeader = () =>
	flex.vertical({
		wrap: false,
		$style: {position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100}
	}, [
		flex.horizontal({alignItems: 'center', gapX: 'md', paddingX: 'xl', paddingT: 'sm', paddingB: 'sm'}, [
			flex.horizontal({alignItems: 'center', gapX: 'sm'}, [
				icon('house'),
				label('HX Admin')
			]),
			label('Home', {clickable: true, hoverable: true, paddingX: 'lg', $events: {onClick: () => (void 0)}}),
			flex.horizontal({alignItems: 'center', gapX: 'sm', flexGrow: 1}, [
				button('Orders', {variant: 'ghost', $events: {onClick: () => (void 0)}}),
				button('Customers', {variant: 'ghost', $events: {onClick: () => (void 0)}})
			]),
			button('Sign out', {variant: 'ghost', $events: {onClick: () => (void 0)}})
		]),
		separator()
	]);
```

## 페이지 헤더

페이지 헤더는 브레드크럼 행, 제목 행, 선택적 설명으로 이루어진 세로 flex입니다. 브레드크럼 항목 사이에는 `/` 레이블을 넣고, 마지막 항목은 현재 페이지로 `color: 'primary'`를 주고 클릭 핸들러를 연결하지 않습니다. 제목 행은 `justifyContent: 'space-between'`과 `wrap: true`를 사용하여 좁은 화면에서 작업 버튼이 제목 아래로 줄바꿈되게 합니다.

```ts
const pageHeader = () =>
	flex.vertical({
		wrap: false,
		paddingX: 'xl', paddingT: 'lg', paddingB: 'md', gapY: 'sm',
		$style: {position: 'sticky', top: '49px', zIndex: 99}
	}, [
		flex.horizontal({alignItems: 'center', gapX: 'sm'}, [
			label('Orders', {clickable: true, hoverable: true, $events: {onClick: () => (void 0)}}),
			label('/'),
			label('SO-1001', {color: 'primary'})
		]),
		flex.horizontal({
			justifyContent: 'space-between', alignItems: 'center', wrap: true, gapX: 'md', gapY: 'sm'
		}, [
			label('Order SO-1001', {$style: {fontSize: 'calc(var(--hx-font-size-sm) * 1.25)', fontWeight: 'var(--hx-font-weight-bold)'}}),
			flex.horizontal({alignItems: 'center', gapX: 'sm', wrap: true}, [
				button('Export', {variant: 'outline', $events: {onClick: () => (void 0)}}),
				button('Approve', {$events: {onClick: () => (void 0)}})
			])
		]),
		label('Created 2026-12-20 · 12 items · Pending approval', {color: 'waive'})
	]);
```

## 하단 고정 푸터

하단 고정 푸터는 페이지나 스크롤 영역의 아래에 고정된 가로 작업 막대입니다. 행 위에 구분선을 두고 주요 작업을 마지막에 배치하며, `position: 'sticky'`와 `bottom: 0`(또는 뷰포트 여백을 둔 `position: 'fixed'`)을 사용하면 스크롤 중에도 계속 보입니다. flex 배경은 불투명하므로 스크롤된 내용이 비치지 않습니다.

```ts
const pageFooter = () =>
	flex.vertical({
		wrap: false,
		$style: {position: 'fixed', bottom: 0, left: 0, right: 0, zIndex: 100}
	}, [
		separator(),
		flex.horizontal({
			alignItems: 'center', justifyContent: 'space-between', gapX: 'md',
			paddingX: 'xl', paddingT: 'sm', paddingB: 'sm'
		}, [
			label('Last saved 10:24', {color: 'waive'}),
			flex.horizontal({alignItems: 'center', gapX: 'sm'}, [
				button('Cancel', {variant: 'ghost', $events: {onClick: () => (void 0)}}),
				button('Save draft', {variant: 'outline', $events: {onClick: () => (void 0)}}),
				button('Submit', {$events: {onClick: () => (void 0)}})
			])
		])
	]);
```

## 페이지 셸

뷰포트 높이를 채우는 앱 페이지는 루트를 뷰포트 높이의 세로 flex로 만들고 헤더를 맨 앞, 가운데 영역을 늘어나며 스크롤, 푸터를 맨 뒤에 배치합니다. 가운데 `flexGrow: 1` 컨테이너가 스크롤바를 담당하고 헤더와 푸터는 계속 보입니다.

```ts
page.flex.vertical({
	wrap: false,
	$style: {minHeight: '100vh', paddingTop: '49px', paddingBottom: '49px', boxSizing: 'border-box'}
}, [
	appHeader(),
	flex.vertical({
		wrap: false,
		$style: {width: '100%', maxWidth: '960px', margin: '0 auto'}
	}, [
		pageHeader(),
		flex.vertical({wrap: false, paddingX: 'xl', paddingB: 'xl', gapY: 'md'}, [
			label('Page content')
		])
	]),
	pageFooter()
]);
```


#### Demo: shell

```tsx
import {button, flex, icon, label, page, renderPage, separator} from '@hxbl/page';

const noop = () => (void 0);

const appHeader = () => flex.vertical({
	wrap: false,
	$style: {position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100}
}, [
	flex.horizontal({
		alignItems: 'center', gapX: 'md', paddingX: 'xl', paddingT: 'sm', paddingB: 'sm'
	}, [
		flex.horizontal({alignItems: 'center', gapX: 'sm'}, [
			icon('house'),
			label('HX Admin')
		]),
		label('Home', {clickable: true, hoverable: true, paddingX: 'lg', $events: {onClick: noop}}),
		flex.horizontal({alignItems: 'center', gapX: 'sm', flexGrow: 1}, [
			button('Orders', {variant: 'ghost', $events: {onClick: noop}}),
			button('Customers', {variant: 'ghost', $events: {onClick: noop}})
		]),
		button('Sign out', {variant: 'ghost', $events: {onClick: noop}})
	]),
	separator()
]);

const pageHeader = () => flex.vertical({
	wrap: false,
	paddingX: 'xl', paddingT: 'lg', paddingB: 'md', gapY: 'sm',
	$style: {position: 'sticky', top: '49px', zIndex: 99}
}, [
	flex.horizontal({alignItems: 'center', gapX: 'sm'}, [
		label('Orders', {clickable: true, hoverable: true, $events: {onClick: noop}}),
		label('/'),
		label('SO-1001', {color: 'primary'})
	]),
	flex.horizontal({
		justifyContent: 'space-between', alignItems: 'center', wrap: true, gapX: 'md', gapY: 'sm'
	}, [
		label('Order SO-1001', {
			$style: {fontSize: 'calc(var(--hx-font-size-sm) * 1.25)', fontWeight: 'var(--hx-font-weight-bold)'}
		}),
		flex.horizontal({alignItems: 'center', gapX: 'sm', wrap: true}, [
			button('Export', {variant: 'outline', $events: {onClick: noop}}),
			button('Approve', {$events: {onClick: noop}})
		])
	]),
	label('Created 2026-12-20 · 12 items · Pending approval', {color: 'waive'})
]);

const pageFooter = () => flex.vertical({
	wrap: false,
	$style: {position: 'fixed', bottom: 0, left: 0, right: 0, zIndex: 100}
}, [
	separator(),
	flex.horizontal({
		alignItems: 'center', justifyContent: 'space-between', gapX: 'md',
		paddingX: 'xl', paddingT: 'sm', paddingB: 'sm'
	}, [
		label('Last saved 10:24', {color: 'waive'}),
		flex.horizontal({alignItems: 'center', gapX: 'sm'}, [
			button('Cancel', {variant: 'ghost', $events: {onClick: noop}}),
			button('Save draft', {variant: 'outline', $events: {onClick: noop}}),
			button('Submit', {$events: {onClick: noop}})
		])
	])
]);

export default () => renderPage(page.flex.vertical({
	wrap: false,
	$style: {
		minHeight: '100vh',
		paddingTop: '49px',
		paddingBottom: '49px',
		boxSizing: 'border-box',
		background: 'var(--hx-bg-color-hover)'
	}
}, [
	appHeader(),
	flex.vertical({
		wrap: false,
		$style: {width: '100%', maxWidth: '960px', margin: '0 auto'}
	}, [
		pageHeader(),
		flex.vertical({wrap: false, paddingX: 'xl', paddingB: 'xl', gapY: 'sm'}, [
			label('Order items', {color: 'primary', opaque: true, paddingX: 'sm', borderRadius: 'sm'}),
			label('1. Standing desk · Qty 1 · $899.00'),
			label('2. Monitor arm · Qty 2 · $129.00'),
			label('3. Mechanical keyboard · Qty 1 · $159.00'),
			label('4. Desk mat · Qty 1 · $39.00'),
			label('5. USB-C dock · Qty 1 · $219.00'),
			label('6. Webcam · Qty 1 · $89.00'),
			label('7. Headset · Qty 1 · $149.00'),
			label('8. Cable organizer · Qty 2 · $19.00'),
			label('9. Laptop stand · Qty 1 · $69.00'),
			label('10. Docking station · Qty 1 · $179.00'),
			label('11. Wireless mouse · Qty 1 · $59.00'),
			label('12. Monitor light bar · Qty 1 · $99.00'),
			label('13. Footrest · Qty 1 · $79.00'),
			label('14. Surge protector · Qty 1 · $39.00')
		])
	]),
	pageFooter()
]));
```
