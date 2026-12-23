# @hxbl/components

HX は、エンタープライズアプリケーション向けの軽量でデザインシステム駆動の React コンポーネントライブラリであり、その基盤となるリアクティブデータレイヤーとともに提供されます。このセクションでは `@hxbl/components` を説明します。データレイヤーについては [`@hxbl/data`](/data/overview) を参照してください。

## パッケージ

| パッケージ | 説明 |
|---|---|
| [`@hxbl/data`](/data/overview) | パスアドレス方式の変更イベントを備えたプロキシベースのリアクティブデータモデル。ランタイム依存関係はありません |
| [`@hxbl/components`](/components/overview) | React コンポーネントライブラリ: フォームコントロール、レイアウト、オーバーレイ、テーブル、タブ、アップロード、マルチカレンダーの日時ピッカー |
| [`@hxbl/page`](/page/overview) | 素のデータから HX ページを構築するための、読みやすいツリー形状のページ DSL |

## クイックスタート

```bash
pnpm add @hxbl/components
```

```tsx
// Import the stylesheet first, so application styles can override it.
import '@hxbl/components/hx-components.css';
import { HxButton, HxInput, HxFlex } from '@hxbl/components';
import { reactive } from '@hxbl/data';

const form = reactive({ username: '', password: '' });

<HxFlex direction="dir-y" gapY="md" paddingX="lg">
  <HxInput $model={form} $field="username" placeholder="Username" />
  <HxInput $model={form} $field="password" type="password" />
  <HxButton text="Login" onClick={() => login(form)} />
</HxFlex>
```

組み込みのラベル（ダイアログのボタン、アップロードのメッセージ、プレースホルダー）は i18n キーです。ライブラリはデフォルトの言語パックをインストールしません。レンダリングする前にインストールしてください（例: `StdHxLanguages.install('en', HxI18NDefaults)`）。[国際化（i18n）](/components/i18n) を参照してください。

## コンポーネントインデックス

| コンポーネント | ページ | 説明 |
|-----------|------|-------------|
| **フォーム** | | |
| Button | [→](/components/button) | カラー/バリアントシステムを備えたアクショントリガー |
| Input | [→](/components/input) | プレフィックス/サフィックス付きのテキスト/パスワード入力 |
| FormatInput | [→](/components/format-input) | 書式付きの数値/日付/時間入力 |
| Textarea | [→](/components/textarea) | 自動拡張する複数行テキスト |
| Checkbox | [→](/components/checkbox) | 値ペアを持つ単一のチェックボックス |
| Radio | [→](/components/radio) | 選択解除をサポートする単一のラジオボタン |
| MCheckbox | [→](/components/mcheckbox) | 複数チェックボックスグループ |
| MRadio | [→](/components/mradio) | ラジオボタングループ |
| Select | [→](/components/select) | フィルター/ソート/クリア付きのドロップダウン |
| MSelect | [→](/components/mselect) | 削除可能なバッジ付きの複数選択ドロップダウン |
| DateTimePicker | [→](/components/date-time-picker) | カレンダーポップアップと複数カレンダーをサポートする日時ピッカー |
| Upload | [→](/components/upload) | 進捗追跡付きのファイルアップロード |
| Table | [→](/components/table) | ソート、フィルタリング、選択を備えたデータグリッド |
| WithLabel | [→](/components/with-label) | 任意のコンポーネント用のラベル行 HOC |
| **レイアウト** | | |
| Box | [→](/components/box) | ボーダー/パディング付きのコンテナー |
| Flex | [→](/components/flex) | 方向/配置/間隔を備えた Flexbox |
| Grid | [→](/components/grid) | 12/15/16 列の CSS Grid |
| Separator | [→](/components/separator) | 水平/垂直の区切り線 |
| PenetrableBasic | [→](/components/penetrable-basic) | セマンティック HTML ラッパー（HxDiv、HxH1、...） |
| **表示** | | |
| Badge | [→](/components/badge) | ステータスピル/タグ |
| Label | [→](/components/label) | ホバー/アクティブ状態を持つスタイル付きテキスト |
| Options Label | [→](/components/options-label) | バインドされた値をオプションのラベルに解決 |
| Callout | [→](/components/callout) | インラインのアラートメッセージ |
| Icons | [→](/components/icons) | 62 個の SVG アイコンコンポーネント |
| **オーバーレイ** | | |
| Overlay | [→](/components/overlay) | ポータルベースのモーダル/ドロワー/トーストシステム |
| Alert | [→](/components/alert) | モーダルのアラートダイアログ |
| Toast | [→](/components/toast) | 非ブロッキングの通知 |
| Popup | [→](/components/popup) | アンカー付きのポップアップオーバーレイ |
| Actions | [→](/components/actions) | ドロップダウンのアクションメニュー |
| **構造** | | |
| Tabs | [→](/components/tabs) | ヘッダーナビゲーション付きのタブコンテンツ |
| Panel | [→](/components/panel) | ヘッダー付きの折りたたみパネル |
| Pagination | [→](/components/pagination) | サイズセレクター付きのページナビゲーション |
| ButtonBar | [→](/components/button-bar) | ボタンの水平グループ化 |
| **バリデーション** | | |
| WithCheck | [→](/components/with-check) | バリデーション HOC + 構築済みバリアント |
| **共通** | | |
| Common | [→](/components/common) | グローバル設定、スタイリング規約、イベント転送 |
| Design | [→](/components/design) | コンポーネントのコード設計思想とその利点 |
| Styling | [→](/components/styling) | トークン、スロット、data 属性駆動の CSS |
| Theming | [→](/components/theming) | テーマの切り替えとカスタムパレット |
| I18n | [→](/components/i18n) | 国際化システムと組み込みキー |
| Data Attributes | [→](/components/data-attributes) | コンポーネントごとのすべての `data-hx-*` 属性 |
| Hooks | [→](/components/hooks) | useHxPopup、usePopupVisibleRef、共有の内部フック |
| Utilities | [→](/components/utilities) | readPaginationData、parseFileName、日付のローカライズ、... |
| Tooltip | [→](/components/tooltip) | 共有の `tooltip` prop とツールチップコンテキスト |

## アーキテクチャ

- **リアクティブバインディング** — `ERO.getValue()`/`ERO.setValue()` による `$model` + `$field` パターン。`$model` は子に自動伝播します。
- **デザイントークン** — `data-*` 属性（`data-hx-button`、`data-hx-color`）によるスタイリング。CSS-in-JS はありません。
- **グローバル設定** — 各コンポーネントグループはレンダリング時に読み取られるデフォルト用の `configHx*()` を公開しています。
- **イベントベース** — ポップアップ、オーバーレイ、タブ、アップロードはコンポーネント間の通信に内部の `EventEmitter` を使用します。

## ライセンス

非商用利用は MIT の条件でライセンスされています。商用利用には無料の登録と認証が必要です。商用プロジェクトごとに個別に登録する必要があります。[LICENSE](https://github.com/botlikes456/hx/blob/main/LICENSE) を参照してください。

登録するには、次のいずれかを行ってください:

- **WeChat（より速い）**: アカウント `bradwoo8621` を検索し、友だちリクエストに「request for HXBL」と記入してください。
- **GitHub issue**: [https://github.com/botlikes456/hx/issues](https://github.com/botlikes456/hx/issues) で issue を作成してください。issue は随時確認されるため、通常は WeChat の方法のほうが速いです。

商用ライセンスの連絡先: [bradwoo8621](https://github.com/bradwoo8621)。
