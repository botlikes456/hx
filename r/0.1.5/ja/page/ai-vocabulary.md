# AI ボキャブラリ

**AI エージェントは、ページコードを書いたり、レビューしたり、修正したりする前に `@hxbl/page/ai/vocabulary.json`（`node_modules/@hxbl/page/dist/ai/{vocabulary,patterns,reference,page-examples,api}.json` にインストールされます）を読み、パッケージの `AGENTS.md` ワークフローチェックリストに従ってください。** AI ガイダンスが有効な場合、ランタイムは検証またはレンダリングのたびに、ボキャブラリを参照するガイダンスメッセージをログに出力します。

ページボキャブラリはプレーンな JSON アセットとして同梱されています:

```
@hxbl/page/ai/vocabulary.json
@hxbl/page/ai/patterns.json
@hxbl/page/ai/reference.json
@hxbl/page/ai/page-examples.json
@hxbl/page/ai/api.json
```

ライブラリを実行せず、ランタイムエクスポートにも依存せずに利用できます。この JSON が唯一の AI 成果物であり、ボキャブラリに関する内容はランタイムでエクスポートされません。

## マニフェストの構成

| フィールド | 内容 |
| --- | --- |
| `version` | マニフェストを生成したパッケージのバージョン。 |
| `description` | DSL の1段落の要約。 |
| `guide` | ファイルの読み方: ツリールール、ノードの綴り、DOM グループとツールチップ、要素の扱い、型の参照、共有 props の適用可否、デフォルトの省略、オーバーレイテンプレート、`patterns` 配列。 |
| `example` | 完全で有効なページ式。 |
| `nodes` | ノードタイプごとに1エントリー、登録順。 |
| `wrap_nodes` | ページレベルのラッパー（`page.flex`、`page.grid`）とそのファクトリー。 |
| `types` | 共有型名（`HxGap`、`HxColor`、`HxGridColumns`、...）と許可される値。 |
| `bases` | レンダリングされる要素タイプごと: パススルーの `attrs` 名と `events` ハンドラー名。 |
| `files` | Pointers, counts and `how_to_use` instructions for `patterns.json`, `reference.json`, `page-examples.json` and `api.json`. |
| `catalog` | ノードカタログの行（`area`、`node`、`role`）。 |
| `composition` | 合成専用のエクスポートとその役割。 |
| `shared_fields` | Shared field definitions stored once and referenced by field name from `nodes[].fields`. |
| `page-examples.json` | 4つの完全な `design` JSON -> `dsl` ページ例（リスト、詳細/編集、作成フォーム、ダッシュボード）。 |
| `skill_materialization` | パターン/リファレンスをホストプロジェクトのスキルへ実体化するためのガイダンス。 |

`nodes` の各エントリーは次を持ちます:

- `type` — `$nodeType` ディスクリミネーター（`$hx-flex`、`$hx-button`、`hxc`、`rc`、...）。
- `description` — ノードの役割を1文で表したもの。
- `element` — レンダリングされる要素の属性とイベントを指す `bases` へのキー。任意のコンポーネントをレンダリングするノード（`rc` など）はこれを省略し、独自のフィールドを記述します。
- `fields` — ノードのフィールドリスト。すべてのフィールドは `required: true` または `optional: true` のいずれかをちょうど1つ持ち、さらに `type`、省略可能な `values`（リテラルの許可値）、`default`、`defaultConfig`、`description` を持ちます。
- `authoring` — コードでノードを記述する方法:
  - `factories` — コンストラクター/ファクトリー名（`flex`、`flex.horizontal`、`callout.info`、...）。
  - `call` — 呼び出し規約と必須引数。
  - `notes` — バリアントのルールとコンポーネントの細かな仕様。
  - `wraps` — このノードに適用される `wrap_nodes` エントリーの名前（存在する場合）。
  - `examples` — 最小限の呼び出しから完全な呼び出しまで、同じノードの例を順に並べたもの。

