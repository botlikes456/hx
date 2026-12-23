import{t as e}from"./index-s69gAYI_.js";var t=e(),n=void 0,r=`## ボーダーなし

\`border\` はデフォルトでオフです: スライドするアクティブインジケーターが表示され、ヘッダーやボディの周りに枠は描かれません。

<Demo id="borderless"/>

## オーバーフローする More タブ

ヘッダーの余地がなくなると、残りのタブはインライン端（RTL では左端）に固定された「more」ドロップダウンに折りたたまれます。

<Demo id="overflow"/>
`;function i(e){let n={code:`code`,h2:`h2`,p:`p`,...e.components},{Demo:r}=n;return r||o(`Demo`,!0),(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(n.h2,{id:`ボーダーなし`,children:`ボーダーなし`}),`
`,(0,t.jsxs)(n.p,{children:[(0,t.jsx)(n.code,{children:`border`}),` はデフォルトでオフです: スライドするアクティブインジケーターが表示され、ヘッダーやボディの周りに枠は描かれません。`]}),`
`,(0,t.jsx)(r,{id:`borderless`}),`
`,(0,t.jsx)(n.h2,{id:`オーバーフローする-more-タブ`,children:`オーバーフローする More タブ`}),`
`,(0,t.jsx)(n.p,{children:`ヘッダーの余地がなくなると、残りのタブはインライン端（RTL では左端）に固定された「more」ドロップダウンに折りたたまれます。`}),`
`,(0,t.jsx)(r,{id:`overflow`})]})}function a(e={}){let{wrapper:n}=e.components||{};return n?(0,t.jsx)(n,{...e,children:(0,t.jsx)(i,{...e})}):i(e)}function o(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{a as default,n as frontmatter,r as source};