import{t as e}from"./index-DO75kV5m.js";var t=e(),n=void 0,r=`## Column Widths

Every column declares a \`width\` and the table declares none: the table is exactly the sum of the column widths (48 + 90 + 140 + 160 + 80 = 518) and does not stretch to the container.

<Demo id="advanced"/>

## Fixed Table Width

The same columns, but the table itself declares \`width: 700px\`. The declared widths become minimums: the remaining 180px is split equally across the four data columns (each +45), while the row-index column stays capped at 48.

<Demo id="fixed-table-width"/>
`;function i(e){let n={code:`code`,h2:`h2`,p:`p`,...e.components},{Demo:r}=n;return r||o(`Demo`,!0),(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(n.h2,{id:`column-widths`,children:`Column Widths`}),`
`,(0,t.jsxs)(n.p,{children:[`Every column declares a `,(0,t.jsx)(n.code,{children:`width`}),` and the table declares none: the table is exactly the sum of the column widths (48 + 90 + 140 + 160 + 80 = 518) and does not stretch to the container.`]}),`
`,(0,t.jsx)(r,{id:`advanced`}),`
`,(0,t.jsx)(n.h2,{id:`fixed-table-width`,children:`Fixed Table Width`}),`
`,(0,t.jsxs)(n.p,{children:[`The same columns, but the table itself declares `,(0,t.jsx)(n.code,{children:`width: 700px`}),`. The declared widths become minimums: the remaining 180px is split equally across the four data columns (each +45), while the row-index column stays capped at 48.`]}),`
`,(0,t.jsx)(r,{id:`fixed-table-width`})]})}function a(e={}){let{wrapper:n}=e.components||{};return n?(0,t.jsx)(n,{...e,children:(0,t.jsx)(i,{...e})}):i(e)}function o(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{a as default,n as frontmatter,r as source};