`type` が列挙されていないフィールドは、`type` で説明された文字列を使用します。`type` が `types` の下のキーと一致する場合、そのエントリーに許可値が列挙されています。`default` はフィールドを省略したときに使用される値で、`defaultConfig` はそのデフォルトを上書きできる `configHx*` / `HxSettings` エントリーの名前です。有効値がデフォルトと等しいフィールドは省略してください。

## 読み取りルール

`guide` フィールドの主要なルール:

- ページは単一のルートノード（`$hx-flex` または `$hx-grid`）です。ノードは `$nodeType` と `nodes` の下に列挙されたフィールドを持つオブジェクトで、子は `$children` を通じてネストされ、常に最後に書かれます。コンテナーは `flex`、`grid`、`box`、`panel`、`basic`、`overlay`、`dialog`、`drawer` です。`tabs` と `table` は代わりにそのフィールド内にネストされたページコンテンツを持ちます。
- コンストラクターは親オプションを先に、子を最後に取ります。どちらの部分も、有効な場合は省略できます。コンテンツファーストのファクトリーはフィールド順を保ちます（`button(text, options?)`、`basic(tag, options?, children?)`、`input.number(pattern, options)`）。プレーン JSON ノードは `$nodeType` と `$children` を使用し、`type`/`children` は決して使用しません。
- `$children` とコンテンツスロットのコンテンツ値は、空でない文字列、数値、React 要素、ページノード、配列を受け付けます。空文字列、`null`、真偽値、プレーンオブジェクトは拒否されます。React 要素は変更されずにそのまま渡され、翻訳やシリアライズは行われません。テーブルのセルコンテンツノードは行を `$model` として受け取りますが、テーブルのヘッダー/ソート/フィルターのタイトルノードはテーブルモデルを継承しません。
- スタイリングとレイアウトの拡張: トークン props のみ（パディング/マージン 4/8/12/16/20px、gapX 8/16/24/32/40px、gapY 4/8/12/16/20px、グリッドカラム 12/15/16）。`paddingY` は flex/grid/box でシャドウされます（`paddingT`+`paddingB` を使用）。正確な値は `$style` スロット（`--hx-padding-*-this`、`--hx-cell-gap-*-this`、`--hx-margin-*-this`）またはレイヤーなしの CSS を使用します。数値マージン -10..10px は `$attrs` の `data-hx-margin-t/r/b/l` 経由です。グリッド配置は、明示的な `gridColumnSpan` を持つ直接の HxGrid 子で 1 始まりの 1..16 です。
- ホスト統合: `api.json` リファレンスは HxRoot/プロバイダースタック、HxSettings/configHx*、エクスポートされたフック、ユーティリティ、カレンダープロバイダープラグイン、テーブル選択コンポーネントを扱います。外部ドキュメントやソースに依存しないでください。
- エンドツーエンドの配信: `spec-or-chat-to-page-delivery-workflow` に従います（オーディエンスの調整 -> デフォルトで明確化 -> JSON を設計 -> 実装 -> 検証 -> 視覚的検証 -> 想定事項とともに納品）。
- コンポーネントの props はトップレベルに置かれます。`$attrs`、`$style`、`$events`、`$tooltip` は分けて保持されます。`$attrs` はオブジェクト（リアクティブな `data-*` 関数や `emptyValued` 配列を含む）または空文字列フラグ名の文字列配列を受け付けます。利用可能な属性名とイベント名は `bases[element]` から取得します。コンポーネントは独自の `data-hx-*` 属性を生成します。これらは内部的に管理されるため、`$attrs` を通じて書き込んではいけません。
- `$` で始まるフィールドはリアクティブモデルにバインドされます: `$model` はオブジェクト、`$field` はパスです。`$visible`、`$disabled`、`$readonly` は真偽値、関数、モニターの各形式を受け付けます。`$change` は `'repaint'` を返すルールを受け付けます。`$check` は `on`、`handle`、任意の `scopes` を持つバリデーションルールです。`$label`/`$labelTooltip`/`$labelBox` は `HxWithLabel` を通じてレンダリングされます。
- `$model` は `flex`、`grid`、`box`、`panel`、`tabs`、`basic` コンテナーを介して伝播します（最初にコンテナー自身の `$field` を解決します）。子孫ノードは `$model` を省略できます。子の明示的な `$model` は継承を上書きします。オーバーレイコンテンツは `context.overlay.show(id, model)` に渡されたモデルを受け取ります。
- 共有 props はノードごとに選択的に適用されます。ノード自身の `fields` を確認し、すべてのノードに共通 prop があると想定しないでください。
- オーバーレイノードは一意な `id` で登録されるテンプレートです。名前付きハンドルの省略形はメソッド名を id として使用します（`dialog.edit(...)`、`alert.question.deleteConfirm(...)`、`toast.info.infoToast(...)`）。直接のプリセット呼び出しでは明示的な `id` が必要です。`context.overlay.show(id, model)` でトリガーし、`context.overlay.hide(instanceHandle, callback?)` またはオーバーレイコンテンツ内の `findClosestHxOverlayInstance(context)?.hide(...)` で非表示にします。
- イベントハンドラーと `$`-prop 関数はコードであり、JSON ではありません。ハンドラーは `(event, model, context)` を受け取ります。
- シナリオ固有のスタイルは、`$attrs` を通じて渡すオプトインの `data-hx-*` フックです（例: `data-hx-label-input-embed` と `data-hx-label-input-prefix`/`-suffix`、`data-hx-label-svg-icon`）。`scenario-specific-style-hooks` パターンを参照してください。
- ランタイム: アプリのエントリーで `@hxbl/components/hx-components.css` を一度インポートします。`validatePage(tree)` はコレクターを返すので、`.result()` を呼び出して `{valid, errors}` を取得します。`renderRoot` は `HxRoot` でラップし、`renderPage` はラップせずにレンダリングし、無効なツリーは `<pre>` エラー要素を返します。バリデーションと `[hx-page]` の AI ガイダンスコンソールメッセージは開発時オン/本番時オフで、`configHxPageValidation({enabled})` / `configHxPageAiGuidance({enabled})` で上書きできます（`enabled: undefined` でデフォルトに戻ります）。`runtime` リファレンストピックを参照してください。
- 列挙されていないフィールドを発明しないでください。コードでは、`authoring.call` に従って `authoring.factories` のいずれかでノードを構築します。プレーン JSON では、`$nodeType` を持つノードオブジェクトを直接出力します。

