# data-hx-*-attributen

Alle componenten gebruiken `data-hx-*`-attributen voor CSS-selectors en interne status. Elk attribuut wordt geproduceerd door de gedeelde data-attribuutcomputers in `src/utils/props.ts`, aangestuurd door een toegewijde prop of door een direct doorgegeven `data-*`-prop:

## HxOmittedDataAttributes

Beheerd **intern** door componenten. Uitgesloten van publieke props — ze extern instellen heeft geen effect omdat de component altijd zijn eigen waarde schrijft. Sommige zijn typemarkeringen (altijd aanwezig), andere dragen status (alleen aanwezig wanneer actief).

### Componenttypemarkeringen

Elke component schrijft zijn eigen typemarkering op het root-DOM-element als `<div data-hx-xxx="">`.

| Attribuut              | Component                              | Gebruik                             |
|------------------------|----------------------------------------|-----------------------------------|
| `data-hx-label`        | `HxLabel`                              | `<span data-hx-label="">`         |
| `data-hx-badge`        | `HxBadge`                              | `<span data-hx-badge="">`         |
| `data-hx-svg-icon`     | `computeSvgIconDefaults` (icons/utils) | `<svg data-hx-svg-icon="">`       |
| `data-hx-input`        | `HxInput`                              | `<input data-hx-input="">`        |
| `data-hx-format-input` | `HxFormatInput`                        | `<input data-hx-format-input="">` |
| `data-hx-textarea`     | `HxTextarea`                           | `<textarea data-hx-textarea="">`  |
| `data-hx-checkbox`     | `HxCheckbox`                           | `<div data-hx-checkbox="">`       |
| `data-hx-m-checkbox`   | `HxMCheckbox`                          | `<div data-hx-m-checkbox="">`     |
| `data-hx-radio`        | `HxRadio`                              | `<div data-hx-radio="">`          |
| `data-hx-m-radio`      | `HxMRadio`                             | `<div data-hx-m-radio="">`        |
| `data-hx-m-select`     | `HxMSelect`                            | `<div data-hx-m-select="">`       |
| `data-hx-select`       | `HxSelect`                             | `<div data-hx-select="">`         |
| `data-hx-dtp`          | `HxDateTimePicker`                     | `<div data-hx-dtp="">`            |
| `data-hx-button`       | `HxButton`                             | `<button data-hx-button="">`      |
| `data-hx-actions`      | `HxActions`                            | `<div data-hx-actions="">`        |
| `data-hx-upload`       | `HxUpload`                             | `<div data-hx-upload="">`         |
| `data-hx-separator`    | `HxSeparator`                          | `<div data-hx-separator="">`      |
| `data-hx-options-label` | `HxOptionsLabel`                      | `<span data-hx-options-label="">` |
| `data-hx-callout`      | `HxCallout`                            | `<div data-hx-callout="">`        |
| `data-hx-box`          | `HxBox`                                | `<div data-hx-box="">`            |
| `data-hx-flex`         | `HxFlex`                               | `<div data-hx-flex="">`           |
| `data-hx-grid`         | `HxGrid`                               | `<div data-hx-grid="">`           |
| `data-hx-panel`        | `HxPanel`                              | `<div data-hx-panel="">`          |
| `data-hx-button-bar`   | `HxButtonBar`                          | `<div data-hx-button-bar="">`     |
| `data-hx-tabs`         | `HxTabs`                               | `<div data-hx-tabs="">`           |
| `data-hx-pagination`   | `HxPagination`                         | `<div data-hx-pagination="">`     |
| `data-hx-overlay`      | `HxOverlay`                            | `<div data-hx-overlay="">`        |
| `data-hx-alert`        | `HxAlert`                              | `<div data-hx-alert="">`          |
| `data-hx-toast`        | `HxToast`                              | `<div data-hx-toast="">`          |
| `data-hx-popup`        | `HxPopup`                              | `<div data-hx-popup="">`          |
| `data-hx-with-check`   | `HxWithCheck` (HOC), `HxTextarea`, `HxUpload` | `<div data-hx-with-check="">` — alleen geschreven wanneer een `$check`-regel (een niet-null `handle`) is gedeclareerd |
| `data-hx-with-check-box` | `HxWithCheck` (HOC) | `<div data-hx-with-check-box="">` — de layoutwrapper van de HOC, altijd geschreven ongeacht de regel |
| `data-hx-with-label-box` | `HxWithLabel` (HOC) | `<div data-hx-with-label-box="">` — de layoutwrapper van de HOC |
| `data-hx-with-label-row` | `HxWithLabel` (HOC) | `<div data-hx-with-label-row="">` — eerste rij met het label en pictogram |
| `data-hx-with-label-text` | `HxWithLabel` (HOC) | `<span data-hx-label="" data-hx-with-label-text="">` — span met labeltekst |
| `data-hx-with-label-icon` | `HxWithLabel` (HOC) | `<span data-hx-label="" data-hx-with-label-icon="">` — span met tooltip-pictogram |
| `data-hx-with-label-icon-kind` | `HxWithLabel` (HOC) | vooraf ingesteld pictogramsoort `required` / `info` / `question`; afwezig voor een aangepast pictogram |

### Root / portaal / thema / taal

