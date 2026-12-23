# 共通概念

すべての Hx コンポーネントに適用される共通パターン: グローバル設定、コンテキスト、スタイリング規約、ネイティブイベント転送、共有オプション型です。

---

## グローバル設定

各コンポーネントグループは `configHx*()` 関数を公開しています。デフォルトはレンダリング時に読み取られる（クロージャに取り込まれない）ため、設定はグローバルかつ即座に適用されます。

```ts
import {
  configHxRoot,
  configHxCallout,
  configHxButton,
  configHxInput,
  configHxFormatInput,
  configHxSelect,
  configHxTextarea,
  configHxCheckbox,
  configHxMCheckbox,
  configHxMRadio,
  configHxMSelect,
  configHxRadio,
  configHxOptionsLabel,
  configHxBadge,
  configHxBox,
  configHxFlex,
  configHxGrid,
  configHxLabel,
  configHxSeparator,
  configHxPanel,
  configHxPagination,
  configHxTabs,
  configHxTable,
  configHxDateTimePicker,
  configHxUpload,
  configHxOverlay,
  configHxWithCheck,
  configHxWithCheckContext,
  configHxActions,
  configHxButtonBar,
  configHxTooltip,
  configHxWithPopup,
} from '@hxbl/components';
```

単一のエントリーポイントとして、`HxSettings.setup(settings)` はグループ名（`root`、`overlay`、`tooltip`、`withCheck`、`withCheckContext`、`withPopup`、…）をキーとするオブジェクトを受け取り、対応する `configHx*` 関数を呼び出します。

### モデルフォーマット

`configHxRoot()` はモデル値の表示用のグローバル書式パターンも設定します:

```ts
configHxRoot({
  datetimeValueFormat: 'y/m/dTh:n:s',  // default: year-month-day Thour:min:sec
  dateValueFormat: 'y/m/d',            // default: year-month-day
  timeValueFormat: 'h:n:s',            // default: hour:min:sec
});
```

---

## コンテキストとテーマ