## 推奨パターン

`patterns` は HX のネイティブ機能と具体的な例を列挙します。エントリーは次の通りです:

| パターン | 使用する場面 |
| --- | --- |
| `reactive-model-and-inherited-binding` | リアクティブなアプリケーションデータを読み書きするフォームや編集可能なページを構築する場合。 |
| `native-check-validation-and-label-wrapper` | フォームフィールドにラベル、必須マーカー/ツールチップ、インラインのバリデーションメッセージが必要な場合。 |
| `form-value-conversion-and-commit` | 保存されるモデル値が表示されるコントロール値と形状が異なる場合、またはコントロールにカスタムのコミットタイミングが必要な場合。 |
| `form-submit-and-check-dispatch` | フィールドを $check でバインドした後、フォームを送信したり、オーバーレイを保存したり、スコープ付きバリデーションを実行したりする場合。 |
| `reactive-visibility-disabled-readonly` | フィールド、セクション、アクションが、コンポーネントを再マウントせずに他のモデル値に依存する場合。 |
| `native-tooltip-and-label-tooltip` | ホバー時にコントロールや注釈を説明する場合。 |
| `overlay-templates-and-context` | ダイアログ、ドロワー、確認、アラート、トーストを表示する場合。 |
| `data-table-with-criteria` | ソート、フィルター、ファジー検索、ページネーション、フッターアクションを備えたリストをレンダリングする場合。 |
| `table-nested-and-group-rows` | テーブルでデータ行の下に展開可能な詳細行、サマリー/グループ行、固定カラムが必要な場合。 |
| `table-inline-add-and-bulk-removal` | テーブルでインラインの行作成や、行選択チェックボックス付きの一括削除が必要な場合。 |
| `dynamic-option-controls` | Select、マルチセレクト、グループ化されたチェックボックス/ラジオ、読み取り専用のオプションラベルが静的/非同期/依存オプションを必要とする場合。 |
| `layout-containers-and-model-propagation` | カード、ページセクション、グリッド、タブ付きフォームを組み立てる場合。 |
| `native-dom-groups-and-events` | ノードに HTML 属性、インライン CSS、DOM イベントハンドラー、リアクティブな data-* 属性が必要な場合。 |
| `content-slots-and-react-nodes` | 子、ラベル、テーブルセル、タブ、オプション、ツールチップ、フッターコンテンツをプレーンテキスト、数値、React 要素、ネストされたページノードで埋める場合。 |
| `scenario-specific-style-hooks` | 入力に埋め込みのプレフィックス/サフィックスラベルやアイコン、または別のシナリオ固有の data-hx-* ビジュアルスタイルが必要な場合。 |
| `upload-format-and-datetime-fields` | ファイル、書式付きの数値/整数/日時、カレンダー値を収集する場合。 |
| `grid-layout-containers` | グリッドベースのコンテナー（HxGrid、パネルボディ、タブボディ、テーブル、非グリッドコンテナー）内に子を配置する方法を選ぶ場合。 |
| `grid-column-span-defaults` | グリッド、パネルボディ、タブボディ、ページグリッドルート内に子を配置する場合。 |
| `layout-spacing-and-extension` | マージン/パディング/間隔の値を選ぶ場合、正確な間隔を上書きする場合、レイアウトを壊さずにプリセットのトークン/スロットシステムを拡張する場合。 |
| `grid-rows-columns-and-cell-placement` | セルを特定のグリッド行/列に配置する場合、行をスパンする場合、折りたたまれたりはみ出したりするレイアウトの行/列を修正する場合。 |
| `plain-text-props-not-label-nodes` | ページコンテンツを受け付けるコンポーネント props に静的なテキストを渡す場合、またはパネル/タブのヘッダー、プレースホルダー、メッセージ、テーブル/ページネーションのキーを設定する場合。 |
| `table-row-actions-and-row-height` | テーブルボディのセル内にアクションやボタンを置く場合、カスタムフッターコンテンツを使う場合、テーブルの行の高さを大きくしたい場合。 |
| `tabs-header-plain-text` | タブヘッダーを定義する場合（特にアイコンやカスタムラベルを使う場合）。 |
| `reactive-model-reads-and-repaint` | イベントハンドラーからリアクティブモデルを変更する場合、他のフィールドに影響するフラグを切り替える場合、モデルフィールドから派生した値を表示する場合。 |
| `explicit-vertical-padding` | flex/grid/box/panel/actions コンテナーや他の HX ノードに垂直パディングや間隔を追加する場合。 |
| `actions-popup-width` | アクションドロップダウンを、flex 行の中ではなくブロックコンテナー（box、パネルボディブロック、ページブロックフロー）の単独の子として使用する場合。 |
| `page-visual-composition` | コンポーネントテストハーネスではなく製品画面のように見える、現実的なページやショーケースを組み立てる場合。 |
| `layout-tokens-and-component-metrics` | 実際のページでデフォルトのサイズ、間隔、パディング、行/ヘッダーの高さ、ポップアップの幅、配置を選ぶ場合。 |
| `ero-model-path-and-array-gotchas` | ERO リアクティブモデルのバインドと変更、変更の購読、配列やネストされたパスを扱う場合。 |
| `page-initializer-and-states` | レンダリング前に認可、ページパラメーター、非同期モデルが必要なページをブートストラップし、ページ境界で読み込み/エラー状態を扱う場合。 |
| `runtime-validation-and-render-config` | 生成されたツリーを検証する場合、アプリにページをマウントする場合、開発時または本番時にページバリデーションと AI ガイダンスを切り替える場合。 |
| `host-settings-and-extension-apis` | HX のデフォルトをグローバルに設定する場合、HxRoot でホストアプリをラップする場合、エクスポートされたフックとユーティリティでホスト React コンポーネント/カスタムノードを構築する場合。 |
| `panel-layout-and-collapse` | HxPanel で折りたたみ可能なセクションやカード風のコンテナーを構築する場合。 |
| `tabs-layout-and-body-container` | タブ付きページを組み立て、タブヘッダー/ボディのサイズとレイアウトを制御する場合。 |
| `table-layout-metrics-and-columns` | テーブルの寸法、カラム幅、スクロール、ヘッダー、行インデックス、フッターレイアウトを調整する場合。 |
| `form-control-sizing-and-commit` | フォームをレイアウトする場合、入力/セレクト/日時/チェックボックス/ラジオのサイズ、プレースホルダー、コミットタイミングを調整する場合。 |
| `overlay-and-popup-sizing` | ダイアログ、ドロワー、アラート、トースト、アクション/セレクトポップアップ、ツールチップのサイズを設定し、オーバーレイのフォーカスを扱う場合。 |
| `keyboard-and-focus-behavior` | 予測可能なキーボードとフォーカスの動作でフォーム、メニュー、タブ、ページネーション、オーバーレイを設計する場合。 |
| `upload-io-and-validation` | バリデーション、進捗、リトライ、プレビューを備えたファイルアップロードコントロールを構築する場合。 |
| `date-time-formats-and-calendars` | 書式、ロケールカレンダー、バリデーションを使った日付/時刻/日時フィールドを構築する場合。 |
| `styling-tokens-slots-and-rtl` | コンポーネントの見た目を上書きする場合、トークンを使用する場合、RTL/テーマ対応のページを構築する場合。 |
| `enterprise-page-shell-and-breadcrumbs` | ページタイトル、パンくずナビゲーション、コンテンツパネル、一貫したページクロームが必要な社内エンタープライズページを設計する場合。 |
| `enterprise-layout-columns-and-panels` | 3列または4列のフィールドと複数のグループ化されたパネルで、エンタープライズフォーム、詳細ページ、ダッシュボードをレイアウトする場合。 |
| `sticky-bottom-action-bar` | フォーム、詳細、編集ページで、主要アクションと副次アクションをビューポートまたはスクロールコンテナーの下部に固定する必要がある場合。 |
| `spec-or-chat-to-page-delivery-workflow` | 書かれた仕様、ユーザーストーリー、または非公式なチャットリクエストを完成した HX ページに変える場合 — 他のワークフローパターンと DSL パターンを組み合わせるトップレベルのプレイブック。 |
| `audience-and-background-calibration` | あらゆるページ設計やコーディング支援の会話の最初に、要件の質問をしたりレイアウトを提案したりする前に。 |
| `spec-to-design-json-first` | 製品仕様、ユーザーストーリー、スクリーンショットの説明、API 契約から新しいページを始める場合。 |
| `design-discovery-qa` | 要件が短いまたは曖昧な場合。ページ設計、JSON 構造、UI を確定する前に質問します。 |
| `loading-empty-error-no-permission-states` | ページがハッピーパスだけでなく、読み込み、空、エラー、権限なしの状態を扱うことを保証する場合。 |
| `responsive-narrow-layout-without-breakpoints` | DSL にブレークポイント props がない場合に、エンタープライズページを狭いホストや埋め込みホストで使えるようにする場合。 |
| `accessibility-labels-focus-keyboard` | キーボードと支援技術で操作できる必要があるフォーム、ツールバー、オーバーレイ、テーブルを設計する場合。 |
| `destructive-confirmation-and-feedback` | ページに削除、無効化、リセット、送信、その他の危険なアクションがあり、確認と明確な成功/エラーフィードバックが必要な場合。 |
| `list-page-toolbar-filters-and-bulk-actions` | フィルター、ソート、検索、ページネーション、行アクション、安全な一括削除を備えたエンタープライズのリスト/テーブルページを構築する場合。 |
| `visual-verification-loop` | ページを生成または編集した後、ユーザーに完了と伝える前に。 |
| `i18n-setup-and-language-switching` | 複数言語を表示し、実行時にユーザーが言語を切り替えられるページを構築する場合。 |
| `theme-switching-and-built-in-skins` | アプリケーションページでライト、ダーク、システム追従、カスタムテーマスキンをサポートする場合。 |
| `custom-skin-token-overrides` | ブランドテーマやカスタムスキンを作成する場合、コンポーネント固有の CSS を書かずにページ領域を再スタイルする場合。 |
| `realistic-showcase-story` | カタログ全体を演習する統一されたデモや Storybook シナリオを構築する場合。 |
| `escape-hatch-hxc-and-rc` | HX コンポーネントにまだセマンティックなページコンストラクターがない場合、またはページのツリー内に標準 React コンポーネントやネイティブタグが必要な場合。 |
| `custom-page-node-registration` | ホストプロジェクトが hxc と rc を超えて、独自のバリデーションとレンダリングを持つカスタムページノードタイプを必要とする場合。 |
| `page-testing-and-verification` | @hxbl/page で構築したページの単体テスト、統合テスト、ストーリースモークテストを書く場合。 |
| `debugging-invalid-page-trees` | validatePage が無効なノードを報告する場合、または renderPage/renderRoot がページの代わりに `<pre>` エラー要素を返す場合。 |
| `static-page-files-and-separated-functions` | ページのソースファイルを構成する：レイアウト、ページ固有の関数、リモート通信を可能な限り静的化し、ページごとにファイルを分ける。 |

