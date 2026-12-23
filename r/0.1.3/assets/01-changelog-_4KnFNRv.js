import{t as e}from"./index-CXtlMkcC.js";var t=e(),n=void 0,r=`# Cronologia delle modifiche

Note di rilascio per [\`@hxbl/data\`](/data/overview), [\`@hxbl/components\`](/components/overview) e \`@hxbl/page\`. Tutti e tre i pacchetti sono versionati e pubblicati insieme da questo repository; questa pagina è generata dalla cronologia git e accumulata per ogni rilascio.

## 0.1.3 — 2026-12-17

### Nuove funzionalità

- **page:** add page initializer options and refresh runtime docs and tests ([e7f0836](https://github.com/botlikes456/hx/commit/e7f08361ae583881a7def653f01e5e407a003a3b))
- **page:** expand AI vocabulary, runtime controls and page docs ([5c0a502](https://github.com/botlikes456/hx/commit/5c0a5024099f5bcdb107df4e8b008faff8e0c3ca))
- **page:** add the full HX component library to the page DSL ([87cecce](https://github.com/botlikes456/hx/commit/87cecce80eb380da98e65e218b4fc7bcd8d8b945))
- **page:** add with-label support to label and input nodes ([c6f750d](https://github.com/botlikes456/hx/commit/c6f750d08101abb3892bb835f4a3f4e7b9b067d6))
- **components:** add HxWithLabel HOC and docs ([8093df4](https://github.com/botlikes456/hx/commit/8093df48cbc2796c3ab1d95ded9c357bf29dce31))
- **page:** add stories and $model inheritance, fix ERO path events ([60d245b](https://github.com/botlikes456/hx/commit/60d245b66eb2e17fcdbc58578ab03790ac89de6a))
- split HxWithCheck $supplyOn API and harden page validation ([0f819c4](https://github.com/botlikes456/hx/commit/0f819c412c395b75333c82dc765c27c79a73961c))
- **page:** add with-check support to the input node and validate DOM group keys ([a5cfa3b](https://github.com/botlikes456/hx/commit/a5cfa3be1d6ca9ab435068318d4af18000fb0fbd))
- **page:** accept React nodes as tooltip content and add the isReactNode runtime helper ([7ac13f3](https://github.com/botlikes456/hx/commit/7ac13f3bb3cb44ccb88e5b510d8289e957e6c8c6))
- **page:** add the label and input components, rename the node discriminator, and restructure the AI vocabulary ([adc75b0](https://github.com/botlikes456/hx/commit/adc75b0dfad3bdd4d32e271f3392870f8177ed4a))
- **page:** derive the AI vocabulary from the component prop types ([142e243](https://github.com/botlikes456/hx/commit/142e2432c9fb8cefbe6e97e9c9dc82be098ee4e8))
- **page:** mirror component props in the page DSL ([561dbba](https://github.com/botlikes456/hx/commit/561dbba8f4144db7f2cba4a96b0e33df0364782a))
- **page:** add the declarative page DSL and runtime ([f888e5d](https://github.com/botlikes456/hx/commit/f888e5d2a5071dbdf542eea0854025ead8b0c5d2))
- **docs:** add a mobile navigation drawer and responsive layout ([ae1fe91](https://github.com/botlikes456/hx/commit/ae1fe915b4ff387dba8f97e045ddebaf68f48dbc))
- **docs:** add Literary Chinese and the Chu Lacquer theme ([aad5b1a](https://github.com/botlikes456/hx/commit/aad5b1a9d4f1d1a4d166a0d1a291975933c8f551))
- **docs:** add docs-only themes, bundled fonts and a localized Chinese menu ([95543e0](https://github.com/botlikes456/hx/commit/95543e08cae5f7c6460049eae34c29a44ef23249))
- **docs:** add Simplified Chinese and switch to hash routing ([e5d3da5](https://github.com/botlikes456/hx/commit/e5d3da5ecbf9260a40e93fa31bf76f3b369d23f1))
- **docs:** detect the visitor language on entry ([f3d23af](https://github.com/botlikes456/hx/commit/f3d23af044ba9dbca50e720b339ab1891f881816))
- **docs:** add the French documentation and multilingual foundation ([71bccbf](https://github.com/botlikes456/hx/commit/71bccbfae213716fc71ee8ef10eb9bfee7afa87a))

### Correzioni

- **components:** fix embedded label padding and datetime fallback ([b14edf0](https://github.com/botlikes456/hx/commit/b14edf0dacad7a4d93cafc11b0744e90fb2a8eda))
- **page:** address review issues in validation, rendering and docs ([5b492ec](https://github.com/botlikes456/hx/commit/5b492ec77b857cd3c649720cb0b055dc8647c1c2))
- **docs:** bust the versions manifest cache ([908a1ce](https://github.com/botlikes456/hx/commit/908a1ce1b134be0b27a0bb6b1607020b130047c6))

### Documentazione

- **page:** expand self-contained AI vocabulary and add acceptance standard ([e6d9907](https://github.com/botlikes456/hx/commit/e6d99076f7c4f76ca0597e122ab3eef32a0239b4))
- **page:** complete final AI vocabulary coverage ([8677ed7](https://github.com/botlikes456/hx/commit/8677ed7a1be0a6418694f08a258792621d46e1d3))
- **page:** add form value conversion skill and AEMT guard docs ([169df8a](https://github.com/botlikes456/hx/commit/169df8a9e16316df5a8fc3539579616c975ad795))
- **page:** add escape hatch, custom node, testing and debugging skills ([4e44b67](https://github.com/botlikes456/hx/commit/4e44b67429742dde29c36ae27dd48e3fdf47e47d))
- **page:** document runtime validation and config in AI vocabulary ([deb3cb7](https://github.com/botlikes456/hx/commit/deb3cb77effb8f80a1319e109f7bdb36a4d18526))
- **page:** expand AI vocabulary coverage for forms, context, and formats ([1ef05f3](https://github.com/botlikes456/hx/commit/1ef05f3b278062d77155e014140f4a1805c4d0d1))
- **page:** add datetime format skill and align tests ([6a2b7ae](https://github.com/botlikes456/hx/commit/6a2b7ae7ed80263a132a34cf0ce62371cd91c0e4))
- sync changelog, localized anchors and page README ([a8b87d0](https://github.com/botlikes456/hx/commit/a8b87d03019bdf9f44e1432868c413958009f3e7))
- document the AEMT repeated-event guard on button clicks ([53eb20d](https://github.com/botlikes456/hx/commit/53eb20d5c174af8d866e2dbf90d363365cb827b2))

### Refactoring

- **page:** use explicit initializer types in story ([0dd6934](https://github.com/botlikes456/hx/commit/0dd6934a1a373bd184bf0e1e93ac2de295d13215))
- **page:** move runtime helpers into HxPageRuntime and reorganize page model ([f825fb6](https://github.com/botlikes456/hx/commit/f825fb62269845133bf342340cfd2901fdfe28a3))
- **page:** prefix the structural node fields with $ and extract the runtime node helpers ([cba69b0](https://github.com/botlikes456/hx/commit/cba69b09477ffe8dd5e3b04b80943639fef7968e))
- **page:** split node options into explicit prop groups ([68c7713](https://github.com/botlikes456/hx/commit/68c77132f5f5abfdb02aee670d9718b65c4a1b4b))

### Manutenzione

- **deps:** upgrade vite-plus to 1.5.1 and storybook to 11 ([0f8da3c](https://github.com/botlikes456/hx/commit/0f8da3c17455e1bbf95ea78b8e17fa44d491ce75))

## 0.1.2 — 2026-12-10

### Nuove funzionalità

- **docs:** restructure the documentation and automate the changelog ([0db55df](https://github.com/botlikes456/hx/commit/0db55df5fa435311c49f24e574d0a88b79048193))
- **docs:** add the static documentation site and retire the wiki ([b20783a](https://github.com/botlikes456/hx/commit/b20783a033ec5af5a623ac3af36da3c69580c58d))
- **components:** color system cleanup, fresh/dark themes and theming docs ([6707037](https://github.com/botlikes456/hx/commit/6707037d973ea30e166ae14c0cfb87a0ecded0b7))

### Documentazione

- point the commit rule and README at the docs site ([8df382c](https://github.com/botlikes456/hx/commit/8df382c170976b98a00f0179e6bed4ead2c13d2a))

### CI

- **docs:** timestamp manual test tags after publishing ([6812192](https://github.com/botlikes456/hx/commit/6812192de4d000ae20f79631350ed7ea102d9f22))

## 0.1.1 — 2026-12-08

### Correzioni

- **components:** import React in the JSX files the classic runtime compiles ([d77b3cf](https://github.com/botlikes456/hx/commit/d77b3cfa360c48971dd3ca4c8018ba7adc3a3f7d))

### Manutenzione

- **deps:** align the toolchain and clear the lint findings ([76f852d](https://github.com/botlikes456/hx/commit/76f852d70867e3018f8902f1a1e05ac8a78fe0f7))
- ignore local Vercel task notes ([2526bfd](https://github.com/botlikes456/hx/commit/2526bfdbf6c4f27641b50a7ba3c16997902c89c1))
- **deps:** bump the npm\\_and\\_yarn group across 1 directory with 7 updates ([0142e38](https://github.com/botlikes456/hx/commit/0142e38627c2db247372ab3b42da652d5c6ca4fe))
`;function i(e){let n={a:`a`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...e.components};return(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(n.h1,{id:`cronologia-delle-modifiche`,children:`Cronologia delle modifiche`}),`
`,(0,t.jsxs)(n.p,{children:[`Note di rilascio per `,(0,t.jsx)(n.a,{href:`/data/overview`,children:(0,t.jsx)(n.code,{children:`@hxbl/data`})}),`, `,(0,t.jsx)(n.a,{href:`/components/overview`,children:(0,t.jsx)(n.code,{children:`@hxbl/components`})}),` e `,(0,t.jsx)(n.code,{children:`@hxbl/page`}),`. Tutti e tre i pacchetti sono versionati e pubblicati insieme da questo repository; questa pagina è generata dalla cronologia git e accumulata per ogni rilascio.`]}),`
`,(0,t.jsx)(n.h2,{id:`013--2026-12-17`,children:`0.1.3 — 2026-12-17`}),`
`,(0,t.jsx)(n.h3,{id:`nuove-funzionalità`,children:`Nuove funzionalità`}),`
`,(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`page:`}),` add page initializer options and refresh runtime docs and tests (`,(0,t.jsx)(n.a,{href:`https://github.com/botlikes456/hx/commit/e7f08361ae583881a7def653f01e5e407a003a3b`,children:`e7f0836`}),`)`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`page:`}),` expand AI vocabulary, runtime controls and page docs (`,(0,t.jsx)(n.a,{href:`https://github.com/botlikes456/hx/commit/5c0a5024099f5bcdb107df4e8b008faff8e0c3ca`,children:`5c0a502`}),`)`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`page:`}),` add the full HX component library to the page DSL (`,(0,t.jsx)(n.a,{href:`https://github.com/botlikes456/hx/commit/87cecce80eb380da98e65e218b4fc7bcd8d8b945`,children:`87cecce`}),`)`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`page:`}),` add with-label support to label and input nodes (`,(0,t.jsx)(n.a,{href:`https://github.com/botlikes456/hx/commit/c6f750d08101abb3892bb835f4a3f4e7b9b067d6`,children:`c6f750d`}),`)`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`components:`}),` add HxWithLabel HOC and docs (`,(0,t.jsx)(n.a,{href:`https://github.com/botlikes456/hx/commit/8093df48cbc2796c3ab1d95ded9c357bf29dce31`,children:`8093df4`}),`)`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`page:`}),` add stories and $model inheritance, fix ERO path events (`,(0,t.jsx)(n.a,{href:`https://github.com/botlikes456/hx/commit/60d245b66eb2e17fcdbc58578ab03790ac89de6a`,children:`60d245b`}),`)`]}),`
`,(0,t.jsxs)(n.li,{children:[`split HxWithCheck $supplyOn API and harden page validation (`,(0,t.jsx)(n.a,{href:`https://github.com/botlikes456/hx/commit/0f819c412c395b75333c82dc765c27c79a73961c`,children:`0f819c4`}),`)`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`page:`}),` add with-check support to the input node and validate DOM group keys (`,(0,t.jsx)(n.a,{href:`https://github.com/botlikes456/hx/commit/a5cfa3be1d6ca9ab435068318d4af18000fb0fbd`,children:`a5cfa3b`}),`)`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`page:`}),` accept React nodes as tooltip content and add the isReactNode runtime helper (`,(0,t.jsx)(n.a,{href:`https://github.com/botlikes456/hx/commit/7ac13f3bb3cb44ccb88e5b510d8289e957e6c8c6`,children:`7ac13f3`}),`)`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`page:`}),` add the label and input components, rename the node discriminator, and restructure the AI vocabulary (`,(0,t.jsx)(n.a,{href:`https://github.com/botlikes456/hx/commit/adc75b0dfad3bdd4d32e271f3392870f8177ed4a`,children:`adc75b0`}),`)`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`page:`}),` derive the AI vocabulary from the component prop types (`,(0,t.jsx)(n.a,{href:`https://github.com/botlikes456/hx/commit/142e2432c9fb8cefbe6e97e9c9dc82be098ee4e8`,children:`142e243`}),`)`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`page:`}),` mirror component props in the page DSL (`,(0,t.jsx)(n.a,{href:`https://github.com/botlikes456/hx/commit/561dbba8f4144db7f2cba4a96b0e33df0364782a`,children:`561dbba`}),`)`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`page:`}),` add the declarative page DSL and runtime (`,(0,t.jsx)(n.a,{href:`https://github.com/botlikes456/hx/commit/f888e5d2a5071dbdf542eea0854025ead8b0c5d2`,children:`f888e5d`}),`)`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`docs:`}),` add a mobile navigation drawer and responsive layout (`,(0,t.jsx)(n.a,{href:`https://github.com/botlikes456/hx/commit/ae1fe915b4ff387dba8f97e045ddebaf68f48dbc`,children:`ae1fe91`}),`)`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`docs:`}),` add Literary Chinese and the Chu Lacquer theme (`,(0,t.jsx)(n.a,{href:`https://github.com/botlikes456/hx/commit/aad5b1a9d4f1d1a4d166a0d1a291975933c8f551`,children:`aad5b1a`}),`)`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`docs:`}),` add docs-only themes, bundled fonts and a localized Chinese menu (`,(0,t.jsx)(n.a,{href:`https://github.com/botlikes456/hx/commit/95543e08cae5f7c6460049eae34c29a44ef23249`,children:`95543e0`}),`)`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`docs:`}),` add Simplified Chinese and switch to hash routing (`,(0,t.jsx)(n.a,{href:`https://github.com/botlikes456/hx/commit/e5d3da5ecbf9260a40e93fa31bf76f3b369d23f1`,children:`e5d3da5`}),`)`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`docs:`}),` detect the visitor language on entry (`,(0,t.jsx)(n.a,{href:`https://github.com/botlikes456/hx/commit/f3d23af044ba9dbca50e720b339ab1891f881816`,children:`f3d23af`}),`)`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`docs:`}),` add the French documentation and multilingual foundation (`,(0,t.jsx)(n.a,{href:`https://github.com/botlikes456/hx/commit/71bccbfae213716fc71ee8ef10eb9bfee7afa87a`,children:`71bccbf`}),`)`]}),`
`]}),`
`,(0,t.jsx)(n.h3,{id:`correzioni`,children:`Correzioni`}),`
`,(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`components:`}),` fix embedded label padding and datetime fallback (`,(0,t.jsx)(n.a,{href:`https://github.com/botlikes456/hx/commit/b14edf0dacad7a4d93cafc11b0744e90fb2a8eda`,children:`b14edf0`}),`)`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`page:`}),` address review issues in validation, rendering and docs (`,(0,t.jsx)(n.a,{href:`https://github.com/botlikes456/hx/commit/5b492ec77b857cd3c649720cb0b055dc8647c1c2`,children:`5b492ec`}),`)`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`docs:`}),` bust the versions manifest cache (`,(0,t.jsx)(n.a,{href:`https://github.com/botlikes456/hx/commit/908a1ce1b134be0b27a0bb6b1607020b130047c6`,children:`908a1ce`}),`)`]}),`
`]}),`
`,(0,t.jsx)(n.h3,{id:`documentazione`,children:`Documentazione`}),`
`,(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`page:`}),` expand self-contained AI vocabulary and add acceptance standard (`,(0,t.jsx)(n.a,{href:`https://github.com/botlikes456/hx/commit/e6d99076f7c4f76ca0597e122ab3eef32a0239b4`,children:`e6d9907`}),`)`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`page:`}),` complete final AI vocabulary coverage (`,(0,t.jsx)(n.a,{href:`https://github.com/botlikes456/hx/commit/8677ed7a1be0a6418694f08a258792621d46e1d3`,children:`8677ed7`}),`)`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`page:`}),` add form value conversion skill and AEMT guard docs (`,(0,t.jsx)(n.a,{href:`https://github.com/botlikes456/hx/commit/169df8a9e16316df5a8fc3539579616c975ad795`,children:`169df8a`}),`)`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`page:`}),` add escape hatch, custom node, testing and debugging skills (`,(0,t.jsx)(n.a,{href:`https://github.com/botlikes456/hx/commit/4e44b67429742dde29c36ae27dd48e3fdf47e47d`,children:`4e44b67`}),`)`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`page:`}),` document runtime validation and config in AI vocabulary (`,(0,t.jsx)(n.a,{href:`https://github.com/botlikes456/hx/commit/deb3cb77effb8f80a1319e109f7bdb36a4d18526`,children:`deb3cb7`}),`)`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`page:`}),` expand AI vocabulary coverage for forms, context, and formats (`,(0,t.jsx)(n.a,{href:`https://github.com/botlikes456/hx/commit/1ef05f3b278062d77155e014140f4a1805c4d0d1`,children:`1ef05f3`}),`)`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`page:`}),` add datetime format skill and align tests (`,(0,t.jsx)(n.a,{href:`https://github.com/botlikes456/hx/commit/6a2b7ae7ed80263a132a34cf0ce62371cd91c0e4`,children:`6a2b7ae`}),`)`]}),`
`,(0,t.jsxs)(n.li,{children:[`sync changelog, localized anchors and page README (`,(0,t.jsx)(n.a,{href:`https://github.com/botlikes456/hx/commit/a8b87d03019bdf9f44e1432868c413958009f3e7`,children:`a8b87d0`}),`)`]}),`
`,(0,t.jsxs)(n.li,{children:[`document the AEMT repeated-event guard on button clicks (`,(0,t.jsx)(n.a,{href:`https://github.com/botlikes456/hx/commit/53eb20d5c174af8d866e2dbf90d363365cb827b2`,children:`53eb20d`}),`)`]}),`
`]}),`
`,(0,t.jsx)(n.h3,{id:`refactoring`,children:`Refactoring`}),`
`,(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`page:`}),` use explicit initializer types in story (`,(0,t.jsx)(n.a,{href:`https://github.com/botlikes456/hx/commit/0dd6934a1a373bd184bf0e1e93ac2de295d13215`,children:`0dd6934`}),`)`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`page:`}),` move runtime helpers into HxPageRuntime and reorganize page model (`,(0,t.jsx)(n.a,{href:`https://github.com/botlikes456/hx/commit/f825fb62269845133bf342340cfd2901fdfe28a3`,children:`f825fb6`}),`)`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`page:`}),` prefix the structural node fields with $ and extract the runtime node helpers (`,(0,t.jsx)(n.a,{href:`https://github.com/botlikes456/hx/commit/cba69b09477ffe8dd5e3b04b80943639fef7968e`,children:`cba69b0`}),`)`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`page:`}),` split node options into explicit prop groups (`,(0,t.jsx)(n.a,{href:`https://github.com/botlikes456/hx/commit/68c77132f5f5abfdb02aee670d9718b65c4a1b4b`,children:`68c7713`}),`)`]}),`
`]}),`
`,(0,t.jsx)(n.h3,{id:`manutenzione`,children:`Manutenzione`}),`
`,(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`deps:`}),` upgrade vite-plus to 1.5.1 and storybook to 11 (`,(0,t.jsx)(n.a,{href:`https://github.com/botlikes456/hx/commit/0f8da3c17455e1bbf95ea78b8e17fa44d491ce75`,children:`0f8da3c`}),`)`]}),`
`]}),`
`,(0,t.jsx)(n.h2,{id:`012--2026-12-10`,children:`0.1.2 — 2026-12-10`}),`
`,(0,t.jsx)(n.h3,{id:`nuove-funzionalità-1`,children:`Nuove funzionalità`}),`
`,(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`docs:`}),` restructure the documentation and automate the changelog (`,(0,t.jsx)(n.a,{href:`https://github.com/botlikes456/hx/commit/0db55df5fa435311c49f24e574d0a88b79048193`,children:`0db55df`}),`)`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`docs:`}),` add the static documentation site and retire the wiki (`,(0,t.jsx)(n.a,{href:`https://github.com/botlikes456/hx/commit/b20783a033ec5af5a623ac3af36da3c69580c58d`,children:`b20783a`}),`)`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`components:`}),` color system cleanup, fresh/dark themes and theming docs (`,(0,t.jsx)(n.a,{href:`https://github.com/botlikes456/hx/commit/6707037d973ea30e166ae14c0cfb87a0ecded0b7`,children:`6707037`}),`)`]}),`
`]}),`
`,(0,t.jsx)(n.h3,{id:`documentazione-1`,children:`Documentazione`}),`
`,(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsxs)(n.li,{children:[`point the commit rule and README at the docs site (`,(0,t.jsx)(n.a,{href:`https://github.com/botlikes456/hx/commit/8df382c170976b98a00f0179e6bed4ead2c13d2a`,children:`8df382c`}),`)`]}),`
`]}),`
`,(0,t.jsx)(n.h3,{id:`ci`,children:`CI`}),`
`,(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`docs:`}),` timestamp manual test tags after publishing (`,(0,t.jsx)(n.a,{href:`https://github.com/botlikes456/hx/commit/6812192de4d000ae20f79631350ed7ea102d9f22`,children:`6812192`}),`)`]}),`
`]}),`
`,(0,t.jsx)(n.h2,{id:`011--2026-12-08`,children:`0.1.1 — 2026-12-08`}),`
`,(0,t.jsx)(n.h3,{id:`correzioni-1`,children:`Correzioni`}),`
`,(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`components:`}),` import React in the JSX files the classic runtime compiles (`,(0,t.jsx)(n.a,{href:`https://github.com/botlikes456/hx/commit/d77b3cfa360c48971dd3ca4c8018ba7adc3a3f7d`,children:`d77b3cf`}),`)`]}),`
`]}),`
`,(0,t.jsx)(n.h3,{id:`manutenzione-1`,children:`Manutenzione`}),`
`,(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`deps:`}),` align the toolchain and clear the lint findings (`,(0,t.jsx)(n.a,{href:`https://github.com/botlikes456/hx/commit/76f852d70867e3018f8902f1a1e05ac8a78fe0f7`,children:`76f852d`}),`)`]}),`
`,(0,t.jsxs)(n.li,{children:[`ignore local Vercel task notes (`,(0,t.jsx)(n.a,{href:`https://github.com/botlikes456/hx/commit/2526bfdbf6c4f27641b50a7ba3c16997902c89c1`,children:`2526bfd`}),`)`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`deps:`}),` bump the npm_and_yarn group across 1 directory with 7 updates (`,(0,t.jsx)(n.a,{href:`https://github.com/botlikes456/hx/commit/0142e38627c2db247372ab3b42da652d5c6ca4fe`,children:`0142e38`}),`)`]}),`
`]})]})}function a(e={}){let{wrapper:n}=e.components||{};return n?(0,t.jsx)(n,{...e,children:(0,t.jsx)(i,{...e})}):i(e)}export{a as default,n as frontmatter,r as source};