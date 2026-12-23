import{t as e}from"./index-CXtlMkcC.js";var t=e(),n=void 0,r=`## 複数のカレンダー体系

ポップアップは \`calendarLocale\` に従います; 各非グレゴリオ暦カレンダーのプロバイダーを先に有効にする必要があります（\`Date*Utils.enable()\`）。任意のピッカーを開いて、カレンダー固有のヘッダー、月名、元号処理を確認してください。数値入力は、\`displayFormat\` が関数でない限り、グレゴリオ暦の \`y/m/d\` を維持します。

<Demo id="calendars"/>

## 日付と時刻

時刻部分は \`displayFormat\` から検出されます。下のポップアップは時 / 分 / 秒の列と Start / Noon / End のショートカットを追加します; 2 番目のピッカーは分で停止します。

<Demo id="time"/>
`;function i(e){let n={code:`code`,h2:`h2`,p:`p`,...e.components},{Demo:r}=n;return r||o(`Demo`,!0),(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(n.h2,{id:`複数のカレンダー体系`,children:`複数のカレンダー体系`}),`
`,(0,t.jsxs)(n.p,{children:[`ポップアップは `,(0,t.jsx)(n.code,{children:`calendarLocale`}),` に従います; 各非グレゴリオ暦カレンダーのプロバイダーを先に有効にする必要があります（`,(0,t.jsx)(n.code,{children:`Date*Utils.enable()`}),`）。任意のピッカーを開いて、カレンダー固有のヘッダー、月名、元号処理を確認してください。数値入力は、`,(0,t.jsx)(n.code,{children:`displayFormat`}),` が関数でない限り、グレゴリオ暦の `,(0,t.jsx)(n.code,{children:`y/m/d`}),` を維持します。`]}),`
`,(0,t.jsx)(r,{id:`calendars`}),`
`,(0,t.jsx)(n.h2,{id:`日付と時刻`,children:`日付と時刻`}),`
`,(0,t.jsxs)(n.p,{children:[`時刻部分は `,(0,t.jsx)(n.code,{children:`displayFormat`}),` から検出されます。下のポップアップは時 / 分 / 秒の列と Start / Noon / End のショートカットを追加します; 2 番目のピッカーは分で停止します。`]}),`
`,(0,t.jsx)(r,{id:`time`})]})}function a(e={}){let{wrapper:n}=e.components||{};return n?(0,t.jsx)(n,{...e,children:(0,t.jsx)(i,{...e})}):i(e)}function o(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{a as default,n as frontmatter,r as source};