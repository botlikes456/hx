# AI-vocabulaire

**AI-agenten: lees `@hxbl/page/ai/vocabulary.json` (geïnstalleerd op
`node_modules/@hxbl/page/dist/ai/{vocabulary,patterns,reference,page-examples,api}.json`) voordat je paginacode schrijft, reviewt of repareert, en volg de workflowchecklist van het pakket `AGENTS.md`.** Wanneer AI-richtlijnen zijn ingeschakeld, logt de runtime bij elke validatie of render een richtingbericht dat terugwijst naar het vocabulaire.

Het paginavocabulaire wordt geleverd als een gewone JSON-asset:

```
@hxbl/page/ai/vocabulary.json
@hxbl/page/ai/patterns.json
@hxbl/page/ai/reference.json
@hxbl/page/ai/page-examples.json
@hxbl/page/ai/api.json
```

Het is beschikbaar zonder de bibliotheek te draaien en zonder te vertrouwen op runtime-exports. De JSON is het enige AI-artefact: niets over het vocabulaire wordt tijdens runtime geëxporteerd.

## Manifestvorm

| Veld | Inhoud |
| --- | --- |
| `version` | Pakketversie die het manifest heeft geproduceerd. |
| `description` | Samenvatting van de DSL in één alinea. |
| `guide` | Hoe het bestand te lezen: boomregels, nodespelling, DOM-groepen en tooltip, elementafhandeling, type-lookup, toepasbaarheid van gedeelde props, standaardweglating, overlaysjablonen en de array `patterns`. |
| `example` | Een complete, geldige pagina-expressie. |
| `nodes` | Eén entry per nodetype, in registratievolgorde. |
| `wrap_nodes` | Wrappers op paginaniveau (`page.flex`, `page.grid`) en hun fabrieken. |
| `types` | Gedeelde typenamen (`HxGap`, `HxColor`, `HxGridColumns`, ...) met hun toegestane waarden. |
| `bases` | Per gerenderd elementtype: doorgegeven `attrs`-namen en `events`-handlernamen. |
| `files` | Pointers, counts and `how_to_use` instructions for `patterns.json`, `reference.json`, `page-examples.json` and `api.json`. |
| `catalog` | Rijen van de nodecatalogus (`area`, `node`, `role`). |
| `composition` | Alleen-samendstellings-exports en hun rollen. |
| `shared_fields` | Shared field definitions stored once and referenced by field name from `nodes[].fields`. |
| `page-examples.json` | Vier complete `design`-JSON -> `dsl`-paginavoorbeelden (lijst, detail/bewerken, aanmaakformulier, dashboard). |
| `skill_materialization` | Richtlijnen om patronen/referentie om te zetten in skills voor het hostproject. |

Elke entry in `nodes` heeft:

- `type` — de `$nodeType`-discriminator (`$hx-flex`, `$hx-button`, `hxc`, `rc`, ...).
- `description` — de rol van de node in één zin.
- `element` — sleutel in `bases` die de attributen en events van het gerenderde element noemt; nodes die willekeurige componenten renderen (zoals `rc`) laten het weg en documenteren hun eigen velden.
- `fields` — de veldlijst van de node. Elk veld draagt precies één van `required: true` of `optional: true`, plus `type`, optionele `values` (letterlijk toegestane waarden), `default`, `defaultConfig` en `description`.
- `authoring` — hoe de node in code wordt geschreven:
  - `factories` — constructor-/fabrieksnamen (`flex`, `flex.horizontal`, `callout.info`, ...).
  - `call` — calling-conventie en vereiste argumenten.
  - `notes` — variantregels en componentnuances.
  - `wraps` — naam van de `wrap_nodes`-entry die op deze node van toepassing is, indien aanwezig.
  - `examples` — dezelfde node van een minimale aanroep tot een volledig gevulde, in volgorde.

