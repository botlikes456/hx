# スタイリングシステム

hx のスタイルは素の CSS カスタムプロパティで、トークン、要素ごとのスロット、data 属性駆動の状態として整理されています。CSS-in-JS はなく、ランタイムのスタイル生成もクラス名 API もありません: コンポーネントのパブリックなスタイリング表面は、その**data 属性**と、それらが読み取る**カスタムプロパティ**です。

このページでは仕組みを説明します。色の値とテーマファイルについては [テーマ設定](/components/theming) を参照してください。

---

## カスケードとスコープ

ライブラリ内のすべてのスタイルシートはカスケードレイヤー内にインポートされます:

```css
@layer hx;
```

レイヤー内では `src/styles/` が 4 つの部分に分かれています:

| 部分 | 役割 |
|------|------|
| `variables/` | `div[data-hx-root], div[data-hx-portal-root]` に宣言されたデザイントークン |
| `common/` | すべてのコンポーネントで共有される要素ごとのスロットルール（色、背景、ボーダー、padding、margin、gap、幅、高さ、トランジション、可視性） |
| `components/<name>/` | コンポーネントごとのモジュール（`base`、`hover`、`active`、`focus`、`disabled`、`readonly`、...） |
| `reset/` | 2 つのルート用のスコープ付きリセット、および `data-hx-reset-styles` で有効になるオプションのページリセット |

ライブラリは `@layer hx` 内にあるため、**レイヤー外**のアプリケーションルールは詳細度の小細工も `!important` もなしに hx のどのルールにも勝ちます。アプリもレイヤーを使う場合、同じ結果を得るには `hx` の後にレイヤーを宣言してください。

`div[data-hx-root]` と `div[data-hx-portal-root]` の外側はライブラリによってスタイリングされず、ポータルはルートと一緒にテーマ設定されます。

---

## トークン

すべてのデザイン上の決定はトークンです。これらは 2 つのルートに宣言された素のカスタムプロパティなので、どこでも継承され、任意の祖先から読み取りまたは上書きできます。

| グループ | 例 |
|-------|----------|
| テーマ色 ×6（`primary` `success` `danger` `warn` `info` `waive`） | `--hx-color-primary`, `--hx-color-hover-danger`, `--hx-color-contrast-warn`, `--hx-border-color-focus-info` |
| 表面 | `--hx-bg-color`, `-hover`, `-active`, `-disabled`, `-readonly`, `-empty-table-cell`, `-shade` |
| テキスト | `--hx-text-color`, `-strong`, `-placeholder`, `-assistant`, `-disabled`, `-readonly`, `-weekend` |
| ボーダーと角丸 | `--hx-border-color`, `-light`, `-fix`, `--hx-border-radius-*`, `--hx-border-width-*` |
| 間隔 | `--hx-padding-x-*`, `--hx-padding-y-*`, `--hx-margin-*`, `--hx-gap-*` |
| サイズ | `--hx-size-*`, `--hx-width-*`, `--hx-height-*` |
| タイポグラフィ | `--hx-font-*`, `--hx-line-height-*`, `--hx-text-height-*` |
| モーション | `--hx-transition-*`, `--hx-animation-*` |
| オーバーレイ | `--hx-bg-color-backdrop`, `--hx-color-backdrop-contrast`, `--hx-color-box-shadow` |

派生トークンは入力に自動的に従います: `--hx-border-color-hover` は `var(--hx-border-color-hover-primary)` として定義され、無効/読み取り専用のボーダー色は実行時に `--hx-border-color` と `--hx-text-color-disabled` から混合されます。

---

## スロット: `--hx-*-this` と `--hx-*-this-default`

スタイリングスロットに参加する各要素は、次の順序で確認される 3 つのレベルからスロットを導出します:

```css
color: var(--hx-color-this, var(--hx-color-this-default, revert));
```

1. `--hx-color-this` — **利用側の上書き**。コンポーネント CSS に触れずに 1 つの要素を上書きするには、要素上（インラインまたはクラス経由）で設定します。
2. `--hx-color-this-default` — **コンポーネントのデフォルト**。コンポーネント自身のルールによって設定され、これが `primary` ボタンを青くします。
3. フォールバック — 色は `revert`（継承）、背景は `transparent`、間隔は `0`、など。

同じパターンが背景（`--hx-bg-color-this`）、ボーダー色（`--hx-border-color-this`）、padding、margin、gap、幅、高さ、角の丸み、ボーダー幅、トランジション、display に存在します。アイコン的な内部はサイズスロットを使用します。

覚えておく価値のある 2 つの結果:

- コンポーネントのバリアントは `-this-default` を設定するルールにすぎません; 要素で `-this` を上書きするとバリアントに関係なく勝ちます。
- 無効状態は独自のペア `--hx-color-disabled-this` / `-default` を使用するため、要素を無効化しても有効時の色が失われません。

