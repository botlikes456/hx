# Blocks AI vocabulary

This directory is the AI-facing layer of `@hxbl/blocks`. It lives outside
`src` because it is not package runtime: the build writes it to static JSON
assets under `dist/ai/`, published as:

```
@hxbl/blocks/ai/vocabulary.json
@hxbl/blocks/ai/patterns.json
@hxbl/blocks/ai/reference.json
@hxbl/blocks/ai/page-examples.json
@hxbl/blocks/ai/api.json
```

## What lives here

| File | Purpose |
|------|---------|
| `types.ts` | The contract of the AI layer: vocabulary, pattern, reference, page-example and API asset shapes. |
| `spec.ts` | Source node specs for `$hx-app-header` and `$hx-page-header`: fields, types, defaults, authoring factories, notes and examples. |
| `build.ts` | Assembles the complete AI assets (vocabulary, patterns, reference, page examples and API catalog) from `spec.ts`. |
| `write.ts` | Writes the split JSON assets to `dist/ai/` during the build (`writeVocabulary`). |
| `README.md` | This file; not copied into `dist`. |

## Regenerating assets

AI vocabulary source; edit `spec.ts` (or `build.ts` for patterns, reference,
examples and API entries), then run:

```bash
vp run build:blocks
```

This regenerates `dist/ai/*.json`. Run
`vp run --filter @hxbl/blocks test` to check the assets against the runtime
exports and documented defaults.
