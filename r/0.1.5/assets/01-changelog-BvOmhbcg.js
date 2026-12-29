import{t as e}from"./index-BrgjVhsB.js";var t=e(),n=void 0,r=`# Cronologia delle modifiche

Note di rilascio per [\`@hxbl/data\`](/data/overview), [\`@hxbl/components\`](/components/overview) e \`@hxbl/page\`. Tutti e tre i pacchetti sono versionati e pubblicati insieme da questo repository; questa pagina è generata dalla cronologia git e accumulata per ogni rilascio.

## 0.1.5 — 2026-12-29

### Nuove funzionalità

- **blocks:** add @hxbl/blocks package with app header and page header ([d63eb20c](https://github.com/botlikes456/hx/commit/d63eb20cda9d2b0d1d77b452bcd7ecd63ed77ba8))
- **page:** add strict AI validation, compact vocabulary assets and CLI ([c21493ab](https://github.com/botlikes456/hx/commit/c21493aba8f42d80aa5ce3ddf44789e9473a70bd))

### Correzioni

- **components:** remove default overflow hidden from layout containers ([37ca5fa0](https://github.com/botlikes456/hx/commit/37ca5fa0038b412b2bde831524b60785fd28aa35))
- **components:** forward all DOM attributes in icon components ([92cb8456](https://github.com/botlikes456/hx/commit/92cb8456de1db32f47215384d32df8faeae75b20))

### Refactoring

- **docs:** replace @hxbl/blocks with customized components guide ([a9151b24](https://github.com/botlikes456/hx/commit/a9151b2456eac4991c2dc5406feb98c67b678972))

## 0.1.4 — 2026-12-23

### Nuove funzionalità

- **site:** add multilingual landing page ([76e811ad](https://github.com/botlikes456/hx/commit/76e811ade19def2cbe093f4da8d46d88a583139f))
- **docs:** translate documentation into 13 languages ([9ac22647](https://github.com/botlikes456/hx/commit/9ac22647eef928032f2b19ff3780a1fdd307826b))
- **site:** add Apple-style bilingual landing page and Latest build labels ([b0b20405](https://github.com/botlikes456/hx/commit/b0b20405c3d9b1977274d18ba256b133cf153b1d))

### Correzioni

- **site:** sync shared model demos with $change monitors ([f5eef51a](https://github.com/botlikes456/hx/commit/f5eef51a2538ecf4315d995411752124d4daf690))
- **release:** use OIDC-only release and split token bootstrap workflow ([40b00d7c](https://github.com/botlikes456/hx/commit/40b00d7c64f865d9a257250c04b5d3276a27b559))
- **release:** add manual placeholder publish workflow ([194dde05](https://github.com/botlikes456/hx/commit/194dde05987108cef3596c19cee5c5a46c5a1c69))

### Documentazione

- **page:** split AI JSON assets and complete three-package API coverage ([a2445bd9](https://github.com/botlikes456/hx/commit/a2445bd951a24c933d815da8e4ab3aade52b6aa5))
- **page:** enrich AI vocabulary patterns with metadata and sync checks ([f227e237](https://github.com/botlikes456/hx/commit/f227e2372cccadc41e98fb751d77b040f5f0e0ad))
- **page:** add static page files and separated functions pattern ([a1ed991f](https://github.com/botlikes456/hx/commit/a1ed991f0c6563907be0c581cae7af39cb4f7cd3))
- **docs:** add Blog section with the HX design article ([471c81e2](https://github.com/botlikes456/hx/commit/471c81e268147bfa18bb901c5ea0139a8865731a))
- **site:** highlight designer and BA handoff in the DSL slice ([b68d0e28](https://github.com/botlikes456/hx/commit/b68d0e282e26ca3f29e8f819d0e150059a1a613b))
- link the landing site from READMEs, badges and package metadata ([4e6fe82a](https://github.com/botlikes456/hx/commit/4e6fe82ab265d59b4da169fb3eeffd263a976ad0))
- add npm, docs, Storybook and license badges to root README ([149ecdbc](https://github.com/botlikes456/hx/commit/149ecdbc82fe38e89721fce85a2d81ed62b4bdfe))
- add docs and Storybook links to package metadata and READMEs ([da083df7](https://github.com/botlikes456/hx/commit/da083df7913e6203056eba1e5b759eb0e0ce9de9))

### Refactoring

- **docs:** rename source files to kebab-case ([a2a7ce1c](https://github.com/botlikes456/hx/commit/a2a7ce1ccc4f2b351c3015dc1733792d105d45a7))

### Build

- **storybook:** add combined static site build for Vercel ([1b52ed2d](https://github.com/botlikes456/hx/commit/1b52ed2db4039ca0caf84ad975b57fa87532ce0f))

### Manutenzione

- **deps:** bump glob ([53953b9b](https://github.com/botlikes456/hx/commit/53953b9b2a8644675ba680fc382938d65f692679))

## 0.1.3 — 2026-12-17

### Nuove funzionalità

- **page:** add page initializer options and refresh runtime docs and tests ([e7f08361](https://github.com/botlikes456/hx/commit/e7f08361ae583881a7def653f01e5e407a003a3b))
- **page:** expand AI vocabulary, runtime controls and page docs ([5c0a5024](https://github.com/botlikes456/hx/commit/5c0a5024099f5bcdb107df4e8b008faff8e0c3ca))
- **page:** add the full HX component library to the page DSL ([87cecce8](https://github.com/botlikes456/hx/commit/87cecce80eb380da98e65e218b4fc7bcd8d8b945))
- **page:** add with-label support to label and input nodes ([c6f750d0](https://github.com/botlikes456/hx/commit/c6f750d08101abb3892bb835f4a3f4e7b9b067d6))
- **components:** add HxWithLabel HOC and docs ([8093df48](https://github.com/botlikes456/hx/commit/8093df48cbc2796c3ab1d95ded9c357bf29dce31))
- **page:** add stories and $model inheritance, fix ERO path events ([60d245b6](https://github.com/botlikes456/hx/commit/60d245b66eb2e17fcdbc58578ab03790ac89de6a))
- split HxWithCheck $supplyOn API and harden page validation ([0f819c41](https://github.com/botlikes456/hx/commit/0f819c412c395b75333c82dc765c27c79a73961c))
- **page:** add with-check support to the input node and validate DOM group keys ([a5cfa3be](https://github.com/botlikes456/hx/commit/a5cfa3be1d6ca9ab435068318d4af18000fb0fbd))
- **page:** accept React nodes as tooltip content and add the isReactNode runtime helper ([7ac13f3b](https://github.com/botlikes456/hx/commit/7ac13f3bb3cb44ccb88e5b510d8289e957e6c8c6))
- **page:** add the label and input components, rename the node discriminator, and restructure the AI vocabulary ([adc75b0d](https://github.com/botlikes456/hx/commit/adc75b0dfad3bdd4d32e271f3392870f8177ed4a))
- **page:** derive the AI vocabulary from the component prop types ([142e2432](https://github.com/botlikes456/hx/commit/142e2432c9fb8cefbe6e97e9c9dc82be098ee4e8))
- **page:** mirror component props in the page DSL ([561dbba8](https://github.com/botlikes456/hx/commit/561dbba8f4144db7f2cba4a96b0e33df0364782a))
- **page:** add the declarative page DSL and runtime ([f888e5d2](https://github.com/botlikes456/hx/commit/f888e5d2a5071dbdf542eea0854025ead8b0c5d2))
- **docs:** add a mobile navigation drawer and responsive layout ([ae1fe915](https://github.com/botlikes456/hx/commit/ae1fe915b4ff387dba8f97e045ddebaf68f48dbc))
- **docs:** add Literary Chinese and the Chu Lacquer theme ([aad5b1a9](https://github.com/botlikes456/hx/commit/aad5b1a9d4f1d1a4d166a0d1a291975933c8f551))
- **docs:** add docs-only themes, bundled fonts and a localized Chinese menu ([95543e08](https://github.com/botlikes456/hx/commit/95543e08cae5f7c6460049eae34c29a44ef23249))
- **docs:** add Simplified Chinese and switch to hash routing ([e5d3da5e](https://github.com/botlikes456/hx/commit/e5d3da5ecbf9260a40e93fa31bf76f3b369d23f1))
- **docs:** detect the visitor language on entry ([f3d23af0](https://github.com/botlikes456/hx/commit/f3d23af044ba9dbca50e720b339ab1891f881816))
- **docs:** add the French documentation and multilingual foundation ([71bccbfa](https://github.com/botlikes456/hx/commit/71bccbfae213716fc71ee8ef10eb9bfee7afa87a))

### Correzioni

- **components:** fix embedded label padding and datetime fallback ([b14edf0d](https://github.com/botlikes456/hx/commit/b14edf0dacad7a4d93cafc11b0744e90fb2a8eda))
- **page:** address review issues in validation, rendering and docs ([5b492ec7](https://github.com/botlikes456/hx/commit/5b492ec77b857cd3c649720cb0b055dc8647c1c2))
- **docs:** bust the versions manifest cache ([908a1ce1](https://github.com/botlikes456/hx/commit/908a1ce1b134be0b27a0bb6b1607020b130047c6))

### Documentazione

- **page:** expand self-contained AI vocabulary and add acceptance standard ([e6d99076](https://github.com/botlikes456/hx/commit/e6d99076f7c4f76ca0597e122ab3eef32a0239b4))
- **page:** complete final AI vocabulary coverage ([8677ed7a](https://github.com/botlikes456/hx/commit/8677ed7a1be0a6418694f08a258792621d46e1d3))
- **page:** add form value conversion skill and AEMT guard docs ([169df8a9](https://github.com/botlikes456/hx/commit/169df8a9e16316df5a8fc3539579616c975ad795))
- **page:** add escape hatch, custom node, testing and debugging skills ([4e44b674](https://github.com/botlikes456/hx/commit/4e44b67429742dde29c36ae27dd48e3fdf47e47d))
- **page:** document runtime validation and config in AI vocabulary ([deb3cb77](https://github.com/botlikes456/hx/commit/deb3cb77effb8f80a1319e109f7bdb36a4d18526))
- **page:** expand AI vocabulary coverage for forms, context, and formats ([1ef05f3b](https://github.com/botlikes456/hx/commit/1ef05f3b278062d77155e014140f4a1805c4d0d1))
- **page:** add datetime format skill and align tests ([6a2b7ae7](https://github.com/botlikes456/hx/commit/6a2b7ae7ed80263a132a34cf0ce62371cd91c0e4))
- sync changelog, localized anchors and page README ([a8b87d03](https://github.com/botlikes456/hx/commit/a8b87d03019bdf9f44e1432868c413958009f3e7))
- document the AEMT repeated-event guard on button clicks ([53eb20d5](https://github.com/botlikes456/hx/commit/53eb20d5c174af8d866e2dbf90d363365cb827b2))

### Refactoring

- **page:** use explicit initializer types in story ([0dd6934a](https://github.com/botlikes456/hx/commit/0dd6934a1a373bd184bf0e1e93ac2de295d13215))
- **page:** move runtime helpers into HxPageRuntime and reorganize page model ([f825fb62](https://github.com/botlikes456/hx/commit/f825fb62269845133bf342340cfd2901fdfe28a3))
- **page:** prefix the structural node fields with $ and extract the runtime node helpers ([cba69b09](https://github.com/botlikes456/hx/commit/cba69b09477ffe8dd5e3b04b80943639fef7968e))
- **page:** split node options into explicit prop groups ([68c77132](https://github.com/botlikes456/hx/commit/68c77132f5f5abfdb02aee670d9718b65c4a1b4b))

### Manutenzione

- **deps:** upgrade vite-plus to 1.5.1 and storybook to 11 ([0f8da3c1](https://github.com/botlikes456/hx/commit/0f8da3c17455e1bbf95ea78b8e17fa44d491ce75))

## 0.1.2 — 2026-12-10

### Nuove funzionalità

- **docs:** restructure the documentation and automate the changelog ([0db55df5](https://github.com/botlikes456/hx/commit/0db55df5fa435311c49f24e574d0a88b79048193))
- **docs:** add the static documentation site and retire the wiki ([b20783a0](https://github.com/botlikes456/hx/commit/b20783a033ec5af5a623ac3af36da3c69580c58d))
- **components:** color system cleanup, fresh/dark themes and theming docs ([6707037d](https://github.com/botlikes456/hx/commit/6707037d973ea30e166ae14c0cfb87a0ecded0b7))

### Documentazione

- point the commit rule and README at the docs site ([8df382c1](https://github.com/botlikes456/hx/commit/8df382c170976b98a00f0179e6bed4ead2c13d2a))

### CI

- **docs:** timestamp manual test tags after publishing ([6812192d](https://github.com/botlikes456/hx/commit/6812192de4d000ae20f79631350ed7ea102d9f22))

## 0.1.1 — 2026-12-08

### Correzioni

- **components:** import React in the JSX files the classic runtime compiles ([d77b3cfa](https://github.com/botlikes456/hx/commit/d77b3cfa360c48971dd3ca4c8018ba7adc3a3f7d))

### Manutenzione

- **deps:** align the toolchain and clear the lint findings ([76f852d7](https://github.com/botlikes456/hx/commit/76f852d70867e3018f8902f1a1e05ac8a78fe0f7))
- ignore local Vercel task notes ([2526bfdb](https://github.com/botlikes456/hx/commit/2526bfdbf6c4f27641b50a7ba3c16997902c89c1))
- **deps:** bump the npm\\_and\\_yarn group across 1 directory with 7 updates ([0142e386](https://github.com/botlikes456/hx/commit/0142e38627c2db247372ab3b42da652d5c6ca4fe))
`;function i(e){let n={a:`a`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...e.components};return(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(n.h1,{id:`cronologia-delle-modifiche`,children:`Cronologia delle modifiche`}),`
`,(0,t.jsxs)(n.p,{children:[`Note di rilascio per `,(0,t.jsx)(n.a,{href:`/data/overview`,children:(0,t.jsx)(n.code,{children:`@hxbl/data`})}),`, `,(0,t.jsx)(n.a,{href:`/components/overview`,children:(0,t.jsx)(n.code,{children:`@hxbl/components`})}),` e `,(0,t.jsx)(n.code,{children:`@hxbl/page`}),`. Tutti e tre i pacchetti sono versionati e pubblicati insieme da questo repository; questa pagina è generata dalla cronologia git e accumulata per ogni rilascio.`]}),`
`,(0,t.jsx)(n.h2,{id:`015--2026-12-29`,children:`0.1.5 — 2026-12-29`}),`
`,(0,t.jsx)(n.h3,{id:`nuove-funzionalità`,children:`Nuove funzionalità`}),`
`,(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`blocks:`}),` add @hxbl/blocks package with app header and page header (`,(0,t.jsx)(n.a,{href:`https://github.com/botlikes456/hx/commit/d63eb20cda9d2b0d1d77b452bcd7ecd63ed77ba8`,children:`d63eb20c`}),`)`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`page:`}),` add strict AI validation, compact vocabulary assets and CLI (`,(0,t.jsx)(n.a,{href:`https://github.com/botlikes456/hx/commit/c21493aba8f42d80aa5ce3ddf44789e9473a70bd`,children:`c21493ab`}),`)`]}),`
`]}),`
`,(0,t.jsx)(n.h3,{id:`correzioni`,children:`Correzioni`}),`
`,(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`components:`}),` remove default overflow hidden from layout containers (`,(0,t.jsx)(n.a,{href:`https://github.com/botlikes456/hx/commit/37ca5fa0038b412b2bde831524b60785fd28aa35`,children:`37ca5fa0`}),`)`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`components:`}),` forward all DOM attributes in icon components (`,(0,t.jsx)(n.a,{href:`https://github.com/botlikes456/hx/commit/92cb8456de1db32f47215384d32df8faeae75b20`,children:`92cb8456`}),`)`]}),`
`]}),`
`,(0,t.jsx)(n.h3,{id:`refactoring`,children:`Refactoring`}),`
`,(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`docs:`}),` replace @hxbl/blocks with customized components guide (`,(0,t.jsx)(n.a,{href:`https://github.com/botlikes456/hx/commit/a9151b2456eac4991c2dc5406feb98c67b678972`,children:`a9151b24`}),`)`]}),`
`]}),`
`,(0,t.jsx)(n.h2,{id:`014--2026-12-23`,children:`0.1.4 — 2026-12-23`}),`
`,(0,t.jsx)(n.h3,{id:`nuove-funzionalità-1`,children:`Nuove funzionalità`}),`
`,(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`site:`}),` add multilingual landing page (`,(0,t.jsx)(n.a,{href:`https://github.com/botlikes456/hx/commit/76e811ade19def2cbe093f4da8d46d88a583139f`,children:`76e811ad`}),`)`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`docs:`}),` translate documentation into 13 languages (`,(0,t.jsx)(n.a,{href:`https://github.com/botlikes456/hx/commit/9ac22647eef928032f2b19ff3780a1fdd307826b`,children:`9ac22647`}),`)`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`site:`}),` add Apple-style bilingual landing page and Latest build labels (`,(0,t.jsx)(n.a,{href:`https://github.com/botlikes456/hx/commit/b0b20405c3d9b1977274d18ba256b133cf153b1d`,children:`b0b20405`}),`)`]}),`
`]}),`
`,(0,t.jsx)(n.h3,{id:`correzioni-1`,children:`Correzioni`}),`
`,(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`site:`}),` sync shared model demos with $change monitors (`,(0,t.jsx)(n.a,{href:`https://github.com/botlikes456/hx/commit/f5eef51a2538ecf4315d995411752124d4daf690`,children:`f5eef51a`}),`)`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`release:`}),` use OIDC-only release and split token bootstrap workflow (`,(0,t.jsx)(n.a,{href:`https://github.com/botlikes456/hx/commit/40b00d7c64f865d9a257250c04b5d3276a27b559`,children:`40b00d7c`}),`)`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`release:`}),` add manual placeholder publish workflow (`,(0,t.jsx)(n.a,{href:`https://github.com/botlikes456/hx/commit/194dde05987108cef3596c19cee5c5a46c5a1c69`,children:`194dde05`}),`)`]}),`
`]}),`
`,(0,t.jsx)(n.h3,{id:`documentazione`,children:`Documentazione`}),`
`,(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`page:`}),` split AI JSON assets and complete three-package API coverage (`,(0,t.jsx)(n.a,{href:`https://github.com/botlikes456/hx/commit/a2445bd951a24c933d815da8e4ab3aade52b6aa5`,children:`a2445bd9`}),`)`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`page:`}),` enrich AI vocabulary patterns with metadata and sync checks (`,(0,t.jsx)(n.a,{href:`https://github.com/botlikes456/hx/commit/f227e2372cccadc41e98fb751d77b040f5f0e0ad`,children:`f227e237`}),`)`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`page:`}),` add static page files and separated functions pattern (`,(0,t.jsx)(n.a,{href:`https://github.com/botlikes456/hx/commit/a1ed991f0c6563907be0c581cae7af39cb4f7cd3`,children:`a1ed991f`}),`)`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`docs:`}),` add Blog section with the HX design article (`,(0,t.jsx)(n.a,{href:`https://github.com/botlikes456/hx/commit/471c81e268147bfa18bb901c5ea0139a8865731a`,children:`471c81e2`}),`)`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`site:`}),` highlight designer and BA handoff in the DSL slice (`,(0,t.jsx)(n.a,{href:`https://github.com/botlikes456/hx/commit/b68d0e282e26ca3f29e8f819d0e150059a1a613b`,children:`b68d0e28`}),`)`]}),`
`,(0,t.jsxs)(n.li,{children:[`link the landing site from READMEs, badges and package metadata (`,(0,t.jsx)(n.a,{href:`https://github.com/botlikes456/hx/commit/4e6fe82ab265d59b4da169fb3eeffd263a976ad0`,children:`4e6fe82a`}),`)`]}),`
`,(0,t.jsxs)(n.li,{children:[`add npm, docs, Storybook and license badges to root README (`,(0,t.jsx)(n.a,{href:`https://github.com/botlikes456/hx/commit/149ecdbc82fe38e89721fce85a2d81ed62b4bdfe`,children:`149ecdbc`}),`)`]}),`
`,(0,t.jsxs)(n.li,{children:[`add docs and Storybook links to package metadata and READMEs (`,(0,t.jsx)(n.a,{href:`https://github.com/botlikes456/hx/commit/da083df7913e6203056eba1e5b759eb0e0ce9de9`,children:`da083df7`}),`)`]}),`
`]}),`
`,(0,t.jsx)(n.h3,{id:`refactoring-1`,children:`Refactoring`}),`
`,(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`docs:`}),` rename source files to kebab-case (`,(0,t.jsx)(n.a,{href:`https://github.com/botlikes456/hx/commit/a2a7ce1ccc4f2b351c3015dc1733792d105d45a7`,children:`a2a7ce1c`}),`)`]}),`
`]}),`
`,(0,t.jsx)(n.h3,{id:`build`,children:`Build`}),`
`,(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`storybook:`}),` add combined static site build for Vercel (`,(0,t.jsx)(n.a,{href:`https://github.com/botlikes456/hx/commit/1b52ed2db4039ca0caf84ad975b57fa87532ce0f`,children:`1b52ed2d`}),`)`]}),`
`]}),`
`,(0,t.jsx)(n.h3,{id:`manutenzione`,children:`Manutenzione`}),`
`,(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`deps:`}),` bump glob (`,(0,t.jsx)(n.a,{href:`https://github.com/botlikes456/hx/commit/53953b9b2a8644675ba680fc382938d65f692679`,children:`53953b9b`}),`)`]}),`
`]}),`
`,(0,t.jsx)(n.h2,{id:`013--2026-12-17`,children:`0.1.3 — 2026-12-17`}),`
`,(0,t.jsx)(n.h3,{id:`nuove-funzionalità-2`,children:`Nuove funzionalità`}),`
`,(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`page:`}),` add page initializer options and refresh runtime docs and tests (`,(0,t.jsx)(n.a,{href:`https://github.com/botlikes456/hx/commit/e7f08361ae583881a7def653f01e5e407a003a3b`,children:`e7f08361`}),`)`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`page:`}),` expand AI vocabulary, runtime controls and page docs (`,(0,t.jsx)(n.a,{href:`https://github.com/botlikes456/hx/commit/5c0a5024099f5bcdb107df4e8b008faff8e0c3ca`,children:`5c0a5024`}),`)`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`page:`}),` add the full HX component library to the page DSL (`,(0,t.jsx)(n.a,{href:`https://github.com/botlikes456/hx/commit/87cecce80eb380da98e65e218b4fc7bcd8d8b945`,children:`87cecce8`}),`)`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`page:`}),` add with-label support to label and input nodes (`,(0,t.jsx)(n.a,{href:`https://github.com/botlikes456/hx/commit/c6f750d08101abb3892bb835f4a3f4e7b9b067d6`,children:`c6f750d0`}),`)`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`components:`}),` add HxWithLabel HOC and docs (`,(0,t.jsx)(n.a,{href:`https://github.com/botlikes456/hx/commit/8093df48cbc2796c3ab1d95ded9c357bf29dce31`,children:`8093df48`}),`)`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`page:`}),` add stories and $model inheritance, fix ERO path events (`,(0,t.jsx)(n.a,{href:`https://github.com/botlikes456/hx/commit/60d245b66eb2e17fcdbc58578ab03790ac89de6a`,children:`60d245b6`}),`)`]}),`
`,(0,t.jsxs)(n.li,{children:[`split HxWithCheck $supplyOn API and harden page validation (`,(0,t.jsx)(n.a,{href:`https://github.com/botlikes456/hx/commit/0f819c412c395b75333c82dc765c27c79a73961c`,children:`0f819c41`}),`)`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`page:`}),` add with-check support to the input node and validate DOM group keys (`,(0,t.jsx)(n.a,{href:`https://github.com/botlikes456/hx/commit/a5cfa3be1d6ca9ab435068318d4af18000fb0fbd`,children:`a5cfa3be`}),`)`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`page:`}),` accept React nodes as tooltip content and add the isReactNode runtime helper (`,(0,t.jsx)(n.a,{href:`https://github.com/botlikes456/hx/commit/7ac13f3bb3cb44ccb88e5b510d8289e957e6c8c6`,children:`7ac13f3b`}),`)`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`page:`}),` add the label and input components, rename the node discriminator, and restructure the AI vocabulary (`,(0,t.jsx)(n.a,{href:`https://github.com/botlikes456/hx/commit/adc75b0dfad3bdd4d32e271f3392870f8177ed4a`,children:`adc75b0d`}),`)`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`page:`}),` derive the AI vocabulary from the component prop types (`,(0,t.jsx)(n.a,{href:`https://github.com/botlikes456/hx/commit/142e2432c9fb8cefbe6e97e9c9dc82be098ee4e8`,children:`142e2432`}),`)`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`page:`}),` mirror component props in the page DSL (`,(0,t.jsx)(n.a,{href:`https://github.com/botlikes456/hx/commit/561dbba8f4144db7f2cba4a96b0e33df0364782a`,children:`561dbba8`}),`)`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`page:`}),` add the declarative page DSL and runtime (`,(0,t.jsx)(n.a,{href:`https://github.com/botlikes456/hx/commit/f888e5d2a5071dbdf542eea0854025ead8b0c5d2`,children:`f888e5d2`}),`)`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`docs:`}),` add a mobile navigation drawer and responsive layout (`,(0,t.jsx)(n.a,{href:`https://github.com/botlikes456/hx/commit/ae1fe915b4ff387dba8f97e045ddebaf68f48dbc`,children:`ae1fe915`}),`)`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`docs:`}),` add Literary Chinese and the Chu Lacquer theme (`,(0,t.jsx)(n.a,{href:`https://github.com/botlikes456/hx/commit/aad5b1a9d4f1d1a4d166a0d1a291975933c8f551`,children:`aad5b1a9`}),`)`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`docs:`}),` add docs-only themes, bundled fonts and a localized Chinese menu (`,(0,t.jsx)(n.a,{href:`https://github.com/botlikes456/hx/commit/95543e08cae5f7c6460049eae34c29a44ef23249`,children:`95543e08`}),`)`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`docs:`}),` add Simplified Chinese and switch to hash routing (`,(0,t.jsx)(n.a,{href:`https://github.com/botlikes456/hx/commit/e5d3da5ecbf9260a40e93fa31bf76f3b369d23f1`,children:`e5d3da5e`}),`)`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`docs:`}),` detect the visitor language on entry (`,(0,t.jsx)(n.a,{href:`https://github.com/botlikes456/hx/commit/f3d23af044ba9dbca50e720b339ab1891f881816`,children:`f3d23af0`}),`)`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`docs:`}),` add the French documentation and multilingual foundation (`,(0,t.jsx)(n.a,{href:`https://github.com/botlikes456/hx/commit/71bccbfae213716fc71ee8ef10eb9bfee7afa87a`,children:`71bccbfa`}),`)`]}),`
`]}),`
`,(0,t.jsx)(n.h3,{id:`correzioni-2`,children:`Correzioni`}),`
`,(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`components:`}),` fix embedded label padding and datetime fallback (`,(0,t.jsx)(n.a,{href:`https://github.com/botlikes456/hx/commit/b14edf0dacad7a4d93cafc11b0744e90fb2a8eda`,children:`b14edf0d`}),`)`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`page:`}),` address review issues in validation, rendering and docs (`,(0,t.jsx)(n.a,{href:`https://github.com/botlikes456/hx/commit/5b492ec77b857cd3c649720cb0b055dc8647c1c2`,children:`5b492ec7`}),`)`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`docs:`}),` bust the versions manifest cache (`,(0,t.jsx)(n.a,{href:`https://github.com/botlikes456/hx/commit/908a1ce1b134be0b27a0bb6b1607020b130047c6`,children:`908a1ce1`}),`)`]}),`
`]}),`
`,(0,t.jsx)(n.h3,{id:`documentazione-1`,children:`Documentazione`}),`
`,(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`page:`}),` expand self-contained AI vocabulary and add acceptance standard (`,(0,t.jsx)(n.a,{href:`https://github.com/botlikes456/hx/commit/e6d99076f7c4f76ca0597e122ab3eef32a0239b4`,children:`e6d99076`}),`)`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`page:`}),` complete final AI vocabulary coverage (`,(0,t.jsx)(n.a,{href:`https://github.com/botlikes456/hx/commit/8677ed7a1be0a6418694f08a258792621d46e1d3`,children:`8677ed7a`}),`)`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`page:`}),` add form value conversion skill and AEMT guard docs (`,(0,t.jsx)(n.a,{href:`https://github.com/botlikes456/hx/commit/169df8a9e16316df5a8fc3539579616c975ad795`,children:`169df8a9`}),`)`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`page:`}),` add escape hatch, custom node, testing and debugging skills (`,(0,t.jsx)(n.a,{href:`https://github.com/botlikes456/hx/commit/4e44b67429742dde29c36ae27dd48e3fdf47e47d`,children:`4e44b674`}),`)`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`page:`}),` document runtime validation and config in AI vocabulary (`,(0,t.jsx)(n.a,{href:`https://github.com/botlikes456/hx/commit/deb3cb77effb8f80a1319e109f7bdb36a4d18526`,children:`deb3cb77`}),`)`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`page:`}),` expand AI vocabulary coverage for forms, context, and formats (`,(0,t.jsx)(n.a,{href:`https://github.com/botlikes456/hx/commit/1ef05f3b278062d77155e014140f4a1805c4d0d1`,children:`1ef05f3b`}),`)`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`page:`}),` add datetime format skill and align tests (`,(0,t.jsx)(n.a,{href:`https://github.com/botlikes456/hx/commit/6a2b7ae7ed80263a132a34cf0ce62371cd91c0e4`,children:`6a2b7ae7`}),`)`]}),`
`,(0,t.jsxs)(n.li,{children:[`sync changelog, localized anchors and page README (`,(0,t.jsx)(n.a,{href:`https://github.com/botlikes456/hx/commit/a8b87d03019bdf9f44e1432868c413958009f3e7`,children:`a8b87d03`}),`)`]}),`
`,(0,t.jsxs)(n.li,{children:[`document the AEMT repeated-event guard on button clicks (`,(0,t.jsx)(n.a,{href:`https://github.com/botlikes456/hx/commit/53eb20d5c174af8d866e2dbf90d363365cb827b2`,children:`53eb20d5`}),`)`]}),`
`]}),`
`,(0,t.jsx)(n.h3,{id:`refactoring-2`,children:`Refactoring`}),`
`,(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`page:`}),` use explicit initializer types in story (`,(0,t.jsx)(n.a,{href:`https://github.com/botlikes456/hx/commit/0dd6934a1a373bd184bf0e1e93ac2de295d13215`,children:`0dd6934a`}),`)`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`page:`}),` move runtime helpers into HxPageRuntime and reorganize page model (`,(0,t.jsx)(n.a,{href:`https://github.com/botlikes456/hx/commit/f825fb62269845133bf342340cfd2901fdfe28a3`,children:`f825fb62`}),`)`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`page:`}),` prefix the structural node fields with $ and extract the runtime node helpers (`,(0,t.jsx)(n.a,{href:`https://github.com/botlikes456/hx/commit/cba69b09477ffe8dd5e3b04b80943639fef7968e`,children:`cba69b09`}),`)`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`page:`}),` split node options into explicit prop groups (`,(0,t.jsx)(n.a,{href:`https://github.com/botlikes456/hx/commit/68c77132f5f5abfdb02aee670d9718b65c4a1b4b`,children:`68c77132`}),`)`]}),`
`]}),`
`,(0,t.jsx)(n.h3,{id:`manutenzione-1`,children:`Manutenzione`}),`
`,(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`deps:`}),` upgrade vite-plus to 1.5.1 and storybook to 11 (`,(0,t.jsx)(n.a,{href:`https://github.com/botlikes456/hx/commit/0f8da3c17455e1bbf95ea78b8e17fa44d491ce75`,children:`0f8da3c1`}),`)`]}),`
`]}),`
`,(0,t.jsx)(n.h2,{id:`012--2026-12-10`,children:`0.1.2 — 2026-12-10`}),`
`,(0,t.jsx)(n.h3,{id:`nuove-funzionalità-3`,children:`Nuove funzionalità`}),`
`,(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`docs:`}),` restructure the documentation and automate the changelog (`,(0,t.jsx)(n.a,{href:`https://github.com/botlikes456/hx/commit/0db55df5fa435311c49f24e574d0a88b79048193`,children:`0db55df5`}),`)`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`docs:`}),` add the static documentation site and retire the wiki (`,(0,t.jsx)(n.a,{href:`https://github.com/botlikes456/hx/commit/b20783a033ec5af5a623ac3af36da3c69580c58d`,children:`b20783a0`}),`)`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`components:`}),` color system cleanup, fresh/dark themes and theming docs (`,(0,t.jsx)(n.a,{href:`https://github.com/botlikes456/hx/commit/6707037d973ea30e166ae14c0cfb87a0ecded0b7`,children:`6707037d`}),`)`]}),`
`]}),`
`,(0,t.jsx)(n.h3,{id:`documentazione-2`,children:`Documentazione`}),`
`,(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsxs)(n.li,{children:[`point the commit rule and README at the docs site (`,(0,t.jsx)(n.a,{href:`https://github.com/botlikes456/hx/commit/8df382c170976b98a00f0179e6bed4ead2c13d2a`,children:`8df382c1`}),`)`]}),`
`]}),`
`,(0,t.jsx)(n.h3,{id:`ci`,children:`CI`}),`
`,(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`docs:`}),` timestamp manual test tags after publishing (`,(0,t.jsx)(n.a,{href:`https://github.com/botlikes456/hx/commit/6812192de4d000ae20f79631350ed7ea102d9f22`,children:`6812192d`}),`)`]}),`
`]}),`
`,(0,t.jsx)(n.h2,{id:`011--2026-12-08`,children:`0.1.1 — 2026-12-08`}),`
`,(0,t.jsx)(n.h3,{id:`correzioni-3`,children:`Correzioni`}),`
`,(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`components:`}),` import React in the JSX files the classic runtime compiles (`,(0,t.jsx)(n.a,{href:`https://github.com/botlikes456/hx/commit/d77b3cfa360c48971dd3ca4c8018ba7adc3a3f7d`,children:`d77b3cfa`}),`)`]}),`
`]}),`
`,(0,t.jsx)(n.h3,{id:`manutenzione-2`,children:`Manutenzione`}),`
`,(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`deps:`}),` align the toolchain and clear the lint findings (`,(0,t.jsx)(n.a,{href:`https://github.com/botlikes456/hx/commit/76f852d70867e3018f8902f1a1e05ac8a78fe0f7`,children:`76f852d7`}),`)`]}),`
`,(0,t.jsxs)(n.li,{children:[`ignore local Vercel task notes (`,(0,t.jsx)(n.a,{href:`https://github.com/botlikes456/hx/commit/2526bfdbf6c4f27641b50a7ba3c16997902c89c1`,children:`2526bfdb`}),`)`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`deps:`}),` bump the npm_and_yarn group across 1 directory with 7 updates (`,(0,t.jsx)(n.a,{href:`https://github.com/botlikes456/hx/commit/0142e38627c2db247372ab3b42da652d5c6ca4fe`,children:`0142e386`}),`)`]}),`
`]})]})}function a(e={}){let{wrapper:n}=e.components||{};return n?(0,t.jsx)(n,{...e,children:(0,t.jsx)(i,{...e})}):i(e)}export{a as default,n as frontmatter,r as source};