各パターンの `example` は、推奨される組み合わせを示すコンパクトなコード文字列です。

## ボキャブラリの出どころ

`ai/` ディレクトリは `@hxbl/page` の AI 向けレイヤーです。パッケージランタイムではないため `src` の外にあります。ビルドがそれを `dist/ai/{vocabulary,patterns,reference,page-examples,api}.json` に書き込みます（`dist/ai/` の下に公開されるのは `vocabulary.json` のみです）。パッケージルートには `AGENTS.md` と、ボキャブラリを指す README の `For AI agents` セクションも同梱されています。

| パス | 用途 |
| --- | --- |
| `ai/types.ts` | マニフェストの契約: `NodeSpec`、`NodeFieldSpec`、`NodeAuthoring`、`FieldEntry`、`NodeFields`、`ElementBase`、`TypeValues`、`UsagePattern`。 |
| `ai/field.ts` | 任意および必須のフィールドテーブルエントリー用のヘルパー。 |
| `ai/registry.ts` | ランタイムのノードレジストリと同期するスペックレジストリ（`registerNodeSpec`、`nodeSpecs`）。 |
| `ai/vocabulary.ts` | Builds the split JSON assets, deduplicates shared fields/type aliases and assembles guide, patterns, reference, examples and API data. |
| `ai/reference.ts` | Structured reference topics (tokens, containers, components, data-model, styling, i18n, styling-hooks, field-semantics, native-capabilities, type-shapes), node catalog, composition and skill materialization data. |
| `ai/api.ts` | Complete catalog of public runtime exports from `@hxbl/data`, `@hxbl/components` and `@hxbl/page` grouped by package and usage scenario. |
| `ai/page-examples.ts` | 4つの完全な design JSON -> DSL ページ例。 |
| `ai/spec/base.ts` | 要素ベースと共有型値（`HxColor`、`HxGap`、...）。 |
| `ai/spec/common.ts` | 共有フィールドの説明（`$model`、`$field`、`$visible`、`$change`、`$disabled`、`$readonly`、サイズ/間隔/セル props、DOM グループ、ツールチップ、with-check と with-label のフィールド）。 |
| `ai/spec/groups.ts` | 共有の共通フィールド名グループ。各ノードが、そのコンポーネントが受け付ける共有ブロックをちょうど宣言できるようにします。 |
| `ai/builder/std.ts` | `composeFields` と `markRequired` がノードのフィールドリストを組み立てます。 |
| `ai/components/<name>/` | ノードごとに1ディレクトリ: `fields.ts` は手動で保守されるフィールドテーブル、`builder.ts` は `NodeSpec` を文書化して登録し、`index.ts` は両方を再エクスポートします。 |
| `ai/components/index.ts` | ボキャブラリの登録順に、ノードごとに1つの名前空間。 |
| `ai/write.ts` | Writes `dist/ai/{vocabulary,patterns,reference,page-examples,api}.json` (called by the build). |
| `ai/README.md` | AI レイヤーの作成ノート（`dist/` にはコピーされません）。 |
| `AGENTS.md` | パッケージと共に配布されるパッケージルートの AI エージェント入門ガイド。 |