Velden zonder opgegeven `type` gebruiken de string die door `type` wordt beschreven; wanneer `type` overeenkomt met een sleutel onder `types`, somt die entry de toegestane waarden op. Een `default` is de waarde die wordt gebruikt wanneer het veld wordt weggelaten, en `defaultConfig` noemt de `configHx*` / `HxSettings`-entry die die standaard kan overschrijven. Laat velden weg waarvan de effectieve waarde gelijk is aan de standaard.

## Leesregels

Belangrijkste regels in het veld `guide`:

- Een pagina is één rootnode: `$hx-flex` of `$hx-grid`. Nodes zijn objecten met `$nodeType` en de velden die onder `nodes` staan; children nesten via `$children`, altijd als laatste geschreven. Containers zijn `flex`, `grid`, `box`, `panel`, `basic`, `overlay`, `dialog` en `drawer`; `tabs` en `table` dragen geneste paginainhoud in hun velden.
- Constructors nemen eerst parent-opties en als laatste children; elk deel mag worden weggelaten waar geldig. Content-first-fabrieken behouden hun veldvolgorde (`button(text, options?)`, `basic(tag, options?, children?)`, `input.number(pattern, options)`). Gewone JSON-nodes gebruiken `$nodeType` en `$children`, nooit `type`/`children`.
- Inhoudswaarden in `$children` en contentslots accepteren niet-lege strings, getallen, React-elementen, paginanodes of arrays; lege strings, `null`, booleans en gewone objecten worden afgewezen. React-elementen worden ongewijzigd doorgegeven en niet vertaald of geserialiseerd. Celinhoudnodes van tabellen ontvangen de rij als `$model`, terwijl kop-/sorteer-/filtertitel-nodes van de tabel het tabelmodel niet erven.
- Styling en layoutextensie: alleen tokenprops (padding/marge 4/8/12/16/20px, gapX 8/16/24/32/40px, gapY 4/8/12/16/20px, rasterkolommen 12/15/16); `paddingY` wordt overschaduwd op flex/grid/box (gebruik `paddingT`+`paddingB`); exacte waarden gebruiken `$style`-slots (`--hx-padding-*-this`, `--hx-cell-gap-*-this`, `--hx-margin-*-this`) of niet-gelaagde CSS; numerieke marges -10..10px via `$attrs` `data-hx-margin-t/r/b/l`; rasterplaatsing is 1-gebaseerd 1..16 op directe HxGrid-children met expliciete `gridColumnSpan`.
- Hostintegratie: de `api.json`-referentie dekt de HxRoot-/providerstack, HxSettings/configHx*, geëxporteerde hooks, hulpmiddelen, kalenderproviderplugins en tabelselectiecomponenten; vertrouw niet op externe docs of broncode.
- End-to-end levering: volg `spec-or-chat-to-page-delivery-workflow` (publiek kalibreren -> verduidelijken met standaardwaarden -> design-JSON -> implementeren -> valideren -> visueel verifiëren -> leveren met aannames).
- Componentprops staan op het hoogste niveau. `$attrs`, `$style`, `$events` en `$tooltip` blijven apart. `$attrs` accepteert een object (inclusief reactieve `data-*`-functies en de array `emptyValued`) of een stringarray van namen voor lege-string-vlaggen; de beschikbare attribuut- en eventnamen komen uit `bases[element]`. Componenten genereren hun eigen `data-hx-*`-attributen; die worden intern beheerd en mogen niet via `$attrs` worden geschreven.
- `$`-gepreficeerde velden binden aan het reactieve model: `$model` is het object, `$field` het pad; `$visible`, `$disabled` en `$readonly` accepteren boolean-, functie- of monitorvormen; `$change` accepteert regels die `'repaint'` teruggeven; `$check` is een validatieregel met `on`, `handle` en optionele `scopes`; `$label`/`$labelTooltip`/`$labelBox` renderen via `HxWithLabel`.
- `$model` wordt doorgegeven door `flex`, `grid`, `box`, `panel`, `tabs` en `basic`-containers (eerst het eigen `$field` van de container oplossend); afstammelingnodes kunnen `$model` weglaten. Een expliciete child-`$model` overschrijft overerving. Overlayinhoud ontvangt het model dat aan `context.overlay.show(id, model)` is meegegeven.
- Gedeelde props worden selectief per node toegepast. Controleer de eigen `fields` van de node; ga niet ervan uit dat een gedeelde prop op elke node bestaat.
- Overlaynodes zijn sjablonen die zijn geregistreerd met een unieke `id`. Benoemde handle-shorthands gebruiken de methodenaam als id (`dialog.edit(...)`, `alert.question.deleteConfirm(...)`, `toast.info.infoToast(...)`); directe preset-aanroepen vereisen een expliciete `id`. Trigger met `context.overlay.show(id, model)`; verberg met `context.overlay.hide(instanceHandle, callback?)` of `findClosestHxOverlayInstance(context)?.hide(...)` binnen overlayinhoud.
- Eventhandlers en `$`-propfuncties zijn code, geen JSON. Handlers ontvangen `(event, model, context)`.
- Scenariospecifieke stijlen zijn opt-in `data-hx-*`-haken die via `$attrs` worden doorgegeven (bijvoorbeeld `data-hx-label-input-embed` met `data-hx-label-input-prefix`/`-suffix` en `data-hx-label-svg-icon`); zie het patroon `scenario-specific-style-hooks`.
- Runtime: importeer `@hxbl/components/hx-components.css` één keer in de app-entry. `validatePage(tree)` geeft een collector terug; roep `.result()` aan om `{valid, errors}` te krijgen. `renderRoot` wikkelt in `HxRoot`, `renderPage` rendert zonder, en ongeldige bomen geven een `<pre>`-foutelement terug. Validatie en het AI-richtingconsolebericht van `[hx-page]` staan aan in dev en uit in prod en zijn overschrijfbaar met `configHxPageValidation({enabled})` / `configHxPageAiGuidance({enabled})` (`enabled: undefined` herstelt de standaard); zie het `runtime`-referentieonderwerp.
- Verzin geen velden die niet zijn vermeld. Bouw nodes in code met een van `authoring.factories` via `authoring.call`; als gewone JSON emit je node-objecten direct met `$nodeType`.

