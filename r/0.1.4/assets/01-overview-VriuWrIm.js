import{t as e}from"./index-s69gAYI_.js";var t=e(),n=void 0,r=`# @hxbl/components

HX は、エンタープライズアプリケーション向けの軽量でデザインシステム駆動の React コンポーネントライブラリであり、その基盤となるリアクティブデータレイヤーとともに提供されます。このセクションでは \`@hxbl/components\` を説明します。データレイヤーについては [\`@hxbl/data\`](/data/overview) を参照してください。

## パッケージ

| パッケージ | 説明 |
|---|---|
| [\`@hxbl/data\`](/data/overview) | パスアドレス方式の変更イベントを備えたプロキシベースのリアクティブデータモデル。ランタイム依存関係はありません |
| [\`@hxbl/components\`](/components/overview) | React コンポーネントライブラリ: フォームコントロール、レイアウト、オーバーレイ、テーブル、タブ、アップロード、マルチカレンダーの日時ピッカー |
| [\`@hxbl/page\`](/page/overview) | 素のデータから HX ページを構築するための、読みやすいツリー形状のページ DSL |

## クイックスタート

\`\`\`bash
pnpm add @hxbl/components
\`\`\`

\`\`\`tsx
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
\`\`\`

組み込みのラベル（ダイアログのボタン、アップロードのメッセージ、プレースホルダー）は i18n キーです。ライブラリはデフォルトの言語パックをインストールしません。レンダリングする前にインストールしてください（例: \`StdHxLanguages.install('en', HxI18NDefaults)\`）。[国際化（i18n）](/components/i18n) を参照してください。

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
| Data Attributes | [→](/components/data-attributes) | コンポーネントごとのすべての \`data-hx-*\` 属性 |
| Hooks | [→](/components/hooks) | useHxPopup、usePopupVisibleRef、共有の内部フック |
| Utilities | [→](/components/utilities) | readPaginationData、parseFileName、日付のローカライズ、... |
| Tooltip | [→](/components/tooltip) | 共有の \`tooltip\` prop とツールチップコンテキスト |

## アーキテクチャ

- **リアクティブバインディング** — \`ERO.getValue()\`/\`ERO.setValue()\` による \`$model\` + \`$field\` パターン。\`$model\` は子に自動伝播します。
- **デザイントークン** — \`data-*\` 属性（\`data-hx-button\`、\`data-hx-color\`）によるスタイリング。CSS-in-JS はありません。
- **グローバル設定** — 各コンポーネントグループはレンダリング時に読み取られるデフォルト用の \`configHx*()\` を公開しています。
- **イベントベース** — ポップアップ、オーバーレイ、タブ、アップロードはコンポーネント間の通信に内部の \`EventEmitter\` を使用します。

## ライセンス

非商用利用は MIT の条件でライセンスされています。商用利用には無料の登録と認証が必要です。商用プロジェクトごとに個別に登録する必要があります。[LICENSE](https://github.com/botlikes456/hx/blob/main/LICENSE) を参照してください。

登録するには、次のいずれかを行ってください:

- **WeChat（より速い）**: アカウント \`bradwoo8621\` を検索し、友だちリクエストに「request for HXBL」と記入してください。
- **GitHub issue**: [https://github.com/botlikes456/hx/issues](https://github.com/botlikes456/hx/issues) で issue を作成してください。issue は随時確認されるため、通常は WeChat の方法のほうが速いです。

商用ライセンスの連絡先: [bradwoo8621](https://github.com/bradwoo8621)。
`;function i(e){let n={a:`a`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components};return(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(n.h1,{id:`hxblcomponents`,children:`@hxbl/components`}),`
`,(0,t.jsxs)(n.p,{children:[`HX は、エンタープライズアプリケーション向けの軽量でデザインシステム駆動の React コンポーネントライブラリであり、その基盤となるリアクティブデータレイヤーとともに提供されます。このセクションでは `,(0,t.jsx)(n.code,{children:`@hxbl/components`}),` を説明します。データレイヤーについては `,(0,t.jsx)(n.a,{href:`/data/overview`,children:(0,t.jsx)(n.code,{children:`@hxbl/data`})}),` を参照してください。`]}),`
`,(0,t.jsx)(n.h2,{id:`パッケージ`,children:`パッケージ`}),`
`,(0,t.jsxs)(n.table,{children:[(0,t.jsx)(n.thead,{children:(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.th,{children:`パッケージ`}),(0,t.jsx)(n.th,{children:`説明`})]})}),(0,t.jsxs)(n.tbody,{children:[(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.a,{href:`/data/overview`,children:(0,t.jsx)(n.code,{children:`@hxbl/data`})})}),(0,t.jsx)(n.td,{children:`パスアドレス方式の変更イベントを備えたプロキシベースのリアクティブデータモデル。ランタイム依存関係はありません`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.a,{href:`/components/overview`,children:(0,t.jsx)(n.code,{children:`@hxbl/components`})})}),(0,t.jsx)(n.td,{children:`React コンポーネントライブラリ: フォームコントロール、レイアウト、オーバーレイ、テーブル、タブ、アップロード、マルチカレンダーの日時ピッカー`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.a,{href:`/page/overview`,children:(0,t.jsx)(n.code,{children:`@hxbl/page`})})}),(0,t.jsx)(n.td,{children:`素のデータから HX ページを構築するための、読みやすいツリー形状のページ DSL`})]})]})]}),`
`,(0,t.jsx)(n.h2,{id:`クイックスタート`,children:`クイックスタート`}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(n.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,children:(0,t.jsx)(n.code,{children:(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`pnpm`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` add`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` @hxbl/components`})]})})})}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(n.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,children:(0,t.jsxs)(n.code,{children:[(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`// Import the stylesheet first, so application styles can override it.`})}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` '@hxbl/components/hx-components.css'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { HxButton, HxInput, HxFlex } `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` '@hxbl/components'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { reactive } `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` '@hxbl/data'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,t.jsx)(n.span,{className:`line`}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`const`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` form`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` reactive`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({ username: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`''`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, password: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`''`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` });`})]}),`
`,(0,t.jsx)(n.span,{className:`line`}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`HxFlex`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` direction`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"dir-y"`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` gapY`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"md"`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` paddingX`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"lg"`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  <`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`HxInput`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` $model`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`{form} `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`$field`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"username"`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` placeholder`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"Username"`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` />`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  <`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`HxInput`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` $model`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`{form} `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`$field`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"password"`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` type`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"password"`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` />`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  <`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`HxButton`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` text`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"Login"`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` onClick`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`{() `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=>`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` login`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(form)} />`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`</`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`HxFlex`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>`})]})]})})}),`
`,(0,t.jsxs)(n.p,{children:[`組み込みのラベル（ダイアログのボタン、アップロードのメッセージ、プレースホルダー）は i18n キーです。ライブラリはデフォルトの言語パックをインストールしません。レンダリングする前にインストールしてください（例: `,(0,t.jsx)(n.code,{children:`StdHxLanguages.install('en', HxI18NDefaults)`}),`）。`,(0,t.jsx)(n.a,{href:`/components/i18n`,children:`国際化（i18n）`}),` を参照してください。`]}),`
`,(0,t.jsx)(n.h2,{id:`コンポーネントインデックス`,children:`コンポーネントインデックス`}),`
`,(0,t.jsxs)(n.table,{children:[(0,t.jsx)(n.thead,{children:(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.th,{children:`コンポーネント`}),(0,t.jsx)(n.th,{children:`ページ`}),(0,t.jsx)(n.th,{children:`説明`})]})}),(0,t.jsxs)(n.tbody,{children:[(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.strong,{children:`フォーム`})}),(0,t.jsx)(n.td,{}),(0,t.jsx)(n.td,{})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`Button`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.a,{href:`/components/button`,children:`→`})}),(0,t.jsx)(n.td,{children:`カラー/バリアントシステムを備えたアクショントリガー`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`Input`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.a,{href:`/components/input`,children:`→`})}),(0,t.jsx)(n.td,{children:`プレフィックス/サフィックス付きのテキスト/パスワード入力`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`FormatInput`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.a,{href:`/components/format-input`,children:`→`})}),(0,t.jsx)(n.td,{children:`書式付きの数値/日付/時間入力`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`Textarea`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.a,{href:`/components/textarea`,children:`→`})}),(0,t.jsx)(n.td,{children:`自動拡張する複数行テキスト`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`Checkbox`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.a,{href:`/components/checkbox`,children:`→`})}),(0,t.jsx)(n.td,{children:`値ペアを持つ単一のチェックボックス`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`Radio`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.a,{href:`/components/radio`,children:`→`})}),(0,t.jsx)(n.td,{children:`選択解除をサポートする単一のラジオボタン`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`MCheckbox`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.a,{href:`/components/mcheckbox`,children:`→`})}),(0,t.jsx)(n.td,{children:`複数チェックボックスグループ`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`MRadio`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.a,{href:`/components/mradio`,children:`→`})}),(0,t.jsx)(n.td,{children:`ラジオボタングループ`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`Select`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.a,{href:`/components/select`,children:`→`})}),(0,t.jsx)(n.td,{children:`フィルター/ソート/クリア付きのドロップダウン`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`MSelect`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.a,{href:`/components/mselect`,children:`→`})}),(0,t.jsx)(n.td,{children:`削除可能なバッジ付きの複数選択ドロップダウン`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`DateTimePicker`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.a,{href:`/components/date-time-picker`,children:`→`})}),(0,t.jsx)(n.td,{children:`カレンダーポップアップと複数カレンダーをサポートする日時ピッカー`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`Upload`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.a,{href:`/components/upload`,children:`→`})}),(0,t.jsx)(n.td,{children:`進捗追跡付きのファイルアップロード`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`Table`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.a,{href:`/components/table`,children:`→`})}),(0,t.jsx)(n.td,{children:`ソート、フィルタリング、選択を備えたデータグリッド`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`WithLabel`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.a,{href:`/components/with-label`,children:`→`})}),(0,t.jsx)(n.td,{children:`任意のコンポーネント用のラベル行 HOC`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.strong,{children:`レイアウト`})}),(0,t.jsx)(n.td,{}),(0,t.jsx)(n.td,{})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`Box`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.a,{href:`/components/box`,children:`→`})}),(0,t.jsx)(n.td,{children:`ボーダー/パディング付きのコンテナー`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`Flex`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.a,{href:`/components/flex`,children:`→`})}),(0,t.jsx)(n.td,{children:`方向/配置/間隔を備えた Flexbox`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`Grid`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.a,{href:`/components/grid`,children:`→`})}),(0,t.jsx)(n.td,{children:`12/15/16 列の CSS Grid`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`Separator`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.a,{href:`/components/separator`,children:`→`})}),(0,t.jsx)(n.td,{children:`水平/垂直の区切り線`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`PenetrableBasic`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.a,{href:`/components/penetrable-basic`,children:`→`})}),(0,t.jsx)(n.td,{children:`セマンティック HTML ラッパー（HxDiv、HxH1、...）`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.strong,{children:`表示`})}),(0,t.jsx)(n.td,{}),(0,t.jsx)(n.td,{})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`Badge`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.a,{href:`/components/badge`,children:`→`})}),(0,t.jsx)(n.td,{children:`ステータスピル/タグ`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`Label`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.a,{href:`/components/label`,children:`→`})}),(0,t.jsx)(n.td,{children:`ホバー/アクティブ状態を持つスタイル付きテキスト`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`Options Label`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.a,{href:`/components/options-label`,children:`→`})}),(0,t.jsx)(n.td,{children:`バインドされた値をオプションのラベルに解決`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`Callout`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.a,{href:`/components/callout`,children:`→`})}),(0,t.jsx)(n.td,{children:`インラインのアラートメッセージ`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`Icons`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.a,{href:`/components/icons`,children:`→`})}),(0,t.jsx)(n.td,{children:`62 個の SVG アイコンコンポーネント`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.strong,{children:`オーバーレイ`})}),(0,t.jsx)(n.td,{}),(0,t.jsx)(n.td,{})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`Overlay`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.a,{href:`/components/overlay`,children:`→`})}),(0,t.jsx)(n.td,{children:`ポータルベースのモーダル/ドロワー/トーストシステム`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`Alert`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.a,{href:`/components/alert`,children:`→`})}),(0,t.jsx)(n.td,{children:`モーダルのアラートダイアログ`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`Toast`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.a,{href:`/components/toast`,children:`→`})}),(0,t.jsx)(n.td,{children:`非ブロッキングの通知`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`Popup`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.a,{href:`/components/popup`,children:`→`})}),(0,t.jsx)(n.td,{children:`アンカー付きのポップアップオーバーレイ`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`Actions`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.a,{href:`/components/actions`,children:`→`})}),(0,t.jsx)(n.td,{children:`ドロップダウンのアクションメニュー`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.strong,{children:`構造`})}),(0,t.jsx)(n.td,{}),(0,t.jsx)(n.td,{})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`Tabs`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.a,{href:`/components/tabs`,children:`→`})}),(0,t.jsx)(n.td,{children:`ヘッダーナビゲーション付きのタブコンテンツ`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`Panel`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.a,{href:`/components/panel`,children:`→`})}),(0,t.jsx)(n.td,{children:`ヘッダー付きの折りたたみパネル`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`Pagination`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.a,{href:`/components/pagination`,children:`→`})}),(0,t.jsx)(n.td,{children:`サイズセレクター付きのページナビゲーション`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`ButtonBar`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.a,{href:`/components/button-bar`,children:`→`})}),(0,t.jsx)(n.td,{children:`ボタンの水平グループ化`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.strong,{children:`バリデーション`})}),(0,t.jsx)(n.td,{}),(0,t.jsx)(n.td,{})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`WithCheck`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.a,{href:`/components/with-check`,children:`→`})}),(0,t.jsx)(n.td,{children:`バリデーション HOC + 構築済みバリアント`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.strong,{children:`共通`})}),(0,t.jsx)(n.td,{}),(0,t.jsx)(n.td,{})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`Common`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.a,{href:`/components/common`,children:`→`})}),(0,t.jsx)(n.td,{children:`グローバル設定、スタイリング規約、イベント転送`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`Design`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.a,{href:`/components/design`,children:`→`})}),(0,t.jsx)(n.td,{children:`コンポーネントのコード設計思想とその利点`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`Styling`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.a,{href:`/components/styling`,children:`→`})}),(0,t.jsx)(n.td,{children:`トークン、スロット、data 属性駆動の CSS`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`Theming`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.a,{href:`/components/theming`,children:`→`})}),(0,t.jsx)(n.td,{children:`テーマの切り替えとカスタムパレット`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`I18n`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.a,{href:`/components/i18n`,children:`→`})}),(0,t.jsx)(n.td,{children:`国際化システムと組み込みキー`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`Data Attributes`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.a,{href:`/components/data-attributes`,children:`→`})}),(0,t.jsxs)(n.td,{children:[`コンポーネントごとのすべての `,(0,t.jsx)(n.code,{children:`data-hx-*`}),` 属性`]})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`Hooks`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.a,{href:`/components/hooks`,children:`→`})}),(0,t.jsx)(n.td,{children:`useHxPopup、usePopupVisibleRef、共有の内部フック`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`Utilities`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.a,{href:`/components/utilities`,children:`→`})}),(0,t.jsx)(n.td,{children:`readPaginationData、parseFileName、日付のローカライズ、...`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`Tooltip`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.a,{href:`/components/tooltip`,children:`→`})}),(0,t.jsxs)(n.td,{children:[`共有の `,(0,t.jsx)(n.code,{children:`tooltip`}),` prop とツールチップコンテキスト`]})]})]})]}),`
`,(0,t.jsx)(n.h2,{id:`アーキテクチャ`,children:`アーキテクチャ`}),`
`,(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`リアクティブバインディング`}),` — `,(0,t.jsx)(n.code,{children:`ERO.getValue()`}),`/`,(0,t.jsx)(n.code,{children:`ERO.setValue()`}),` による `,(0,t.jsx)(n.code,{children:`$model`}),` + `,(0,t.jsx)(n.code,{children:`$field`}),` パターン。`,(0,t.jsx)(n.code,{children:`$model`}),` は子に自動伝播します。`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`デザイントークン`}),` — `,(0,t.jsx)(n.code,{children:`data-*`}),` 属性（`,(0,t.jsx)(n.code,{children:`data-hx-button`}),`、`,(0,t.jsx)(n.code,{children:`data-hx-color`}),`）によるスタイリング。CSS-in-JS はありません。`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`グローバル設定`}),` — 各コンポーネントグループはレンダリング時に読み取られるデフォルト用の `,(0,t.jsx)(n.code,{children:`configHx*()`}),` を公開しています。`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`イベントベース`}),` — ポップアップ、オーバーレイ、タブ、アップロードはコンポーネント間の通信に内部の `,(0,t.jsx)(n.code,{children:`EventEmitter`}),` を使用します。`]}),`
`]}),`
`,(0,t.jsx)(n.h2,{id:`ライセンス`,children:`ライセンス`}),`
`,(0,t.jsxs)(n.p,{children:[`非商用利用は MIT の条件でライセンスされています。商用利用には無料の登録と認証が必要です。商用プロジェクトごとに個別に登録する必要があります。`,(0,t.jsx)(n.a,{href:`https://github.com/botlikes456/hx/blob/main/LICENSE`,children:`LICENSE`}),` を参照してください。`]}),`
`,(0,t.jsx)(n.p,{children:`登録するには、次のいずれかを行ってください:`}),`
`,(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`WeChat（より速い）`}),`: アカウント `,(0,t.jsx)(n.code,{children:`bradwoo8621`}),` を検索し、友だちリクエストに「request for HXBL」と記入してください。`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`GitHub issue`}),`: `,(0,t.jsx)(n.a,{href:`https://github.com/botlikes456/hx/issues`,children:`https://github.com/botlikes456/hx/issues`}),` で issue を作成してください。issue は随時確認されるため、通常は WeChat の方法のほうが速いです。`]}),`
`]}),`
`,(0,t.jsxs)(n.p,{children:[`商用ライセンスの連絡先: `,(0,t.jsx)(n.a,{href:`https://github.com/bradwoo8621`,children:`bradwoo8621`}),`。`]})]})}function a(e={}){let{wrapper:n}=e.components||{};return n?(0,t.jsx)(n,{...e,children:(0,t.jsx)(i,{...e})}):i(e)}export{a as default,n as frontmatter,r as source};