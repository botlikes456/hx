# data-hx-* 属性

すべてのコンポーネントは CSS セレクターと内部状態に `data-hx-*` 属性を使用します。すべての属性は `src/utils/props.ts` の共有データ属性コンピューターによって生成され、専用の props または直接パススルーされた `data-*` props のいずれかによって駆動されます:

## HxOmittedDataAttributes

コンポーネントが**内部的に**管理します。パブリック props から除外されます — コンポーネントが常に自身の値を書き込むため、外部から設定しても効果がありません。一部はタイプマーカー（常に存在）、その他は状態（アクティブな場合のみ存在）を持ちます。

### コンポーネントタイプマーカー

各コンポーネントはルート DOM 要素に `<div data-hx-xxx="">` として自身のタイプマーカーを書き込みます。

| 属性              | コンポーネント                              | 用途                             |
|------------------------|----------------------------------------|-----------------------------------|
| `data-hx-label`        | `HxLabel`                              | `<span data-hx-label="">`         |
| `data-hx-badge`        | `HxBadge`                              | `<span data-hx-badge="">`         |
| `data-hx-svg-icon`     | `computeSvgIconDefaults` (icons/utils) | `<svg data-hx-svg-icon="">`       |
| `data-hx-input`        | `HxInput`                              | `<input data-hx-input="">`        |
| `data-hx-format-input` | `HxFormatInput`                        | `<input data-hx-format-input="">` |
| `data-hx-textarea`     | `HxTextarea`                           | `<textarea data-hx-textarea="">`  |
| `data-hx-checkbox`     | `HxCheckbox`                           | `<div data-hx-checkbox="">`       |
| `data-hx-m-checkbox`   | `HxMCheckbox`                          | `<div data-hx-m-checkbox="">`     |
| `data-hx-radio`        | `HxRadio`                              | `<div data-hx-radio="">`          |
| `data-hx-m-radio`      | `HxMRadio`                             | `<div data-hx-m-radio="">`        |
| `data-hx-m-select`     | `HxMSelect`                            | `<div data-hx-m-select="">`       |
| `data-hx-select`       | `HxSelect`                             | `<div data-hx-select="">`         |
| `data-hx-dtp`          | `HxDateTimePicker`                     | `<div data-hx-dtp="">`            |
| `data-hx-button`       | `HxButton`                             | `<button data-hx-button="">`      |
| `data-hx-actions`      | `HxActions`                            | `<div data-hx-actions="">`        |
| `data-hx-upload`       | `HxUpload`                             | `<div data-hx-upload="">`         |
| `data-hx-separator`    | `HxSeparator`                          | `<div data-hx-separator="">`      |
| `data-hx-options-label` | `HxOptionsLabel`                      | `<span data-hx-options-label="">` |
| `data-hx-callout`      | `HxCallout`                            | `<div data-hx-callout="">`        |
| `data-hx-box`          | `HxBox`                                | `<div data-hx-box="">`            |
| `data-hx-flex`         | `HxFlex`                               | `<div data-hx-flex="">`           |
| `data-hx-grid`         | `HxGrid`                               | `<div data-hx-grid="">`           |
| `data-hx-panel`        | `HxPanel`                              | `<div data-hx-panel="">`          |
| `data-hx-button-bar`   | `HxButtonBar`                          | `<div data-hx-button-bar="">`     |
| `data-hx-tabs`         | `HxTabs`                               | `<div data-hx-tabs="">`           |
| `data-hx-pagination`   | `HxPagination`                         | `<div data-hx-pagination="">`     |
| `data-hx-overlay`      | `HxOverlay`                            | `<div data-hx-overlay="">`        |
| `data-hx-alert`        | `HxAlert`                              | `<div data-hx-alert="">`          |
| `data-hx-toast`        | `HxToast`                              | `<div data-hx-toast="">`          |
| `data-hx-popup`        | `HxPopup`                              | `<div data-hx-popup="">`          |
| `data-hx-with-check`   | `HxWithCheck` (HOC), `HxTextarea`, `HxUpload` | `<div data-hx-with-check="">` — `$check` ルール（null でない `handle`）が宣言されている場合にのみ書き込まれます |
| `data-hx-with-check-box` | `HxWithCheck` (HOC) | `<div data-hx-with-check-box="">` — HOC のレイアウトラッパー。ルールに関係なく書き込まれます |
| `data-hx-with-label-box` | `HxWithLabel` (HOC) | `<div data-hx-with-label-box="">` — HOC のレイアウトラッパー |
| `data-hx-with-label-row` | `HxWithLabel` (HOC) | `<div data-hx-with-label-row="">` — ラベルとアイコンを保持する最初の行 |
| `data-hx-with-label-text` | `HxWithLabel` (HOC) | `<span data-hx-label="" data-hx-with-label-text="">` — ラベルのテキストスパン |
| `data-hx-with-label-icon` | `HxWithLabel` (HOC) | `<span data-hx-label="" data-hx-with-label-icon="">` — ツールチップアイコンのスパン |
| `data-hx-with-label-icon-kind` | `HxWithLabel` (HOC) | プリセットアイコンの種類 `required` / `info` / `question`; カスタムアイコンの場合は存在しません |

### ルート / ポータル / テーマ / 言語