## Aanbevolen patronen

`patterns` somt native HX-mogelijkheden op met concrete voorbeelden. De entries zijn:

| Patroon | Wanneer te gebruiken |
| --- | --- |
| `reactive-model-and-inherited-binding` | Formulieren of bewerkbare pagina's bouwen die reactieve applicatiedata lezen en schrijven. |
| `native-check-validation-and-label-wrapper` | Een formulierveld heeft een label, verplichte markering/tooltip en inline validatieberichten nodig. |
| `form-value-conversion-and-commit` | Opgeslagen modelwaarden hebben een andere vorm dan weergegeven controlewaarden, of bedieningselementen hebben eigen bevestigingstiming nodig. |
| `form-submit-and-check-dispatch` | Een formulier verzenden, een overlay opslaan of een gescopede validatiepass uitvoeren na het binden van velden met $check. |
| `reactive-visibility-disabled-readonly` | Velden, secties of acties hangen af van andere modelwaarden zonder componenten opnieuw te mounten. |
| `native-tooltip-and-label-tooltip` | Een bedieningselement of annotatie uitleggen bij hover. |
| `overlay-templates-and-context` | Dialogen, drawers, bevestigingen, alerts of toasts tonen. |
| `data-table-with-criteria` | Lijsten renderen met sorteren, filteren, fuzzy zoeken, paginering of footeracties. |
| `table-nested-and-group-rows` | Een tabel heeft uitklapbare detailrijen onder gegevensrijen, samenvattings-/groeprijen of vastgezette kolommen nodig. |
| `table-inline-add-and-bulk-removal` | Een tabel heeft inline rijcreatie of ingebouwde bulkverwijdering met rijselectie-checkboxes nodig. |
| `dynamic-option-controls` | Select, multi-select, gegroepeerde checkbox/radio of alleen-lezen optielabel heeft statische, async of afhankelijke opties nodig. |
| `layout-containers-and-model-propagation` | Kaarten, paginasecties, grids of tabbled forms samenstellen. |
| `native-dom-groups-and-events` | Een node heeft HTML-attributen, inline CSS, DOM-eventhandlers of reactieve data-*-attributen nodig. |
| `content-slots-and-react-nodes` | Children, labels, tabelcellen, tabbladen, opties, tooltips of footerinhoud vullen met gewone tekst, getallen, React-elementen of geneste paginanodes. |
| `scenario-specific-style-hooks` | Een invoer heeft ingebedde prefix-/suffixlabels of -pictogrammen nodig, of een andere scenariospecifieke data-hx-*-visuele stijl. |
| `upload-format-and-datetime-fields` | Bestanden, opgemaakte getallen/integers/datum-tijden of kalenderwaarden verzamelen. |
| `grid-layout-containers` | Kiezen hoe children worden geplaatst in grid-gebaseerde containers (HxGrid, panelbody, tabbody, tabel en de niet-grid-containers). |
| `grid-column-span-defaults` | Children plaatsen in een grid, panelbody, tabs-body of de pagina-gridroot. |
| `layout-spacing-and-extension` | Marge-/padding-/gapwaarden kiezen, exacte ruimte overschrijven of het preset-token-/slotsysteem uitbreiden zonder de layout te breken. |
| `grid-rows-columns-and-cell-placement` | Cellen op specifieke gridrijen/-kolommen plaatsen, rijen overspannen of layoutrijen/-kolommen fixeren die inklappen of overlopen. |
| `plain-text-props-not-label-nodes` | Statische tekst doorgeven aan componentprops die paginainhoud accepteren, of paneel-/tabs-koppen, placeholders, berichten en tabel-/pageringssleutels instellen. |
| `table-row-actions-and-row-height` | Acties of knoppen in tabelbodycellen plaatsen, aangepaste footerinhoud gebruiken of hogere tabelrijen willen. |
| `tabs-header-plain-text` | Tabbladkoppen definiëren, vooral met pictogrammen of aangepaste labels. |
| `reactive-model-reads-and-repaint` | Een reactief model muteren vanuit eventhandlers, vlaggen wisselen die andere velden beïnvloeden of een afgeleide waarde uit een modelfeld tonen. |
| `explicit-vertical-padding` | Verticale padding of ruimte toevoegen aan een flex-/grid-/box-/panel-/actions-container of andere HX-node. |
| `actions-popup-width` | Een acties-dropdown gebruiken als zelfstandig kind van een blokcontainer (box, panelbody-blok, paginablokflow) in plaats van in een flexrij. |
| `page-visual-composition` | Een realistische pagina of showcase samenstellen zodat deze als een productscherm oogt in plaats van een componenttestharnas. |
| `layout-tokens-and-component-metrics` | Standaardgroottes, ruimtes, paddings, rij-/kophoogtes, popupbreedtes en uitlijning kiezen voor echte pagina's. |
| `ero-model-path-and-array-gotchas` | ERO-reactieve modellen binden en muteren, abonneren op wijzigingen en werken met arrays of geneste paden. |
| `page-initializer-and-states` | Een pagina bootstrappen die autorisatie, paginaparameters of een async model vóór het renderen nodig heeft, en laad-/foutstatussen op de paginagrens afhandelen. |
| `runtime-validation-and-render-config` | Een gegenereerde boom valideren, een pagina in een app mounten of paginavalidatie en AI-richtlijnen in development of productie schakelen. |
| `host-settings-and-extension-apis` | HX-standaarden globaal configureren, de hostapp met HxRoot omwikkelen of host-React-componenten/aangepaste nodes bouwen met geëxporteerde hooks en hulpmiddelen. |
| `panel-layout-and-collapse` | Samenvouwbare secties of kaartachtige containers met HxPanel bouwen. |
| `tabs-layout-and-body-container` | Tabbladpagina's samenstellen en de grootte en layout van tabbladkop/body aansturen. |
| `table-layout-metrics-and-columns` | Tabelafmetingen, kolombreedtes, scrollen, koppen, rijindex of footerlayout afstellen. |
| `form-control-sizing-and-commit` | Formulieren indelen en de grootte, placeholders en bevestigingstiming van input/select/datum-tijd/checkbox/radio afstellen. |
| `overlay-and-popup-sizing` | Dialogen, drawers, alerts, toasts, actie-/select-popups en tooltips van een maat voorzien en overlayfocus afhandelen. |
| `keyboard-and-focus-behavior` | Formulieren, menu's, tabbladen, paginering of overlays ontwerpen met voorspelbaar toetsenbord- en focusgedrag. |
| `upload-io-and-validation` | Bestandsuploadbesturingselementen bouwen met validatie, voortgang, opnieuw proberen en voorbeeld. |
| `date-time-formats-and-calendars` | Datum-, tijd- of datum-tijdvelden bouwen met formaten, locale-kalenders of validatie. |
| `styling-tokens-slots-and-rtl` | Componentvisuals overschrijven, tokens gebruiken of RTL-/themabewuste pagina's bouwen. |
| `enterprise-page-shell-and-breadcrumbs` | Een interne enterprise-pagina ontwerpen die een paginatitel, breadcrumbnavigatie, inhoudspanelen en consistente paginachrome nodig heeft. |
| `enterprise-layout-columns-and-panels` | Een enterprise-formulier, detailpagina of dashboard indelen met 3- of 4-koloms velden en meerdere gegroepeerde panelen. |
| `sticky-bottom-action-bar` | Een formulier-, detail- of bewerkpagina heeft primaire en secundaire acties nodig die aan de onderkant van de viewport of scrollcontainer zijn vastgezet. |
| `spec-or-chat-to-page-delivery-workflow` | Een geschreven spec, userstory of informele chataaanvraag omzetten in een afgeronde HX-pagina — het top-level playbook dat de andere workflow- en DSL-patronen samenstelt. |
| `audience-and-background-calibration` | Aan het begin van een paginontwerp- of codeerassistentiegesprek, vóór het stellen van vereistevragen of het voorstellen van een layout. |
| `spec-to-design-json-first` | Een nieuwe pagina starten vanuit een productspec, userstory, screenshotbeschrijving of API-contract. |
| `design-discovery-qa` | Vereisten zijn kort of dubbelzinnig; vraag voordat het paginontwerp, de JSON-structuur en de UI worden vastgelegd. |
| `loading-empty-error-no-permission-states` | Zorgen dat een pagina laad-, lege, fout- en geen-toestemming-statussen afhandelt in plaats van alleen het happy path. |
| `responsive-narrow-layout-without-breakpoints` | Een enterprise-pagina bruikbaar maken op smalle of ingebedde hosts wanneer de DSL geen breakpointprops heeft. |
| `accessibility-labels-focus-keyboard` | Formulieren, werkbalken, overlays en tabellen ontwerpen die bruikbaar moeten zijn met toetsenbord en hulpmiddeltechnologie. |
| `destructive-confirmation-and-feedback` | Een pagina heeft verwijder-, uitschakel-, reset-, verzend- of andere risicovolle acties nodig met bevestiging en duidelijke succes-/foutfeedback. |
| `list-page-toolbar-filters-and-bulk-actions` | Een enterprise lijst-/tabelpagina bouwen met filters, sortering, zoeken, paginering, rijacties en veilige bulkverwijdering. |
| `visual-verification-loop` | Na het genereren of bewerken van een pagina, voordat je de gebruiker vertelt dat deze klaar is. |
| `i18n-setup-and-language-switching` | Een pagina bouwen die meerdere talen moet tonen en gebruikers taal moet laten wisselen tijdens runtime. |
| `theme-switching-and-built-in-skins` | Lichte, donkere, systeemvolgende of aangepaste themaskins ondersteunen in een applicatiepagina. |
| `custom-skin-token-overrides` | Een branded thema, aangepaste skin of herstyling van een paginaregio maken zonder componentspecifieke CSS. |
| `realistic-showcase-story` | Een uniforme demo of Storybook-scenario bouwen dat de hele catalogus oefent. |
| `escape-hatch-hxc-and-rc` | Een HX-component heeft nog geen semantische paginaconstructor, of een pagina heeft een standaard React-component of native tag in de boom nodig. |
| `custom-page-node-registration` | Een hostproject heeft een aangepast paginanodetype nodig met eigen validatie en rendering buiten hxc en rc. |
| `page-testing-and-verification` | Unit-, integratie- of story-smoketests schrijven voor pagina's gebouwd met @hxbl/page. |
| `debugging-invalid-page-trees` | validatePage meldt ongeldige nodes of renderPage/renderRoot geeft het `<pre>`-foutelement terug in plaats van de pagina. |
| `static-page-files-and-separated-functions` | Paginabronbestanden structureren: layout, pagelokale functies en externe aanroepen statisch houden en per pagina scheiden. |

