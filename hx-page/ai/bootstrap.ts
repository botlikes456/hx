import {AI_RULES} from './rules';

const renderRules = (severity: 'must' | 'should'): string => {
	return AI_RULES
		.filter((rule) => rule.severity === severity)
		.map((rule) => {
			const lines = [`- **${rule.id}** (${rule.category}): ${rule.rule}`];
			if (rule.wrong != null) {
				lines.push(`  - wrong: \`${rule.wrong.replace(/\n/g, ' ')}\``);
			}
			if (rule.right != null) {
				lines.push(`  - right: \`${rule.right.replace(/\n/g, ' ')}\``);
			}
			return lines.join('\n');
		})
		.join('\n');
};

/** Render the compact, model-first bootstrap instructions (bootstrap.md). */
export const buildBootstrap = (version: string): string => {
	return [
		`# HX Page AI bootstrap (v${version})`,
		'',
		'Authoritative compact guide for AI agents generating, reviewing or fixing `@hxbl/page` code.',
		'Follow the MUST rules before producing output; run the validation loop before delivering.',
		'',
		'## Read order (load only what the task needs)',
		'',
		'1. This file (rules, output modes, workflow).',
		'2. `nodes/index.json` — pick node types, then read only the resolved node files `nodes/<name>.json` you use (each already contains fields, types, defaults and authoring; no shared_fields join needed).',
		'3. `patterns/index.json` — find recipes by name/tags/when, then read only `patterns/<name>.json` (or `patterns.json`).',
		'4. `reference.json` for exact metrics/rules; `page-examples.json` for four complete design JSON -> DSL examples.',
		'5. `api/index.json` — before calling any runtime export, look it up here and read its group in `api/<package>.json` (or `api.json`).',
		'6. `schema.json` — JSON Schema for plain JSON page trees (for JSON output mode).',
		'',
		'Do not guess node names, fields, enum values or exports. Do not rely on memory or external docs.',
		'',
		'## Output modes (pick one)',
		'',
		'### TypeScript factory DSL (default when handlers are needed)',
		'',
		'```ts',
		"import '@hxbl/components/hx-components.css';",
		"import {ERO} from '@hxbl/data';",
		"import {page, flex, input, button, validatePage} from '@hxbl/page';",
		'',
		"const form = ERO.reactive({name: ''});",
		'const tree = page.flex.vertical({gapY: "md", $model: form}, [',
		'  input({$field: "name", $label: "Name"}),',
		'  button("Save", {$events: {onClick: (_e, model) => save(ERO.revoke(model))}})',
		']);',
		'const {valid, errors} = validatePage(tree).result();',
		'```',
		'',
		'### Plain JSON node tree (no functions/events/monitors/React elements)',
		'',
		'```json',
		'{',
		'  "$nodeType": "$hx-flex",',
		'  "direction": "dir-y",',
		'  "gapY": "md",',
		'  "$children": [',
		'    {"$nodeType": "$hx-button", "text": "Save"},',
		'    {"$nodeType": "$hx-basic", "tag": "span", "$children": ["Ready"]}',
		'  ]',
		'}',
		'```',
		'',
		'JSON trees cannot carry functions (`$events`, `$visible` monitor handles, `$check.handle`, `renderPrepare`, options loaders, React elements). If the page needs them, output the TS factory DSL instead. Validate a JSON tree file with `hx-page-ai validate page.json`.',
		'',
		'## MUST rules',
		'',
		renderRules('must'),
		'',
		'## SHOULD rules',
		'',
		renderRules('should'),
		'',
		'## Workflow for real pages',
		'',
		'1. Calibrate the audience (role/technical background); use plain language and examples for non-technical users.',
		'2. Clarify with 3-5 concrete questions and defaults; do not stall if the user says use defaults.',
		'3. Write the structured design JSON first (page, layout, panels, model, fields, table, actions, states, assumptions), then derive the model and page tree.',
		'4. Build with `page.flex`/`page.grid`, panel layout, sticky actions, tables, forms, overlays, i18n/theme patterns as needed.',
		'5. Cover loading/empty/error/no-permission states, narrow layouts, accessibility and destructive confirmations.',
		'6. Validate: `validatePage(tree).result()` or `hx-page-ai validate <file.json>`; fix every `Path=..., Message=...` error root-down. Strict unknown-field validation is enabled outside production (`configHxPageValidation({enabled, strict})`).',
		'7. Render in Storybook/browser, inspect the real UI and exercise interactions before declaring it finished.',
		'8. State assumptions, verification done and anything unverified.',
		'',
		'## Rules for reading the assets',
		'',
		'- Node fields in `vocabulary.json` are deduplicated: partial entries merge over `shared_fields[entry.ref ?? entry.name]`. Prefer `nodes/<name>.json` (resolved).',
		'- `nodes[].fields` order is authoring order; `authoring.call` is the constructor signature; omit fields equal to their default when possible (check host `configHx*`/`HxSettings` overrides).',
		'- `patterns[].kind` and `exampleFormat` say how to consume each example: `page-dsl`/`dsl` = standalone page expression, `runtime`/`typescript` = snippet, `workflow`/`typescript|questions` = process guidance.',
		'- Rules carry stable ids in `vocabulary.json` under `rules`; the CLI can also print them: `hx-page-ai rules`.',
		'- Materialize skills into the host project with `hx-page-ai init` (writes `HX_PAGE_AI.md`, `hx-page-ai.schema.json` and an `AGENTS.md` section) and `hx-page-ai skills` (writes per-pattern skill files under `.hx-page-ai/skills/`).',
		'',
		'## CLI quick reference',
		'',
		'```bash',
		'hx-page-ai node $hx-table          # print the resolved node asset',
		'hx-page-ai pattern table-nested-and-group-rows',
		'hx-page-ai pattern --tag overlay  # search patterns',
		'hx-page-ai api HxSettings         # export lookup',
		'hx-page-ai rules                  # all rule ids',
		'hx-page-ai schema                 # JSON Schema for JSON page trees',
		'hx-page-ai validate page.json     # strict validation of a JSON page tree',
		'hx-page-ai init                   # install compact instructions into the current project',
		'hx-page-ai skills                 # materialize per-pattern skills',
		'```',
		''
	].join('\n');
};
