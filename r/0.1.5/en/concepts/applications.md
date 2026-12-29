# Recommended Applications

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