De `example` van elk patroon is een compacte codestring die de aanbevolen combinatie toont.

## Waar het vocabulaire vandaan komt

De map `ai/` is de AI-gerichte laag van `@hxbl/page`. Deze leeft buiten `src` omdat het geen package-runtime is; de build schrijft het naar `dist/ai/{vocabulary,patterns,reference,page-examples,api}.json` (alleen `vocabulary.json` wordt gepubliceerd onder `dist/ai/`). De package-root levert ook `AGENTS.md` en een README-sectie `For AI agents` die naar het vocabulaire wijst.

| Pad | Doel |
| --- | --- |
| `ai/types.ts` | Contract van het manifest: `NodeSpec`, `NodeFieldSpec`, `NodeAuthoring`, `FieldEntry`, `NodeFields`, `ElementBase`, `TypeValues`, `UsagePattern`. |
| `ai/field.ts` | Helpers voor optionele en verplichte veldtabelentries. |
| `ai/registry.ts` | Specregister (`registerNodeSpec`, `nodeSpecs`) dat het runtime-noderegister spiegelt. |
| `ai/vocabulary.ts` | Builds the split JSON assets, deduplicates shared fields/type aliases and assembles guide, patterns, reference, examples and API data. |
| `ai/reference.ts` | Structured reference topics (tokens, containers, components, data-model, styling, i18n, styling-hooks, field-semantics, native-capabilities, type-shapes), node catalog, composition and skill materialization data. |
| `ai/api.ts` | Complete catalog of public runtime exports from `@hxbl/data`, `@hxbl/components` and `@hxbl/page` grouped by package and usage scenario. |
| `ai/page-examples.ts` | Vier complete design-JSON -> DSL-paginavoorbeelden. |
| `ai/spec/base.ts` | Elementbases en gedeelde typewaarden (`HxColor`, `HxGap`, ...). |
| `ai/spec/common.ts` | Gedeelde veldbeschrijvingen (`$model`, `$field`, `$visible`, `$change`, `$disabled`, `$readonly`, grootte-/ruimte-/celprops, DOM-groepen, tooltip, with-check- en with-label-velden). |
| `ai/spec/groups.ts` | Gedeelde namengroepen van algemene velden zodat elke node precies het gedeelde blok declareert dat zijn component accepteert. |
| `ai/builder/std.ts` | `composeFields` en `markRequired` stellen de veldlijst van een node samen. |
| `ai/components/<name>/` | Eén map per node: `fields.ts` is de met de hand onderhouden veldtabel; `builder.ts` documenteert en registreert zijn `NodeSpec`; `index.ts` exporteert beide opnieuw. |
| `ai/components/index.ts` | Eén namespace per node in vocabulaire-registratievolgorde. |
| `ai/write.ts` | Writes `dist/ai/{vocabulary,patterns,reference,page-examples,api}.json` (called by the build). |
| `ai/README.md` | Auteursnotities voor de AI-laag (niet gekopieerd naar `dist/`). |
| `AGENTS.md` | AI-agent-instapgids op package-root die met het pakket wordt geleverd. |