| 属性             | コンポーネント                                           | 用途                                                                                                                     |
|-----------------------|-----------------------------------------------------|---------------------------------------------------------------------------------------------------------------------------|
| `data-hx-root`        | `HxRoot`                                            | `<div data-hx-root="">` — 最外側のアプリコンテナ                                                                         |
| `data-hx-root-handle` | `HxRoot`                                            | `data-hx-root-handle="<id>"` — そのルートの一意な id。チェックディスパッチをそのルートにスコープするために使用します                               |
| `data-hx-portal-root` | `HxPopupProvider`, `HxOverlayPortalRoot`, `HxTooltipProvider`, `UploadItemGalleryPreview` | `<div data-hx-portal-root="">` — `document.body` 内のポータルの送り先                                                    |
| `data-hx-overlay-handle` | `HxOverlayPortalRoot`                           | `data-hx-overlay-handle="<id>"` — オーバーレイインスタンス id。チェックディスパッチをそのオーバーレイにスコープするために使用します                     |
| `data-hx-theme`       | `HxRoot`, `HxPopupProvider`, `HxOverlayPortalRoot`, `HxTooltipProvider`, `UploadItemGalleryPreview` | `[data-hx-root]` と `[data-hx-portal-root]` に `el.setAttribute('data-hx-theme', value)` — 現在のテーマコード。利用側の CSS セレクターで利用可能 |
| `data-hx-language`    | `HxRoot`, `HxPopupProvider`, `HxOverlayPortalRoot`, `HxTooltipProvider`, `UploadItemGalleryPreview` | `[data-hx-root]` と `[data-hx-portal-root]` に `el.setAttribute('data-hx-language', value)` — 現在の言語           |
| `data-hx-reset-styles` | `HxRoot`                                | `<html>` と `<body>` に `el.setAttribute('data-hx-reset-styles', '')` — グローバルリセットを適用                           |
| `data-hx-origin-pointer-events` | `BodyScrollLock`                              | ポップアップレイヤーが開いている間 `<body>` に設定されます; `none` に設定する前に元の `pointer-events` 値を保存します         |
| `data-hx-hierarchy-context` | `HxHierarchyProvider` (バインドされたルート: tabs root、tab header、tab body、panel root、overlay portal root) | `bind()` によって書き込まれます; 値は登録されたコンテキスト名で、要素はシンボルキーのコンテキストハンドルも保持します — [Hooks](/components/hooks#usehxhierarchy) を参照 |

### 共通

これらの属性は共有 prop インターフェース（`CommonBorderProps`、`CommonPaddingProps`、`VisibleProps`、`DisabledProps` など）によって生成され、`DOMUtils.exposePropsToDOM` を介してすべてのコンポーネントのルート DOM 要素に書き込まれるか、`setAttribute`/`removeAttribute` で命令的に制御されます。

`DOMUtils.exposePropsToDOM` は値が DOM に届く前に正規化するため、真偽値の props と属性形式は交換可能です:

- `data-hx-visible`: `true` / `''` / `false` 以外の任意の値は `''` をレンダリングし、`false` のみが `'no'` をレンダリングします
- `data-hx-disabled` / `data-hx-readonly`: `true` / `''` は `''` をレンダリングし、それ以外の任意の値（`false` を含む）は属性を完全に削除します
- これが、`data-hx-disabled={disabled}` が内部要素に生の真偽値を渡すことがある理由です — コンピューターが変換するのであって、React が `="true"` をレンダリングしているわけではありません

| 属性                 | コンポーネント                                                                                                                                                                                                                                                                                                                           | 用途                                                 |
|---------------------------|-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|-------------------------------------------------------|
| `data-hx-model-path`      | `HxLabel`<br/>`HxBadge`<br/>`HxInput`<br/>`HxFormatInput`<br/>`HxTextarea`<br/>`HxCheckbox`<br/>`HxMCheckbox`<br/>`HxRadio`<br/>`HxMRadio`<br/>`HxSelect`<br/>`HxMSelect`<br/>`HxDateTimePicker`<br/>`HxButton`<br/>`HxActions`<br/>`HxSeparator`<br/>`HxBox`<br/>`HxFlex`<br/>`HxGrid`<br/>`HxPanel`<br/>`HxButtonBar`<br/>`HxTabs`<br/>`HxPagination`<br/>`HxTable`<br/>`HxInputBox` | `ERO.pathOf($model, $field)` — リアクティブデータパス     |
| `data-hx-visible`         | `HxLabel`<br/>`HxBadge`<br/>`HxInput`<br/>`HxFormatInput`<br/>`HxTextarea`<br/>`HxCheckbox`<br/>`HxMCheckbox`<br/>`HxRadio`<br/>`HxMRadio`<br/>`HxSelect`<br/>`HxMSelect`<br/>`HxDateTimePicker`<br/>`HxButton`<br/>`HxActions`<br/>`HxUpload`<br/>`HxSeparator`<br/>`HxBox`<br/>`HxFlex`<br/>`HxGrid`<br/>`HxPanel`<br/>`HxButtonBar`<br/>`HxTabs`<br/>`HxTable`<br/>`HxInputBox`     | 表示時は `''`、非表示時は `'no'`                 |
| `data-hx-disabled`        | `HxLabel`<br/>`HxInput`<br/>`HxFormatInput`<br/>`HxTextarea`<br/>`HxCheckbox`<br/>`HxMCheckbox`<br/>`HxRadio`<br/>`HxMRadio`<br/>`HxSelect`<br/>`HxMSelect`<br/>`HxDateTimePicker`<br/>`HxButton`<br/>`HxActions`<br/>`HxUpload`<br/>`UploadButton`<br/>`UploadGallery`<br/>`UploadDnd`<br/>`HxInputBox`                                                      | 有効時は `(void 0)`、無効時は `''`           |
| `data-hx-readonly`        | `HxInput`, `HxFormatInput`, `HxTextarea`, `HxInputBox`                                                                                                                                                                                                                                                                              | 読み取り専用でないときは `(void 0)`、読み取り専用のときは `''`      |
| `data-hx-focus`           | `HxSelect`, `HxDateTimePicker`                                                                                                                                                                                                                                                                                                      | ポップアップが開いたときに `el.setAttribute('data-hx-focus', '')`  |
| `data-hx-hover`           | `HxActions`, `HxCheckbox`, `HxRadio`, `HxSelect`, `HxDateTimePicker`                                                                                                                                                                                                                                                                 | マウスが入ったときに `el.setAttribute('data-hx-hover', '')` |
| `data-hx-color`           | `HxLabel`, `HxButton`, `HxCallout`, `HxSeparator`, `HxToast`                                                                                                                                                                                                                                                                        | `{color}` props の値                                  |
| `data-hx-border`          | `HxBox`, `HxFlex`, `HxGrid`, `HxPanel`, `HxTabs`                                                                                                                                                                                                                                                                                    | `border` props が true のとき `''`、それ以外は存在しません     |
| `data-hx-border-color`    | `HxActions`                                                                                                                                                                                                                                                                                                                         | `{color}` — ボーダーの色                              |
| `data-hx-border-radius`   | `HxLabel`, `HxBox`, `HxFlex`, `HxGrid`, `HxPanel`, `HxActions`, `HxTabs`, `HxBadge`                                                                                                                                                                                                                                                            | `"atomic"`、`"round"`（HxBadge のみ、バッジの高さの半分）、または `borderRadius` props の値          |
| `data-hx-padding-x`       | `HxLabel`, `HxBox`, `HxFlex`, `HxGrid`, `HxTabs`                                                                                                                                                                                                                                                                                    | `{paddingX}` props の値                               |
| `data-hx-padding-y`       | `HxLabel`                                                                                                                                                                                                                                                                                                                           | `{paddingY}` props の値                               |
| `data-hx-padding-t`       | `HxBox`, `HxFlex`, `HxGrid`, `HxTabs`                                                                                                                                                                                                                                                                                               | `{paddingT}` props の値                               |
| `data-hx-padding-b`       | `HxBox`, `HxFlex`, `HxGrid`, `HxTabs`                                                                                                                                                                                                                                                                                               | `{paddingB}` props の値                               |
| `data-hx-margin-x`        | `HxSeparator`                                                                                                                                                                                                                                                                                                                       | `{marginX}` props の値                                |
| `data-hx-margin-y`        | `HxSeparator`                                                                                                                                                                                                                                                                                                                       | `{marginY}` props の値                                |
| `data-hx-cell-gap-x`      | `HxFlex`, `HxGrid`, `HxMRadio`, `HxMCheckbox`                                                                                                                                                                                                                                                                                       | `{gapX}` props の値                                   |
| `data-hx-cell-gap-y`      | `HxFlex`, `HxGrid`, `HxMRadio`, `HxMCheckbox`                                                                                                                                                                                                                                                                                       | `{gapY}` props の値                                   |
| `data-hx-justify-items`   | `HxGrid`                                                                                                                                                                                                                                                                                                                            | `{justifyItems}` props の値                           |
| `data-hx-justify-content` | `HxFlex`, `HxGrid`                                                                                                                                                                                                                                                                                                                  | `{justifyContent}` props の値                         |
| `data-hx-align-items`     | `HxFlex`, `HxGrid`                                                                                                                                                                                                                                                                                                                  | `{alignItems}` props の値                             |
| `data-hx-align-content`   | `HxFlex`, `HxGrid`                                                                                                                                                                                                                                                                                                                  | `{alignContent}` props の値                           |
| `data-hx-min-width`       | `HxWidthConstrainedProps`                                                                                                                                                                                                                                                                                                           | `{minWidth}` props の値                               |
| `data-hx-width`           | `HxWidthConstrainedProps`, `HxOverlay`                                                                                                                                                                                                                                                                                              | `{width}` props の値                                  |
| `data-hx-max-width`       | `HxWidthConstrainedProps`                                                                                                                                                                                                                                                                                                           | `{maxWidth}` props の値                               |
| `data-hx-min-height`      | `HxHeightConstrainedProps`                                                                                                                                                                                                                                                                                                          | `{minHeight}` props の値                              |
| `data-hx-height`          | `HxHeightConstrainedProps`, `HxOverlay`                                                                                                                                                                                                                                                                                             | `{height}` props の値                                 |
| `data-hx-max-height`      | `HxHeightConstrainedProps`, `HxOverlay`                                                                                                                                                                                                                                                                                             | `{maxHeight}` props の値                              |
| `data-hx-checked`         | `HxCheckMessage`                                                                                                                                                                                                                                                 | メッセージ表示中は `warn` または `error`、チェック合格時は削除されます |

### SVG アイコン

| 属性               | コンポーネント                                            | 用途                                                      |
|-------------------------|------------------------------------------------------|------------------------------------------------------------|
| `data-hx-svg-icon-name` | `src/components/icons/` 配下の 62 個すべてのアイコンコンポーネント | `<svg data-hx-svg-icon-name="calendar">` — アイコン識別子 |

### ラベル

| 属性                         | コンポーネント                | 用途                                                                             |
|-----------------------------------|--------------------------|-----------------------------------------------------------------------------------|
| `data-hx-label-text`              | `HxLabel`                | `<span data-hx-label-text="...">` — ラベルのテキスト内容                            |
| `data-hx-label-opaque`            | `HxLabel`                | `<span data-hx-label-opaque="">` — `opaque` props が true のときの不透明な背景   |
| `data-hx-label-text-indent`       | `HxLabel`                | `<span data-hx-label-text-indent="">` — `indent` props が true のときにテキストをインデント  |
| `data-hx-label-clickable`         | `HxLabel`                | `<span data-hx-label-clickable="">` — `clickable` props が設定されているときの cursor pointer |
| `data-hx-label-hoverable`         | `HxLabel`                | `<span data-hx-label-hoverable="">` — `hoverable` props が設定されているときのホバー効果   |
| `data-hx-label-active`            | `HxLabel`, `HxSelect`    | `<span data-hx-label-active="">` — アクティブ/選択状態                          |
| `data-hx-label-input-placeholder` | `HxInputBox`, `HxSelect` | `<span data-hx-label-input-placeholder="">` — 入力内のプレースホルダーテキスト       |
| `data-hx-label-single-line-ellipsis` | `HxInputBox`, `HxSelect`, `HxMSelect` | `<span data-hx-label-single-line-ellipsis="">` — ラベル/プレースホルダーを省略記号付きの 1 行にクリップします |

### Badge

| 属性                     | コンポーネント | 用途                                                                                 |
|-------------------------------|-----------|---------------------------------------------------------------------------------------|
| `data-hx-badge-variant`       | `HxBadge` | `<span data-hx-badge-variant="solid">` — `variant` props からのバリアント                  |
| `data-hx-badge-size`          | `HxBadge` | `<span data-hx-badge-size="sm">` — `size` props からのサイズ                              |
| `data-hx-border-radius`       | `HxBadge` | `<span data-hx-border-radius="round">` — `borderRadius` props からの角の丸み、`"round"` = バッジの高さの半分 |

### Input

| 属性             | コンポーネント    | 用途                                                  |
|-----------------------|--------------|--------------------------------------------------------|
| `data-hx-input-box`   | `HxInputBox` | `<div data-hx-input-box="">` — 入力ラッパー           |
| `data-hx-input-inbox` | `HxInputBox` | `<input data-hx-input-inbox="">` — 内側の入力要素 |

### Textarea

| 属性                           | コンポーネント    | 用途                                                                      |
|-------------------------------------|--------------|----------------------------------------------------------------------------|
| `data-hx-textarea-box`              | `HxTextarea` | `<div data-hx-textarea-box="">` — テキストエリアのラッパー                         |
| `data-hx-textarea-rows`             | `HxTextarea` | `<textarea data-hx-textarea-rows="3">` — `rows` props からの行数        |
| `data-hx-textarea-max-rows`         | `HxTextarea` | `<textarea data-hx-textarea-max-rows="10">` — `autoRows` props からの最大行数 |
| `data-hx-textarea-resize`           | `HxTextarea` | `<textarea data-hx-textarea-resize="both">` — `resize` props からのリサイズ    |
| `data-hx-textarea-placeholder`      | `HxTextarea` | `<span data-hx-textarea-placeholder="">` — プレースホルダーのオーバーレイ             |
| `data-hx-label-textarea-char-limit` | `HxTextarea` | `<span data-hx-label-textarea-char-limit="">` — 文字数制限カウンター    |

### Checkbox / MCheckbox

| 属性                      | コンポーネント     | 用途                                                                                 |
|--------------------------------|---------------|---------------------------------------------------------------------------------------|
| `data-hx-checkbox-checked`     | `HxCheckbox`  | `<div data-hx-checkbox-checked="">` — チェック状態                                   |
| `data-hx-checkbox-curtain`     | `HxCheckbox`  | `<span data-hx-checkbox-curtain="">` — カーテンアニメーション要素                      |
| `data-hx-checkbox-icon`        | `HxCheckbox`  | `<svg data-hx-checkbox-icon="">` — チェックアイコン、チェックボックスのルールでサイズ設定            |
| `data-hx-m-checkbox-direction` | `HxMCheckbox` | `<div data-hx-m-checkbox-direction="dir-x">` — `direction` props からのレイアウト方向 |
| `data-hx-m-checkbox-lanes`     | `HxMCheckbox` | `<div data-hx-m-checkbox-lanes="3">` — `lanes` からのレーン数、1–10            |

### Radio / MRadio

| 属性                   | コンポーネント  | 用途                                                          |
|-----------------------------|------------|----------------------------------------------------------------|
| `data-hx-radio-checked`     | `HxRadio`  | `<div data-hx-radio-checked="">` — チェック状態               |
| `data-hx-radio-curtain`     | `HxRadio`  | `<span data-hx-radio-curtain="">` — カーテンアニメーション要素  |
| `data-hx-m-radio-direction` | `HxMRadio` | `<div data-hx-m-radio-direction="dir-x">` — レイアウト方向   |
| `data-hx-m-radio-lanes`     | `HxMRadio` | `<div data-hx-m-radio-lanes="3">` — レーン数、1–10      |

### Select

| 属性                | コンポーネント  | 用途                                                                                                        |
|--------------------------|------------|--------------------------------------------------------------------------------------------------------------|
| `data-hx-select-icon`    | `HxSelect` | `<button data-hx-select-icon="caret-down">` / `<button data-hx-select-icon="clear">` — キャレットとクリアのアイコン |
| `data-hx-select-input-label` | `HxSelect` | `<span data-hx-select-input-label="">` — トリガー内の選択済みラベルのスパン |
| `data-hx-select-options` | `HxSelect` | `<div data-hx-select-options="">` — ポップアップ内のオプションコンテナ                                               |
| `data-hx-select-option`  | `HxSelect` | `<span data-hx-select-option="">` — ポップアップ内の個々のオプション項目                                         |
| `data-hx-select-option-value` | `HxSelect` | `<span data-hx-select-option-value="us">` — オプションの `value`                                             |
| `data-hx-select-input`   | `HxSelect` | `<input data-hx-select-input="">` — ポップアップ内のフィルター入力                                        |

### MSelect

| 属性                          | コンポーネント   | 用途                                                                        |
|------------------------------------|-------------|------------------------------------------------------------------------------|
| `data-hx-m-select-input-label`     | `HxMSelect` | `<span data-hx-m-select-input-label="">` — トリガー内の選択済みラベルのスパン |
| `data-hx-m-select-input-label-more`| `HxMSelect` | `<span data-hx-m-select-input-label-more="">` — `+N` オーバーフローバッジ       |
| `data-hx-m-select-input-options`   | `HxMSelect` | `<span data-hx-m-select-input-options="">` — トリガー内のバッジリスト        |
| `data-hx-m-select-input-options-compact` | `HxMSelect` | トリガーがコンパクトモードでレンダリングされるときに存在                       |
| `data-hx-m-select-input`           | `HxMSelect` | `<input data-hx-m-select-input="">` — ポップアップ内のフィルター入力       |
| `data-hx-m-select-icon`            | `HxMSelect` | `<button data-hx-m-select-icon="caret-down">` — キャレットボタン                 |
| `data-hx-m-select-options`         | `HxMSelect` | `<div data-hx-m-select-options="">` — ポップアップ内のオプションコンテナ             |
| `data-hx-m-select-option`          | `HxMSelect` | `<span data-hx-m-select-option="">` — ポップアップ内の個々のオプション項目       |
| `data-hx-m-select-option-value`    | `HxMSelect` | `<span data-hx-m-select-option-value="us">` — オプションの `value`           |

### Options-Label

| 属性                        | コンポーネント       | 用途                                                                     |
|----------------------------------|-----------------|---------------------------------------------------------------------------|
| `data-hx-options-label-state`    | `HxOptionsLabel` | `loading` / `no-options` / `no-value` / `option-not-found` / `some-option-not-found` / `option-found` |
| `data-hx-options-label-value`    | `HxOptionsLabel` | バインドされたモデル値（配列値は `,` で連結）                      |
| `data-hx-options-label-separator`| `HxOptionsLabel` | `<span data-hx-options-label-separator="">` — 解決済みラベル間の `,`  |

### DateTimePicker

| 属性           | コンポーネント          | 用途                                                                                                   |
|---------------------|--------------------|---------------------------------------------------------------------------------------------------------|
| `data-hx-dtp-icon`  | `HxDateTimePicker` | `<button data-hx-dtp-icon="calendar">` / `<button data-hx-dtp-icon="clear">` — カレンダーとクリアのアイコン |
| `data-hx-dtp-panel` | `HxDateTimePicker` | `<div data-hx-dtp-panel="">` — ポップアップパネルのコンテナ                                                    |
| `data-hx-dtp-panel-header` / `-footer` / `-time` | `HxDateTimePicker` | ポップアップのヘッダーバー、フッターバー（Today / clear / OK）、時刻入力行                     |
| `data-hx-dtp-panel-days` / `-months` / `-years` | `HxDateTimePicker` | 日 / 月 / 年のパネルコンテナ                                                  |
| `data-hx-dtp-panel-days-header-separator` | `HxDateTimePicker` | 曜日ヘッダーと日グリッドの間の罫線                                  |
| `data-hx-dtp-panel-weekday-label` | `HxDateTimePicker` | 曜日列のラベル; 値は曜日キー（例: `mon`）                            |
| `data-hx-dtp-panel-weekend` | `HxDateTimePicker` | 週末の列と週末の日セルをマーク                                             |
| `data-hx-dtp-panel-btn` | `HxDateTimePicker` | ヘッダーとフッターのボタン: `prev-year`, `prev-month`, `month`, `year`, `next-month`, `next-year`, `today`, `clear`, `confirm` |
| `data-hx-dtp-panel-day-era` / `-month-era` / `-year-era` | `HxDateTimePicker` | その日付の元号名を持つセルラベル内のインラインスパン         |
| `data-hx-dtp-panel-month-eras` / `-year-eras` | `HxDateTimePicker` | 代替の元号名を ` / ` で連結したインラインスパン（元号の境界） |
| `data-hx-dtp-panel-day-gregory` / `-month-gregory` / `-year-gregory` | `HxDateTimePicker` | すべてのグリッドセルに存在; 値はセルのグレゴリオ暦キー（月の日 / 月 / 年番号） |
| `data-hx-dtp-panel-day-bc` / `-month-bc` | `HxDateTimePicker` | 日 / 月パネルの紀元前セルをマーク                                             |
| `data-hx-dtp-panel-day-y10k` / `-month-y10k` | `HxDateTimePicker` | 年 9999 を超えるセルをマーク                                                            |
| `data-hx-dtp-panel-days-visible` / `-months-visible` / `-years-visible` | `HxDateTimePicker` | 切り替え中のパネル表示状態: `hide` / `prepare` / `show`     |
| `data-hx-dtp-panel-state-day` / `-state-month` / `-state-year` | `HxDateTimePicker` | グリッドのハイライトが位置する日 / 月 / 年                     |
| `data-hx-dtp-panel-model-day` / `-model-month` / `-model-year` | `HxDateTimePicker` | モデル値の日 / 月 / 年に一致するセルをマーク           |
| `data-hx-dtp-panel-this-month` | `HxDateTimePicker` | 表示中の月に属する日セルをマーク                                        |
| `data-hx-dtp-panel-time-input` | `HxDateTimePicker` | 時刻部分の入力: 値は `hour` / `minute` / `second`                                |
| `data-hx-dtp-panel-time-separator` | `HxDateTimePicker` | 時刻行の先頭にある装飾的な 1px の罫線                                        |
| `data-hx-dtp-panel-time-colon` | `HxDateTimePicker` | 時刻部分の入力間の `:` ラベル                                                  |
| `data-hx-dtp-panel-time-has-minute` / `-time-has-second` | `HxDateTimePicker` | 書式に分 / 秒の部分が含まれる場合に存在              |
| `data-hx-dtp-panel-footer-separator` | `HxDateTimePicker` | フッターバー内のセパレーター要素                                                 |

### Button

| 属性                       | コンポーネント                                                   | 用途                                                                        |
|---------------------------------|-------------------------------------------------------------|------------------------------------------------------------------------------|
| `data-hx-button-variant`        | `HxButton`                                                  | `<button data-hx-button-variant="outline">` — `variant` props からのバリアント    |
| `data-hx-button-text-uppercase` | `HxButton`                                                  | `<button data-hx-button-text-uppercase="">` — 大文字テキスト変換       |
| `data-hx-button-input-embed`    | `HxSelect`, `HxDateTimePicker`                              | `<button data-hx-button-input-embed="">` — 入力内に埋め込まれたアイコンボタン |
| `data-hx-button-svg-icon`       | `HxActions`, `HxPagination`, `HxSelect`, `HxDateTimePicker` | `<button data-hx-button-svg-icon="">` — SVG のみのアイコンボタン                 |

### Actions

| 属性                 | コンポーネント   | 用途                                                           |
|---------------------------|-------------|-----------------------------------------------------------------|
| `data-hx-actions-options` | `HxActions` | `<div data-hx-actions-options="">` — ポップアップ内のオプションコンテナ |

### Upload

| 属性                          | コンポーネント                                          | 用途                                                                   |
|------------------------------------|----------------------------------------------------|-------------------------------------------------------------------------|
| `data-hx-upload-trigger`           | `UploadButton`, `UploadGallery`, `UploadDnd` | `<div data-hx-upload-trigger="">` — トリガーのラッパー                     |
| `data-hx-upload-error-msg`         | `HxUploadError`                                    | `<span data-hx-upload-error-msg="">` — エラーメッセージ                    |
| `data-hx-upload-dnd-icon`          | `UploadDnd`                                      | `<span data-hx-upload-dnd-icon="">` — ドラッグ＆ドロップのアイコン                |
| `data-hx-upload-dnd-label`         | `UploadDnd`                                      | `<span data-hx-upload-dnd-label="">` — ドラッグ＆ドロップアップロードのテキスト        |
| `data-hx-upload-dnd-desc`          | `UploadDnd`                                      | `<span data-hx-upload-dnd-desc="">` — ドラッグ＆ドロップの説明テキスト    |
| `data-hx-upload-dnd-bottom-border` | `UploadDnd`                                      | `<div data-hx-upload-dnd-bottom-border="">` — 下部ボーダーの装飾  |
| `data-hx-upload-files`             | `UploadButton`, `UploadDnd`                    | `<div data-hx-upload-files="">` — ファイルリストのコンテナ                   |
| `data-hx-upload-file`              | `UploadItemGallery`, `UploadItemList`          | `<div data-hx-upload-file="">` — 個々のファイル項目                   |
| `data-hx-upload-file-error`        | `UploadItemGallery`, `UploadItemList`          | `<div data-hx-upload-file-error="">` — エラーのあるファイル項目             |
| `data-hx-upload-file-details`      | `UploadItemList`                                 | `<div data-hx-upload-file-details="">` — ファイル詳細セクション           |
| `data-hx-upload-file-name`         | `UploadItemList`                                 | `<span data-hx-upload-file-name="">` — ファイル名                        |
| `data-hx-upload-file-ext-name`     | `UploadItemList`                                 | `<span data-hx-upload-file-ext-name="">` — ファイル拡張子               |
| `data-hx-upload-file-size`         | `UploadItemList`                                 | `<span data-hx-upload-file-size="">` — ファイルサイズ                        |
| `data-hx-upload-file-upload`       | `UploadItemList`, `UploadItemGallery`          | `<button data-hx-upload-file-upload="">` — 再試行アップロードボタン          |
| `data-hx-upload-file-download`     | `UploadItemList`, `UploadItemGallery`          | `<button data-hx-upload-file-download="">` — ダウンロードボタン            |
| `data-hx-upload-file-preview`      | `UploadItemGallery`                              | `<button data-hx-upload-file-preview="">` — プレビューボタン              |
| `data-hx-upload-file-delete`       | `UploadItemList`, `UploadItemGallery`          | `<button data-hx-upload-file-delete="">` — 削除ボタン                |
| `data-hx-upload-file-uploading`    | `UploadItemList`                                 | `<span data-hx-upload-file-uploading="">` — アップロード中の状態アイコン        |
| `data-hx-upload-file-action`       | `UploadItemList`                                 | `<span data-hx-upload-file-action="">` — アクションボタンを包む行 |
| `data-hx-upload-file-percentage`   | `UploadItemGallery`, `UploadItemList`          | `<span data-hx-upload-file-percentage="">` — アップロード進捗のパーセンテージ |
| `data-hx-upload-file-error-msg`    | `UploadItemGallery`, `UploadItemList`          | `<span data-hx-upload-file-error-msg="">` — ファイルごとのエラーメッセージ      |
| `data-hx-upload-file-thumbnail`    | `UploadItemGallery`                              | `<div data-hx-upload-file-thumbnail="">` — サムネイルのコンテナ          |
| `data-hx-upload-file-icon`         | `UploadItemGallery`                              | `<span data-hx-upload-file-icon="">` — 画像以外のファイル用プレースホルダーアイコン  |
| `data-hx-upload-file-image`        | `UploadItemGallery`                              | `<img data-hx-upload-file-image="">` — サムネイル画像                  |
| `data-hx-upload-gallery-icon`      | `UploadGallery`                                  | `<span data-hx-upload-gallery-icon="">` — ギャラリートリガーのアイコン          |
| `data-hx-upload-gallery-label`     | `UploadGallery`                                  | `<span data-hx-upload-gallery-label="">` — ギャラリートリガーのテキスト         |
| `data-hx-upload-preview-backdrop`  | `UploadItemGalleryPreview`                       | `<div data-hx-upload-preview-backdrop="">` — モーダルの背景             |
| `data-hx-upload-preview-state`     | `UploadItemGalleryPreview`                       | `<div data-hx-upload-preview-state="active">` — プレビューモーダルの状態     |
| `data-hx-upload-preview-content`   | `UploadItemGalleryPreview`                       | `<div data-hx-upload-preview-content="">` — プレビュー内容のコンテナ   |
| `data-hx-upload-preview-ratio`     | `UploadItemGalleryPreview`                       | `<div data-hx-upload-preview-ratio="1">` — プレビューのズーム倍率    |
| `data-hx-upload-preview-rect`      | `UploadItemGalleryPreview`                       | `<div data-hx-upload-preview-rect="">` — プレビューの矩形境界            |
| `data-hx-upload-preview-rect-image`| `UploadItemGalleryPreview`                       | `<div data-hx-upload-preview-rect-image="">` — ズームされた画像要素 |
| `data-hx-upload-preview-action`    | `UploadItemGalleryPreview`                       | `<div data-hx-upload-preview-action="">` — プレビューのフッターアクション行 |

`data-hx-upload-color` はなくなりました: アップロードは共有の `data-hx-color` を書き込むようになりました（`color` prop を自身のコンピューター経由で）。`data-hx-upload-variant` は引き続き `variant` prop から書き込まれます。

### Separator

| 属性                     | コンポーネント     | 用途                                                             |
|-------------------------------|---------------|-------------------------------------------------------------------|
| `data-hx-separator-direction` | `HxSeparator` | `<div data-hx-separator-direction="dir-x">` — 水平/垂直 |
| `data-hx-separator-size`      | `HxSeparator` | `<div data-hx-separator-size="sm">` — 線の長さまたは高さ       |

### Callout

| 属性                    | コンポーネント   | 用途                                                          |
|------------------------------|-------------|----------------------------------------------------------------|
| `data-hx-callout-background` | `HxCallout` | `<div data-hx-callout-background="">` — 背景領域        |
| `data-hx-callout-content`    | `HxCallout` | `<div data-hx-callout-content="">` — コンテンツ領域              |
| `data-hx-callout-icon`       | `HxCallout` | `<div data-hx-callout-icon="">` — アイコン領域                    |

Callout の色には専用の属性がありません — `kind` はパレット色に解決され、コンポーネントはそれを `data-hx-callout-background` の `data-hx-color` として書き込みます。

### Flex / Grid

| 属性                | コンポーネント | 用途                                                         |
|--------------------------|-----------|---------------------------------------------------------------|
| `data-hx-flex-direction` | `HxFlex`  | `<div data-hx-flex-direction="dir-x">` — 行/列の方向 |
| `data-hx-flex-wrap`      | `HxFlex`  | `<div data-hx-flex-wrap="">` — 折り返しが有効               |
| `data-hx-grid-columns`   | `HxGrid`  | `<div data-hx-grid-columns="12">` — 列数              |

### Panel

| 属性                       | コンポーネント                | 用途                                                                   |
|---------------------------------|--------------------------|-------------------------------------------------------------------------|
| `data-hx-panel-collapsible`     | `HxPanel`                | `<div data-hx-panel-collapsible="">` — 折りたたみ可能なパネル                |
| `data-hx-panel-collapsed`       | `HxPanel`                | `<div data-hx-panel-collapsed="">` — 折りたたみ状態（setAttribute 経由） |
| `data-hx-panel-header`          | `HxPanelHeader`          | `<div data-hx-panel-header="">` — ヘッダーのコンテナ                      |
| `data-hx-panel-title`           | `HxPanelHeader`          | `<span data-hx-panel-title="">` — タイトルテキスト                            |
| `data-hx-panel-collapse-button` | `HxPanelHeader`          | `<button data-hx-panel-collapse-button="">` — 折りたたみの切り替え           |
| `data-hx-panel-body`            | `HxPanelBody`, `HxPanel` | `<div data-hx-panel-body="">` — ボディのコンテナ                          |

### Tabs

| 属性                              | コンポーネント                  | 用途                                                                                   |
|----------------------------------------|----------------------------|-----------------------------------------------------------------------------------------|
| `data-hx-tabs-active-mark`             | `HxTabs`                   | `el.setAttribute('data-hx-tabs-active-mark', '')` — アクティブタブのインジケーター位置をマーク |
| `data-hx-tabs-active-index`            | `HxTabs`                   | `el.setAttribute('data-hx-tabs-active-index', '2')` — アクティブタブのインデックス                  |
| `data-hx-tab-active`                   | `HxTabHeader`, `HxTabBody` | `el.setAttribute('data-hx-tab-active', '')` — アクティブタブのマーカー                         |
| `data-hx-tabs-header`                  | `HxTabsHeader`             | `<div data-hx-tabs-header="">` — タブヘッダーのコンテナ                                  |
| `data-hx-tab-header`                   | `HxTabHeader`              | `<div data-hx-tab-header="">` — 個々のタブヘッダー                                   |
| `data-hx-tabs-body`                    | `HxTabsBody`               | `<div data-hx-tabs-body="">` — タブボディのコンテナ                                     |
| `data-hx-tab-body`                     | `HxTabBody`                | `<div data-hx-tab-body="">` — 個々のタブボディ                                       |
| `data-hx-tab-mark`                     | `HxTabHeader`, `HxTabBody` | `<div data-hx-tab-mark="0">` — タブインデックスのマーカー                                         |
| `data-hx-tab-index`                    | `HxTabHeader`, `HxTabBody` | `<div data-hx-tab-index="0">` — タブインデックス                                               |
| `data-hx-tabs-header-active-indicator` | `HxTabsHeader`             | `<div data-hx-tabs-header-active-indicator="">` — アクティブタブの下線インジケーター        |
| `data-hx-tabs-header-more-tab`         | `HxTabsHeader`             | `<div data-hx-tabs-header-more-tab="">` — オーバーフロー用の「more」タブ                           |
| `data-hx-tabs-state-indicator`         | `HxTabs` (内部)        | `<div data-hx-tabs-state-indicator="">` — コンテンツ内の内部状態要素; `data-hx-tabs-active-mark` / `data-hx-tabs-active-index` を持ちます |

### Pagination

| 属性                              | コンポーネント      | 用途                                                              |
|----------------------------------------|----------------|--------------------------------------------------------------------|
| `data-hx-pagination-total-pages`       | `HxPagination` | `<span data-hx-pagination-total-pages="10">` — 総ページ数         |
| `data-hx-pagination-total-items`       | `HxPagination` | `<span data-hx-pagination-total-items="">` — 総項目数の表示   |
| `data-hx-pagination-total-items-key1`  | `HxPagination` | `<span data-hx-pagination-total-items-key1="">` — "Total" の i18n キー |
| `data-hx-pagination-total-items-key2`  | `HxPagination` | `<span data-hx-pagination-total-items-key2="">` — "Items" の i18n キー |
| `data-hx-pagination-page-size`         | `HxPagination` | `<span data-hx-pagination-page-size="">` — ページサイズセレクター      |
| `data-hx-pagination-page-number`       | `HxPagination` | `<div data-hx-pagination-page-number="">` — 現在のページ番号    |
| `data-hx-pagination-page-number-slash` | `HxPagination` | `<span data-hx-pagination-page-number-slash="">` — "/" の i18n キー    |
| `data-hx-pagination-total-comma-key`   | `HxPagination` | `<span data-hx-pagination-total-comma-key="">` — "," の i18n キー      |
| `data-hx-pagination-page-size-value`   | `HxPagination` | `<span data-hx-pagination-page-size-value="">` — ページサイズの値   |
| `data-hx-pagination-per-page-key`      | `HxPagination` | `<span data-hx-pagination-per-page-key="">` — "/ Page" の i18n キー    |
| `data-hx-pagination-total-items-value` | `HxPagination` | `<span data-hx-pagination-total-items-value="">` — 総数     |
| `data-hx-pagination-previous-page`     | `HxPagination` | `<button data-hx-pagination-previous-page="">` — 前のページ         |
| `data-hx-pagination-next-page`         | `HxPagination` | `<button data-hx-pagination-next-page="">` — 次のページ             |
| `data-hx-pagination-loading`           | `HxPagination` | `<div data-hx-pagination-loading="">` — 読み込みオーバーレイ             |
| `data-hx-pagination-loading-position`  | `HxPagination` | `"start"` / `"end"` — スピナーの位置                               |
| `data-hx-pagination-loading-state`     | `HxPagination` | `"on"` — 変更コールバックの処理中はオーバーレイがアクティブ            |

### Overlay

| 属性                   | コンポーネント           | 用途                                                                               |
|-----------------------------|---------------------|-------------------------------------------------------------------------------------|
| `data-hx-overlay-backdrop`  | `HxOverlayBackdrop` | `<div data-hx-overlay-backdrop="">` — 背景要素                              |
| `data-hx-overlay-state`     | `HxOverlayBackdrop` | `<div data-hx-overlay-state="active">` — オーバーレイのアニメーション状態（setAttribute 経由） |
| `data-hx-toast-container`   | `HxToast`           | `<div data-hx-toast-container="">` — トースト内容のラッパー                          |
| `data-hx-toast-content`     | `HxToast`           | `<div data-hx-toast-content="">` — アイコン + メッセージの行                               |
| `data-hx-toast-content-icon` | `HxToast`          | `<span data-hx-toast-content-icon="">` — 種類アイコン                                  |
| `data-hx-toast-content-message` | `HxToast`       | `<span data-hx-toast-content-message="">` — メッセージテキスト                            |
| `data-hx-toast-buttons`     | `HxToast`           | `<div data-hx-toast-buttons="">` — フッターボタンの行                               |
| `data-hx-toast-dismiss-bar` | `HxToast`           | `<div data-hx-toast-dismiss-bar="">` — 自動非表示のプログレスバー                    |
| `data-hx-toast-dismiss`     | `HxToast`           | `el.setAttribute('data-hx-toast-dismiss', 'dismissing')` — 非表示アニメーションの状態  |
| `data-hx-alert-container`   | `HxAlert`           | `<div data-hx-alert-container="">` — アラート内容のラッパー                          |
| `data-hx-alert-content`     | `HxAlert`           | `<div data-hx-alert-content="">` — アイコン + メッセージの行                               |
| `data-hx-alert-content-icon` | `HxAlert`          | `<span data-hx-alert-content-icon="">` — 種類アイコン                                  |
| `data-hx-alert-content-message` | `HxAlert`       | `<span data-hx-alert-content-message="">` — メッセージテキスト                            |
| `data-hx-alert-buttons`     | `HxAlert`           | `<div data-hx-alert-buttons="">` — フッターボタンの行                               |
| `data-hx-dialog`            | `HxDialog`          | `<div data-hx-dialog="">` — ダイアログのマーカー                                           |
| `data-hx-drawer`            | `HxDrawer`          | `<div data-hx-drawer="">` — ドロワーのマーカー                                           |

### Popup

| 属性                        | コンポーネント          | 用途                                                                                |
|----------------------------------|--------------------|--------------------------------------------------------------------------------------|
| `data-hx-popup-state`            | `HxPopup`          | `<div data-hx-popup-state="active">` — ポップアップのライフサイクル状態（setAttribute 経由）      |
| `data-hx-popup-avoid-transition` | `HxPopup`          | `el.setAttribute('data-hx-popup-avoid-transition', '')` — 開閉アニメーションをスキップ |
| `data-hx-popup-for-select`       | `HxSelect`         | `<div data-hx-popup-for-select="">` — select ポップアップにスコープ                         |
| `data-hx-popup-for-m-select`     | `HxMSelect`        | `<div data-hx-popup-for-m-select="">` — m-select ポップアップにスコープ                     |
| `data-hx-popup-for-actions`      | `HxActions`        | `<div data-hx-popup-for-actions="">` — actions ポップアップにスコープ                       |
| `data-hx-popup-for-dtp`          | `HxDateTimePicker` | `<div data-hx-popup-for-dtp="">` — datetime-picker ポップアップにスコープ                   |
| `data-hx-popup-for-table-sort`   | `HxTable`          | `<div data-hx-popup-for-table-sort="">` — テーブルソートポップアップにスコープ             |
| `data-hx-popup-for-table-filter` | `HxTable`          | `<div data-hx-popup-for-table-filter="">` — テーブルフィルターポップアップにスコープ         |

### Table

| 属性 | コンポーネント | 用途 |
|-----------|-----------|-------|
| `data-hx-table` | `HxTable` | `<div data-hx-table="">` — コンポーネントのマーカー |
| `data-hx-table-layout` | `HxTableLayout` | grid-template コンテナ |
| `data-hx-table-header` / `data-hx-table-body` | `HxTableHeader` / `HxTableBody` | ヘッダー / ボディのコンテナ |
| `data-hx-table-header-cell` / `data-hx-table-body-cell` | セルコンポーネント | 個々のヘッダー / ボディセル |
| `data-hx-table-header-start-row` / `-start-column` / `-end-row` / `-end-column` | ヘッダーセル | セルのグリッド配置 |
| `data-hx-table-body-start-row` / `-start-column` / `-end-row` / `-end-column` | ボディセル | セルのグリッド配置 |
| `data-hx-table-cell-start-row` / `-start-column` / `-end-row` / `-end-column` | すべてのセル | グリッド配置値（行 / 列番号）; スティッキーオフセットの計算がこれらを読み取ります |
| `data-hx-table-cell-sticky` / `-sticky-left` / `-sticky-right` / `-sticky-top` | セル | スティッキーエッジのマーカー |
| `data-hx-table-cell-first-sticky-right` / `-last-sticky-left` | セル | スティッキー範囲の最初 / 最後の列; スティッキーエッジの影が描かれる位置 |
| `data-hx-table-cell-block-end` / `-inline-end` | ボディセル | ボディブロックの最後の行 / 最後の列; エッジスタイリング用の対称プレースホルダー |
| `data-hx-table-cell-last-row` | ボディセル | ボディの最後の行のセルに存在 |
| `data-hx-table-cell-z-index` | ボディセル | スティッキーセルのスタッキング順序の値 |
| `data-hx-table-cell-row-grid-line` / `-column-grid-line` | セル | グリッド線の可視性 |
| `data-hx-table-cell-odd-row` / `-even-row` / `-stripe-row` | セル | 行のストライプ |
| `data-hx-table-body-nested-cell` / `-nested-row-expanded` | ボディセル | ネスト行の状態 |
| `data-hx-table-nested-row-collapsed` / `-nested-row-expanded` | ボディ行 | 行ラッパー上の折りたたみ / 展開されたネスト行のマーカー |
| `data-hx-table-body-group-cell` / `-group-full-line-cell` | ボディセル | グループ行 |
| `data-hx-table-nested-row-operator` / `-operator-expand` / `-operator-collapse` | ネスト行のオペレーター | 展開 / 折りたたみボタン |
| `data-hx-table-row-index` / `-row-index-label` / `-row-number` | 行インデックス列 | 行番号付け |
| `data-hx-table-header-assist-empty-cell` / `data-hx-table-body-assist-empty-cell` | 自動入力セル | 間隙用のプレースホルダー |
| `data-hx-table-body-no-data-cell` | 空のボディ | "no data" セル |
| `data-hx-table-toolbar` | `HxTableToolbar` | ツールバーのコンテナ; ソート/フィルター/ファジーが宣言されている場合にのみレンダリングされます |
| `data-hx-table-toolbar-criteria` / `-criteria-spacer` | `HxTableToolbarCriteria` | 条件行（ファジー入力 + ソート/フィルターボタン）とその柔軟なスペーサー |
| `data-hx-table-toolbar-criteria-applied` | `HxTableToolbarCriteriaApplied` | 適用済み条件行（ソート/フィルター条件がアクティブなときにレンダリング） |
| `data-hx-table-toolbar-fuzzy` | `HxTableToolbarFuzzyInput` | ファジーフィルター入力 |
| `data-hx-table-toolbar-button` | ツールバーボタン | 値は `sort` / `filter` / `clear-criteria` |
| `data-hx-table-toolbar-applied-sort` | 適用済み行 | 適用済みのソート条件バッジ（昇順/降順アイコン） |
| `data-hx-table-toolbar-applied-filter` / `-applied-filter-method` | 適用済み行 | 適用済みのフィルター条件バッジとそのメソッドラベル |
| `data-hx-table-sort-columns` / `-sort-column` | ソートポップアップ | 順序付き列リストのコンテナ / ソート列ごとに 1 行 |
| `data-hx-table-sort-column-index` / `-sort-column-key` / `-sort-column-button` | ソートポップアップ | 行インデックス、列キー、昇順/降順の切り替え |
| `data-hx-table-sort-more-column` / `-no-sort-column` | ソートポップアップ | 列追加セレクト / 空状態のラベル |
| `data-hx-table-sort-button` / `-sort-operators` | ソートポップアップ | 確認/キャンセル/クリアのボタン行 |
| `data-hx-active` | ソートポップアップ | ソート行でアクティブな昇順/降順の方向をマークします |
| `data-hx-table-filter-columns` / `-filter-column` | フィルターポップアップ | 順序付き列リストのコンテナ / フィルター列ごとに 1 行 |
| `data-hx-table-filter-column-index` / `-filter-column-key` / `-filter-column-method` / `-filter-column-value` | フィルターポップアップ | 行インデックス、列キー、メソッドセレクター、値エディター |
| `data-hx-table-filter-column-button` | フィルターポップアップ | 行ごとのクリアボタン |
| `data-hx-table-filter-more-column` / `-no-filter-column` | フィルターポップアップ | 列追加セレクト / 空状態のラベル |
| `data-hx-table-filter-button` / `-filter-operators` | フィルターポップアップ | 確認/キャンセル/クリアのボタン行 |
| `data-hx-table-footer` / `-footer-spreader` | `HxTableFooter` | フッターとスペーサー |
| `data-hx-table-content` / `-content-layout` / `-content-sticky` / `-content-v-scroll` | コンテンツ領域 | スクロール/スティッキー状態 |

### Tooltip

| 属性 | コンポーネント | 用途 |
|-----------|-----------|-------|
| `data-hx-tooltip` | `HxTooltip` | ルートマーカー |
| `data-hx-tooltip-content` | `HxTooltip` | コンテンツ要素 |
| `data-hx-tooltip-arrow` | `HxTooltip` | 矢印要素 |
| `data-hx-tooltip-handle` | `HxTooltip` | インスタンスハンドル id。ツールチップの `[data-hx-portal-root]` に書き込まれます |
| `data-hx-tooltip-position` | `HxTooltip` | 解決された位置 |
| `data-hx-tooltip-status` | `HxTooltip` | `prepare` / `ready` / `located` / `hidden` |
| `data-hx-tooltip-trigger-rtl` | `HxTooltip` | トリガーの方向が RTL |
| `data-hx-tooltip-podium` | `tooltip` prop を持つ任意のコンポーネント | `usePropsToDomExpose` によってツールチップを持つ要素に書き込まれます; 内側のツールチップのホバーは最も近い podium で伝播を停止します |

### 一時的

| 属性                                 | コンポーネント  | 用途                                                                                                                                      |
|-------------------------------------------|------------|--------------------------------------------------------------------------------------------------------------------------------------------|
| `data-hx-select-option-temporary-display` | `HxSelect` | `el.setAttribute('data-hx-select-option-temporary-display', 'block')` — フィルター中にオプションを非表示にする前に元の display 値を保存します |
| `data-hx-m-select-option-temporary-display` | `HxMSelect` | `HxSelect` と同じメカニズムを、複数選択ポップアップに対して適用します                                                                               |
| `data-hx-temporary-paralysis` | `HxPagination`（設定）、`HxSelect`（尊重） | 見た目の無効状態なしにセレクトの有効化ポイントをロックします — [共通概念](/components/common#temporary-paralysis) を参照 |
| `data-hx-aemt-<event>` | `DOMUtils` の繰り返しイベントガード | ガードされたハンドラーの実行中に保持される一時的な属性（`data-hx-aemt-suppress-error-report=""` でタイムアウトエラーレポートをオプトアウト） — [ユーティリティ](/components/utilities#repeated-event-guard) を参照 |

---

## ユーザーが設定できる属性

共有のスタイリングや動作をオプトインするために自分で渡す属性です。一部（下の埋め込みラベル属性など）はコンポーネント自身のマークアップのために内部的にも設定されますが、共有データ属性コンピューターはユーザーコンテンツにそれらを追加しません。影響させたい要素に props として渡すと、共有データ属性コンピューターがそのまま DOM に転送します。

| 属性                        | 用途                                    |
|----------------------------------|------------------------------------------|
| `data-hx-svg-icon-animation`     | アイコンのアニメーション制御                   |
| `data-hx-button-min-width`       | カスタムのボタン最小幅              |
| `data-hx-label-check-msg`        | バリデーションチェックのメッセージテキスト            |
| `data-hx-label-svg-icon`         | ラベルのアイコン表示; 入力内のアイコンラベルには `data-hx-label-input-embed` と組み合わせます（アイコンラベルにプレフィックス/サフィックスマーカーを追加しないでください） |
| `data-hx-label-input-embed`      | 入力の `prefix`/`suffix` 内に `HxLabel` を埋め込みます; `data-hx-label-svg-icon` と下の側面マーカーと組み合わせます |
| `data-hx-label-input-prefix`     | テキスト埋め込みラベルを入力の `prefix` の一部としてマークします（`data-hx-label-input-embed` が必要）; デフォルト 8px の水平 padding を追加し、アイコンラベルの隣ではアイコン側が 4px になり、後続のすべてのテキストプレフィックスラベルから重複する左 padding を除去します |
| `data-hx-label-input-suffix`     | テキスト埋め込みラベルを入力の `suffix` の一部としてマークします（`data-hx-label-input-embed` が必要）; デフォルト 8px の水平 padding を追加し、アイコンラベルの隣ではアイコン側が 4px になり、後続のすべてのテキストサフィックスラベルから重複する左 padding を除去します |
| `data-hx-margin-t`               | カスタムの上 margin                        |
| `data-hx-margin-r`               | カスタムの右 margin                      |
| `data-hx-margin-b`               | カスタムの下 margin                     |
| `data-hx-margin-l`               | カスタムの左 margin                       |
| `data-hx-flex-cell-grow`         | Flex セルの grow 係数                    |
| `data-hx-align-self`             | Flex / Grid セルの自身の配置          |
| `data-hx-grid-cell-row`          | グリッドセルの開始行                      |
| `data-hx-grid-cell-rows`         | グリッドセルの行スパン                       |
| `data-hx-grid-cell-col`          | グリッドセルの開始列                   |
| `data-hx-grid-cell-cols`         | グリッドセルの列スパン                    |
| `data-hx-justify-self`           | グリッドセルの自身の水平配置 (justification)             |
| `data-hx-first-element`          | オーバーレイのユーザー設定フォーカスターゲット     |

---

## データ属性によるスタイリング

すべてのコンポーネントが状態を `data-hx-*` 属性で公開しているため、CSS で正確な状態を直接ターゲットにできます:

```css
/* Red solid button */
[data-hx-button][data-hx-color="danger"][data-hx-button-variant="solid"] {
    /* custom styles */
}

/* Checked checkbox */
[data-hx-checkbox][data-hx-checkbox-checked] {
    /* custom styles */
}

/* Active tab header */
[data-hx-tab-header][data-hx-tab-active] {
    /* custom styles */
}

/* Collapsed panel body */
[data-hx-panel-body][data-hx-panel-collapsed] {
    display: none;
}
```

コンポーネントのタイプマーカー（`data-hx-button`、`data-hx-input`、…）は常にコンポーネントのルート要素に書き込まれるため、信頼できるセレクターのアンカーになります。