| エクスポート | 目的 |
|--------|---------|
| `HxRoot` / `useHxContext` | アプリのルート; `$model` の介在サポート、テーマ、言語、オーバーレイ、ツールチップ、階層、チェックレジストリ `checks`、グローバルリセットフラグを提供します; 一意な `data-hx-root-handle` を持つ `data-hx-root` をレンダリングします |
| `HxThemeProvider` / `useHxTheme` | テーマ制御: `initialize`、`switchTo`、`light`、`dark`、`system`、`clear`、`current`、`currentForDOM`。切り替えはルート/ポータルノードに `data-hx-theme` を書き込み、子を再レンダリングしません |
| `HxLanguageProvider` / `useHxLanguage` | 言語制御（[I18n](/components/i18n) を参照） |
| `HxOverlayProvider` / `useHxOverlay` | オーバーレイテンプレート用の `show(id, $model, callback)`（[Overlay](/components/overlay) を参照） |
| `HxOverlayTemplateProvider` / `useHxOverlayTemplate` | テンプレートごとのインスタンス登録と非表示完了 |
| `HxOverlayInstanceProvider` / `useHxOverlayInstance` | インスタンスごとの `getHandle()` と `hide`; 任意のコンテキストから `findClosestHxOverlayInstance(useHxContext())` で取得 |
| `HxHierarchyProvider` | コンポーネントのコンテキストを祖先チェーンにラップします（React ツリーを反映）; `useHxHierarchy` / `useHxHierarchyBound` と DOM ファインダーとともに使用します（[Hooks](/components/hooks#usehxhierarchy) を参照） |
| `HxTooltipProvider` / `useHxTooltip` | ツールチップのポータルとライフサイクル（[Tooltip](/components/tooltip) を参照） |

`HxRoot` はすでにテーマ、言語、オーバーレイ、ツールチップのプロバイダーをネストしています。個別のプロバイダーは、その外側で構築する場合にのみレンダリングしてください。

## Tooltip（補助機能）

ツールチップは補助機能であり、単独のコンポーネントではありません。共通 props を受け付けるコンポーネントは、共有の `tooltip` prop を通じてツールチップを付与できます。`usePropsToDomExpose` が `onMouseEnter` / `onMouseLeave` を接続します（ホバーのみ、フォーカスは対象外）。完全な制御が必要な場合、コンポーネントはツールチップコンテキスト（`useHxTooltip`）を使用します。

```tsx
<HxButton text="Hover" tooltip="A short hint" />
<HxButton text="Hover" tooltip={{ content: 'Below', position: 'bottom' }} />
```

12 の位置、コンテキスト API、`configHxTooltip` のデフォルトについては [Tooltip](/components/tooltip) を参照してください。

---

## スタイリング規約

コンポーネントはスタイリングに `data-*` 属性を使用します — CSS-in-JS はありません。すべてのデザイントークンは `src/styles/variables/` にあり、カテゴリごとに分割され、`variables/index.css` で集約されています。コンポーネントのスタイルは `src/styles/common/` の共有ルールと、`src/styles/components/<name>/` のコンポーネント別モジュールで構成されています。各モジュールは共有ルールが消費するスタイリングスロット変数（`--hx-*-this` / `--hx-*-this-default`）を設定するため、親や利用側は内部を再スタイリングせずに 1 つのスロットを設定するだけでコンポーネントの単一の側面を上書きできます。

```html
<button data-hx-button data-hx-color="primary" data-hx-variant="solid">...</button>
```

`HxColor`、`HxSize`、`HxDirection` などの値は、CSS カスタムプロパティに直接マッピングされる文字列リテラルのユニオンです。

### カスケードレイヤー

すべてのスタイルシートは `hx` カスケードレイヤーにインポートされます。`src/styles/index.css` は各ファイルを `layer(hx)` でインポートし、ビルドされた `hx-components.css` は単一の `@layer hx { ... }` ブロックとして出荷されます。そのため、レイヤー外のアプリケーションスタイルは、セレクターの詳細度に関係なく常に hx スタイルに勝ちます — コンポーネントのルールを上書きするのに `!important` も、より強いセレクターも不要です。

```css
/* Unlayered rule, wins over any hx rule of the same property */
.my-button {
  text-transform: none;
}
```

デザイントークンも同じルールに従います。レイヤー外の CSS でトークンを宣言すると hx のデフォルトが上書きされます。コンポーネントのフォントトークン（`--hx-button-font-family`、`--hx-input-font-family`、...）はデフォルトで `--hx-font-family` になり、各 `font-family` 宣言はトークンをフォントスタック全体として使用します。そのため上書きする場合は、トークン値に汎用ファミリー（`system-ui` など）を含めてください。

### グローバルリセット

このライブラリは自身が所有する範囲のみをリセットします。`box-sizing: border-box` と `div { position: relative }` は `[data-hx-root]` と `[data-hx-portal-root]` のツリーにスコープされるため、ホストページは独自のボックスモデルを維持します。

`html` と `body` のリセットは `data-hx-reset-styles` 属性によって制御されます:

| 要素 | 属性 | 切り替え元 |
|---------|-----------|------------|
| `<html>` | `data-hx-reset-styles` | `HxRoot` の prop `resetHtmlStyles` |
| `<body>` | `data-hx-reset-styles` | `HxRoot` の prop `resetBodyStyles` |

どちらもデフォルトは `true` です。プロバイダーごと、またはグローバルにオプトアウトできます:

```tsx
<HxRoot resetHtmlStyles={false} resetBodyStyles={false}>
  <App />
</HxRoot>
```

```ts
configHxRoot({ resetHtmlStyles: false, resetBodyStyles: false });
```

---

## ネイティブ DOM イベントの転送

すべてのコンポーネントはネイティブ DOM イベントを基になる HTML 要素に転送します。内部で消費されないイベントはそのまま渡されます。要素タイプごとにサポートされるイベントカテゴリは次のとおりです:

| 要素 | イベント |
|---------|--------|
| `<button>` | `onClick`, `onMouseDown/Up/Enter/Leave/Move/Over/Out`, `onKeyDown/Up/Press`, `onFocus`, `onBlur`, `onTouchStart/End/Move`, `onPointerDown/Up/Enter/Leave` |
| `<input>` | 上記すべて + `onChange`, `onInput`, `onBeforeInput`, `onCompositionStart/End/Update` |
| `<textarea>` | `<input>` と同じ |
| `<div>`, `<span>` | `onClick`, `onMouseDown/Up/Enter/Leave/Move/Over/Out`, `onKeyDown/Up`, `onFocus`, `onBlur`, `onScroll`, `onTouchStart/End/Move`, `onPointerDown/Up/Enter/Leave` |
| `<svg>` | すべての標準 SVG ポインター/フォーカスイベント |

---

## 一時的な麻痺

短時間の操作のためにコントロールをロックする、意図的に奇妙な属性名です:

```tsx
el.setAttribute('data-hx-temporary-paralysis', '');
```

現在これを尊重するのは `HxSelect` のみです。属性が存在する間、セレクト入力はポインターによる有効化、キーボードによる有効化、クリアボタンを無視するため、ドロップダウンを開くことができません。見た目の `disabled` 状態ではありません — コントロールは見た目とフォーカスを保持し、入口のみをガードします。すでに開いているポップアップはその範囲外です。

`HxPagination` はページ要求またはページサイズ要求の処理中、両方のセレクトにこの属性を設定するため、セレクトが 2 回目の要求を開始できません。`$disabled` 状態を変更せずにコントロールをロックする必要がある場合にのみ使用してください。通常の無効化には引き続き `$disabled` を使用してください。

---

## セレクトオプション

オプションシステム（`HxSelectOptions`）は `HxSelect`、`HxMSelect`、`HxMCheckbox`、`HxMRadio` で共有されています。

### HxSelectOption

```ts
interface HxSelectOption<V = any, T extends object = object> {
  value: V;
  label: ReactNode;
  selectedLabel?: ReactNode;          // label shown after selection
  $visible?: VisiblePropValue<T>;     // boolean, function, or monitor — same forms as $visible; invisible options don't render
  $disabled?: DisabledPropValue<T>;   // boolean, function, or monitor — same forms as $disabled
}
```

`disabled` フィールドはなく、オープンなインデックスシグネチャもありません。

### HxSelectOptions（ユニオン型）

```ts
type HxSelectOptions<T extends object, V = any> =
  | Array<HxSelectOption<V>>
  | ((model: HxObject<T> | null | undefined, context: HxContext) => Array<HxSelectOption<V>>)
  | ((model: HxObject<T> | null | undefined, context: HxContext) => Promise<Array<HxSelectOption<V>>>);
```

関数形式はモデルとコンテキストを受け取ります。検索文字列は**受け取りません**。オプションが読み込まれると、フィルタリングはラベルのクライアント側で行われ、フィルターを変更しても再クエリは行われません。

```tsx
const opts = [
  { value: 'us', label: 'United States' },
  { value: 'cn', label: 'China' },
];

<HxSelect options={opts} />
<HxMCheckbox options={async (model, context) => fetchOptions(model, context)} />
<HxMRadio options={opts} />
```

これらの利用側で共有される関連 props: `optionsDependsOn`（指定したパスが変化したときに更新）と `onOptionsChange`（`'none' | 'clear' | (options) => HxSelectOption | undefined`、デフォルトは `'clear'`）。