Elke node accepteert drie soorten velden:

- **Componentprops** — met de hand onderhouden veldtabellen die zoals code worden gereviewd en in sync worden gehouden met de componentproptypen. Wanneer een componentprop verandert, werk je de bijbehorende `fields.ts` in dezelfde wijziging bij.
- **Gedeelde Hx-props en DOM-groepen** — één keer beschreven in `ai/spec/common.ts`; de veldtabel van de node somt op welke gedeelde namen deze via groepen erft.
- **Auteursemantiek** — per node geschreven in `ai/components/<name>/builder.ts`: beschrijving, elementreferentie, fabriekslijst, callsignatuur, notities en geordende voorbeelden.

`test/ai-spec.test.ts` verzekert dat de veldlijst van elke node precies zijn velden plus gedeelde entries dekt — niets ontbreekt, niets extra — en dat required/optional elkaar exclusief blijven, elke elementbase bestaat en elk usagepatroon goed gevormd is. `test/acceptance.test.ts` verzekert dat elke node constructor-/renderfixtures heeft, dat elk veld een ongeldige waarde afwijst met een fout die de veldnaam noemt, en dat gedeelde visuele-/reactieve props hun data-attributen renderen.

## Bootstrap, Split Assets and CLI

**AI agents: read `bootstrap.md` first, then load only the slice you need.**
The package ships a compact `bootstrap.md` with stable-id MUST/SHOULD rules,
both output modes (TypeScript factory DSL and plain JSON node trees), the page
workflow and CLI examples.

