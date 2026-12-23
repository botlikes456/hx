# 테마

hx 컴포넌트의 모든 색상은 `div[data-hx-root]`와 `div[data-hx-portal-root]`에 선언된 CSS 사용자 지정 속성입니다. 테마는 해당 속성의 값 집합일 뿐이며, 루트 요소의 `data-hx-theme` 속성으로 활성화됩니다. CSS-in-JS도 런타임 스타일 계산도 없습니다. 테마를 전환하면 속성 하나를 쓰고 모든 것이 따라옵니다.

> **번들로 제공되는 테마는 예시이며 디자인 선언이 아닙니다.** `dark`와 `fresh` 팔레트는 토큰 시스템이 처음부터 끝까지 작동함을 증명하기 위해 존재합니다. 토큰이 제품이며, 제공되는 모든 색상을 자리 표시자로 취급하고 자신의 취향대로 다시 스타일링하세요. 완전한 사용자 지정 팔레트는 CSS 파일 하나입니다.

---

## 기본 제공 테마

| 코드 | 팔레트 | 참고 |
|------|---------|-------|
| `light` | 기본 | 기본값; 테마 파일 필요 없음, 토큰은 `styles/variables/`에 있음 |
| `dark` | "Graphite" | Graphite 표면, 400 굵기 강조, 강조 채우기 위의 어두운 잉크 |
| `fresh` | "Mint" | 청록색 primary, 초록-회색 중성색, 거의 흰색에 가까운 표면 |
| `system` | — | `prefers-color-scheme`을 따르며 `light` 또는 `dark`로 해석됨 |

### 전환

```ts
import { HxThemeContext } from '@hxbl/components';

HxThemeContext.switchTo('dark');   // explicit code, stops system monitor
HxThemeContext.dark();             // shorthand for switchTo('dark')
HxThemeContext.light();
HxThemeContext.system();           // follow the OS setting
HxThemeContext.clear();            // back to the configured default
HxThemeContext.current();          // 'light' | 'dark' | 'system' | custom code
```

`switchTo`는 임의의 문자열을 받으므로 사용자 지정 테마 코드도 같은 방식으로 작동합니다. 전환은 문서의 **모든** `div[data-hx-root]`와 `div[data-hx-portal-root]`(포털 포함)에서 `data-hx-theme` 속성을 업데이트하며 아무것도 다시 렌더링하지 않습니다. 선택은 `localStorage`(키 `HX-THEME`)에 유지되고 브라우저 탭 간에 동기화됩니다.

기본값은 전역으로 설정할 수 있습니다:

```ts
import { configHxRoot } from '@hxbl/components';

configHxRoot({ themeCode: 'dark' });
```

React 트리 내부에서는 `useHxTheme()`이 동일한 메서드를 노출합니다.

---

## 사용자 지정 테마

테마 파일은 속성으로 게이트된 일반 CSS 파일입니다. `styles/variables/theme-dark.css`를 골격으로 복사하고 값을 교체하세요:

```css
/* my-theme.css */
div[data-hx-root][data-hx-theme="my-brand"],
div[data-hx-portal-root][data-hx-theme="my-brand"] {
    --hx-color-primary: #7c5cff;
    --hx-color-hover-primary: #9b7dff;
    --hx-color-focus-primary: #6a48e8;
    --hx-color-contrast-primary: #ffffff;
    --hx-bg-color: #ffffff;
    /* override as many or as few tokens as you like */
}
```

컴포넌트 스타일 이후 어디에서든 가져오고 전환하세요: `HxThemeContext.switchTo('my-brand')`.

변경하려는 리프 토큰만 재정의하면 파생 토큰이 자동으로 따라옵니다. 예를 들어 `--hx-border-color-hover`는 `--hx-border-color-hover-primary`에서 파생되며, disabled/readonly 테두리 색상은 런타임에 `--hx-border-color` + `--hx-text-color-disabled`를 혼합하여 생성됩니다.