| Attribuut             | Component                                           | Gebruik                                                                                                                     |
|-----------------------|-----------------------------------------------------|---------------------------------------------------------------------------------------------------------------------------|
| `data-hx-root`        | `HxRoot`                                            | `<div data-hx-root="">` — buitenste app-container                                                                         |
| `data-hx-root-handle` | `HxRoot`                                            | `data-hx-root-handle="<id>"` — unieke id van die root, gebruikt om een checkdispatch ernaar te scopen                       |
| `data-hx-portal-root` | `HxPopupProvider`, `HxOverlayPortalRoot`, `HxTooltipProvider`, `UploadItemGalleryPreview` | `<div data-hx-portal-root="">` — portaalbestemming in `document.body`                                                    |
| `data-hx-overlay-handle` | `HxOverlayPortalRoot`                           | `data-hx-overlay-handle="<id>"` — id van de overlay-instantie, gebruikt om een checkdispatch naar die overlay te scopen                     |
| `data-hx-theme`       | `HxRoot`, `HxPopupProvider`, `HxOverlayPortalRoot`, `HxTooltipProvider`, `UploadItemGalleryPreview` | `el.setAttribute('data-hx-theme', value)` op `[data-hx-root]` en `[data-hx-portal-root]` — huidige themacode, beschikbaar voor CSS-selectors van de consumer |
| `data-hx-language`    | `HxRoot`, `HxPopupProvider`, `HxOverlayPortalRoot`, `HxTooltipProvider`, `UploadItemGalleryPreview` | `el.setAttribute('data-hx-language', value)` op `[data-hx-root]` en `[data-hx-portal-root]` — huidige taal           |
| `data-hx-reset-styles` | `HxRoot`                                | `el.setAttribute('data-hx-reset-styles', '')` op `<html>` en `<body>` — pas de globale reset toe                           |
| `data-hx-origin-pointer-events` | `BodyScrollLock`                              | ingesteld op `<body>` terwijl een popuplayer open is; bewaart de oorspronkelijke `pointer-events`-waarde voordat deze op `none` wordt gezet         |
| `data-hx-hierarchy-context` | `HxHierarchyProvider` (bound roots: tabs root, tab header, tab body, panel root, overlay portal root) | geschreven door `bind()`; waarde is de geregistreerde contextnaam, het element draagt ook de symbol-gesleutelde contexthandle — zie [Hooks](/components/hooks#usehxhierarchy) |

### Algemeen

Deze attributen worden geproduceerd door gedeelde propinterfaces (`CommonBorderProps`, `CommonPaddingProps`, `VisibleProps`, `DisabledProps`, enz.) en geschreven naar het root-DOM-element van elke component via `DOMUtils.exposePropsToDOM`, of imperatief beheerd via `setAttribute`/`removeAttribute`.

`DOMUtils.exposePropsToDOM` normaliseert waarden voordat ze de DOM bereiken, dus een booleaanse prop en de attribuutvorm zijn uitwisselbaar:

- `data-hx-visible`: `true` / `''` / elke niet-`false` waarde rendert `''`; alleen `false` rendert `'no'`
- `data-hx-disabled` / `data-hx-readonly`: `true` / `''` rendert `''`; elke andere waarde (inclusief `false`) verwijdert het attribuut volledig
- Daarom mag `data-hx-disabled={disabled}` een ruwe boolean op een intern element doorgeven — de computer converteert het, het is niet React dat `="true"` rendert

| Attribuut                 | Component                                                                                                                                                                                                                                                                                                                           | Gebruik                                                 |
|---------------------------|-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|-------------------------------------------------------|
| `data-hx-model-path`      | `HxLabel`<br/>`HxBadge`<br/>`HxInput`<br/>`HxFormatInput`<br/>`HxTextarea`<br/>`HxCheckbox`<br/>`HxMCheckbox`<br/>`HxRadio`<br/>`HxMRadio`<br/>`HxSelect`<br/>`HxMSelect`<br/>`HxDateTimePicker`<br/>`HxButton`<br/>`HxActions`<br/>`HxSeparator`<br/>`HxBox`<br/>`HxFlex`<br/>`HxGrid`<br/>`HxPanel`<br/>`HxButtonBar`<br/>`HxTabs`<br/>`HxPagination`<br/>`HxTable`<br/>`HxInputBox` | `ERO.pathOf($model, $field)` — reactief datapad     |
| `data-hx-visible`         | `HxLabel`<br/>`HxBadge`<br/>`HxInput`<br/>`HxFormatInput`<br/>`HxTextarea`<br/>`HxCheckbox`<br/>`HxMCheckbox`<br/>`HxRadio`<br/>`HxMRadio`<br/>`HxSelect`<br/>`HxMSelect`<br/>`HxDateTimePicker`<br/>`HxButton`<br/>`HxActions`<br/>`HxUpload`<br/>`HxSeparator`<br/>`HxBox`<br/>`HxFlex`<br/>`HxGrid`<br/>`HxPanel`<br/>`HxButtonBar`<br/>`HxTabs`<br/>`HxTable`<br/>`HxInputBox`     | `''` bij zichtbaar, `'no'` bij verborgen                 |
| `data-hx-disabled`        | `HxLabel`<br/>`HxInput`<br/>`HxFormatInput`<br/>`HxTextarea`<br/>`HxCheckbox`<br/>`HxMCheckbox`<br/>`HxRadio`<br/>`HxMRadio`<br/>`HxSelect`<br/>`HxMSelect`<br/>`HxDateTimePicker`<br/>`HxButton`<br/>`HxActions`<br/>`HxUpload`<br/>`UploadButton`<br/>`UploadGallery`<br/>`UploadDnd`<br/>`HxInputBox`                                                      | `(void 0)` bij ingeschakeld, `''` bij uitgeschakeld           |
| `data-hx-readonly`        | `HxInput`, `HxFormatInput`, `HxTextarea`, `HxInputBox`                                                                                                                                                                                                                                                                              | `(void 0)` wanneer niet alleen-lezen, `''` wanneer alleen-lezen      |
| `data-hx-focus`           | `HxSelect`, `HxDateTimePicker`                                                                                                                                                                                                                                                                                                      | `el.setAttribute('data-hx-focus', '')` bij openen van popup  |
| `data-hx-hover`           | `HxActions`, `HxCheckbox`, `HxRadio`, `HxSelect`, `HxDateTimePicker`                                                                                                                                                                                                                                                                 | `el.setAttribute('data-hx-hover', '')` bij mouse enter |
| `data-hx-color`           | `HxLabel`, `HxButton`, `HxCallout`, `HxSeparator`, `HxToast`                                                                                                                                                                                                                                                                        | waarde van `{color}`-prop                                  |
| `data-hx-border`          | `HxBox`, `HxFlex`, `HxGrid`, `HxPanel`, `HxTabs`                                                                                                                                                                                                                                                                                    | `''` wanneer `border`-prop true is, anders afwezig     |
| `data-hx-border-color`    | `HxActions`                                                                                                                                                                                                                                                                                                                         | `{color}` — randkleur                              |
| `data-hx-border-radius`   | `HxLabel`, `HxBox`, `HxFlex`, `HxGrid`, `HxPanel`, `HxActions`, `HxTabs`, `HxBadge`                                                                                                                                                                                                                                                            | `"atomic"`, `"round"` (alleen HxBadge, de helft van de badgehoogte) of de waarde van de `borderRadius`-prop          |
| `data-hx-padding-x`       | `HxLabel`, `HxBox`, `HxFlex`, `HxGrid`, `HxTabs`                                                                                                                                                                                                                                                                                    | waarde van `{paddingX}`-prop                               |
| `data-hx-padding-y`       | `HxLabel`                                                                                                                                                                                                                                                                                                                           | waarde van `{paddingY}`-prop                               |
| `data-hx-padding-t`       | `HxBox`, `HxFlex`, `HxGrid`, `HxTabs`                                                                                                                                                                                                                                                                                               | waarde van `{paddingT}`-prop                               |
| `data-hx-padding-b`       | `HxBox`, `HxFlex`, `HxGrid`, `HxTabs`                                                                                                                                                                                                                                                                                               | waarde van `{paddingB}`-prop                               |
| `data-hx-margin-x`        | `HxSeparator`                                                                                                                                                                                                                                                                                                                       | waarde van `{marginX}`-prop                                |
| `data-hx-margin-y`        | `HxSeparator`                                                                                                                                                                                                                                                                                                                       | waarde van `{marginY}`-prop                                |
| `data-hx-cell-gap-x`      | `HxFlex`, `HxGrid`, `HxMRadio`, `HxMCheckbox`                                                                                                                                                                                                                                                                                       | waarde van `{gapX}`-prop                                   |
| `data-hx-cell-gap-y`      | `HxFlex`, `HxGrid`, `HxMRadio`, `HxMCheckbox`                                                                                                                                                                                                                                                                                       | waarde van `{gapY}`-prop                                   |
| `data-hx-justify-items`   | `HxGrid`                                                                                                                                                                                                                                                                                                                            | waarde van `{justifyItems}`-prop                           |
| `data-hx-justify-content` | `HxFlex`, `HxGrid`                                                                                                                                                                                                                                                                                                                  | waarde van `{justifyContent}`-prop                         |
| `data-hx-align-items`     | `HxFlex`, `HxGrid`                                                                                                                                                                                                                                                                                                                  | waarde van `{alignItems}`-prop                             |
| `data-hx-align-content`   | `HxFlex`, `HxGrid`                                                                                                                                                                                                                                                                                                                  | waarde van `{alignContent}`-prop                           |
| `data-hx-min-width`       | `HxWidthConstrainedProps`                                                                                                                                                                                                                                                                                                           | waarde van `{minWidth}`-prop                               |
| `data-hx-width`           | `HxWidthConstrainedProps`, `HxOverlay`                                                                                                                                                                                                                                                                                              | waarde van `{width}`-prop                                  |
| `data-hx-max-width`       | `HxWidthConstrainedProps`                                                                                                                                                                                                                                                                                                           | waarde van `{maxWidth}`-prop                               |
| `data-hx-min-height`      | `HxHeightConstrainedProps`                                                                                                                                                                                                                                                                                                          | waarde van `{minHeight}`-prop                              |
| `data-hx-height`          | `HxHeightConstrainedProps`, `HxOverlay`                                                                                                                                                                                                                                                                                             | waarde van `{height}`-prop                                 |
| `data-hx-max-height`      | `HxHeightConstrainedProps`, `HxOverlay`                                                                                                                                                                                                                                                                                             | waarde van `{maxHeight}`-prop                              |
| `data-hx-checked`         | `HxCheckMessage`                                                                                                                                                                                                                                                 | `warn` of `error` terwijl een bericht wordt getoond, verwijderd wanneer de check slaagt |

### SVG-pictogram

| Attribuut               | Component                                            | Gebruik                                                      |
|-------------------------|------------------------------------------------------|------------------------------------------------------------|
| `data-hx-svg-icon-name` | All 62 icon components under `src/components/icons/` | `<svg data-hx-svg-icon-name="calendar">` — pictogram-identificatie |

### Label

| Attribuut                         | Component                | Gebruik                                                                             |
|-----------------------------------|--------------------------|-----------------------------------------------------------------------------------|
| `data-hx-label-text`              | `HxLabel`                | `<span data-hx-label-text="...">` — inhoud van labeltekst                            |
| `data-hx-label-opaque`            | `HxLabel`                | `<span data-hx-label-opaque="">` — opaque achtergrond wanneer `opaque`-prop true is   |
| `data-hx-label-text-indent`       | `HxLabel`                | `<span data-hx-label-text-indent="">` — tekst ingesprongen wanneer `indent`-prop true is  |
| `data-hx-label-clickable`         | `HxLabel`                | `<span data-hx-label-clickable="">` — cursor pointer wanneer `clickable`-prop is ingesteld |
| `data-hx-label-hoverable`         | `HxLabel`                | `<span data-hx-label-hoverable="">` — hover-effect wanneer `hoverable`-prop is ingesteld   |
| `data-hx-label-active`            | `HxLabel`, `HxSelect`    | `<span data-hx-label-active="">` — actieve/geselecteerde status                          |
| `data-hx-label-input-placeholder` | `HxInputBox`, `HxSelect` | `<span data-hx-label-input-placeholder="">` — placeholdertekst in invoer       |
| `data-hx-label-single-line-ellipsis` | `HxInputBox`, `HxSelect`, `HxMSelect` | `<span data-hx-label-single-line-ellipsis="">` — knipt het label/de placeholder af op één regel met een beletselteken |

### Badge

| Attribuut                     | Component | Gebruik                                                                                 |
|-------------------------------|-----------|---------------------------------------------------------------------------------------|
| `data-hx-badge-variant`       | `HxBadge` | `<span data-hx-badge-variant="solid">` — variant uit `variant`-prop                  |
| `data-hx-badge-size`          | `HxBadge` | `<span data-hx-badge-size="sm">` — maat uit `size`-prop                              |
| `data-hx-border-radius`       | `HxBadge` | `<span data-hx-border-radius="round">` — hoekradius uit `borderRadius`-prop, `"round"` = helft van de badgehoogte |

### Input

| Attribuut             | Component    | Gebruik                                                  |
|-----------------------|--------------|--------------------------------------------------------|
| `data-hx-input-box`   | `HxInputBox` | `<div data-hx-input-box="">` — invoerwrapper           |
| `data-hx-input-inbox` | `HxInputBox` | `<input data-hx-input-inbox="">` — binnenste invoerelement |

### Textarea

| Attribuut                           | Component    | Gebruik                                                                      |
|-------------------------------------|--------------|----------------------------------------------------------------------------|
| `data-hx-textarea-box`              | `HxTextarea` | `<div data-hx-textarea-box="">` — textareawrapper                         |
| `data-hx-textarea-rows`             | `HxTextarea` | `<textarea data-hx-textarea-rows="3">` — aantal rijen uit `rows`-prop        |
| `data-hx-textarea-max-rows`         | `HxTextarea` | `<textarea data-hx-textarea-max-rows="10">` — maximaal aantal rijen uit de `autoRows`-prop |
| `data-hx-textarea-resize`           | `HxTextarea` | `<textarea data-hx-textarea-resize="both">` — resize uit `resize`-prop    |
| `data-hx-textarea-placeholder`      | `HxTextarea` | `<span data-hx-textarea-placeholder="">` — placeholderoverlay             |
| `data-hx-label-textarea-char-limit` | `HxTextarea` | `<span data-hx-label-textarea-char-limit="">` — teller voor tekenlimiet    |

### Checkbox / MCheckbox

| Attribuut                      | Component     | Gebruik                                                                                 |
|--------------------------------|---------------|---------------------------------------------------------------------------------------|
| `data-hx-checkbox-checked`     | `HxCheckbox`  | `<div data-hx-checkbox-checked="">` — aangevinkte status                                   |
| `data-hx-checkbox-curtain`     | `HxCheckbox`  | `<span data-hx-checkbox-curtain="">` — element voor curtain-animatie                      |
| `data-hx-checkbox-icon`        | `HxCheckbox`  | `<svg data-hx-checkbox-icon="">` — vinkpictogram, maat bepaald door checkboxregels            |
| `data-hx-m-checkbox-direction` | `HxMCheckbox` | `<div data-hx-m-checkbox-direction="dir-x">` — layoutrichting uit `direction`-prop |
| `data-hx-m-checkbox-lanes`     | `HxMCheckbox` | `<div data-hx-m-checkbox-lanes="3">` — aantal banen, 1–10, uit `lanes`            |

### Radio / MRadio

| Attribuut                   | Component  | Gebruik                                                          |
|-----------------------------|------------|----------------------------------------------------------------|
| `data-hx-radio-checked`     | `HxRadio`  | `<div data-hx-radio-checked="">` — aangevinkte status               |
| `data-hx-radio-curtain`     | `HxRadio`  | `<span data-hx-radio-curtain="">` — element voor curtain-animatie  |
| `data-hx-m-radio-direction` | `HxMRadio` | `<div data-hx-m-radio-direction="dir-x">` — layoutrichting   |
| `data-hx-m-radio-lanes`     | `HxMRadio` | `<div data-hx-m-radio-lanes="3">` — aantal banen, 1–10      |

### Select

| Attribuut                | Component  | Gebruik                                                                                                        |
|--------------------------|------------|--------------------------------------------------------------------------------------------------------------|
| `data-hx-select-icon`    | `HxSelect` | `<button data-hx-select-icon="caret-down">` / `<button data-hx-select-icon="clear">` — caret- en wis-pictogrammen |
| `data-hx-select-input-label` | `HxSelect` | `<span data-hx-select-input-label="">` — de span met geselecteerd label in de trigger |
| `data-hx-select-options` | `HxSelect` | `<div data-hx-select-options="">` — optiescontainer in popup                                               |
| `data-hx-select-option`  | `HxSelect` | `<span data-hx-select-option="">` — individuele optie-items in popup                                         |
| `data-hx-select-option-value` | `HxSelect` | `<span data-hx-select-option-value="us">` — de `value` van de optie                                             |
| `data-hx-select-input`   | `HxSelect` | `<input data-hx-select-input="">` — de filterinvoer in de popup                                        |

### MSelect

| Attribuut                          | Component   | Gebruik                                                                        |
|------------------------------------|-------------|------------------------------------------------------------------------------|
| `data-hx-m-select-input-label`     | `HxMSelect` | `<span data-hx-m-select-input-label="">` — span met geselecteerd label in de trigger |
| `data-hx-m-select-input-label-more`| `HxMSelect` | `<span data-hx-m-select-input-label-more="">` — de `+N`-overflowbadge       |
| `data-hx-m-select-input-options`   | `HxMSelect` | `<span data-hx-m-select-input-options="">` — badgelijst in de trigger        |
| `data-hx-m-select-input-options-compact` | `HxMSelect` | aanwezig wanneer de trigger in compacte modus rendert                       |
| `data-hx-m-select-input`           | `HxMSelect` | `<input data-hx-m-select-input="">` — de filterinvoer in de popup       |
| `data-hx-m-select-icon`            | `HxMSelect` | `<button data-hx-m-select-icon="caret-down">` — caret-knop                 |
| `data-hx-m-select-options`         | `HxMSelect` | `<div data-hx-m-select-options="">` — optiescontainer in popup             |
| `data-hx-m-select-option`          | `HxMSelect` | `<span data-hx-m-select-option="">` — individuele optie-items in popup       |
| `data-hx-m-select-option-value`    | `HxMSelect` | `<span data-hx-m-select-option-value="us">` — de `value` van de optie           |

### Options-Label

| Attribuut                        | Component       | Gebruik                                                                     |
|----------------------------------|-----------------|---------------------------------------------------------------------------|
| `data-hx-options-label-state`    | `HxOptionsLabel` | `loading` / `no-options` / `no-value` / `option-not-found` / `some-option-not-found` / `option-found` |
| `data-hx-options-label-value`    | `HxOptionsLabel` | de gebonden modelwaarde (arraywaarden samengevoegd met `,`)                      |
| `data-hx-options-label-separator`| `HxOptionsLabel` | `<span data-hx-options-label-separator="">` — `,` tussen opgeloste labels  |

### DateTimePicker

| Attribuut           | Component          | Gebruik                                                                                                   |
|---------------------|--------------------|---------------------------------------------------------------------------------------------------------|
| `data-hx-dtp-icon`  | `HxDateTimePicker` | `<button data-hx-dtp-icon="calendar">` / `<button data-hx-dtp-icon="clear">` — kalender- en wis-pictogrammen |
| `data-hx-dtp-panel` | `HxDateTimePicker` | `<div data-hx-dtp-panel="">` — container voor popuppaneel                                                    |
| `data-hx-dtp-panel-header` / `-footer` / `-time` | `HxDateTimePicker` | kopbalk, footerbalk (Vandaag / wissen / OK) en tijdinvoerrij van de popup                     |
| `data-hx-dtp-panel-days` / `-months` / `-years` | `HxDateTimePicker` | container voor dagen-/maanden-/jarenpaneel                                                  |
| `data-hx-dtp-panel-days-header-separator` | `HxDateTimePicker` | de regel tussen de weekdagkop en het dagraster                                  |
| `data-hx-dtp-panel-weekday-label` | `HxDateTimePicker` | kolomlabel voor weekdag; waarde is de weekdagsleutel (bijv. `mon`)                            |
| `data-hx-dtp-panel-weekend` | `HxDateTimePicker` | markeert weekendkolommen en weekenddagcellen                                             |
| `data-hx-dtp-panel-btn` | `HxDateTimePicker` | kop- en footerknoppen: `prev-year`, `prev-month`, `month`, `year`, `next-month`, `next-year`, `today`, `clear`, `confirm` |
| `data-hx-dtp-panel-day-era` / `-month-era` / `-year-era` | `HxDateTimePicker` | inline span in een cellabel met de tijdperknaam voor die datum         |
| `data-hx-dtp-panel-month-eras` / `-year-eras` | `HxDateTimePicker` | inline span met alternatieve tijdperknamen samengevoegd met ` / ` (tijdperkgrenzen) |
| `data-hx-dtp-panel-day-gregory` / `-month-gregory` / `-year-gregory` | `HxDateTimePicker` | op elke rastercel; waarde is de Gregoriaanse sleutel van de cel (dag van de maand / maand / jaarnummer) |
| `data-hx-dtp-panel-day-bc` / `-month-bc` | `HxDateTimePicker` | markeert BCE-cellen in de dagen-/maandenpanelen                                             |
| `data-hx-dtp-panel-day-y10k` / `-month-y10k` | `HxDateTimePicker` | markeert cellen voorbij jaar 9999                                                            |
| `data-hx-dtp-panel-days-visible` / `-months-visible` / `-years-visible` | `HxDateTimePicker` | weergavestatus van het paneel tijdens wisselen: `hide` / `prepare` / `show`     |
| `data-hx-dtp-panel-state-day` / `-state-month` / `-state-year` | `HxDateTimePicker` | de dag / maand / jaar waar de rastermarkering op rust                     |
| `data-hx-dtp-panel-model-day` / `-model-month` / `-model-year` | `HxDateTimePicker` | markeert de cel die overeenkomt met de dag / maand / jaar van de modelwaarde           |
| `data-hx-dtp-panel-this-month` | `HxDateTimePicker` | markeert dagcellen die tot de getoonde maand behoren                                        |
| `data-hx-dtp-panel-time-input` | `HxDateTimePicker` | invoer voor een tijddeel: waarde is `hour` / `minute` / `second`                                |
| `data-hx-dtp-panel-time-separator` | `HxDateTimePicker` | decoratieve 1px-regel aan het begin van de tijdrij                                        |
| `data-hx-dtp-panel-time-colon` | `HxDateTimePicker` | het `:`-label tussen tijdinvoervelden                                                  |
| `data-hx-dtp-panel-time-has-minute` / `-time-has-second` | `HxDateTimePicker` | aanwezig wanneer het formaat het minuut-/secondeel bevat              |
| `data-hx-dtp-panel-footer-separator` | `HxDateTimePicker` | scheidingselement in de footerbalk                                                 |

### Button

| Attribuut                       | Component                                                   | Gebruik                                                                        |
|---------------------------------|-------------------------------------------------------------|------------------------------------------------------------------------------|
| `data-hx-button-variant`        | `HxButton`                                                  | `<button data-hx-button-variant="outline">` — variant uit `variant`-prop    |
| `data-hx-button-text-uppercase` | `HxButton`                                                  | `<button data-hx-button-text-uppercase="">` — uppercase-teksttransformatie       |
| `data-hx-button-input-embed`    | `HxSelect`, `HxDateTimePicker`                              | `<button data-hx-button-input-embed="">` — pictogramknop ingebed in invoer |
| `data-hx-button-svg-icon`       | `HxActions`, `HxPagination`, `HxSelect`, `HxDateTimePicker` | `<button data-hx-button-svg-icon="">` — pictogramknop met alleen SVG                 |

### Actions

| Attribuut                 | Component   | Gebruik                                                           |
|---------------------------|-------------|-----------------------------------------------------------------|
| `data-hx-actions-options` | `HxActions` | `<div data-hx-actions-options="">` — optiescontainer in popup |

### Upload

| Attribuut                          | Component                                          | Gebruik                                                                   |
|------------------------------------|----------------------------------------------------|-------------------------------------------------------------------------|
| `data-hx-upload-trigger`           | `UploadButton`, `UploadGallery`, `UploadDnd` | `<div data-hx-upload-trigger="">` — triggerwrapper                     |
| `data-hx-upload-error-msg`         | `HxUploadError`                                    | `<span data-hx-upload-error-msg="">` — foutbericht                    |
| `data-hx-upload-dnd-icon`          | `UploadDnd`                                      | `<span data-hx-upload-dnd-icon="">` — pictogram voor slepen en neerzetten                |
| `data-hx-upload-dnd-label`         | `UploadDnd`                                      | `<span data-hx-upload-dnd-label="">` — uploadtekst voor slepen en neerzetten        |
| `data-hx-upload-dnd-desc`          | `UploadDnd`                                      | `<span data-hx-upload-dnd-desc="">` — beschrijvingstekst voor slepen en neerzetten    |
| `data-hx-upload-dnd-bottom-border` | `UploadDnd`                                      | `<div data-hx-upload-dnd-bottom-border="">` — decoratie voor onderrand  |
| `data-hx-upload-files`             | `UploadButton`, `UploadDnd`                    | `<div data-hx-upload-files="">` — container voor bestandslijst                   |
| `data-hx-upload-file`              | `UploadItemGallery`, `UploadItemList`          | `<div data-hx-upload-file="">` — individueel bestandsitem                   |
| `data-hx-upload-file-error`        | `UploadItemGallery`, `UploadItemList`          | `<div data-hx-upload-file-error="">` — bestandsitem met fout             |
| `data-hx-upload-file-details`      | `UploadItemList`                                 | `<div data-hx-upload-file-details="">` — sectie met bestandsdetails           |
| `data-hx-upload-file-name`         | `UploadItemList`                                 | `<span data-hx-upload-file-name="">` — bestandsnaam                        |
| `data-hx-upload-file-ext-name`     | `UploadItemList`                                 | `<span data-hx-upload-file-ext-name="">` — bestandsextensie               |
| `data-hx-upload-file-size`         | `UploadItemList`                                 | `<span data-hx-upload-file-size="">` — bestandsgrootte                        |
| `data-hx-upload-file-upload`       | `UploadItemList`, `UploadItemGallery`          | `<button data-hx-upload-file-upload="">` — knop voor opnieuw uploaden          |
| `data-hx-upload-file-download`     | `UploadItemList`, `UploadItemGallery`          | `<button data-hx-upload-file-download="">` — downloadknop            |
| `data-hx-upload-file-preview`      | `UploadItemGallery`                              | `<button data-hx-upload-file-preview="">` — voorbeeldknop              |
| `data-hx-upload-file-delete`       | `UploadItemList`, `UploadItemGallery`          | `<button data-hx-upload-file-delete="">` — verwijderknop                |
| `data-hx-upload-file-uploading`    | `UploadItemList`                                 | `<span data-hx-upload-file-uploading="">` — pictogram voor uploadstatus        |
| `data-hx-upload-file-action`       | `UploadItemList`                                 | `<span data-hx-upload-file-action="">` — rij die de actieknoppen omsluit |
| `data-hx-upload-file-percentage`   | `UploadItemGallery`, `UploadItemList`          | `<span data-hx-upload-file-percentage="">` — percentage van uploadvoortgang |
| `data-hx-upload-file-error-msg`    | `UploadItemGallery`, `UploadItemList`          | `<span data-hx-upload-file-error-msg="">` — foutbericht per bestand      |
| `data-hx-upload-file-thumbnail`    | `UploadItemGallery`                              | `<div data-hx-upload-file-thumbnail="">` — container voor thumbnail          |
| `data-hx-upload-file-icon`         | `UploadItemGallery`                              | `<span data-hx-upload-file-icon="">` — placeholderpictogram voor niet-afbeeldingsbestand  |
| `data-hx-upload-file-image`        | `UploadItemGallery`                              | `<img data-hx-upload-file-image="">` — thumbnailafbeelding                  |
| `data-hx-upload-gallery-icon`      | `UploadGallery`                                  | `<span data-hx-upload-gallery-icon="">` — pictogram van galerijtrigger          |
| `data-hx-upload-gallery-label`     | `UploadGallery`                                  | `<span data-hx-upload-gallery-label="">` — tekst van galerijtrigger         |
| `data-hx-upload-preview-backdrop`  | `UploadItemGalleryPreview`                       | `<div data-hx-upload-preview-backdrop="">` — modale backdrop             |
| `data-hx-upload-preview-state`     | `UploadItemGalleryPreview`                       | `<div data-hx-upload-preview-state="active">` — status van voorbeeldmodal     |
| `data-hx-upload-preview-content`   | `UploadItemGalleryPreview`                       | `<div data-hx-upload-preview-content="">` — container voor voorbeeldinhoud   |
| `data-hx-upload-preview-ratio`     | `UploadItemGalleryPreview`                       | `<div data-hx-upload-preview-ratio="1">` — zoomverhouding van het voorbeeld    |
| `data-hx-upload-preview-rect`      | `UploadItemGalleryPreview`                       | `<div data-hx-upload-preview-rect="">` — grenzen van de voorbeeldrechthoek            |
| `data-hx-upload-preview-rect-image`| `UploadItemGalleryPreview`                       | `<div data-hx-upload-preview-rect-image="">` — het gezoomde afbeeldingselement |
| `data-hx-upload-preview-action`    | `UploadItemGalleryPreview`                       | `<div data-hx-upload-preview-action="">` — actierij in de footer van het voorbeeld |

`data-hx-upload-color` is verdwenen: de upload schrijft nu de gedeelde `data-hx-color` (via de `color`-prop door zijn computer). `data-hx-upload-variant` wordt nog steeds geschreven vanuit de `variant`-prop.

### Separator

| Attribuut                     | Component     | Gebruik                                                             |
|-------------------------------|---------------|-------------------------------------------------------------------|
| `data-hx-separator-direction` | `HxSeparator` | `<div data-hx-separator-direction="dir-x">` — horizontaal/verticaal |
| `data-hx-separator-size`      | `HxSeparator` | `<div data-hx-separator-size="sm">` — lijnlengte of hoogte       |

### Callout

| Attribuut                    | Component   | Gebruik                                                          |
|------------------------------|-------------|----------------------------------------------------------------|
| `data-hx-callout-background` | `HxCallout` | `<div data-hx-callout-background="">` — achtergrondgebied        |
| `data-hx-callout-content`    | `HxCallout` | `<div data-hx-callout-content="">` — inhoudsgebied              |
| `data-hx-callout-icon`       | `HxCallout` | `<div data-hx-callout-icon="">` — pictogramgebied                    |

De calloutkleur heeft geen eigen attribuut — `kind` resolveert naar een paletkleur, die de component schrijft als `data-hx-color` op `data-hx-callout-background`.

### Flex / Grid

| Attribuut                | Component | Gebruik                                                         |
|--------------------------|-----------|---------------------------------------------------------------|
| `data-hx-flex-direction` | `HxFlex`  | `<div data-hx-flex-direction="dir-x">` — rij-/kolomrichting |
| `data-hx-flex-wrap`      | `HxFlex`  | `<div data-hx-flex-wrap="">` — wrapping ingeschakeld               |
| `data-hx-grid-columns`   | `HxGrid`  | `<div data-hx-grid-columns="12">` — aantal kolommen              |

### Panel

| Attribuut                       | Component                | Gebruik                                                                   |
|---------------------------------|--------------------------|-------------------------------------------------------------------------|
| `data-hx-panel-collapsible`     | `HxPanel`                | `<div data-hx-panel-collapsible="">` — samenvouwbaar paneel                |
| `data-hx-panel-collapsed`       | `HxPanel`                | `<div data-hx-panel-collapsed="">` — samengevouwen status (via setAttribute) |
| `data-hx-panel-header`          | `HxPanelHeader`          | `<div data-hx-panel-header="">` — container voor kop                      |
| `data-hx-panel-title`           | `HxPanelHeader`          | `<span data-hx-panel-title="">` — titeltekst                            |
| `data-hx-panel-collapse-button` | `HxPanelHeader`          | `<button data-hx-panel-collapse-button="">` — schakelaar voor samenvouwen           |
| `data-hx-panel-body`            | `HxPanelBody`, `HxPanel` | `<div data-hx-panel-body="">` — container voor body                          |

### Tabs

| Attribuut                              | Component                  | Gebruik                                                                                   |
|----------------------------------------|----------------------------|-----------------------------------------------------------------------------------------|
| `data-hx-tabs-active-mark`             | `HxTabs`                   | `el.setAttribute('data-hx-tabs-active-mark', '')` — markeert de positie van de actieve-tabindicator |
| `data-hx-tabs-active-index`            | `HxTabs`                   | `el.setAttribute('data-hx-tabs-active-index', '2')` — index van actief tabblad                  |
| `data-hx-tab-active`                   | `HxTabHeader`, `HxTabBody` | `el.setAttribute('data-hx-tab-active', '')` — markering voor actief tabblad                         |
| `data-hx-tabs-header`                  | `HxTabsHeader`             | `<div data-hx-tabs-header="">` — container voor tabbladkoppen                                  |
| `data-hx-tab-header`                   | `HxTabHeader`              | `<div data-hx-tab-header="">` — individuele tabbladkop                                   |
| `data-hx-tabs-body`                    | `HxTabsBody`               | `<div data-hx-tabs-body="">` — container voor tabbody's                                     |
| `data-hx-tab-body`                     | `HxTabBody`                | `<div data-hx-tab-body="">` — individuele tabbody                                       |
| `data-hx-tab-mark`                     | `HxTabHeader`, `HxTabBody` | `<div data-hx-tab-mark="0">` — markering van tabbladindex                                         |
| `data-hx-tab-index`                    | `HxTabHeader`, `HxTabBody` | `<div data-hx-tab-index="0">` — tabbladindex                                               |
| `data-hx-tabs-header-active-indicator` | `HxTabsHeader`             | `<div data-hx-tabs-header-active-indicator="">` — onderstrepingsindicator voor actief tabblad        |
| `data-hx-tabs-header-more-tab`         | `HxTabsHeader`             | `<div data-hx-tabs-header-more-tab="">` — overflow-"meer"-tabblad                           |
| `data-hx-tabs-state-indicator`         | `HxTabs` (internal)        | `<div data-hx-tabs-state-indicator="">` — intern statuselement in de inhoud; draagt `data-hx-tabs-active-mark` / `data-hx-tabs-active-index` |

### Pagination

| Attribuut                              | Component      | Gebruik                                                              |
|----------------------------------------|----------------|--------------------------------------------------------------------|
| `data-hx-pagination-total-pages`       | `HxPagination` | `<span data-hx-pagination-total-pages="10">` — totaal aantal pagina's         |
| `data-hx-pagination-total-items`       | `HxPagination` | `<span data-hx-pagination-total-items="">` — weergave van totaal aantal items   |
| `data-hx-pagination-total-items-key1`  | `HxPagination` | `<span data-hx-pagination-total-items-key1="">` — i18n-sleutel "Total" |
| `data-hx-pagination-total-items-key2`  | `HxPagination` | `<span data-hx-pagination-total-items-key2="">` — i18n-sleutel "Items" |
| `data-hx-pagination-page-size`         | `HxPagination` | `<span data-hx-pagination-page-size="">` — paginagroottekeuze      |
| `data-hx-pagination-page-number`       | `HxPagination` | `<div data-hx-pagination-page-number="">` — huidig paginanummer    |
| `data-hx-pagination-page-number-slash` | `HxPagination` | `<span data-hx-pagination-page-number-slash="">` — i18n-sleutel "/"    |
| `data-hx-pagination-total-comma-key`   | `HxPagination` | `<span data-hx-pagination-total-comma-key="">` — i18n-sleutel ","      |
| `data-hx-pagination-page-size-value`   | `HxPagination` | `<span data-hx-pagination-page-size-value="">` — waarde van paginagrootte   |
| `data-hx-pagination-per-page-key`      | `HxPagination` | `<span data-hx-pagination-per-page-key="">` — i18n-sleutel "/ Page"    |
| `data-hx-pagination-total-items-value` | `HxPagination` | `<span data-hx-pagination-total-items-value="">` — totaalaantal     |
| `data-hx-pagination-previous-page`     | `HxPagination` | `<button data-hx-pagination-previous-page="">` — vorige pagina         |
| `data-hx-pagination-next-page`         | `HxPagination` | `<button data-hx-pagination-next-page="">` — volgende pagina             |
| `data-hx-pagination-loading`           | `HxPagination` | `<div data-hx-pagination-loading="">` — laadoverlay             |
| `data-hx-pagination-loading-position`  | `HxPagination` | `"start"` / `"end"` — positie van de spinner                               |
| `data-hx-pagination-loading-state`     | `HxPagination` | `"on"` — overlay actief terwijl een wijzigingscallback bezig is        |

### Overlay

| Attribuut                   | Component           | Gebruik                                                                               |
|-----------------------------|---------------------|-------------------------------------------------------------------------------------|
| `data-hx-overlay-backdrop`  | `HxOverlayBackdrop` | `<div data-hx-overlay-backdrop="">` — backdropelement                              |
| `data-hx-overlay-state`     | `HxOverlayBackdrop` | `<div data-hx-overlay-state="active">` — animatiestatus van de overlay (via setAttribute) |
| `data-hx-toast-container`   | `HxToast`           | `<div data-hx-toast-container="">` — wrapper voor toastinhoud                          |
| `data-hx-toast-content`     | `HxToast`           | `<div data-hx-toast-content="">` — rij met pictogram + bericht                               |
| `data-hx-toast-content-icon` | `HxToast`          | `<span data-hx-toast-content-icon="">` — typepictogram                                  |
| `data-hx-toast-content-message` | `HxToast`       | `<span data-hx-toast-content-message="">` — berichttekst                            |
| `data-hx-toast-buttons`     | `HxToast`           | `<div data-hx-toast-buttons="">` — rij met footerknoppen                               |
| `data-hx-toast-dismiss-bar` | `HxToast`           | `<div data-hx-toast-dismiss-bar="">` — voortgangsbalk voor automatisch sluiten                    |
| `data-hx-toast-dismiss`     | `HxToast`           | `el.setAttribute('data-hx-toast-dismiss', 'dismissing')` — animatiestatus van sluiten  |
| `data-hx-alert-container`   | `HxAlert`           | `<div data-hx-alert-container="">` — wrapper voor alertinhoud                          |
| `data-hx-alert-content`     | `HxAlert`           | `<div data-hx-alert-content="">` — rij met pictogram + bericht                               |
| `data-hx-alert-content-icon` | `HxAlert`          | `<span data-hx-alert-content-icon="">` — pictogram van het soort                                  |
| `data-hx-alert-content-message` | `HxAlert`       | `<span data-hx-alert-content-message="">` — berichttekst                            |
| `data-hx-alert-buttons`     | `HxAlert`           | `<div data-hx-alert-buttons="">` — rij met footerknoppen                               |
| `data-hx-dialog`            | `HxDialog`          | `<div data-hx-dialog="">` — dialoogmarkering                                           |
| `data-hx-drawer`            | `HxDrawer`          | `<div data-hx-drawer="">` — drawer-markering                                           |

### Popup

| Attribuut                        | Component          | Gebruik                                                                                |
|----------------------------------|--------------------|--------------------------------------------------------------------------------------|
| `data-hx-popup-state`            | `HxPopup`          | `<div data-hx-popup-state="active">` — lifecycle-status van de popup (via setAttribute)      |
| `data-hx-popup-avoid-transition` | `HxPopup`          | `el.setAttribute('data-hx-popup-avoid-transition', '')` — slaat open-/sluitanimatie over |
| `data-hx-popup-for-select`       | `HxSelect`         | `<div data-hx-popup-for-select="">` — gescoped voor select-popup                         |
| `data-hx-popup-for-m-select`     | `HxMSelect`        | `<div data-hx-popup-for-m-select="">` — gescoped voor m-select-popup                     |
| `data-hx-popup-for-actions`      | `HxActions`        | `<div data-hx-popup-for-actions="">` — gescoped voor actions-popup                       |
| `data-hx-popup-for-dtp`          | `HxDateTimePicker` | `<div data-hx-popup-for-dtp="">` — gescoped voor datetime-picker-popup                   |
| `data-hx-popup-for-table-sort`   | `HxTable`          | `<div data-hx-popup-for-table-sort="">` — gescoped voor de sorteerpopup van de tabel             |
| `data-hx-popup-for-table-filter` | `HxTable`          | `<div data-hx-popup-for-table-filter="">` — gescoped voor de filterpopup van de tabel         |

### Table

| Attribuut | Component | Gebruik |
|-----------|-----------|-------|
| `data-hx-table` | `HxTable` | `<div data-hx-table="">` — componentmarkering |
| `data-hx-table-layout` | `HxTableLayout` | raster-templatecontainer |
| `data-hx-table-header` / `data-hx-table-body` | `HxTableHeader` / `HxTableBody` | koppen / bodycontainers |
| `data-hx-table-header-cell` / `data-hx-table-body-cell` | cell components | individuele kop-/bodycellen |
| `data-hx-table-header-start-row` / `-start-column` / `-end-row` / `-end-column` | header cells | rasterplaatsing van de cel |
| `data-hx-table-body-start-row` / `-start-column` / `-end-row` / `-end-column` | body cells | rasterplaatsing van de cel |
| `data-hx-table-cell-start-row` / `-start-column` / `-end-row` / `-end-column` | all cells | rasterplaatsingswaarden (rij-/kolomnummers); de sticky-offsetberekening leest ze |
| `data-hx-table-cell-sticky` / `-sticky-left` / `-sticky-right` / `-sticky-top` | cells | markeringen voor vaste randen |
| `data-hx-table-cell-first-sticky-right` / `-last-sticky-left` | cells | de eerste / laatste kolom van het vaste bereik; waar de schaduw van de vaste rand wordt getekend |
| `data-hx-table-cell-block-end` / `-inline-end` | body cells | laatste rij / laatste kolom van het bodyblok; symmetrie-placeholders voor randstyling |
| `data-hx-table-cell-last-row` | body cells | aanwezig op cellen van de laatste bodyrij |
| `data-hx-table-cell-z-index` | body cells | stapelvolgordewaarde voor vaste cellen |
| `data-hx-table-cell-row-grid-line` / `-column-grid-line` | cells | zichtbaarheid van rasterlijnen |
| `data-hx-table-cell-odd-row` / `-even-row` / `-stripe-row` | cells | rijstrepen |
| `data-hx-table-body-nested-cell` / `-nested-row-expanded` | body cells | geneste-rij-status |
| `data-hx-table-nested-row-collapsed` / `-nested-row-expanded` | body rows | markering voor samengevouwen / uitgeklapte geneste rij op de rijwrapper |
| `data-hx-table-body-group-cell` / `-group-full-line-cell` | body cells | groeprijen |
| `data-hx-table-nested-row-operator` / `-operator-expand` / `-operator-collapse` | nested row operator | knop voor uitklappen/samenvouwen |
| `data-hx-table-row-index` / `-row-index-label` / `-row-number` | row index column | rijnummering |
| `data-hx-table-header-assist-empty-cell` / `data-hx-table-body-assist-empty-cell` | auto-filled cell | placeholders voor gaten |
| `data-hx-table-body-no-data-cell` | empty body | "no data"-cel |
| `data-hx-table-toolbar` | `HxTableToolbar` | werkbalkcontainer; rendert alleen wanneer sorteren/filteren/fuzzy is gedeclareerd |
| `data-hx-table-toolbar-criteria` / `-criteria-spacer` | `HxTableToolbarCriteria` | criteriumrij (fuzzy-invoer + sorteer-/filterknoppen) en zijn flexibele spacer |
| `data-hx-table-toolbar-criteria-applied` | `HxTableToolbarCriteriaApplied` | rij met toegepaste criteria (rendert wanneer sorteer-/filtercriteria actief zijn) |
| `data-hx-table-toolbar-fuzzy` | `HxTableToolbarFuzzyInput` | de fuzzyfilterinvoer |
| `data-hx-table-toolbar-button` | toolbar buttons | waarde is `sort` / `filter` / `clear-criteria` |
| `data-hx-table-toolbar-applied-sort` | applied row | badge voor toegepast sorteercriterium (asc/desc-pictogram) |
| `data-hx-table-toolbar-applied-filter` / `-applied-filter-method` | applied row | badge voor toegepast filtercriterium en zijn methodelabel |
| `data-hx-table-sort-columns` / `-sort-column` | sort popup | container voor geordende kolomlijst / één rij per sorteer-kolom |
| `data-hx-table-sort-column-index` / `-sort-column-key` / `-sort-column-button` | sort popup | rijindex, kolomsleutel en asc/desc-schakelaar |
| `data-hx-table-sort-more-column` / `-no-sort-column` | sort popup | select om kolom toe te voegen / label voor lege status |
| `data-hx-table-sort-button` / `-sort-operators` | sort popup | rij met bevestig-/annuleer-/wisknoppen |
| `data-hx-active` | sort popup | markeert de actieve asc/desc-richting op een sorteerrij |
| `data-hx-table-filter-columns` / `-filter-column` | filter popup | container voor geordende kolomlijst / één rij per filterkolom |
| `data-hx-table-filter-column-index` / `-filter-column-key` / `-filter-column-method` / `-filter-column-value` | filter popup | rijindex, kolomsleutel, methodeselector, waarde-editor |
| `data-hx-table-filter-column-button` | filter popup | wisknop per rij |
| `data-hx-table-filter-more-column` / `-no-filter-column` | filter popup | select om kolom toe te voegen / label voor lege status |
| `data-hx-table-filter-button` / `-filter-operators` | filter popup | rij met bevestig-/annuleer-/wisknoppen |
| `data-hx-table-footer` / `-footer-spreader` | `HxTableFooter` | footer en spacer |
| `data-hx-table-content` / `-content-layout` / `-content-sticky` / `-content-v-scroll` | content area | scroll-/sticky-status |

### Tooltip

| Attribuut | Component | Gebruik |
|-----------|-----------|-------|
| `data-hx-tooltip` | `HxTooltip` | rootmarkering |
| `data-hx-tooltip-content` | `HxTooltip` | inhoudselement |
| `data-hx-tooltip-arrow` | `HxTooltip` | pijkelement |
| `data-hx-tooltip-handle` | `HxTooltip` | id van instantiehandle, geschreven op de tooltip `[data-hx-portal-root]` |
| `data-hx-tooltip-position` | `HxTooltip` | opgeloste positie |
| `data-hx-tooltip-status` | `HxTooltip` | `prepare` / `ready` / `located` / `hidden` |
| `data-hx-tooltip-trigger-rtl` | `HxTooltip` | triggerrichting is RTL |
| `data-hx-tooltip-podium` | any component with a `tooltip` prop | geschreven door `usePropsToDomExpose` op elementen met tooltip; een innerlijke tooltiphover stopt de propagatie bij het dichtstbijzijnde podium |

### Tijdelijk

| Attribuut                                 | Component  | Gebruik                                                                                                                                      |
|-------------------------------------------|------------|--------------------------------------------------------------------------------------------------------------------------------------------|
| `data-hx-select-option-temporary-display` | `HxSelect` | `el.setAttribute('data-hx-select-option-temporary-display', 'block')` — bewaart de oorspronkelijke display-waarde voordat een optie tijdens filter wordt verborgen |
| `data-hx-m-select-option-temporary-display` | `HxMSelect` |zelfde mechanisme als `HxSelect`, voor de multi-select-popup                                                                               |
| `data-hx-temporary-paralysis` | `HxPagination` (set), `HxSelect` (honoured) | vergrendelt de activeringspunten van een select zonder visuele uitgeschakelde status — zie [Algemene concepten](/components/common#temporary-paralysis) |
| `data-hx-aemt-<event>` | `DOMUtils` repeated-event guard | tijdelijk attribuut vastgehouden terwijl een bewaakte handler draait (`data-hx-aemt-suppress-error-report=""` schakelt het time-outfoutrapport uit) — zie [Hulpmiddelen](/components/utilities#repeated-event-guard) |

---

## Door gebruiker instelbare attributen

Attributen die je zelf meegeeft om gedeelde styling of gedrag in te schakelen. Sommige (bijvoorbeeld de ingebedde-labelattributen hieronder) worden ook intern door componenten ingesteld voor hun eigen markup, maar de gedeelde data-attribuutcomputers voegen ze niet toe aan gebruikersinhoud. Geef ze als props mee op het element dat je wilt beïnvloeden en de gedeelde data-attribuutcomputers sturen ze ongewijzigd door naar de DOM.

| Attribuut                        | Gebruik                                    |
|----------------------------------|------------------------------------------|
| `data-hx-svg-icon-animation`     | Besturing van pictogramanimatie                   |
| `data-hx-button-min-width`       | Aangepaste minimumbreedte van knop              |
| `data-hx-label-check-msg`        | Berichttekst voor validatiecontrole            |
| `data-hx-label-svg-icon`         | Markering voor labelpictogram; combineer met `data-hx-label-input-embed` voor pictogramlabels in invoer (voeg geen prefix-/suffixmarkeringen toe aan pictogramlabels) |
| `data-hx-label-input-embed`      | Bed een `HxLabel` in binnen een `prefix`/`suffix` van een invoer; werkt samen met `data-hx-label-svg-icon` en de zijmarkeringen hieronder |
| `data-hx-label-input-prefix`     | Markeer een ingebed tekstlabel als deel van een `prefix` van een invoer (vereist `data-hx-label-input-embed`); voegt standaard 8px horizontale padding toe, 4px aan de pictogramgerichte zijde naast een pictogramlabel, en verwijdert dubbele linkerpadding van elk volgend tekstprefixlabel |
| `data-hx-label-input-suffix`     | Markeer een ingebed tekstlabel als deel van een `suffix` van een invoer (vereist `data-hx-label-input-embed`); voegt standaard 8px horizontale padding toe, 4px aan de pictogramgerichte zijde naast een pictogramlabel, en verwijdert dubbele linkerpadding van elk volgend tekstsuffixlabel |
| `data-hx-margin-t`               | Aangepaste bovenmarge                        |
| `data-hx-margin-r`               | Aangepaste rechtermarge                      |
| `data-hx-margin-b`               | Aangepaste ondermarge                     |
| `data-hx-margin-l`               | Aangepaste linkermarge                       |
| `data-hx-flex-cell-grow`         | Groeifactor voor flexcel                    |
| `data-hx-align-self`             | Eigen uitlijning van flex-/gridcel          |
| `data-hx-grid-cell-row`          | Startrij van gridcel                      |
| `data-hx-grid-cell-rows`         | Rijspan van gridcel                       |
| `data-hx-grid-cell-col`          | Startkolom van gridcel                   |
| `data-hx-grid-cell-cols`         | Kolomspan van gridcel                    |
| `data-hx-justify-self`           | Eigen uitlijning van een gridcel             |
| `data-hx-first-element`          | Door gebruiker ingesteld focustarget voor een overlay     |

---

## Styling met data-attributen

Omdat elke component zijn status blootstelt via `data-hx-*`-attributen, kun je een precieze status direct in CSS targeten:

```css
/* Red solid button */
[data-hx-button][data-hx-color="danger"][data-hx-button-variant="solid"] {
    /* custom styles */
}

/* Checked checkbox */
[data-hx-checkbox][data-hx-checkbox-checked] {
    /* custom styles */
}

/* Active tab header */
[data-hx-tab-header][data-hx-tab-active] {
    /* custom styles */
}

/* Collapsed panel body */
[data-hx-panel-body][data-hx-panel-collapsed] {
    display: none;
}
```

De typemarkering van de component (`data-hx-button`, `data-hx-input`, …) staat altijd op het rootelement van de component, dus het is een betrouwbaar selecteranker.