各ノードは3種類のフィールドを受け付けます:

- **コンポーネント props** — コードのようにレビューされる、手動で保守されるフィールドテーブル。コンポーネントの prop 型と同期されます。コンポーネントの prop が変更されたら、同じ変更でその `fields.ts` を更新してください。
- **共有 Hx props と DOM グループ** — `ai/spec/common.ts` に一度だけ記述されます。ノードのフィールドテーブルは、グループ経由で継承する共有名を列挙します。
- **作成セマンティクス** — `ai/components/<name>/builder.ts` でノードごとに記述されます: 説明、要素参照、ファクトリーリスト、呼び出しシグネチャ、ノート、順序付きの例。

`test/ai-spec.test.ts` は、各ノードのフィールドリストがそのフィールドと共有エントリーをちょうど網羅していること（不足も余分もないこと）、required/optional が相互排他的であること、すべての要素ベースが存在すること、すべての usage pattern が正しく形成されていることをアサートします。`test/acceptance.test.ts` は、各ノードにコンストラクター/レンダリングのフィクスチャがあること、すべてのフィールドが無効な値をフィールド名付きのエラーで拒否すること、共有の視覚/reactive props がデータ属性をレンダリングすることをアサートします。

## Bootstrap, Split Assets and CLI

**AI agents: read `bootstrap.md` first, then load only the slice you need.**
The package ships a compact `bootstrap.md` with stable-id MUST/SHOULD rules,
both output modes (TypeScript factory DSL and plain JSON node trees), the page
workflow and CLI examples.

