import{t as e}from"./index-s69gAYI_.js";var t=e(),n=void 0,r=`# What if data were the state, pages were a DSL, and the whole stack was AI-oriented?

*No useState copies. No useEffect syncing. No useRef plumbing. Just reactive models, automatic binding, a page DSL — and a vocabulary AI agents can read.*

*Also published on [Medium](https://medium.com/@bradwoo8621/what-if-data-were-the-state-pages-were-a-dsl-and-the-whole-stack-was-ai-oriented-0b1f3763d6ad).*

There are already many React component libraries. Some are beautifully designed, some have hundreds of components, some ship every accessibility primitive you could ask for. Adding another one needs a reason better than "the existing ones did not fit our taste."

HX is our answer to that question: **data is the state, and a page is a DSL.** It exists for one reason — **most React component libraries leave the hard part to the application.**

They give you a button, an input, a table and a dialog. Then the application has to decide where the data lives, how a form field reaches it, how a validation message reaches the field, how a disabled button knows the form is invalid, how a table and a form stay in sync, and how to keep the whole thing from turning into a pile of \`useState\`, \`onChange\` and \`useEffect\` hooks. That glue code is where most enterprise React applications spend their time — and where most of their bugs live.

HX takes a position on that question instead of leaving it open. It is not just a set of widgets; it is a small stack of four connected ideas:

1. **Reactive Model** — a framework-agnostic data layer with path-addressed change events.
2. **Auto Binding** — components read and write the model through \`$model\` and \`$field\`.
3. **Stateless React** — business state lives in the model, not in components.
4. **DSLilize** — a whole page can be described as a readable tree of data.

The four ideas are the reason the library exists. Everything else follows from them — including the AI-oriented layer: because a page is a data tree with a shipped, tested vocabulary, a human or an agent can generate and validate it against the same contract. They also change how enterprise teams split the work: a designer or business analyst can describe a page in the same tree a programmer later deepens in place, without rewriting it.

## The glue code problem

Here is the typical React form — the pattern every React developer has written a hundred times:

\`\`\`tsx
const [user, setUser] = useState({name: '', email: ''});

<Input
  value={user.name}
  onChange={event => setUser({...user, name: event.target.value})}
/>
<Input
  value={user.email}
  onChange={event => setUser({...user, email: event.target.value})}
/>
\`\`\`

It starts small. Then you add a form library to handle validation, a shared store to sync two panels, a derived state or \`useEffect\` to disable a button when a field is empty, a copy of the row data for the table, and a reset action that has to remember every field. Each copy of the state is another place where the value can drift.

None of this is a criticism of React. React's controlled-component model is simple and predictable. But it means every component library built on top of it has to hand the application the same wiring problem back.

HX solves it in the data layer.

## 01 — Reactive Model

\`@hxbl/data\` is a proxy-based reactive model with **path-addressed change events**. You create a plain object, wrap it with \`reactive()\`, and mutate it like ordinary JavaScript:

\`\`\`ts
import {reactive, ERO} from '@hxbl/data';

const order = reactive({
  customer: {name: 'Ada Lovelace', email: 'ada@example.com'},
  amount: 1250.5
});

ERO.on(order, 'customer.name', event => {
  console.log(\`\${event.pathToRoot}: \${event.oldValue} -> \${event.newValue}\`);
});

order.customer.name = 'Grace Hopper';
\`\`\`

The event carries the path (\`customer.name\` or \`items.[0].quantity\`), the old value and the new value. Wildcards work too: \`customer.*\` watches the whole subtree, \`*\` watches everything. Arrays are reactive as well, so \`push\`, \`splice\`, \`sort\` and friends emit changes.

There is no React state involved at this level. The model is a mutable store that can be read synchronously from anywhere — an event handler, a validation function, a service, a test — without asking React for the current value.

## 02 — Auto Binding

The components bind to that model directly:

\`\`\`tsx
<HxInput $model={order} $field="customer.name" />
<HxLabel $model={order} $field="customer.name" />
\`\`\`

There is no \`value\` / \`onChange\` pair to write. Typing in the input writes through the proxy, and every component subscribed to that path updates — whether it sits next to the input, in another tab, in a table cell, or in a toolbar that depends on it. No shared context, event bus or parent re-render is needed; cross-component sync falls out of the model's event system.

\`$model\` also **inherits down the tree**. Set it once on a container and descendants only need \`$field\`:

\`\`\`tsx
<HxPanel $model={order} $field="customer">
  <HxInput $field="name" />
  <HxInput $field="email" />
</HxPanel>
\`\`\`

Reactive states are part of the same binding story. \`$visible\`, \`$disabled\` and \`$readonly\` accept a boolean, a function, or an \`{on, handle}\` monitor that re-evaluates when the watched path changes. A button can depend on \`customer.name\` being non-empty; a field can become read-only when \`order.locked\` flips. Validation is declared with \`$check\` and runs through the same reactive model.

The result is one model, one binding style, and no wiring layer between them.

## 03 — Stateless React

This is the idea people usually misunderstand, so it is worth being precise: **data is state**.

"Stateless React" does not mean a React app has no state at all. It means **business state does not live inside component state**. The model owns it. Components are small renderers that subscribe to the paths they display and write to the paths they edit. A React \`useState\` is reserved for UI-only concerns such as an open popup or a hovered row.

That has practical consequences:

- A form does not hold a copy of the record being edited.
- A table does not hold a copy of the rows it renders.
- A toolbar does not need props drilled through four layers just to know whether the form is valid.
- Reset is a mutation of the model, not a tour through every component's local state.

The library still uses React normally: it is ordinary React 18/19 components, rendered by React, with hooks and contexts where the implementation needs them. The difference is where the source of truth sits. React's render model is unchanged; components subscribe to paths explicitly and update only when the paths they care about change.

This also makes the model easy to test. You can mutate it, call a validator and assert on the result without mounting a component tree.

## 04 — DSLilize

If data is the state, the next question is natural: why should the page itself be hand-wired JSX?

HX ships a second package, \`@hxbl/page\`, which describes a page as a **readable tree of plain data**. A page looks like the page:

\`\`\`ts
import {page, flex, grid, input, select, table, button, label, renderPage} from '@hxbl/page';

const tree = page.flex.vertical({gapY: 'md', $model: order}, [
  grid.c12({gapX: 'md'}, [
    input({$field: 'customer.name', $label: 'Customer', gridColumnSpan: 6}),
    select({$field: 'priority', $label: 'Priority', gridColumnSpan: 6, options: priorityOptions}),
    table({
      $field: 'items',
      gridColumnSpan: 12,
      headers: [{title: 'SKU'}, {title: 'Item'}, {title: 'Qty'}],
      columns: [
        {content: label({$field: 'sku'})},
        {content: label({$field: 'name'})},
        {content: label({$field: 'quantity'})}
      ]
    })
  ]),
  button('Submit', {color: 'primary', $events: {onClick: submit}})
]);

const element = renderPage(tree);
\`\`\`

The same names you already know from the component library — \`$model\`, \`$field\`, \`$visible\`, \`$disabled\`, \`$check\`, \`$change\` — work at the tree level. Constructors return plain objects and never render anything themselves. The runtime validates the tree and renders it through the same real \`@hxbl/components\` components.

"DSLilize" is the verb we use for this: turning a page into a readable, serializable description. It is still TypeScript, still checked by the compiler, still React under the hood — but the composition layer is data.

Why does that matter?

- **The page reads like the result.** Layout, fields, tables and actions are visible in one indented tree instead of being scattered across component files.
- **The whole page shares one model.** Binding, validation, reactive states and actions inherit from the root.
- **It is inspectable as data.** Because the tree is plain objects, tooling can walk it, validate it, or generate it.
- **It is designed to be read by tools.** Because the tree is plain data, it can be inspected, validated, serialized or generated — including by an AI agent. The next section explains how that works.

We would not argue every application must write pages as trees. \`@hxbl/components\` remains a normal React component library, and the DSL has an escape hatch (\`hxc\` / \`rc\`) for any React component or native tag. But for form-heavy, table-heavy enterprise pages, describing the page as data removes another layer of glue.

## From designer or BA to production, without a rewrite

One of the most expensive hand-offs in an enterprise software team happens between the people who understand the business page and the people who implement it.

A business analyst or designer knows what the order screen should contain: which fields belong together, which ones are read-only after submission, how the table sits under the form, which action opens a confirmation dialog, what validation message appears when the customer name is too short. They express that in a ticket, a Figma frame, a spreadsheet or a meeting. A developer then translates it into React: component tree, state, handlers, validation, overlays. Requirements change, the Figma frame changes, the ticket is updated — and the React implementation is translated again. Every translation step loses detail, and the people who care about the business rules cannot read the code where those rules live.

HX changes the medium of that hand-off.

Because a page is a plain tree of documented nodes, a designer or BA can describe it directly — by hand, by editing a design JSON artifact, or with an AI assistant reading the shipped vocabulary. They work with the same concepts the implementation uses: \`flex.vertical\`, \`grid.c12\`, \`input\` with \`$label\`, \`table\` with column definitions, a \`button\` whose \`$events\` opens a dialog. The result is not a mockup that must be rewritten later. It is a readable page description that already expresses structure, labels, layout and interaction intent.

Then the programmer takes the same tree and deepens it in place:

- bind a root \`$model\` and add \`$field\` paths;
- add \`$check\` validation, \`$visible\` / \`$disabled\` / \`$readonly\` rules and \`$change\` monitors;
- attach real event handlers through \`$events\` and the \`context\` API (\`overlay\`, \`checks\`, \`language\`, \`theme\`);
- replace placeholder options with dynamic sources, connect pagination, wire overlays and toasts;
- add \`hxc\` / \`rc\` escape hatches where a custom React component is needed.

Nothing is thrown away between the two stages. The diff between "the BA's description" and "the production page" is the business logic itself — bindings, validation, handlers, data — not a rewrite from a visual artifact into a different programming model. A designer can still read the tree after the programmer is done. A BA can review whether the rule they asked for is actually where they meant it to be. When requirements change, the change happens in one readable place, and \`validatePage(tree)\` reports structural mistakes with exact node paths before anyone opens a browser.

This division of labour is not about replacing designers or developers. Designers still own visual design, interaction nuance and design systems; developers still own architecture, data flow, performance and production quality. What disappears is the lossy translation layer between "what the page means" and "what the page is". The page tree is both. That is the part many enterprise teams have been missing: a shared, executable description of the screen that survives the hand-off from business language to production code.


## AI-oriented by design

A lot of libraries are now adding "AI support" as a thin wrapper: a prompt, a docs page, maybe an MCP server. HX treats AI agents as a first-class consumer of the same architecture, because the four ideas above already produce something agents are unusually good at working with: **a finite vocabulary and a data tree that can be validated before it renders.**

The AI-facing layer ships inside \`@hxbl/page\` as a single JSON asset, exported at \`@hxbl/page/ai/vocabulary.json\`. It is not documentation prose generated after the fact; it is the contract the tests check against. It contains:

- **\`nodes\`** — every page node and its exact factories, fields, types, defaults, validation rules and content rules.
- **\`guide\`** — how to read the tree: node shape, DOM groups, \`$model\` propagation, overlay templates and references.
- **\`patterns\`** — task-shaped recipes ("when you need X, combine nodes like this"), including the end-to-end workflow from a user request to a verified page: calibrate the audience, ask clarifying questions with defaults, write a structured design JSON first, derive the ERO model and page tree, cover loading/empty/error states and accessibility, then visually verify the rendered result in a browser.
- **\`reference\`** — exact lookup material: tokens, spacing metrics, grid rules, field semantics, data-model rules, i18n, theming, runtime behavior and native host APIs.
- **\`page_examples\`** — complete examples pairing a structured design JSON with the validated page DSL for list, detail/edit, create-form and dashboard pages.
- **\`skill_materialization\`** — guidance for turning patterns and reference entries into host-project skills.

Alongside it, the package ships an \`AGENTS.md\` checklist that tells an agent to read the vocabulary first, lists the pitfalls that are easiest to get wrong (\`gridColumnSpan\` only on direct grid children, monitor objects for model-driven \`$visible\`/\`$disabled\`, date/time \`valueFormat\` rules, \`hxc\` vs \`rc\`, and so on), and documents how to verify a page.

Why does this work better than giving an agent a large component library and hoping?

1. **The grammar is closed and explicit.** An agent does not have to guess whether a prop is \`paddingY\` or \`paddingT\`, whether a value is a token or a pixel number, or which \`data-hx-*\` attributes are library-managed. The vocabulary lists the accepted fields and valid values for every node.
2. **Pages are serializable.** Because a page is a tree of plain objects, an agent can produce a structured design JSON, then turn it into a page tree, validate it, and explain its choices. The shape on screen stays the shape in the data.
3. **Errors are structured, not exceptions.** \`validatePage(tree)\` returns a collector whose \`.result()\` yields \`{valid, errors}\`; \`renderPage\` / \`renderRoot\` render a numbered \`Path=..., Message=...\` list when a tree is invalid instead of leaving the agent with a blank screen or a stack trace. Validation is on by default outside production and can be toggled explicitly.
4. **The runtime points agents back to the source of truth.** Each validation or render logs a development-only guidance message pointing to the vocabulary and the agent guide (configurable via \`configHxPageAiGuidance\`), so an agent can discover the contract from a failing page instead of searching the internet.
5. **The vocabulary is tested, not aspirational.** \`test/ai-spec.test.ts\` asserts that the field tables, shared fields and DOM groups stay in sync with the runtime nodes, and that every pattern is well-formed. The acceptance standard is explicit: an agent must be able to use every node correctly, discover native capabilities, lay out pages without trial and error, and follow the delivery workflow from \`vocabulary.json\` alone.

Binding works in the same direction. \`$model\` and \`$field\` are strings carrying paths into a plain object (\`order.customer\`, \`items.[0].quantity\`), so an agent can read and write the same model with ordinary JSON operations, and every component bound to a path updates itself. The shared vocabulary across \`@hxbl/components\`, \`@hxbl/data\` and \`@hxbl/page\` means an agent learns the rules once and applies them to inputs, tables, pickers, layout containers and overlays alike.

This does not mean HX pages are "AI-generated" or that an agent replaces the developer. It means the library exposes a machine-readable contract, deterministic validation and a small set of composable primitives instead of hiding behaviour behind implicit component conventions. That is useful for humans reading an unfamiliar codebase too — the same vocabulary that lets an agent build a page correctly is what makes the page tree readable to a new teammate.


## Styling without a fight

React state is not the only place component libraries create friction. Styling is the other one.

HX does not use CSS-in-JS. Components render plain DOM and expose their styling surface through \`data-hx-*\` attributes:

\`\`\`html
<button
  data-hx-button
  data-hx-color="danger"
  data-hx-button-variant="solid"
  data-hx-disabled=""
>
  Delete
</button>
\`\`\`

State such as hover, focus, active, disabled and checked is an attribute too, so CSS reacts to state natively — the same rule covers mouse focus and keyboard focus.

Two more decisions make overrides boring:

- **Slot custom properties.** Every visual value is a \`--hx-*\` custom property. Restyling usually means redefining a token or a slot (\`--hx-button-font-family\`, \`--hx-bg-color-this-default\`) instead of fighting a specificity chain.
- **One cascade layer.** Every HX stylesheet lives in \`@layer hx\`. Unlayered application CSS always wins regardless of specificity — no \`!important\`, no \`:where()\` tricks, no code-generation time arms race.

The library also resets only what it owns: \`box-sizing\` and \`position: relative\` are scoped to \`[data-hx-root]\` / \`[data-hx-portal-root]\`, and the \`html\` / \`body\` reset is opt-in. Dropping HX into an existing app cannot silently change the host page's box model.

These choices are part of the API. If you prefer \`sx\` props and runtime style objects, HX will feel opinionated and low-level. If you prefer predictable CSS you can read in devtools, it will feel like a relief.

## What is in the box

The stack currently ships three packages:

- **\`@hxbl/data\`** — the reactive model with path-addressed change events and no runtime dependencies.
- **\`@hxbl/components\`** — React components: inputs and formatted inputs, checkboxes and radios, selects, a multi-calendar date-time picker, buttons and action bars, layout primitives, panels, tabs, tables and pagination, overlays (dialog, drawer, alert, toast, popup), upload, tooltips, hooks and utilities. Around 35 components, all using the same prop vocabulary, \`data-hx-*\` attributes and cascade layer.
- **\`@hxbl/page\`** — the page DSL, runtime validation, overlays and layout constructors, plus the AI vocabulary.

A few features deserve a special mention:

- **Multi-calendar date-time picker.** Beyond the Gregorian calendar, the picker supports calendar providers such as Japanese era, Buddhist, Chinese, Hebrew, Ethiopic, Islamic and Persian calendars, with per-calendar headers, month names and era handling. Each provider is enabled explicitly, and keyboard and pointer navigation share one highlight state so the mouse never has an interaction path the keyboard lacks.
- **Tables that bind to the model.** Row arrays, column definitions and cells bind through the same \`$field\` mechanism as inputs. Editing a field in a form and displaying it in another panel or table needs no synchronization code.
- **Typed design tokens.** Props use token unions (\`paddingX="md"\`, \`color="primary"\`, \`borderRadius="md"\`) that map 1:1 to CSS custom properties. Ad-hoc pixel values go through \`style\`, not through the token API.
- **Provider-scoped event channels.** Popups, selects, pickers, upload and actions communicate internally through scoped event emitters instead of lifting state to a root provider.

## The trade-offs

HX is not a drop-in replacement for a controlled component library, and it is not trying to be. Adopting it means adopting its opinions:

- **The model is opinionated.** HX ships its own data layer and binding style. If your application already has a state container you love, HX does not plug into it as a form library would.
- **The model lives outside React's render cycle.** Mutating the model does not re-render the tree by itself; components subscribe to paths explicitly. This is what makes updates targeted and logic testable, but it is a different mental model from \`useState\`.
- **CSS is part of the API.** Restyling means writing CSS against documented attributes and custom properties. There is no JavaScript styling prop to fall back on.
- **The ecosystem is young.** HX is at version 0.1.x. The component surface is substantial, but the community and third-party integrations are still forming.
- **It is a full stack, not a widget pack.** The four ideas are more useful together than separately. If you only need a button, a larger ecosystem may be the better choice.

The license is also worth reading before adopting: non-commercial use is licensed under MIT terms, while commercial use requires free registration and certification per project. Commercial registration is free; see the repository \`LICENSE\` for the exact terms.

## Who is it for?

HX is built for teams writing data-heavy internal applications in React: order management, back-office forms, configurable tables, multi-step workflows, and pages that combine a model, validation, actions and overlays. It is also an experiment in what a component library looks like when the data layer, the binding contract and the page description are designed together instead of bolted on in three separate libraries.

It is also for teams where designers, business analysts and developers have to work on the same enterprise page: the page tree is readable by all three, and the developer can deepen what the BA or designer described instead of starting over from a screenshot.

If you have ever copied a record into React state just so a form could edit it, written a \`useEffect\` to disable a button based on a field, or fought \`!important\` to restyle a third-party component, HX is worth a look.

## Links

- **Landing page:** [https://hxbl.vercel.app/](https://hxbl.vercel.app/)
- **Documentation:** [https://botlikes456.github.io/hx/](https://botlikes456.github.io/hx/)
- **Storybook (components):** [https://hxbl-storybook.vercel.app/components/](https://hxbl-storybook.vercel.app/components/)
- **Storybook (page DSL):** [https://hxbl-storybook.vercel.app/page/](https://hxbl-storybook.vercel.app/page/)
- **GitHub:** [https://github.com/botlikes456/hx](https://github.com/botlikes456/hx)
- **npm:** [\`@hxbl/data\`](https://www.npmjs.com/package/@hxbl/data) · [\`@hxbl/components\`](https://www.npmjs.com/package/@hxbl/components) · [\`@hxbl/page\`](https://www.npmjs.com/package/@hxbl/page)

\`\`\`bash
npm install @hxbl/components
\`\`\`
`;function i(e){let n={a:`a`,code:`code`,em:`em`,h1:`h1`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,ul:`ul`,...e.components};return(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(n.h1,{id:`what-if-data-were-the-state-pages-were-a-dsl-and-the-whole-stack-was-ai-oriented`,children:`What if data were the state, pages were a DSL, and the whole stack was AI-oriented?`}),`
`,(0,t.jsx)(n.p,{children:(0,t.jsx)(n.em,{children:`No useState copies. No useEffect syncing. No useRef plumbing. Just reactive models, automatic binding, a page DSL — and a vocabulary AI agents can read.`})}),`
`,(0,t.jsx)(n.p,{children:(0,t.jsxs)(n.em,{children:[`Also published on `,(0,t.jsx)(n.a,{href:`https://medium.com/@bradwoo8621/what-if-data-were-the-state-pages-were-a-dsl-and-the-whole-stack-was-ai-oriented-0b1f3763d6ad`,children:`Medium`}),`.`]})}),`
`,(0,t.jsx)(n.p,{children:`There are already many React component libraries. Some are beautifully designed, some have hundreds of components, some ship every accessibility primitive you could ask for. Adding another one needs a reason better than "the existing ones did not fit our taste."`}),`
`,(0,t.jsxs)(n.p,{children:[`HX is our answer to that question: `,(0,t.jsx)(n.strong,{children:`data is the state, and a page is a DSL.`}),` It exists for one reason — `,(0,t.jsx)(n.strong,{children:`most React component libraries leave the hard part to the application.`})]}),`
`,(0,t.jsxs)(n.p,{children:[`They give you a button, an input, a table and a dialog. Then the application has to decide where the data lives, how a form field reaches it, how a validation message reaches the field, how a disabled button knows the form is invalid, how a table and a form stay in sync, and how to keep the whole thing from turning into a pile of `,(0,t.jsx)(n.code,{children:`useState`}),`, `,(0,t.jsx)(n.code,{children:`onChange`}),` and `,(0,t.jsx)(n.code,{children:`useEffect`}),` hooks. That glue code is where most enterprise React applications spend their time — and where most of their bugs live.`]}),`
`,(0,t.jsx)(n.p,{children:`HX takes a position on that question instead of leaving it open. It is not just a set of widgets; it is a small stack of four connected ideas:`}),`
`,(0,t.jsxs)(n.ol,{children:[`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Reactive Model`}),` — a framework-agnostic data layer with path-addressed change events.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Auto Binding`}),` — components read and write the model through `,(0,t.jsx)(n.code,{children:`$model`}),` and `,(0,t.jsx)(n.code,{children:`$field`}),`.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Stateless React`}),` — business state lives in the model, not in components.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`DSLilize`}),` — a whole page can be described as a readable tree of data.`]}),`
`]}),`
`,(0,t.jsx)(n.p,{children:`The four ideas are the reason the library exists. Everything else follows from them — including the AI-oriented layer: because a page is a data tree with a shipped, tested vocabulary, a human or an agent can generate and validate it against the same contract. They also change how enterprise teams split the work: a designer or business analyst can describe a page in the same tree a programmer later deepens in place, without rewriting it.`}),`
`,(0,t.jsx)(n.h2,{id:`the-glue-code-problem`,children:`The glue code problem`}),`
`,(0,t.jsx)(n.p,{children:`Here is the typical React form — the pattern every React developer has written a hundred times:`}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(n.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,children:(0,t.jsxs)(n.code,{children:[(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`const`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` [`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`user`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`setUser`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`] `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` useState`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({name: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`''`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, email: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`''`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`});`})]}),`
`,(0,t.jsx)(n.span,{className:`line`}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`Input`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`  value`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`{user.name}`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`  onChange`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`{`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`event`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =>`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` setUser`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`...`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`user, name: event.target.value})}`})]}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`/>`})}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`Input`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`  value`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`{user.email}`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`  onChange`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`{`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`event`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =>`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` setUser`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`...`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`user, email: event.target.value})}`})]}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`/>`})})]})})}),`
`,(0,t.jsxs)(n.p,{children:[`It starts small. Then you add a form library to handle validation, a shared store to sync two panels, a derived state or `,(0,t.jsx)(n.code,{children:`useEffect`}),` to disable a button when a field is empty, a copy of the row data for the table, and a reset action that has to remember every field. Each copy of the state is another place where the value can drift.`]}),`
`,(0,t.jsx)(n.p,{children:`None of this is a criticism of React. React's controlled-component model is simple and predictable. But it means every component library built on top of it has to hand the application the same wiring problem back.`}),`
`,(0,t.jsx)(n.p,{children:`HX solves it in the data layer.`}),`
`,(0,t.jsx)(n.h2,{id:`01--reactive-model`,children:`01 — Reactive Model`}),`
`,(0,t.jsxs)(n.p,{children:[(0,t.jsx)(n.code,{children:`@hxbl/data`}),` is a proxy-based reactive model with `,(0,t.jsx)(n.strong,{children:`path-addressed change events`}),`. You create a plain object, wrap it with `,(0,t.jsx)(n.code,{children:`reactive()`}),`, and mutate it like ordinary JavaScript:`]}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(n.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,children:(0,t.jsxs)(n.code,{children:[(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {reactive, ERO} `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` '@hxbl/data'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,t.jsx)(n.span,{className:`line`}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`const`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` order`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` reactive`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  customer: {name: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'Ada Lovelace'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, email: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'ada@example.com'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`},`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  amount: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`1250.5`})]}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`});`})}),`
`,(0,t.jsx)(n.span,{className:`line`}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`ERO`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`on`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(order, `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'customer.name'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`event`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =>`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  console.`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`log`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"`${"}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`event`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`.`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`pathToRoot`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"}: ${"}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`event`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`.`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`oldValue`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"} -> ${"}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`event`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`.`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`newValue`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"}`"}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`);`})]}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`});`})}),`
`,(0,t.jsx)(n.span,{className:`line`}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`order.customer.name `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` 'Grace Hopper'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]})]})})}),`
`,(0,t.jsxs)(n.p,{children:[`The event carries the path (`,(0,t.jsx)(n.code,{children:`customer.name`}),` or `,(0,t.jsx)(n.code,{children:`items.[0].quantity`}),`), the old value and the new value. Wildcards work too: `,(0,t.jsx)(n.code,{children:`customer.*`}),` watches the whole subtree, `,(0,t.jsx)(n.code,{children:`*`}),` watches everything. Arrays are reactive as well, so `,(0,t.jsx)(n.code,{children:`push`}),`, `,(0,t.jsx)(n.code,{children:`splice`}),`, `,(0,t.jsx)(n.code,{children:`sort`}),` and friends emit changes.`]}),`
`,(0,t.jsx)(n.p,{children:`There is no React state involved at this level. The model is a mutable store that can be read synchronously from anywhere — an event handler, a validation function, a service, a test — without asking React for the current value.`}),`
`,(0,t.jsx)(n.h2,{id:`02--auto-binding`,children:`02 — Auto Binding`}),`
`,(0,t.jsx)(n.p,{children:`The components bind to that model directly:`}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(n.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,children:(0,t.jsxs)(n.code,{children:[(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`HxInput`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` $model`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`{order} `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`$field`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"customer.name"`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` />`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`HxLabel`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` $model`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`{order} `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`$field`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"customer.name"`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` />`})]})]})})}),`
`,(0,t.jsxs)(n.p,{children:[`There is no `,(0,t.jsx)(n.code,{children:`value`}),` / `,(0,t.jsx)(n.code,{children:`onChange`}),` pair to write. Typing in the input writes through the proxy, and every component subscribed to that path updates — whether it sits next to the input, in another tab, in a table cell, or in a toolbar that depends on it. No shared context, event bus or parent re-render is needed; cross-component sync falls out of the model's event system.`]}),`
`,(0,t.jsxs)(n.p,{children:[(0,t.jsx)(n.code,{children:`$model`}),` also `,(0,t.jsx)(n.strong,{children:`inherits down the tree`}),`. Set it once on a container and descendants only need `,(0,t.jsx)(n.code,{children:`$field`}),`:`]}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(n.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,children:(0,t.jsxs)(n.code,{children:[(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`HxPanel`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` $model`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`{order} `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`$field`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"customer"`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  <`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`HxInput`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` $field`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"name"`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` />`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  <`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`HxInput`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` $field`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"email"`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` />`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`</`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`HxPanel`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>`})]})]})})}),`
`,(0,t.jsxs)(n.p,{children:[`Reactive states are part of the same binding story. `,(0,t.jsx)(n.code,{children:`$visible`}),`, `,(0,t.jsx)(n.code,{children:`$disabled`}),` and `,(0,t.jsx)(n.code,{children:`$readonly`}),` accept a boolean, a function, or an `,(0,t.jsx)(n.code,{children:`{on, handle}`}),` monitor that re-evaluates when the watched path changes. A button can depend on `,(0,t.jsx)(n.code,{children:`customer.name`}),` being non-empty; a field can become read-only when `,(0,t.jsx)(n.code,{children:`order.locked`}),` flips. Validation is declared with `,(0,t.jsx)(n.code,{children:`$check`}),` and runs through the same reactive model.`]}),`
`,(0,t.jsx)(n.p,{children:`The result is one model, one binding style, and no wiring layer between them.`}),`
`,(0,t.jsx)(n.h2,{id:`03--stateless-react`,children:`03 — Stateless React`}),`
`,(0,t.jsxs)(n.p,{children:[`This is the idea people usually misunderstand, so it is worth being precise: `,(0,t.jsx)(n.strong,{children:`data is state`}),`.`]}),`
`,(0,t.jsxs)(n.p,{children:[`"Stateless React" does not mean a React app has no state at all. It means `,(0,t.jsx)(n.strong,{children:`business state does not live inside component state`}),`. The model owns it. Components are small renderers that subscribe to the paths they display and write to the paths they edit. A React `,(0,t.jsx)(n.code,{children:`useState`}),` is reserved for UI-only concerns such as an open popup or a hovered row.`]}),`
`,(0,t.jsx)(n.p,{children:`That has practical consequences:`}),`
`,(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsx)(n.li,{children:`A form does not hold a copy of the record being edited.`}),`
`,(0,t.jsx)(n.li,{children:`A table does not hold a copy of the rows it renders.`}),`
`,(0,t.jsx)(n.li,{children:`A toolbar does not need props drilled through four layers just to know whether the form is valid.`}),`
`,(0,t.jsx)(n.li,{children:`Reset is a mutation of the model, not a tour through every component's local state.`}),`
`]}),`
`,(0,t.jsx)(n.p,{children:`The library still uses React normally: it is ordinary React 18/19 components, rendered by React, with hooks and contexts where the implementation needs them. The difference is where the source of truth sits. React's render model is unchanged; components subscribe to paths explicitly and update only when the paths they care about change.`}),`
`,(0,t.jsx)(n.p,{children:`This also makes the model easy to test. You can mutate it, call a validator and assert on the result without mounting a component tree.`}),`
`,(0,t.jsx)(n.h2,{id:`04--dslilize`,children:`04 — DSLilize`}),`
`,(0,t.jsx)(n.p,{children:`If data is the state, the next question is natural: why should the page itself be hand-wired JSX?`}),`
`,(0,t.jsxs)(n.p,{children:[`HX ships a second package, `,(0,t.jsx)(n.code,{children:`@hxbl/page`}),`, which describes a page as a `,(0,t.jsx)(n.strong,{children:`readable tree of plain data`}),`. A page looks like the page:`]}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(n.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,children:(0,t.jsxs)(n.code,{children:[(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {page, flex, grid, input, select, table, button, label, renderPage} `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` '@hxbl/page'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,t.jsx)(n.span,{className:`line`}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`const`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` tree`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` page.flex.`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`vertical`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({gapY: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'md'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, $model: order}, [`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  grid.`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`c12`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({gapX: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'md'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}, [`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`    input`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({$field: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'customer.name'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, $label: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'Customer'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, gridColumnSpan: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`6`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}),`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`    select`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({$field: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'priority'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, $label: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'Priority'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, gridColumnSpan: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`6`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, options: priorityOptions}),`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`    table`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`      $field: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'items'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`      gridColumnSpan: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`12`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`      headers: [{title: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'SKU'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}, {title: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'Item'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}, {title: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'Qty'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}],`})]}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`      columns: [`})}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`        {content: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`label`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({$field: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'sku'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})},`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`        {content: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`label`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({$field: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'name'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})},`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`        {content: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`label`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({$field: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'quantity'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})}`})]}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`      ]`})}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    })`})}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  ]),`})}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`  button`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'Submit'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, {color: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'primary'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, $events: {onClick: submit}})`})]}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`]);`})}),`
`,(0,t.jsx)(n.span,{className:`line`}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`const`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` element`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` renderPage`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(tree);`})]})]})})}),`
`,(0,t.jsxs)(n.p,{children:[`The same names you already know from the component library — `,(0,t.jsx)(n.code,{children:`$model`}),`, `,(0,t.jsx)(n.code,{children:`$field`}),`, `,(0,t.jsx)(n.code,{children:`$visible`}),`, `,(0,t.jsx)(n.code,{children:`$disabled`}),`, `,(0,t.jsx)(n.code,{children:`$check`}),`, `,(0,t.jsx)(n.code,{children:`$change`}),` — work at the tree level. Constructors return plain objects and never render anything themselves. The runtime validates the tree and renders it through the same real `,(0,t.jsx)(n.code,{children:`@hxbl/components`}),` components.`]}),`
`,(0,t.jsx)(n.p,{children:`"DSLilize" is the verb we use for this: turning a page into a readable, serializable description. It is still TypeScript, still checked by the compiler, still React under the hood — but the composition layer is data.`}),`
`,(0,t.jsx)(n.p,{children:`Why does that matter?`}),`
`,(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`The page reads like the result.`}),` Layout, fields, tables and actions are visible in one indented tree instead of being scattered across component files.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`The whole page shares one model.`}),` Binding, validation, reactive states and actions inherit from the root.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`It is inspectable as data.`}),` Because the tree is plain objects, tooling can walk it, validate it, or generate it.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`It is designed to be read by tools.`}),` Because the tree is plain data, it can be inspected, validated, serialized or generated — including by an AI agent. The next section explains how that works.`]}),`
`]}),`
`,(0,t.jsxs)(n.p,{children:[`We would not argue every application must write pages as trees. `,(0,t.jsx)(n.code,{children:`@hxbl/components`}),` remains a normal React component library, and the DSL has an escape hatch (`,(0,t.jsx)(n.code,{children:`hxc`}),` / `,(0,t.jsx)(n.code,{children:`rc`}),`) for any React component or native tag. But for form-heavy, table-heavy enterprise pages, describing the page as data removes another layer of glue.`]}),`
`,(0,t.jsx)(n.h2,{id:`from-designer-or-ba-to-production-without-a-rewrite`,children:`From designer or BA to production, without a rewrite`}),`
`,(0,t.jsx)(n.p,{children:`One of the most expensive hand-offs in an enterprise software team happens between the people who understand the business page and the people who implement it.`}),`
`,(0,t.jsx)(n.p,{children:`A business analyst or designer knows what the order screen should contain: which fields belong together, which ones are read-only after submission, how the table sits under the form, which action opens a confirmation dialog, what validation message appears when the customer name is too short. They express that in a ticket, a Figma frame, a spreadsheet or a meeting. A developer then translates it into React: component tree, state, handlers, validation, overlays. Requirements change, the Figma frame changes, the ticket is updated — and the React implementation is translated again. Every translation step loses detail, and the people who care about the business rules cannot read the code where those rules live.`}),`
`,(0,t.jsx)(n.p,{children:`HX changes the medium of that hand-off.`}),`
`,(0,t.jsxs)(n.p,{children:[`Because a page is a plain tree of documented nodes, a designer or BA can describe it directly — by hand, by editing a design JSON artifact, or with an AI assistant reading the shipped vocabulary. They work with the same concepts the implementation uses: `,(0,t.jsx)(n.code,{children:`flex.vertical`}),`, `,(0,t.jsx)(n.code,{children:`grid.c12`}),`, `,(0,t.jsx)(n.code,{children:`input`}),` with `,(0,t.jsx)(n.code,{children:`$label`}),`, `,(0,t.jsx)(n.code,{children:`table`}),` with column definitions, a `,(0,t.jsx)(n.code,{children:`button`}),` whose `,(0,t.jsx)(n.code,{children:`$events`}),` opens a dialog. The result is not a mockup that must be rewritten later. It is a readable page description that already expresses structure, labels, layout and interaction intent.`]}),`
`,(0,t.jsx)(n.p,{children:`Then the programmer takes the same tree and deepens it in place:`}),`
`,(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsxs)(n.li,{children:[`bind a root `,(0,t.jsx)(n.code,{children:`$model`}),` and add `,(0,t.jsx)(n.code,{children:`$field`}),` paths;`]}),`
`,(0,t.jsxs)(n.li,{children:[`add `,(0,t.jsx)(n.code,{children:`$check`}),` validation, `,(0,t.jsx)(n.code,{children:`$visible`}),` / `,(0,t.jsx)(n.code,{children:`$disabled`}),` / `,(0,t.jsx)(n.code,{children:`$readonly`}),` rules and `,(0,t.jsx)(n.code,{children:`$change`}),` monitors;`]}),`
`,(0,t.jsxs)(n.li,{children:[`attach real event handlers through `,(0,t.jsx)(n.code,{children:`$events`}),` and the `,(0,t.jsx)(n.code,{children:`context`}),` API (`,(0,t.jsx)(n.code,{children:`overlay`}),`, `,(0,t.jsx)(n.code,{children:`checks`}),`, `,(0,t.jsx)(n.code,{children:`language`}),`, `,(0,t.jsx)(n.code,{children:`theme`}),`);`]}),`
`,(0,t.jsx)(n.li,{children:`replace placeholder options with dynamic sources, connect pagination, wire overlays and toasts;`}),`
`,(0,t.jsxs)(n.li,{children:[`add `,(0,t.jsx)(n.code,{children:`hxc`}),` / `,(0,t.jsx)(n.code,{children:`rc`}),` escape hatches where a custom React component is needed.`]}),`
`]}),`
`,(0,t.jsxs)(n.p,{children:[`Nothing is thrown away between the two stages. The diff between "the BA's description" and "the production page" is the business logic itself — bindings, validation, handlers, data — not a rewrite from a visual artifact into a different programming model. A designer can still read the tree after the programmer is done. A BA can review whether the rule they asked for is actually where they meant it to be. When requirements change, the change happens in one readable place, and `,(0,t.jsx)(n.code,{children:`validatePage(tree)`}),` reports structural mistakes with exact node paths before anyone opens a browser.`]}),`
`,(0,t.jsx)(n.p,{children:`This division of labour is not about replacing designers or developers. Designers still own visual design, interaction nuance and design systems; developers still own architecture, data flow, performance and production quality. What disappears is the lossy translation layer between "what the page means" and "what the page is". The page tree is both. That is the part many enterprise teams have been missing: a shared, executable description of the screen that survives the hand-off from business language to production code.`}),`
`,(0,t.jsx)(n.h2,{id:`ai-oriented-by-design`,children:`AI-oriented by design`}),`
`,(0,t.jsxs)(n.p,{children:[`A lot of libraries are now adding "AI support" as a thin wrapper: a prompt, a docs page, maybe an MCP server. HX treats AI agents as a first-class consumer of the same architecture, because the four ideas above already produce something agents are unusually good at working with: `,(0,t.jsx)(n.strong,{children:`a finite vocabulary and a data tree that can be validated before it renders.`})]}),`
`,(0,t.jsxs)(n.p,{children:[`The AI-facing layer ships inside `,(0,t.jsx)(n.code,{children:`@hxbl/page`}),` as a single JSON asset, exported at `,(0,t.jsx)(n.code,{children:`@hxbl/page/ai/vocabulary.json`}),`. It is not documentation prose generated after the fact; it is the contract the tests check against. It contains:`]}),`
`,(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:(0,t.jsx)(n.code,{children:`nodes`})}),` — every page node and its exact factories, fields, types, defaults, validation rules and content rules.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:(0,t.jsx)(n.code,{children:`guide`})}),` — how to read the tree: node shape, DOM groups, `,(0,t.jsx)(n.code,{children:`$model`}),` propagation, overlay templates and references.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:(0,t.jsx)(n.code,{children:`patterns`})}),` — task-shaped recipes ("when you need X, combine nodes like this"), including the end-to-end workflow from a user request to a verified page: calibrate the audience, ask clarifying questions with defaults, write a structured design JSON first, derive the ERO model and page tree, cover loading/empty/error states and accessibility, then visually verify the rendered result in a browser.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:(0,t.jsx)(n.code,{children:`reference`})}),` — exact lookup material: tokens, spacing metrics, grid rules, field semantics, data-model rules, i18n, theming, runtime behavior and native host APIs.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:(0,t.jsx)(n.code,{children:`page_examples`})}),` — complete examples pairing a structured design JSON with the validated page DSL for list, detail/edit, create-form and dashboard pages.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:(0,t.jsx)(n.code,{children:`skill_materialization`})}),` — guidance for turning patterns and reference entries into host-project skills.`]}),`
`]}),`
`,(0,t.jsxs)(n.p,{children:[`Alongside it, the package ships an `,(0,t.jsx)(n.code,{children:`AGENTS.md`}),` checklist that tells an agent to read the vocabulary first, lists the pitfalls that are easiest to get wrong (`,(0,t.jsx)(n.code,{children:`gridColumnSpan`}),` only on direct grid children, monitor objects for model-driven `,(0,t.jsx)(n.code,{children:`$visible`}),`/`,(0,t.jsx)(n.code,{children:`$disabled`}),`, date/time `,(0,t.jsx)(n.code,{children:`valueFormat`}),` rules, `,(0,t.jsx)(n.code,{children:`hxc`}),` vs `,(0,t.jsx)(n.code,{children:`rc`}),`, and so on), and documents how to verify a page.`]}),`
`,(0,t.jsx)(n.p,{children:`Why does this work better than giving an agent a large component library and hoping?`}),`
`,(0,t.jsxs)(n.ol,{children:[`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`The grammar is closed and explicit.`}),` An agent does not have to guess whether a prop is `,(0,t.jsx)(n.code,{children:`paddingY`}),` or `,(0,t.jsx)(n.code,{children:`paddingT`}),`, whether a value is a token or a pixel number, or which `,(0,t.jsx)(n.code,{children:`data-hx-*`}),` attributes are library-managed. The vocabulary lists the accepted fields and valid values for every node.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Pages are serializable.`}),` Because a page is a tree of plain objects, an agent can produce a structured design JSON, then turn it into a page tree, validate it, and explain its choices. The shape on screen stays the shape in the data.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Errors are structured, not exceptions.`}),` `,(0,t.jsx)(n.code,{children:`validatePage(tree)`}),` returns a collector whose `,(0,t.jsx)(n.code,{children:`.result()`}),` yields `,(0,t.jsx)(n.code,{children:`{valid, errors}`}),`; `,(0,t.jsx)(n.code,{children:`renderPage`}),` / `,(0,t.jsx)(n.code,{children:`renderRoot`}),` render a numbered `,(0,t.jsx)(n.code,{children:`Path=..., Message=...`}),` list when a tree is invalid instead of leaving the agent with a blank screen or a stack trace. Validation is on by default outside production and can be toggled explicitly.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`The runtime points agents back to the source of truth.`}),` Each validation or render logs a development-only guidance message pointing to the vocabulary and the agent guide (configurable via `,(0,t.jsx)(n.code,{children:`configHxPageAiGuidance`}),`), so an agent can discover the contract from a failing page instead of searching the internet.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`The vocabulary is tested, not aspirational.`}),` `,(0,t.jsx)(n.code,{children:`test/ai-spec.test.ts`}),` asserts that the field tables, shared fields and DOM groups stay in sync with the runtime nodes, and that every pattern is well-formed. The acceptance standard is explicit: an agent must be able to use every node correctly, discover native capabilities, lay out pages without trial and error, and follow the delivery workflow from `,(0,t.jsx)(n.code,{children:`vocabulary.json`}),` alone.`]}),`
`]}),`
`,(0,t.jsxs)(n.p,{children:[`Binding works in the same direction. `,(0,t.jsx)(n.code,{children:`$model`}),` and `,(0,t.jsx)(n.code,{children:`$field`}),` are strings carrying paths into a plain object (`,(0,t.jsx)(n.code,{children:`order.customer`}),`, `,(0,t.jsx)(n.code,{children:`items.[0].quantity`}),`), so an agent can read and write the same model with ordinary JSON operations, and every component bound to a path updates itself. The shared vocabulary across `,(0,t.jsx)(n.code,{children:`@hxbl/components`}),`, `,(0,t.jsx)(n.code,{children:`@hxbl/data`}),` and `,(0,t.jsx)(n.code,{children:`@hxbl/page`}),` means an agent learns the rules once and applies them to inputs, tables, pickers, layout containers and overlays alike.`]}),`
`,(0,t.jsx)(n.p,{children:`This does not mean HX pages are "AI-generated" or that an agent replaces the developer. It means the library exposes a machine-readable contract, deterministic validation and a small set of composable primitives instead of hiding behaviour behind implicit component conventions. That is useful for humans reading an unfamiliar codebase too — the same vocabulary that lets an agent build a page correctly is what makes the page tree readable to a new teammate.`}),`
`,(0,t.jsx)(n.h2,{id:`styling-without-a-fight`,children:`Styling without a fight`}),`
`,(0,t.jsx)(n.p,{children:`React state is not the only place component libraries create friction. Styling is the other one.`}),`
`,(0,t.jsxs)(n.p,{children:[`HX does not use CSS-in-JS. Components render plain DOM and expose their styling surface through `,(0,t.jsx)(n.code,{children:`data-hx-*`}),` attributes:`]}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(n.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,children:(0,t.jsxs)(n.code,{children:[(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#22863A`,"--shiki-dark":`#85E89D`},children:`button`})]}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`  data-hx-button`})}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`  data-hx-color`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"danger"`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`  data-hx-button-variant`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"solid"`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`  data-hx-disabled`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`""`})]}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>`})}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  Delete`})}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`</`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#22863A`,"--shiki-dark":`#85E89D`},children:`button`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>`})]})]})})}),`
`,(0,t.jsx)(n.p,{children:`State such as hover, focus, active, disabled and checked is an attribute too, so CSS reacts to state natively — the same rule covers mouse focus and keyboard focus.`}),`
`,(0,t.jsx)(n.p,{children:`Two more decisions make overrides boring:`}),`
`,(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Slot custom properties.`}),` Every visual value is a `,(0,t.jsx)(n.code,{children:`--hx-*`}),` custom property. Restyling usually means redefining a token or a slot (`,(0,t.jsx)(n.code,{children:`--hx-button-font-family`}),`, `,(0,t.jsx)(n.code,{children:`--hx-bg-color-this-default`}),`) instead of fighting a specificity chain.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`One cascade layer.`}),` Every HX stylesheet lives in `,(0,t.jsx)(n.code,{children:`@layer hx`}),`. Unlayered application CSS always wins regardless of specificity — no `,(0,t.jsx)(n.code,{children:`!important`}),`, no `,(0,t.jsx)(n.code,{children:`:where()`}),` tricks, no code-generation time arms race.`]}),`
`]}),`
`,(0,t.jsxs)(n.p,{children:[`The library also resets only what it owns: `,(0,t.jsx)(n.code,{children:`box-sizing`}),` and `,(0,t.jsx)(n.code,{children:`position: relative`}),` are scoped to `,(0,t.jsx)(n.code,{children:`[data-hx-root]`}),` / `,(0,t.jsx)(n.code,{children:`[data-hx-portal-root]`}),`, and the `,(0,t.jsx)(n.code,{children:`html`}),` / `,(0,t.jsx)(n.code,{children:`body`}),` reset is opt-in. Dropping HX into an existing app cannot silently change the host page's box model.`]}),`
`,(0,t.jsxs)(n.p,{children:[`These choices are part of the API. If you prefer `,(0,t.jsx)(n.code,{children:`sx`}),` props and runtime style objects, HX will feel opinionated and low-level. If you prefer predictable CSS you can read in devtools, it will feel like a relief.`]}),`
`,(0,t.jsx)(n.h2,{id:`what-is-in-the-box`,children:`What is in the box`}),`
`,(0,t.jsx)(n.p,{children:`The stack currently ships three packages:`}),`
`,(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:(0,t.jsx)(n.code,{children:`@hxbl/data`})}),` — the reactive model with path-addressed change events and no runtime dependencies.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:(0,t.jsx)(n.code,{children:`@hxbl/components`})}),` — React components: inputs and formatted inputs, checkboxes and radios, selects, a multi-calendar date-time picker, buttons and action bars, layout primitives, panels, tabs, tables and pagination, overlays (dialog, drawer, alert, toast, popup), upload, tooltips, hooks and utilities. Around 35 components, all using the same prop vocabulary, `,(0,t.jsx)(n.code,{children:`data-hx-*`}),` attributes and cascade layer.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:(0,t.jsx)(n.code,{children:`@hxbl/page`})}),` — the page DSL, runtime validation, overlays and layout constructors, plus the AI vocabulary.`]}),`
`]}),`
`,(0,t.jsx)(n.p,{children:`A few features deserve a special mention:`}),`
`,(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Multi-calendar date-time picker.`}),` Beyond the Gregorian calendar, the picker supports calendar providers such as Japanese era, Buddhist, Chinese, Hebrew, Ethiopic, Islamic and Persian calendars, with per-calendar headers, month names and era handling. Each provider is enabled explicitly, and keyboard and pointer navigation share one highlight state so the mouse never has an interaction path the keyboard lacks.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Tables that bind to the model.`}),` Row arrays, column definitions and cells bind through the same `,(0,t.jsx)(n.code,{children:`$field`}),` mechanism as inputs. Editing a field in a form and displaying it in another panel or table needs no synchronization code.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Typed design tokens.`}),` Props use token unions (`,(0,t.jsx)(n.code,{children:`paddingX="md"`}),`, `,(0,t.jsx)(n.code,{children:`color="primary"`}),`, `,(0,t.jsx)(n.code,{children:`borderRadius="md"`}),`) that map 1:1 to CSS custom properties. Ad-hoc pixel values go through `,(0,t.jsx)(n.code,{children:`style`}),`, not through the token API.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Provider-scoped event channels.`}),` Popups, selects, pickers, upload and actions communicate internally through scoped event emitters instead of lifting state to a root provider.`]}),`
`]}),`
`,(0,t.jsx)(n.h2,{id:`the-trade-offs`,children:`The trade-offs`}),`
`,(0,t.jsx)(n.p,{children:`HX is not a drop-in replacement for a controlled component library, and it is not trying to be. Adopting it means adopting its opinions:`}),`
`,(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`The model is opinionated.`}),` HX ships its own data layer and binding style. If your application already has a state container you love, HX does not plug into it as a form library would.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`The model lives outside React's render cycle.`}),` Mutating the model does not re-render the tree by itself; components subscribe to paths explicitly. This is what makes updates targeted and logic testable, but it is a different mental model from `,(0,t.jsx)(n.code,{children:`useState`}),`.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`CSS is part of the API.`}),` Restyling means writing CSS against documented attributes and custom properties. There is no JavaScript styling prop to fall back on.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`The ecosystem is young.`}),` HX is at version 0.1.x. The component surface is substantial, but the community and third-party integrations are still forming.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`It is a full stack, not a widget pack.`}),` The four ideas are more useful together than separately. If you only need a button, a larger ecosystem may be the better choice.`]}),`
`]}),`
`,(0,t.jsxs)(n.p,{children:[`The license is also worth reading before adopting: non-commercial use is licensed under MIT terms, while commercial use requires free registration and certification per project. Commercial registration is free; see the repository `,(0,t.jsx)(n.code,{children:`LICENSE`}),` for the exact terms.`]}),`
`,(0,t.jsx)(n.h2,{id:`who-is-it-for`,children:`Who is it for?`}),`
`,(0,t.jsx)(n.p,{children:`HX is built for teams writing data-heavy internal applications in React: order management, back-office forms, configurable tables, multi-step workflows, and pages that combine a model, validation, actions and overlays. It is also an experiment in what a component library looks like when the data layer, the binding contract and the page description are designed together instead of bolted on in three separate libraries.`}),`
`,(0,t.jsx)(n.p,{children:`It is also for teams where designers, business analysts and developers have to work on the same enterprise page: the page tree is readable by all three, and the developer can deepen what the BA or designer described instead of starting over from a screenshot.`}),`
`,(0,t.jsxs)(n.p,{children:[`If you have ever copied a record into React state just so a form could edit it, written a `,(0,t.jsx)(n.code,{children:`useEffect`}),` to disable a button based on a field, or fought `,(0,t.jsx)(n.code,{children:`!important`}),` to restyle a third-party component, HX is worth a look.`]}),`
`,(0,t.jsx)(n.h2,{id:`links`,children:`Links`}),`
`,(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Landing page:`}),` `,(0,t.jsx)(n.a,{href:`https://hxbl.vercel.app/`,children:`https://hxbl.vercel.app/`})]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Documentation:`}),` `,(0,t.jsx)(n.a,{href:`https://botlikes456.github.io/hx/`,children:`https://botlikes456.github.io/hx/`})]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Storybook (components):`}),` `,(0,t.jsx)(n.a,{href:`https://hxbl-storybook.vercel.app/components/`,children:`https://hxbl-storybook.vercel.app/components/`})]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Storybook (page DSL):`}),` `,(0,t.jsx)(n.a,{href:`https://hxbl-storybook.vercel.app/page/`,children:`https://hxbl-storybook.vercel.app/page/`})]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`GitHub:`}),` `,(0,t.jsx)(n.a,{href:`https://github.com/botlikes456/hx`,children:`https://github.com/botlikes456/hx`})]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`npm:`}),` `,(0,t.jsx)(n.a,{href:`https://www.npmjs.com/package/@hxbl/data`,children:(0,t.jsx)(n.code,{children:`@hxbl/data`})}),` · `,(0,t.jsx)(n.a,{href:`https://www.npmjs.com/package/@hxbl/components`,children:(0,t.jsx)(n.code,{children:`@hxbl/components`})}),` · `,(0,t.jsx)(n.a,{href:`https://www.npmjs.com/package/@hxbl/page`,children:(0,t.jsx)(n.code,{children:`@hxbl/page`})})]}),`
`]}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(n.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,children:(0,t.jsx)(n.code,{children:(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`npm`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` install`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` @hxbl/components`})]})})})})]})}function a(e={}){let{wrapper:n}=e.components||{};return n?(0,t.jsx)(n,{...e,children:(0,t.jsx)(i,{...e})}):i(e)}export{a as default,n as frontmatter,r as source};