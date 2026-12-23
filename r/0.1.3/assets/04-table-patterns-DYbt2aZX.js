import{t as e}from"./index-CXtlMkcC.js";var t=e(),n=void 0,r=`## 複数行ヘッダー

ヘッダーは \`rows\` / \`cols\` をまたいで結合されます; 後続のヘッダー行のセルは開始 \`row\` を宣言します。グリッドはそれらをグループ化された列タイトルに結合します。

<Demo id="multiheader"/>

## ネスト行

\`{nested: true}\` セルを追加すると、各データ行が展開可能な行になります。\`rowIndex\` がオンの場合、+/− オペレーターは行インデックス列を共有します。

<Demo id="nested"/>

## グループ行

\`columns\` 関数は特定の行の下にグループセルを追加できます: 標準セルは列グリッドに従い、\`fullLine\` セルは全幅を取得します。

<Demo id="groups"/>

## ページネーション

\`pagination\` はフッターページャーをテーブルに接続します。スライシングはテーブルボディで行われます; \`renderPrepare\` は完全な（フィルター後の）行を返し、条件オブジェクトの合計をその場で修正します。

<Demo id="pagination"/>

## 組み込みフッターボタン

\`buttons\` は定義済みのフッターアクションをオプトインします — ボタンバーとしてレンダリングされ、バインドされたモデルに直接作用します: \`addInlineRow\`（行を追加、オプションでファクトリーから）、\`removeSelectedRows\`（行チェックボックスで埋められた削除キュー）、\`removeRenderedRows\`（現在のページ）、\`removeAllRows\`。\`custom\` はそれらの隣に追加コンテンツをスロットします。

<Demo id="add-remove"/>

## 水平スクロール

先頭列が固定されている場合、グリッドは水平にスクロールし、最初の列は固定されたままです。フルライングループセルはスクロールポートの幅を取得しインライン開始端に固定されるため、コンテンツがその下をスクロールする間もラベルが見えたままになります。

<Demo id="horizontal-scroll"/>
`;function i(e){let n={code:`code`,h2:`h2`,p:`p`,...e.components},{Demo:r}=n;return r||o(`Demo`,!0),(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(n.h2,{id:`複数行ヘッダー`,children:`複数行ヘッダー`}),`
`,(0,t.jsxs)(n.p,{children:[`ヘッダーは `,(0,t.jsx)(n.code,{children:`rows`}),` / `,(0,t.jsx)(n.code,{children:`cols`}),` をまたいで結合されます; 後続のヘッダー行のセルは開始 `,(0,t.jsx)(n.code,{children:`row`}),` を宣言します。グリッドはそれらをグループ化された列タイトルに結合します。`]}),`
`,(0,t.jsx)(r,{id:`multiheader`}),`
`,(0,t.jsx)(n.h2,{id:`ネスト行`,children:`ネスト行`}),`
`,(0,t.jsxs)(n.p,{children:[(0,t.jsx)(n.code,{children:`{nested: true}`}),` セルを追加すると、各データ行が展開可能な行になります。`,(0,t.jsx)(n.code,{children:`rowIndex`}),` がオンの場合、+/− オペレーターは行インデックス列を共有します。`]}),`
`,(0,t.jsx)(r,{id:`nested`}),`
`,(0,t.jsx)(n.h2,{id:`グループ行`,children:`グループ行`}),`
`,(0,t.jsxs)(n.p,{children:[(0,t.jsx)(n.code,{children:`columns`}),` 関数は特定の行の下にグループセルを追加できます: 標準セルは列グリッドに従い、`,(0,t.jsx)(n.code,{children:`fullLine`}),` セルは全幅を取得します。`]}),`
`,(0,t.jsx)(r,{id:`groups`}),`
`,(0,t.jsx)(n.h2,{id:`ページネーション`,children:`ページネーション`}),`
`,(0,t.jsxs)(n.p,{children:[(0,t.jsx)(n.code,{children:`pagination`}),` はフッターページャーをテーブルに接続します。スライシングはテーブルボディで行われます; `,(0,t.jsx)(n.code,{children:`renderPrepare`}),` は完全な（フィルター後の）行を返し、条件オブジェクトの合計をその場で修正します。`]}),`
`,(0,t.jsx)(r,{id:`pagination`}),`
`,(0,t.jsx)(n.h2,{id:`組み込みフッターボタン`,children:`組み込みフッターボタン`}),`
`,(0,t.jsxs)(n.p,{children:[(0,t.jsx)(n.code,{children:`buttons`}),` は定義済みのフッターアクションをオプトインします — ボタンバーとしてレンダリングされ、バインドされたモデルに直接作用します: `,(0,t.jsx)(n.code,{children:`addInlineRow`}),`（行を追加、オプションでファクトリーから）、`,(0,t.jsx)(n.code,{children:`removeSelectedRows`}),`（行チェックボックスで埋められた削除キュー）、`,(0,t.jsx)(n.code,{children:`removeRenderedRows`}),`（現在のページ）、`,(0,t.jsx)(n.code,{children:`removeAllRows`}),`。`,(0,t.jsx)(n.code,{children:`custom`}),` はそれらの隣に追加コンテンツをスロットします。`]}),`
`,(0,t.jsx)(r,{id:`add-remove`}),`
`,(0,t.jsx)(n.h2,{id:`水平スクロール`,children:`水平スクロール`}),`
`,(0,t.jsx)(n.p,{children:`先頭列が固定されている場合、グリッドは水平にスクロールし、最初の列は固定されたままです。フルライングループセルはスクロールポートの幅を取得しインライン開始端に固定されるため、コンテンツがその下をスクロールする間もラベルが見えたままになります。`}),`
`,(0,t.jsx)(r,{id:`horizontal-scroll`})]})}function a(e={}){let{wrapper:n}=e.components||{};return n?(0,t.jsx)(n,{...e,children:(0,t.jsx)(i,{...e})}):i(e)}function o(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{a as default,n as frontmatter,r as source};