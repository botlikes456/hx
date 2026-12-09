import{t as e}from"./index-Bf52ejAv.js";var t=e(),n=void 0,r=`# HxSeparator

Visual divider line. Renders \`<div>\`.

\`\`\`tsx
// Horizontal divider with vertical margin
<HxSeparator direction="dir-x" color="waive" marginY="md" />

// Vertical divider between inline elements
<HxFlex direction="dir-x" alignItems="center">
  <span>Left</span>
  <HxSeparator direction="dir-y" marginX="sm" />
  <span>Right</span>
</HxFlex>
\`\`\`

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| \`direction\` | \`'dir-x' \\| 'dir-y'\` | \`'dir-x'\` | Orientation. \`'dir-x'\` = horizontal, \`'dir-y'\` = vertical |
| \`color\` | \`HxColor\` | — | Line color |
| \`size\` | size token | — | Line length (horizontal) or height (vertical). Thickness is fixed at 1px |
| \`marginX\` | size token | \`none\` | Horizontal margin |
| \`marginY\` | size token | \`none\` | Vertical margin |
| \`$model\` | \`HxObject<T>\` | — | Reactive model |

## Native DOM Events

All standard \`<div>\` events forwarded. As a visual divider, DOM event listeners are rarely needed in practice.

## Global Config

\`\`\`ts
import { configHxSeparator } from '@hxbl/components';
configHxSeparator({ color: 'waive' });
\`\`\`
`;function i(e){let n={code:`code`,h1:`h1`,h2:`h2`,p:`p`,pre:`pre`,span:`span`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,...e.components};return(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(n.h1,{id:`hxseparator`,children:`HxSeparator`}),`
`,(0,t.jsxs)(n.p,{children:[`Visual divider line. Renders `,(0,t.jsx)(n.code,{children:`<div>`}),`.`]}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(n.pre,{className:`shiki shiki-themes github-light github-dark`,style:{backgroundColor:`#fff`,"--shiki-dark-bg":`#24292e`,color:`#24292e`,"--shiki-dark":`#e1e4e8`},tabIndex:`0`,children:(0,t.jsxs)(n.code,{children:[(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{color:`#6A737D`,"--shiki-dark":`#6A737D`},children:`// Horizontal divider with vertical margin`})}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,t.jsx)(n.span,{style:{color:`#005CC5`,"--shiki-dark":`#79B8FF`},children:`HxSeparator`}),(0,t.jsx)(n.span,{style:{color:`#6F42C1`,"--shiki-dark":`#B392F0`},children:` direction`}),(0,t.jsx)(n.span,{style:{color:`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{color:`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"dir-x"`}),(0,t.jsx)(n.span,{style:{color:`#6F42C1`,"--shiki-dark":`#B392F0`},children:` color`}),(0,t.jsx)(n.span,{style:{color:`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{color:`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"waive"`}),(0,t.jsx)(n.span,{style:{color:`#6F42C1`,"--shiki-dark":`#B392F0`},children:` marginY`}),(0,t.jsx)(n.span,{style:{color:`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{color:`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"md"`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:` />`})]}),`
`,(0,t.jsx)(n.span,{className:`line`}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{color:`#6A737D`,"--shiki-dark":`#6A737D`},children:`// Vertical divider between inline elements`})}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,t.jsx)(n.span,{style:{color:`#005CC5`,"--shiki-dark":`#79B8FF`},children:`HxFlex`}),(0,t.jsx)(n.span,{style:{color:`#6F42C1`,"--shiki-dark":`#B392F0`},children:` direction`}),(0,t.jsx)(n.span,{style:{color:`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{color:`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"dir-x"`}),(0,t.jsx)(n.span,{style:{color:`#6F42C1`,"--shiki-dark":`#B392F0`},children:` alignItems`}),(0,t.jsx)(n.span,{style:{color:`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{color:`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"center"`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  <`}),(0,t.jsx)(n.span,{style:{color:`#22863A`,"--shiki-dark":`#85E89D`},children:`span`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>Left</`}),(0,t.jsx)(n.span,{style:{color:`#22863A`,"--shiki-dark":`#85E89D`},children:`span`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  <`}),(0,t.jsx)(n.span,{style:{color:`#005CC5`,"--shiki-dark":`#79B8FF`},children:`HxSeparator`}),(0,t.jsx)(n.span,{style:{color:`#6F42C1`,"--shiki-dark":`#B392F0`},children:` direction`}),(0,t.jsx)(n.span,{style:{color:`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{color:`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"dir-y"`}),(0,t.jsx)(n.span,{style:{color:`#6F42C1`,"--shiki-dark":`#B392F0`},children:` marginX`}),(0,t.jsx)(n.span,{style:{color:`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{color:`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"sm"`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:` />`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  <`}),(0,t.jsx)(n.span,{style:{color:`#22863A`,"--shiki-dark":`#85E89D`},children:`span`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>Right</`}),(0,t.jsx)(n.span,{style:{color:`#22863A`,"--shiki-dark":`#85E89D`},children:`span`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`</`}),(0,t.jsx)(n.span,{style:{color:`#005CC5`,"--shiki-dark":`#79B8FF`},children:`HxFlex`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>`})]})]})})}),`
`,(0,t.jsx)(n.h2,{id:`props`,children:`Props`}),`
`,(0,t.jsxs)(n.table,{children:[(0,t.jsx)(n.thead,{children:(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.th,{children:`Prop`}),(0,t.jsx)(n.th,{children:`Type`}),(0,t.jsx)(n.th,{children:`Default`}),(0,t.jsx)(n.th,{children:`Description`})]})}),(0,t.jsxs)(n.tbody,{children:[(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`direction`})}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`'dir-x' | 'dir-y'`})}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`'dir-x'`})}),(0,t.jsxs)(n.td,{children:[`Orientation. `,(0,t.jsx)(n.code,{children:`'dir-x'`}),` = horizontal, `,(0,t.jsx)(n.code,{children:`'dir-y'`}),` = vertical`]})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`color`})}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`HxColor`})}),(0,t.jsx)(n.td,{children:`—`}),(0,t.jsx)(n.td,{children:`Line color`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`size`})}),(0,t.jsx)(n.td,{children:`size token`}),(0,t.jsx)(n.td,{children:`—`}),(0,t.jsx)(n.td,{children:`Line length (horizontal) or height (vertical). Thickness is fixed at 1px`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`marginX`})}),(0,t.jsx)(n.td,{children:`size token`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`none`})}),(0,t.jsx)(n.td,{children:`Horizontal margin`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`marginY`})}),(0,t.jsx)(n.td,{children:`size token`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`none`})}),(0,t.jsx)(n.td,{children:`Vertical margin`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`$model`})}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`HxObject<T>`})}),(0,t.jsx)(n.td,{children:`—`}),(0,t.jsx)(n.td,{children:`Reactive model`})]})]})]}),`
`,(0,t.jsx)(n.h2,{id:`native-dom-events`,children:`Native DOM Events`}),`
`,(0,t.jsxs)(n.p,{children:[`All standard `,(0,t.jsx)(n.code,{children:`<div>`}),` events forwarded. As a visual divider, DOM event listeners are rarely needed in practice.`]}),`
`,(0,t.jsx)(n.h2,{id:`global-config`,children:`Global Config`}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(n.pre,{className:`shiki shiki-themes github-light github-dark`,style:{backgroundColor:`#fff`,"--shiki-dark-bg":`#24292e`,color:`#24292e`,"--shiki-dark":`#e1e4e8`},tabIndex:`0`,children:(0,t.jsxs)(n.code,{children:[(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{color:`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { configHxSeparator } `}),(0,t.jsx)(n.span,{style:{color:`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,t.jsx)(n.span,{style:{color:`#032F62`,"--shiki-dark":`#9ECBFF`},children:` '@hxbl/components'`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{color:`#6F42C1`,"--shiki-dark":`#B392F0`},children:`configHxSeparator`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({ color: `}),(0,t.jsx)(n.span,{style:{color:`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'waive'`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:` });`})]})]})})})]})}function a(e={}){let{wrapper:n}=e.components||{};return n?(0,t.jsx)(n,{...e,children:(0,t.jsx)(i,{...e})}):i(e)}export{a as default,n as frontmatter,r as source};