표면이 어둡다면 `--hx-opacity-muted`를 올리세요(밝은 기본값은 `0.5`, 어두운 테마는 `0.75` 제공). 불투명도는 뒤의 표면을 향해 혼합되므로, 조용한 상태의 어포던스(select / datetime-picker의 지우기 아이콘)가 올리지 않으면 어두운 표면에서 읽기 어려워집니다.

### 하위 트리 재정의

토큰은 상속되는 사용자 지정 속성이므로 테마 없이도 영역의 스킨을 바꿀 수 있습니다:

```css
aside.cool-region {
    --hx-bg-color: #f6f8fc;
    --hx-text-color: #4a5560;
}
```

`aside.cool-region` 내부의 모든 hx 요소가 이를 적용받습니다. `--hx-bg-color`는 루트 캔버스 자체도 칠하므로 루트에서 재정의하면 전체 표면의 색조가 바뀝니다.

---

## 토큰 참조

| 그룹 | 토큰 |
|-------|--------|
| 테마 색상 ×6 (`primary` `success` `danger` `warn` `info` `waive`) | `--hx-color-{role}`, `--hx-color-hover-{role}`, `--hx-color-focus-{role}`, `--hx-color-contrast-{role}`, `--hx-border-color-{role}`, `--hx-border-color-hover-{role}`, `--hx-border-color-focus-{role}` |
| 표면 | `--hx-bg-color`, `-hover`, `-active`, `-disabled`, `-readonly`, `-empty-table-cell`, `-shade`, `--hx-bg-color-toast-dismiss-bar-from` / `-to` |
| 텍스트 | `--hx-text-color-strong`, `--hx-text-color`, `-placeholder`, `-assistant`, `-disabled`, `-readonly`, `-weekend` |
| 테두리 | `--hx-border-color`, `-light`, `-fix` (`-atomic` / `-container` / `-disabled` / `-readonly` 파생) |
| 불투명도 | `--hx-opacity-muted` |
| 배경 | `--hx-bg-color-backdrop`, `--hx-color-backdrop-contrast` |
| 그림자 | `--hx-color-box-shadow` (`--hx-box-shadow` 파생) |

대비 토큰은 전역 값 하나가 아니라 색상 역할별입니다. 예를 들어 warn은 amber 위에서 흰색이 실패하므로 어두운 잉크를 제공합니다. 각 역할의 채우기에 맞춰 대비 색상을 선택하세요.

---

## 데이터 속성

| 속성 | 설정 위치 | 값 |
|-----------|--------|-------|
| `data-hx-theme` | `[data-hx-root]`, `[data-hx-portal-root]` | 해석된 테마 코드(`"light"`, `"dark"`, 또는 사용자 지정 코드) |

자체적인 테마 게이트 CSS에 사용하세요:

```css
div[data-hx-root][data-hx-theme="my-brand"] div[data-hx-button] {
    /* your styles */
}
```

## 라이브 예제

이 페이지에서 실행되는 실제 hx 컴포넌트는 활성 테마에 의해 완전히 다시 스타일링됩니다. 기본 제공 테마 간에 전환하며 모든 색상이 따라오는 것을 확인하세요. 위에서 설명한 것과 동일한 `HxThemeContext.switchTo()` API이며 데모 자체가 구동합니다.

#### Demo: theme-toggle

```tsx
import {HxButton, HxThemeContext} from '@hxbl/components';
import {useEffect} from 'react';

const colors = ['primary', 'success', 'danger', 'warn', 'info', 'waive'] as const;

export default () => {
	// The docs site itself is rendered by hx components, so switching the theme restyles
	// this whole page. Restore the site default when the demo unmounts.
	useEffect(() => () => HxThemeContext.clear(), []);

	return (
		<div style={{display: 'flex', flexWrap: 'wrap', gap: 12, justifyContent: 'center', alignItems: 'center'}}>
			{colors.map(color => (
				<HxButton key={color} color={color} text={color}/>
			))}
			<HxButton
				variant="outline"
				text="Mint theme"
				onClick={() => HxThemeContext.switchTo('fresh')}
			/>
			<HxButton
				variant="outline"
				text="Default theme"
				onClick={() => HxThemeContext.clear()}
			/>
		</div>
	);
};
```