```
@hxbl/page/ai/bootstrap.md
@hxbl/page/ai/schema.json
@hxbl/page/ai/nodes/index.json        # -> nodes/<name>.json (resolved fields)
@hxbl/page/ai/patterns/index.json     # -> patterns/<name>.json
@hxbl/page/ai/api/index.json          # -> api/<package>.json
@hxbl/page/ai/vocabulary.json         # combined form, includes rules[]
```

`nodes/<name>.json` files are fully resolved: every field already carries
`type`, `description`, `required`/`optional`, `values`, `default`, `defaultConfig`
and authoring `factories`/`call`/`examples`, plus the element `bases` and used
`types`, so no `shared_fields` join is required. Use `patterns/index.json` to
pick a recipe by tags/when and read only its pattern file. Use `api/index.json`
to confirm an export before calling it. `schema.json` is a JSON Schema for plain
JSON page trees.

Strict validation is enabled outside production: `validatePage(tree).result()`
reports unknown top-level fields as
`Property[<field>] is not a valid field of <nodeType>` with the valid field list
and a `Did you mean "..."?` suggestion. Override with
`configHxPageValidation({enabled, strict})`.

The `hx-page-ai` CLI reads the same assets on demand:

```bash
hx-page-ai node $hx-table
hx-page-ai pattern --tag table
hx-page-ai api HxSettings
hx-page-ai rules
hx-page-ai schema
hx-page-ai validate page.json
hx-page-ai init
hx-page-ai skills
```

`init` writes `HX_PAGE_AI.md`, `hx-page-ai.schema.json` and an `AGENTS.md`
section into the current project; `skills` materializes per-pattern skill files
under `.hx-page-ai/skills/`.
