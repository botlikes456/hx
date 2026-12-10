import{t as e}from"./index-DRm5a2n4.js";var t=e(),n=void 0,r=`# Recommended Applications

## Good Fit

HX is aimed at applications where forms and data are the product:

- **Enterprise internal tools and admin consoles** — CRUD screens, approval flows, back-office configuration.
- **Form-heavy applications** — long forms, dynamic field sets, and multi-step wizards where many controls read and write one model.
- **Data-dense workspaces** — tables, filters, detail panels and editors over the same objects; binding avoids copying rows between components.
- **Cross-component coordination** — a picker in one panel updating a summary in another, or a table refreshing from a form model, without lifting state to a common parent.
- **Dependency-sensitive bundles** — applications that cannot afford a CSS-in-JS runtime or a form library on top of React.

## Weaker Fit

- **Tiny static pages** where a few controlled inputs are simpler than adopting a data layer.
- **Architectures committed to React state as the only source of truth** (for example, an immutable Redux store with time-travel requirements). HX can still render such data, but keeping a reactive model as a second source of truth defeats the purpose.
`;function i(e){let n={h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...e.components};return(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(n.h1,{id:`recommended-applications`,children:`Recommended Applications`}),`
`,(0,t.jsx)(n.h2,{id:`good-fit`,children:`Good Fit`}),`
`,(0,t.jsx)(n.p,{children:`HX is aimed at applications where forms and data are the product:`}),`
`,(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Enterprise internal tools and admin consoles`}),` — CRUD screens, approval flows, back-office configuration.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Form-heavy applications`}),` — long forms, dynamic field sets, and multi-step wizards where many controls read and write one model.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Data-dense workspaces`}),` — tables, filters, detail panels and editors over the same objects; binding avoids copying rows between components.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Cross-component coordination`}),` — a picker in one panel updating a summary in another, or a table refreshing from a form model, without lifting state to a common parent.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Dependency-sensitive bundles`}),` — applications that cannot afford a CSS-in-JS runtime or a form library on top of React.`]}),`
`]}),`
`,(0,t.jsx)(n.h2,{id:`weaker-fit`,children:`Weaker Fit`}),`
`,(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Tiny static pages`}),` where a few controlled inputs are simpler than adopting a data layer.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Architectures committed to React state as the only source of truth`}),` (for example, an immutable Redux store with time-travel requirements). HX can still render such data, but keeping a reactive model as a second source of truth defeats the purpose.`]}),`
`]})]})}function a(e={}){let{wrapper:n}=e.components||{};return n?(0,t.jsx)(n,{...e,children:(0,t.jsx)(i,{...e})}):i(e)}export{a as default,n as frontmatter,r as source};