```
@hxbl/page/ai/bootstrap.md
@hxbl/page/ai/schema.json
@hxbl/page/ai/nodes/index.json        # -> nodes/<name>.json (resolved fields)
@hxbl/page/ai/patterns/index.json     # -> patterns/<name>.json
@hxbl/page/ai/api/index.json          # -> api/<package>.json
@hxbl/page/ai/vocabulary.json         # combined form, includes rules[]
```

`nodes/<name>.json` files are fully resolved: every field already carries
`type`, `description`, `required`/`optional`, `values`, `default`, `defaultConfig`
and authoring `factories`/`call`/`examples`, plus the element `bases` and used
`types`, so no `shared_fields` join is required. Use `patterns/index.json` to
pick a recipe by tags/when and read only its pattern file. Use `api/index.json`
to confirm an export before calling it. `schema.json` is a JSON Schema for plain
JSON page trees.

Strict validation is enabled outside production: `validatePage(tree).result()`
reports unknown top-level fields as
`Property[<field>] is not a valid field of <nodeType>` with the valid field list
and a `Did you mean "..."?` suggestion. Override with
`configHxPageValidation({enabled, strict})`.

The `hx-page-ai` CLI reads the same assets on demand:

```bash
hx-page-ai node $hx-table
hx-page-ai pattern --tag table
hx-page-ai api HxSettings
hx-page-ai rules
hx-page-ai schema
hx-page-ai validate page.json
hx-page-ai init
hx-page-ai skills
```

`init` writes `HX_PAGE_AI.md`, `hx-page-ai.schema.json` and an `AGENTS.md`
section into the current project; `skills` materializes per-pattern skill files
under `.hx-page-ai/skills/`.