---

## 状態は data 属性から来る

props はコンポーネントごとの `HxDataPropToAttrValueComputer` によって `data-hx-*` 属性にコンパイルされます。CSS はクラス名を読み取りません; 属性をキーにします:

| 属性 | 書き込み元 | 消費方法 |
|-----------|------------|-------------|
| `data-hx-color`, `data-hx-variant` | `color` / `variant` props | `--hx-color-polychrome-this` を対応するロールトークンにマップ |
| `data-hx-padding-x`, `-padding-y`, `-padding-t`, `-padding-b`, `-margin-*`, `-gap-*` | 間隔の props | その要素のスロット値を割り当て |
| `data-hx-disabled`, `data-hx-readonly` | `$disabled` / `$readonly` | 無効/読み取り専用のスロット値に差し替え |
| `data-hx-visible` | `$visible` | アンマウントせずに非表示 |
| `data-hx-focus` | フォーカス管理 | フォーカスリングのルール |
| `data-hx-theme` | テーマコンテキスト | テーマファイルのトークンブロックを選択 |

属性の契約は一方向です: ライブラリが設定し、アプリケーション CSS が一致させることができます。アプリコードで名前を変更しないでください。

インタラクティブ状態は属性または疑似クラス駆動です: `:hover`、`:focus`、`:active`、`[data-hx-disabled]`、`[data-hx-readonly]`、`[data-hx-focus]`。コンポーネントごとの状態モジュールは `base.css` の隣にあります（`hover.css`、`active.css`、`focus.css`、`disabled.css`、`readonly.css`）。

---

## 上書き: 3 つのレベル

その仕事を果たす最も狭いレベルを選びます。

**1. トークンレベル（グローバルまたはサブツリー）。** カスタムプロパティは継承されるため、1 つのラッパーが内部のすべてを再着色します:

```tsx
<div style={{'--hx-color-primary': '#7c3aed'}}>
  <HxButton text="Solid" />
  <HxButton text="Outline" variant="outline" />
</div>
```

**2. スロットレベル（1 つの要素）。** 1 つの要素だけを変更したいときは `-this` スロットを直接上書きします:

```tsx
<HxButton text="Solid" style={{'--hx-color-primary': '#7c3aed'}} />
```

**3. ルールレベル（構造）。** トークンがカバーしないものについては、data 属性に一致するレイヤー外の CSS を記述します:

```css
div[data-hx-root] div[data-hx-table] div[data-hx-table-header-cell] {
  font-size: 13px;
}
```

最初の 2 つを優先してください: トークンとスロットは内部マークアップの変更に耐えますが、ルールレベルのセレクターはそうでない場合があります。

---

## `configHx*` によるグローバルデフォルト

コンポーネントのデフォルトは CSS なしでも設定できます。各コンポーネントは `configHx<Name>` 関数をエクスポートします; レイアウト/スタイルのデフォルトは属性コンピューターに適用されます:

```ts
import {configHxButton, configHxBox} from '@hxbl/components';

configHxButton({variant: 'outline', uppercase: false});
configHxBox({border: true});
```

プロジェクト全体の規約にはこれを使用し、視覚的な値にはトークン/スロットを使用します。

---

## RTL と論理プロパティ

すべての間隔と位置決めのルールは論理プロパティ（`margin-inline-start`、`padding-block-end`、`inset-inline-end`、...）を使用します。同じスタイルシートが LTR と RTL を駆動します; 書字方向はドキュメント（`dir`）から来て、ポータルがそれを継承します。テーマファイルとコンポーネントルールは左右をハードコードしません。

---

## テーマのフックイン

テーマは `data-hx-theme` でゲートされたトークン上書きのブロックです。スロットはトークンを遅延評価するため、属性を切り替えると React を再レンダリングせずにすべてのコンポーネントが再着色されます。組み込みテーマ、カスタムテーマのスケルトン、`HxThemeContext` については [テーマ設定](/components/theming) を参照してください。

---

## 落とし穴

- `!important` を使用しないでください; カスケードレイヤーがすでにレイヤー外のルールに優先権を与えています。
- 内部 DOM 構造（クラス、ネストの深さ）に依存しないでください; 代わりに data 属性をターゲットにしてください。
- `paddingY` / `marginY` のショートカット props は、コンポーネントが独自の上下デフォルトを宣言している場所では隠されます — `HxBox` では `paddingT` と `paddingB` を使用してください。
- テーマのトークンファイルは値の上書きのみを行います; コンポーネントが `variables/` の外でリテラルをハードコードしている場合、テーマはそこに届きません。そのような漏れはテーマごとにパッチを当てるのではなく報告してください。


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
