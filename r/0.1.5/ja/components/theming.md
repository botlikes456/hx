# テーマ設定

hx コンポーネントのすべての色は `div[data-hx-root]` と `div[data-hx-portal-root]` に宣言された CSS カスタムプロパティです。テーマはそれらのプロパティへの値のセットにすぎず、ルート要素の `data-hx-theme` 属性によってアクティブ化されます。CSS-in-JS もランタイムのスタイル計算もありません — テーマを切り替えると 1 つの属性が書き込まれ、すべてが従います。

> **同梱のテーマは例であり、デザイン上の主張ではありません。** `dark` と `fresh` のパレットはトークンシステムがエンドツーエンドで機能することを証明するために存在します。トークンが製品です; 出荷されるすべての色をプレースホルダーとして扱い、好みに合わせて再スタイリングしてください — 完全なカスタムパレットは 1 つの CSS ファイルです。

---

## 組み込みテーマ

| コード | パレット | 備考 |
|------|---------|-------|
| `light` | ベース | デフォルト; テーマファイル不要、トークンは `styles/variables/` にあります |
| `dark` | "Graphite" | グラファイトの表面、400 ウェイトのアクセント、アクセント塗りに濃いインク |
| `fresh` | "Mint" | ティールの primary、緑がかったグレーの中間色、ほぼ白の表面 |
| `system` | — | `prefers-color-scheme` に従い、`light` または `dark` に解決 |

### 切り替え

```ts
import { HxThemeContext } from '@hxbl/components';

HxThemeContext.switchTo('dark');   // explicit code, stops system monitor
HxThemeContext.dark();             // shorthand for switchTo('dark')
HxThemeContext.light();
HxThemeContext.system();           // follow the OS setting
HxThemeContext.clear();            // back to the configured default
HxThemeContext.current();          // 'light' | 'dark' | 'system' | custom code
```

`switchTo` は任意の文字列を受け付けるため、カスタムテーマコードも同じように機能します。切り替えはドキュメント内の**すべての** `div[data-hx-root]` と `div[data-hx-portal-root]`（ポータルを含む）の `data-hx-theme` 属性を更新し、何も再レンダリングしません。選択は `localStorage`（キー `HX-THEME`）に永続化され、ブラウザのタブ間で同期されます。

デフォルトはグローバルに設定できます:

```ts
import { configHxRoot } from '@hxbl/components';

configHxRoot({ themeCode: 'dark' });
```

React ツリー内では `useHxTheme()` が同じメソッドを公開します。

---

## カスタムテーマ

テーマファイルは属性でゲートされた素の CSS ファイルです。`styles/variables/theme-dark.css` をスケルトンとしてコピーし、値を置き換えます:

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

コンポーネントスタイルの後に任意の場所でインポートし、切り替えます: `HxThemeContext.switchTo('my-brand')`。

変更したいリーフトークンのみを上書きしてください — 派生トークンは自動的に従います。例えば `--hx-border-color-hover` は `--hx-border-color-hover-primary` から派生し、無効/読み取り専用のボーダー色は実行時に `--hx-border-color` + `--hx-text-color-disabled` から混合されます。

表面が暗い場合は `--hx-opacity-muted` を上げてください（ライトのデフォルトは `0.5`; ダークは `0.75` を出荷）。不透明度は背後の表面に向かってブレンドされるため、静止時に暗くされたアフォーダンス（セレクト / 日時ピッカーのクリアアイコン）は、上げない限り暗い表面では読めなくなります。

### サブツリーの上書き

トークンは継承されるカスタムプロパティなので、テーマなしで領域を再スキンできます:

```css
aside.cool-region {
    --hx-bg-color: #f6f8fc;
    --hx-text-color: #4a5560;
}
```

`aside.cool-region` 内のすべての hx 要素がこれらを拾います。`--hx-bg-color` はルートキャンバス自体も塗るため、ルートで上書きすると表面全体が再着色されることに注意してください。

---

## トークンリファレンス

| グループ | トークン |
|-------|--------|
| テーマ色 ×6（`primary` `success` `danger` `warn` `info` `waive`） | `--hx-color-{role}`, `--hx-color-hover-{role}`, `--hx-color-focus-{role}`, `--hx-color-contrast-{role}`, `--hx-border-color-{role}`, `--hx-border-color-hover-{role}`, `--hx-border-color-focus-{role}` |
| 表面 | `--hx-bg-color`, `-hover`, `-active`, `-disabled`, `-readonly`, `-empty-table-cell`, `-shade`, `--hx-bg-color-toast-dismiss-bar-from` / `-to` |
| テキスト | `--hx-text-color-strong`, `--hx-text-color`, `-placeholder`, `-assistant`, `-disabled`, `-readonly`, `-weekend` |
| ボーダー | `--hx-border-color`, `-light`, `-fix` (`-atomic` / `-container` / `-disabled` / `-readonly` derive) |
| 不透明度 | `--hx-opacity-muted` |
| 背景幕 | `--hx-bg-color-backdrop`, `--hx-color-backdrop-contrast` |
| 影 | `--hx-color-box-shadow` (`--hx-box-shadow` derives) |

コントラストトークンはグローバルな 1 つの値ではなく色ロールごとです — 例: warn はアンバー上で白が失敗するため濃いインクを出荷します。各ロールの塗りに合わせて各自のコントラストを選んでください。

---

## データ属性

| 属性 | 設定先 | 値 |
|-----------|--------|-------|
| `data-hx-theme` | `[data-hx-root]`, `[data-hx-portal-root]` | 解決されたテーマコード（`"light"`、`"dark"`、またはカスタムコード） |

独自のテーマゲート CSS に使用します:

```css
div[data-hx-root][data-hx-theme="my-brand"] div[data-hx-button] {
    /* your styles */
}
```

## ライブ例

このページで実行中の実際の hx コンポーネントで、アクティブなテーマによって完全に再スタイリングされています。組み込みテーマを切り替えて、すべての色が追従するのを確認してください — 上で説明した同じ `HxThemeContext.switchTo()` API を、デモ自体が駆動しています。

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
