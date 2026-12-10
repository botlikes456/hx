import{t as e}from"./index-DO75kV5m.js";var t=e(),n=void 0,r=`## Multi-Row Headers

Headers merge across \`rows\` / \`cols\`; cells in later header rows declare their starting \`row\`. The grid merges them into grouped column titles.

<Demo id="multiheader"/>

## Nested Rows

Appending a \`{nested: true}\` cell turns each data row into an expandable row. With \`rowIndex\` on, the +/− operator shares the row index column.

<Demo id="nested"/>

## Group Rows

A \`columns\` function can append group cells under specific rows: standard cells follow the column grid, \`fullLine\` cells grab the whole width.

<Demo id="groups"/>

## Pagination

\`pagination\` wires a footer pager into the table. Slicing happens in the table body; \`renderPrepare\` returns the full (filtered) rows and fixes the totals on the criteria object in place.

<Demo id="pagination"/>

## Built-in Footer Buttons

\`buttons\` opts into the predefined footer actions — they render as a button bar and act on the bound model directly: \`addInlineRow\` (appends a row, optionally from a factory), \`removeSelectedRows\` (the remove queue filled by the row checkboxes), \`removeRenderedRows\` (the current page) and \`removeAllRows\`. \`custom\` slots extra content next to them.

<Demo id="add-remove"/>

## Horizontal Scroll

With fixed leading columns, the grid scrolls horizontally while the first columns stay pinned. A full-line group cell takes the scrollport width and stays pinned to the inline-start edge, so the label remains visible while the content scrolls under it.

<Demo id="horizontal-scroll"/>
`;function i(e){let n={code:`code`,h2:`h2`,p:`p`,...e.components},{Demo:r}=n;return r||o(`Demo`,!0),(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(n.h2,{id:`multi-row-headers`,children:`Multi-Row Headers`}),`
`,(0,t.jsxs)(n.p,{children:[`Headers merge across `,(0,t.jsx)(n.code,{children:`rows`}),` / `,(0,t.jsx)(n.code,{children:`cols`}),`; cells in later header rows declare their starting `,(0,t.jsx)(n.code,{children:`row`}),`. The grid merges them into grouped column titles.`]}),`
`,(0,t.jsx)(r,{id:`multiheader`}),`
`,(0,t.jsx)(n.h2,{id:`nested-rows`,children:`Nested Rows`}),`
`,(0,t.jsxs)(n.p,{children:[`Appending a `,(0,t.jsx)(n.code,{children:`{nested: true}`}),` cell turns each data row into an expandable row. With `,(0,t.jsx)(n.code,{children:`rowIndex`}),` on, the +/− operator shares the row index column.`]}),`
`,(0,t.jsx)(r,{id:`nested`}),`
`,(0,t.jsx)(n.h2,{id:`group-rows`,children:`Group Rows`}),`
`,(0,t.jsxs)(n.p,{children:[`A `,(0,t.jsx)(n.code,{children:`columns`}),` function can append group cells under specific rows: standard cells follow the column grid, `,(0,t.jsx)(n.code,{children:`fullLine`}),` cells grab the whole width.`]}),`
`,(0,t.jsx)(r,{id:`groups`}),`
`,(0,t.jsx)(n.h2,{id:`pagination`,children:`Pagination`}),`
`,(0,t.jsxs)(n.p,{children:[(0,t.jsx)(n.code,{children:`pagination`}),` wires a footer pager into the table. Slicing happens in the table body; `,(0,t.jsx)(n.code,{children:`renderPrepare`}),` returns the full (filtered) rows and fixes the totals on the criteria object in place.`]}),`
`,(0,t.jsx)(r,{id:`pagination`}),`
`,(0,t.jsx)(n.h2,{id:`built-in-footer-buttons`,children:`Built-in Footer Buttons`}),`
`,(0,t.jsxs)(n.p,{children:[(0,t.jsx)(n.code,{children:`buttons`}),` opts into the predefined footer actions — they render as a button bar and act on the bound model directly: `,(0,t.jsx)(n.code,{children:`addInlineRow`}),` (appends a row, optionally from a factory), `,(0,t.jsx)(n.code,{children:`removeSelectedRows`}),` (the remove queue filled by the row checkboxes), `,(0,t.jsx)(n.code,{children:`removeRenderedRows`}),` (the current page) and `,(0,t.jsx)(n.code,{children:`removeAllRows`}),`. `,(0,t.jsx)(n.code,{children:`custom`}),` slots extra content next to them.`]}),`
`,(0,t.jsx)(r,{id:`add-remove`}),`
`,(0,t.jsx)(n.h2,{id:`horizontal-scroll`,children:`Horizontal Scroll`}),`
`,(0,t.jsx)(n.p,{children:`With fixed leading columns, the grid scrolls horizontally while the first columns stay pinned. A full-line group cell takes the scrollport width and stays pinned to the inline-start edge, so the label remains visible while the content scrolls under it.`}),`
`,(0,t.jsx)(r,{id:`horizontal-scroll`})]})}function a(e={}){let{wrapper:n}=e.components||{};return n?(0,t.jsx)(n,{...e,children:(0,t.jsx)(i,{...e})}):i(e)}function o(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{a as default,n as frontmatter,r as source};