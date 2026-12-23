import{t as e}from"./index-s69gAYI_.js";var t=e(),n=void 0,r=`## 列幅

すべての列が \`width\` を宣言し、テーブルは何も宣言しません: テーブルは正確に列幅の合計（48 + 90 + 140 + 160 + 80 = 518）で、コンテナに伸びません。

<Demo id="advanced"/>

## 固定テーブル幅

同じ列ですが、テーブル自体が \`width: 700px\` を宣言します。宣言された幅は最小値になります: 残りの 180px は 4 つのデータ列に均等に分割され（各 +45）、行インデックス列は 48 に上限が保たれます。

<Demo id="fixed-table-width"/>
`;function i(e){let n={code:`code`,h2:`h2`,p:`p`,...e.components},{Demo:r}=n;return r||o(`Demo`,!0),(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(n.h2,{id:`列幅`,children:`列幅`}),`
`,(0,t.jsxs)(n.p,{children:[`すべての列が `,(0,t.jsx)(n.code,{children:`width`}),` を宣言し、テーブルは何も宣言しません: テーブルは正確に列幅の合計（48 + 90 + 140 + 160 + 80 = 518）で、コンテナに伸びません。`]}),`
`,(0,t.jsx)(r,{id:`advanced`}),`
`,(0,t.jsx)(n.h2,{id:`固定テーブル幅`,children:`固定テーブル幅`}),`
`,(0,t.jsxs)(n.p,{children:[`同じ列ですが、テーブル自体が `,(0,t.jsx)(n.code,{children:`width: 700px`}),` を宣言します。宣言された幅は最小値になります: 残りの 180px は 4 つのデータ列に均等に分割され（各 +45）、行インデックス列は 48 に上限が保たれます。`]}),`
`,(0,t.jsx)(r,{id:`fixed-table-width`})]})}function a(e={}){let{wrapper:n}=e.components||{};return n?(0,t.jsx)(n,{...e,children:(0,t.jsx)(i,{...e})}):i(e)}function o(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{a as default,n as frontmatter,r as source};