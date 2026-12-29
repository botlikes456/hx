# Attributi data-hx-*

Tutti i componenti usano attributi `data-hx-*` per selettori CSS e stato interno. Ogni attributo è prodotto dai computer condivisi degli attributi data in `src/utils/props.ts`, guidati da una prop dedicata o da una prop `data-*` passata direttamente:

## HxOmittedDataAttributes

Gestiti **internamente** dai componenti. Esclusi dalle prop pubbliche — impostarli dall'esterno è inefficace perché il componente scrive sempre il proprio valore. Alcuni sono marcatori di tipo (sempre presenti), altri portano stato (presenti solo quando attivi).

### Marcatori di tipo dei componenti

Ogni componente scrive il proprio marcatore di tipo sull'elemento DOM radice come `<div data-hx-xxx="">`.

| Attributo              | Componente                             | Uso                               |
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
| `data-hx-with-check`   | `HxWithCheck` (HOC), `HxTextarea`, `HxUpload` | `<div data-hx-with-check="">` — scritto solo quando è dichiarata una regola `$check` (un `handle` non null) |
| `data-hx-with-check-box` | `HxWithCheck` (HOC) | `<div data-hx-with-check-box="">` — il wrapper di layout dell'HOC, scritto indipendentemente dalla regola |
| `data-hx-with-label-box` | `HxWithLabel` (HOC) | `<div data-hx-with-label-box="">` — il wrapper di layout dell'HOC |
| `data-hx-with-label-row` | `HxWithLabel` (HOC) | `<div data-hx-with-label-row="">` — prima riga che contiene etichetta e icona |
| `data-hx-with-label-text` | `HxWithLabel` (HOC) | `<span data-hx-label="" data-hx-with-label-text="">` — span del testo dell'etichetta |
| `data-hx-with-label-icon` | `HxWithLabel` (HOC) | `<span data-hx-label="" data-hx-with-label-icon="">` — span dell'icona del tooltip |
| `data-hx-with-label-icon-kind` | `HxWithLabel` (HOC) | tipo predefinito dell'icona `required` / `info` / `question`; assente per un'icona personalizzata |

### Radice / portale / tema / lingua

| Attributo             | Componente                                           | Uso                                                                                                                     |
|-----------------------|-----------------------------------------------------|---------------------------------------------------------------------------------------------------------------------------|
| `data-hx-root`        | `HxRoot`                                            | `<div data-hx-root="">` — contenitore più esterno dell'app                                                                         |
| `data-hx-root-handle` | `HxRoot`                                            | `data-hx-root-handle="<id>"` — id univoco di quella radice, usato per limitare un dispatch dei controlli ad essa                               |
| `data-hx-portal-root` | `HxPopupProvider`, `HxOverlayPortalRoot`, `HxTooltipProvider`, `UploadItemGalleryPreview` | `<div data-hx-portal-root="">` — destinazione del portale in `document.body`                                                    |
| `data-hx-overlay-handle` | `HxOverlayPortalRoot`                           | `data-hx-overlay-handle="<id>"` — id dell'istanza di overlay, usato per limitare un dispatch dei controlli a quell'overlay                     |
| `data-hx-theme`       | `HxRoot`, `HxPopupProvider`, `HxOverlayPortalRoot`, `HxTooltipProvider`, `UploadItemGalleryPreview` | `el.setAttribute('data-hx-theme', value)` su `[data-hx-root]` e `[data-hx-portal-root]` — codice del tema corrente, disponibile per i selettori CSS dei consumatori |
| `data-hx-language`    | `HxRoot`, `HxPopupProvider`, `HxOverlayPortalRoot`, `HxTooltipProvider`, `UploadItemGalleryPreview` | `el.setAttribute('data-hx-language', value)` su `[data-hx-root]` e `[data-hx-portal-root]` — lingua corrente           |
| `data-hx-reset-styles` | `HxRoot`                                | `el.setAttribute('data-hx-reset-styles', '')` su `<html>` e `<body>` — applica il reset globale                           |
| `data-hx-origin-pointer-events` | `BodyScrollLock`                              | impostato su `<body>` mentre un livello popup è aperto; salva l'originale valore di `pointer-events` prima di impostarlo a `none`         |
| `data-hx-hierarchy-context` | `HxHierarchyProvider` (radici legate: tabs root, tab header, tab body, panel root, overlay portal root) | scritto da `bind()`; il valore è il nome registrato del contesto, l'elemento porta anche l'handle del contesto con chiave symbol — vedi [Hooks](/components/hooks#usehxhierarchy) |

### Comuni

Questi attributi sono prodotti dalle interfacce di prop condivise (`CommonBorderProps`, `CommonPaddingProps`, `VisibleProps`, `DisabledProps`, ecc.)
e scritti sull'elemento DOM radice di ogni componente tramite `DOMUtils.exposePropsToDOM`, o controllati imperativamente tramite `setAttribute`/
`removeAttribute`.

`DOMUtils.exposePropsToDOM` normalizza i valori prima che raggiungano il DOM, così una prop booleana e la forma ad attributo sono intercambiabili:

- `data-hx-visible`: `true` / `''` / qualsiasi valore diverso da `false` renderizza `''`; solo `false` renderizza `'no'`
- `data-hx-disabled` / `data-hx-readonly`: `true` / `''` renderizza `''`; qualsiasi altro valore (incluso `false`) elimina del tutto l'attributo
- Per questo `data-hx-disabled={disabled}` può passare un booleano grezzo su un elemento interno — è il computer a convertirlo, non React che renderizza `="true"`

| Attributo                 | Componente                                                                                                                                                                                                                                                                                                                           | Uso                                                 |
|---------------------------|-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|-------------------------------------------------------|
| `data-hx-model-path`      | `HxLabel`<br/>`HxBadge`<br/>`HxInput`<br/>`HxFormatInput`<br/>`HxTextarea`<br/>`HxCheckbox`<br/>`HxMCheckbox`<br/>`HxRadio`<br/>`HxMRadio`<br/>`HxSelect`<br/>`HxMSelect`<br/>`HxDateTimePicker`<br/>`HxButton`<br/>`HxActions`<br/>`HxSeparator`<br/>`HxBox`<br/>`HxFlex`<br/>`HxGrid`<br/>`HxPanel`<br/>`HxButtonBar`<br/>`HxTabs`<br/>`HxPagination`<br/>`HxTable`<br/>`HxInputBox` | `ERO.pathOf($model, $field)` — percorso dei dati reattivi     |
| `data-hx-visible`         | `HxLabel`<br/>`HxBadge`<br/>`HxInput`<br/>`HxFormatInput`<br/>`HxTextarea`<br/>`HxCheckbox`<br/>`HxMCheckbox`<br/>`HxRadio`<br/>`HxMRadio`<br/>`HxSelect`<br/>`HxMSelect`<br/>`HxDateTimePicker`<br/>`HxButton`<br/>`HxActions`<br/>`HxUpload`<br/>`HxSeparator`<br/>`HxBox`<br/>`HxFlex`<br/>`HxGrid`<br/>`HxPanel`<br/>`HxButtonBar`<br/>`HxTabs`<br/>`HxTable`<br/>`HxInputBox`     | `''` quando visibile, `'no'` quando nascosto                 |
| `data-hx-disabled`        | `HxLabel`<br/>`HxInput`<br/>`HxFormatInput`<br/>`HxTextarea`<br/>`HxCheckbox`<br/>`HxMCheckbox`<br/>`HxRadio`<br/>`HxMRadio`<br/>`HxSelect`<br/>`HxMSelect`<br/>`HxDateTimePicker`<br/>`HxButton`<br/>`HxActions`<br/>`HxUpload`<br/>`UploadButton`<br/>`UploadGallery`<br/>`UploadDnd`<br/>`HxInputBox`                                                      | `(void 0)` quando abilitato, `''` quando disabilitato           |
| `data-hx-readonly`        | `HxInput`, `HxFormatInput`, `HxTextarea`, `HxInputBox`                                                                                                                                                                                                                                                                              | `(void 0)` quando non readonly, `''` quando readonly      |
| `data-hx-focus`           | `HxSelect`, `HxDateTimePicker`                                                                                                                                                                                                                                                                                                      | `el.setAttribute('data-hx-focus', '')` all'apertura del popup  |
| `data-hx-hover`           | `HxActions`, `HxCheckbox`, `HxRadio`, `HxSelect`, `HxDateTimePicker`                                                                                                                                                                                                                                                                 | `el.setAttribute('data-hx-hover', '')` al mouse enter |
| `data-hx-color`           | `HxLabel`, `HxButton`, `HxCallout`, `HxSeparator`, `HxToast`                                                                                                                                                                                                                                                                        | valore della prop `{color}`                                  |
| `data-hx-border`          | `HxBox`, `HxFlex`, `HxGrid`, `HxPanel`, `HxTabs`                                                                                                                                                                                                                                                                                    | `''` quando la prop `border` è true, assente altrimenti     |
| `data-hx-border-color`    | `HxActions`                                                                                                                                                                                                                                                                                                                         | `{color}` — colore del bordo                              |
| `data-hx-border-radius`   | `HxLabel`, `HxBox`, `HxFlex`, `HxGrid`, `HxPanel`, `HxActions`, `HxTabs`, `HxBadge`                                                                                                                                                                                                                                                            | `"atomic"`, `"round"` (solo HxBadge, metà dell'altezza del badge) o il valore della prop `borderRadius`          |
| `data-hx-padding-x`       | `HxLabel`, `HxBox`, `HxFlex`, `HxGrid`, `HxTabs`                                                                                                                                                                                                                                                                                    | valore della prop `{paddingX}`                               |
| `data-hx-padding-y`       | `HxLabel`                                                                                                                                                                                                                                                                                                                           | valore della prop `{paddingY}`                               |
| `data-hx-padding-t`       | `HxBox`, `HxFlex`, `HxGrid`, `HxTabs`                                                                                                                                                                                                                                                                                               | valore della prop `{paddingT}`                               |
| `data-hx-padding-b`       | `HxBox`, `HxFlex`, `HxGrid`, `HxTabs`                                                                                                                                                                                                                                                                                               | valore della prop `{paddingB}`                               |
| `data-hx-margin-x`        | `HxSeparator`                                                                                                                                                                                                                                                                                                                       | valore della prop `{marginX}`                                |
| `data-hx-margin-y`        | `HxSeparator`                                                                                                                                                                                                                                                                                                                       | valore della prop `{marginY}`                                |
| `data-hx-cell-gap-x`      | `HxFlex`, `HxGrid`, `HxMRadio`, `HxMCheckbox`                                                                                                                                                                                                                                                                                       | valore della prop `{gapX}`                                   |
| `data-hx-cell-gap-y`      | `HxFlex`, `HxGrid`, `HxMRadio`, `HxMCheckbox`                                                                                                                                                                                                                                                                                       | valore della prop `{gapY}`                                   |
| `data-hx-justify-items`   | `HxGrid`                                                                                                                                                                                                                                                                                                                            | valore della prop `{justifyItems}`                           |
| `data-hx-justify-content` | `HxFlex`, `HxGrid`                                                                                                                                                                                                                                                                                                                  | valore della prop `{justifyContent}`                         |
| `data-hx-align-items`     | `HxFlex`, `HxGrid`                                                                                                                                                                                                                                                                                                                  | valore della prop `{alignItems}`                             |
| `data-hx-align-content`   | `HxFlex`, `HxGrid`                                                                                                                                                                                                                                                                                                                  | valore della prop `{alignContent}`                           |
| `data-hx-min-width`       | `HxWidthConstrainedProps`                                                                                                                                                                                                                                                                                                           | valore della prop `{minWidth}`                               |
| `data-hx-width`           | `HxWidthConstrainedProps`, `HxOverlay`                                                                                                                                                                                                                                                                                              | valore della prop `{width}`                                  |
| `data-hx-max-width`       | `HxWidthConstrainedProps`                                                                                                                                                                                                                                                                                                           | valore della prop `{maxWidth}`                               |
| `data-hx-min-height`      | `HxHeightConstrainedProps`                                                                                                                                                                                                                                                                                                          | valore della prop `{minHeight}`                              |
| `data-hx-height`          | `HxHeightConstrainedProps`, `HxOverlay`                                                                                                                                                                                                                                                                                             | valore della prop `{height}`                                 |
| `data-hx-max-height`      | `HxHeightConstrainedProps`, `HxOverlay`                                                                                                                                                                                                                                                                                             | valore della prop `{maxHeight}`                              |
| `data-hx-checked`         | `HxCheckMessage`                                                                                                                                                                                                                                                 | `warn` o `error` mentre un messaggio è mostrato, rimosso quando il controllo passa |

### Icona SVG

| Attributo               | Componente                                            | Uso                                                      |
|-------------------------|------------------------------------------------------|------------------------------------------------------------|
| `data-hx-svg-icon-name` | Tutti i 62 componenti icona sotto `src/components/icons/` | `<svg data-hx-svg-icon-name="calendar">` — identificatore dell'icona |

### Label

| Attributo                         | Componente                | Uso                                                                             |
|-----------------------------------|--------------------------|-----------------------------------------------------------------------------------|
| `data-hx-label-text`              | `HxLabel`                | `<span data-hx-label-text="...">` — contenuto del testo dell'etichetta                            |
| `data-hx-label-opaque`            | `HxLabel`                | `<span data-hx-label-opaque="">` — sfondo opaco quando la prop `opaque` è true   |
| `data-hx-label-text-indent`       | `HxLabel`                | `<span data-hx-label-text-indent="">` — testo indentato quando la prop `indent` è true  |
| `data-hx-label-clickable`         | `HxLabel`                | `<span data-hx-label-clickable="">` — cursore pointer quando la prop `clickable` è impostata |
| `data-hx-label-hoverable`         | `HxLabel`                | `<span data-hx-label-hoverable="">` — effetto hover quando la prop `hoverable` è impostata   |
| `data-hx-label-active`            | `HxLabel`, `HxSelect`    | `<span data-hx-label-active="">` — stato active/selezionato                          |
| `data-hx-label-input-placeholder` | `HxInputBox`, `HxSelect` | `<span data-hx-label-input-placeholder="">` — testo segnaposto dentro l'input       |
| `data-hx-label-single-line-ellipsis` | `HxInputBox`, `HxSelect`, `HxMSelect` | `<span data-hx-label-single-line-ellipsis="">` — ritaglia etichetta/segnaposto su una riga con puntini di sospensione |

### Badge

| Attributo                     | Componente | Uso                                                                                 |
|-------------------------------|-----------|---------------------------------------------------------------------------------------|
| `data-hx-badge-variant`       | `HxBadge` | `<span data-hx-badge-variant="solid">` — variante dalla prop `variant`                  |
| `data-hx-badge-size`          | `HxBadge` | `<span data-hx-badge-size="sm">` — dimensione dalla prop `size`                              |
| `data-hx-border-radius`       | `HxBadge` | `<span data-hx-border-radius="round">` — raggio del bordo dalla prop `borderRadius`, `"round"` = metà dell'altezza del badge |

### Input

| Attributo             | Componente    | Uso                                                  |
|-----------------------|--------------|--------------------------------------------------------|
| `data-hx-input-box`   | `HxInputBox` | `<div data-hx-input-box="">` — wrapper dell'input           |
| `data-hx-input-inbox` | `HxInputBox` | `<input data-hx-input-inbox="">` — elemento input interno |

### Textarea

| Attributo                           | Componente    | Uso                                                                      |
|-------------------------------------|--------------|----------------------------------------------------------------------------|
| `data-hx-textarea-box`              | `HxTextarea` | `<div data-hx-textarea-box="">` — wrapper della textarea                         |
| `data-hx-textarea-rows`             | `HxTextarea` | `<textarea data-hx-textarea-rows="3">` — numero di righe dalla prop `rows`        |
| `data-hx-textarea-max-rows`         | `HxTextarea` | `<textarea data-hx-textarea-max-rows="10">` — righe massime dalla prop `autoRows` |
| `data-hx-textarea-resize`           | `HxTextarea` | `<textarea data-hx-textarea-resize="both">` — ridimensionamento dalla prop `resize`    |
| `data-hx-textarea-placeholder`      | `HxTextarea` | `<span data-hx-textarea-placeholder="">` — overlay del segnaposto             |
| `data-hx-label-textarea-char-limit` | `HxTextarea` | `<span data-hx-label-textarea-char-limit="">` — contatore del limite di caratteri    |

### Checkbox / MCheckbox

| Attributo                      | Componente     | Uso                                                                                 |
|--------------------------------|---------------|---------------------------------------------------------------------------------------|
| `data-hx-checkbox-checked`     | `HxCheckbox`  | `<div data-hx-checkbox-checked="">` — stato selezionato                                   |
| `data-hx-checkbox-curtain`     | `HxCheckbox`  | `<span data-hx-checkbox-curtain="">` — elemento dell'animazione a tendina                      |
| `data-hx-checkbox-icon`        | `HxCheckbox`  | `<svg data-hx-checkbox-icon="">` — icona di spunta, dimensionata dalle regole della checkbox            |
| `data-hx-m-checkbox-direction` | `HxMCheckbox` | `<div data-hx-m-checkbox-direction="dir-x">` — direzione di layout dalla prop `direction` |
| `data-hx-m-checkbox-lanes`     | `HxMCheckbox` | `<div data-hx-m-checkbox-lanes="3">` — numero di corsie, 1–10, da `lanes`            |

### Radio / MRadio

| Attributo                   | Componente  | Uso                                                          |
|-----------------------------|------------|----------------------------------------------------------------|
| `data-hx-radio-checked`     | `HxRadio`  | `<div data-hx-radio-checked="">` — stato selezionato               |
| `data-hx-radio-curtain`     | `HxRadio`  | `<span data-hx-radio-curtain="">` — elemento dell'animazione a tendina  |
| `data-hx-m-radio-direction` | `HxMRadio` | `<div data-hx-m-radio-direction="dir-x">` — direzione di layout   |
| `data-hx-m-radio-lanes`     | `HxMRadio` | `<div data-hx-m-radio-lanes="3">` — numero di corsie, 1–10      |

### Select

| Attributo                | Componente  | Uso                                                                                                        |
|--------------------------|------------|--------------------------------------------------------------------------------------------------------------|
| `data-hx-select-icon`    | `HxSelect` | `<button data-hx-select-icon="caret-down">` / `<button data-hx-select-icon="clear">` — icone caret e clear |
| `data-hx-select-input-label` | `HxSelect` | `<span data-hx-select-input-label="">` — lo span dell'etichetta selezionata nel trigger |
| `data-hx-select-options` | `HxSelect` | `<div data-hx-select-options="">` — contenitore delle opzioni nel popup                                               |
| `data-hx-select-option`  | `HxSelect` | `<span data-hx-select-option="">` — singole voci di opzione nel popup                                         |
| `data-hx-select-option-value` | `HxSelect` | `<span data-hx-select-option-value="us">` — il `value` dell'opzione                                             |
| `data-hx-select-input`   | `HxSelect` | `<input data-hx-select-input="">` — l'input di filtro dentro il popup                                        |

### MSelect

| Attributo                          | Componente   | Uso                                                                        |
|------------------------------------|-------------|------------------------------------------------------------------------------|
| `data-hx-m-select-input-label`     | `HxMSelect` | `<span data-hx-m-select-input-label="">` — span dell'etichetta selezionata nel trigger |
| `data-hx-m-select-input-label-more`| `HxMSelect` | `<span data-hx-m-select-input-label-more="">` — il badge di overflow `+N`       |
| `data-hx-m-select-input-options`   | `HxMSelect` | `<span data-hx-m-select-input-options="">` — elenco dei badge nel trigger        |
| `data-hx-m-select-input-options-compact` | `HxMSelect` | presente quando il trigger renderizza in modalità compatta                       |
| `data-hx-m-select-input`           | `HxMSelect` | `<input data-hx-m-select-input="">` — l'input di filtro dentro il popup       |
| `data-hx-m-select-icon`            | `HxMSelect` | `<button data-hx-m-select-icon="caret-down">` — bottone caret                 |
| `data-hx-m-select-options`         | `HxMSelect` | `<div data-hx-m-select-options="">` — contenitore delle opzioni nel popup             |
| `data-hx-m-select-option`          | `HxMSelect` | `<span data-hx-m-select-option="">` — singole voci di opzione nel popup       |
| `data-hx-m-select-option-value`    | `HxMSelect` | `<span data-hx-m-select-option-value="us">` — il `value` dell'opzione           |

### Options-Label

| Attributo                        | Componente       | Uso                                                                     |
|----------------------------------|-----------------|---------------------------------------------------------------------------|
| `data-hx-options-label-state`    | `HxOptionsLabel` | `loading` / `no-options` / `no-value` / `option-not-found` / `some-option-not-found` / `option-found` |
| `data-hx-options-label-value`    | `HxOptionsLabel` | il valore del modello collegato (valori di array uniti con `,`)                      |
| `data-hx-options-label-separator`| `HxOptionsLabel` | `<span data-hx-options-label-separator="">` — `,` tra le etichette risolte  |

### DateTimePicker

| Attributo           | Componente          | Uso                                                                                                   |
|---------------------|--------------------|---------------------------------------------------------------------------------------------------------|
| `data-hx-dtp-icon`  | `HxDateTimePicker` | `<button data-hx-dtp-icon="calendar">` / `<button data-hx-dtp-icon="clear">` — icone calendario e clear |
| `data-hx-dtp-panel` | `HxDateTimePicker` | `<div data-hx-dtp-panel="">` — contenitore del pannello popup                                                    |
| `data-hx-dtp-panel-header` / `-footer` / `-time` | `HxDateTimePicker` | barra di intestazione del popup, barra del piè di pagina (Today / clear / OK), riga di input orario                     |
| `data-hx-dtp-panel-days` / `-months` / `-years` | `HxDateTimePicker` | contenitore del pannello giorni / mesi / anni                                                  |
| `data-hx-dtp-panel-days-header-separator` | `HxDateTimePicker` | la regola tra l'intestazione dei giorni della settimana e la griglia dei giorni                                  |
| `data-hx-dtp-panel-weekday-label` | `HxDateTimePicker` | etichetta di colonna del giorno della settimana; il valore è la chiave del giorno (ad esempio `mon`)                            |
| `data-hx-dtp-panel-weekend` | `HxDateTimePicker` | marca le colonne e le celle dei giorni del weekend                                             |
| `data-hx-dtp-panel-btn` | `HxDateTimePicker` | bottoni di intestazione e piè di pagina: `prev-year`, `prev-month`, `month`, `year`, `next-month`, `next-year`, `today`, `clear`, `confirm` |
| `data-hx-dtp-panel-day-era` / `-month-era` / `-year-era` | `HxDateTimePicker` | span inline dentro un'etichetta di cella con il nome dell'era per quella data         |
| `data-hx-dtp-panel-month-eras` / `-year-eras` | `HxDateTimePicker` | span inline con nomi di era alternativi uniti da ` / ` (confini di era) |
| `data-hx-dtp-panel-day-gregory` / `-month-gregory` / `-year-gregory` | `HxDateTimePicker` | su ogni cella della griglia; il valore è la chiave gregoriana della cella (giorno-del-mese / mese / numero dell'anno) |
| `data-hx-dtp-panel-day-bc` / `-month-bc` | `HxDateTimePicker` | marca le celle BCE nei pannelli giorni / mesi                                             |
| `data-hx-dtp-panel-day-y10k` / `-month-y10k` | `HxDateTimePicker` | marca le celle oltre l'anno 9999                                                            |
| `data-hx-dtp-panel-days-visible` / `-months-visible` / `-years-visible` | `HxDateTimePicker` | stato di visualizzazione del pannello durante il cambio: `hide` / `prepare` / `show`     |
| `data-hx-dtp-panel-state-day` / `-state-month` / `-state-year` | `HxDateTimePicker` | il giorno / mese / anno su cui poggia l'evidenziazione della griglia                     |
| `data-hx-dtp-panel-model-day` / `-model-month` / `-model-year` | `HxDateTimePicker` | marca la cella corrispondente al giorno / mese / anno del valore del modello           |
| `data-hx-dtp-panel-this-month` | `HxDateTimePicker` | marca le celle dei giorni appartenenti al mese visualizzato                                        |
| `data-hx-dtp-panel-time-input` | `HxDateTimePicker` | un input di parte oraria: il valore è `hour` / `minute` / `second`                                |
| `data-hx-dtp-panel-time-separator` | `HxDateTimePicker` | regola decorativa di 1px all'inizio della riga orario                                        |
| `data-hx-dtp-panel-time-colon` | `HxDateTimePicker` | l'etichetta `:` tra gli input delle parti orarie                                                  |
| `data-hx-dtp-panel-time-has-minute` / `-time-has-second` | `HxDateTimePicker` | presente quando il formato include la parte minuto / secondo              |
| `data-hx-dtp-panel-footer-separator` | `HxDateTimePicker` | elemento separatore dentro la barra del piè di pagina                                                 |

### Button

| Attributo                       | Componente                                                   | Uso                                                                        |
|---------------------------------|-------------------------------------------------------------|------------------------------------------------------------------------------|
| `data-hx-button-variant`        | `HxButton`                                                  | `<button data-hx-button-variant="outline">` — variante dalla prop `variant`    |
| `data-hx-button-text-uppercase` | `HxButton`                                                  | `<button data-hx-button-text-uppercase="">` — trasformazione in maiuscolo       |
| `data-hx-button-input-embed`    | `HxSelect`, `HxDateTimePicker`                              | `<button data-hx-button-input-embed="">` — bottone icona incorporato dentro l'input |
| `data-hx-button-svg-icon`       | `HxActions`, `HxPagination`, `HxSelect`, `HxDateTimePicker` | `<button data-hx-button-svg-icon="">` — bottone icona solo SVG                 |

### Actions

| Attributo                 | Componente   | Uso                                                           |
|---------------------------|-------------|-----------------------------------------------------------------|
| `data-hx-actions-options` | `HxActions` | `<div data-hx-actions-options="">` — contenitore delle opzioni nel popup |

### Upload

| Attributo                          | Componente                                          | Uso                                                                   |
|------------------------------------|----------------------------------------------------|-------------------------------------------------------------------------|
| `data-hx-upload-trigger`           | `UploadButton`, `UploadGallery`, `UploadDnd` | `<div data-hx-upload-trigger="">` — wrapper del trigger                     |
| `data-hx-upload-error-msg`         | `HxUploadError`                                    | `<span data-hx-upload-error-msg="">` — messaggio di errore                    |
| `data-hx-upload-dnd-icon`          | `UploadDnd`                                      | `<span data-hx-upload-dnd-icon="">` — icona drag-and-drop                |
| `data-hx-upload-dnd-label`         | `UploadDnd`                                      | `<span data-hx-upload-dnd-label="">` — testo di upload drag-and-drop        |
| `data-hx-upload-dnd-desc`          | `UploadDnd`                                      | `<span data-hx-upload-dnd-desc="">` — testo descrittivo drag-and-drop    |
| `data-hx-upload-dnd-bottom-border` | `UploadDnd`                                      | `<div data-hx-upload-dnd-bottom-border="">` — decorazione del bordo inferiore  |
| `data-hx-upload-files`             | `UploadButton`, `UploadDnd`                    | `<div data-hx-upload-files="">` — contenitore dell'elenco file                   |
| `data-hx-upload-file`              | `UploadItemGallery`, `UploadItemList`          | `<div data-hx-upload-file="">` — elemento file individuale                   |
| `data-hx-upload-file-error`        | `UploadItemGallery`, `UploadItemList`          | `<div data-hx-upload-file-error="">` — elemento file con errore             |
| `data-hx-upload-file-details`      | `UploadItemList`                                 | `<div data-hx-upload-file-details="">` — sezione dei dettagli del file           |
| `data-hx-upload-file-name`         | `UploadItemList`                                 | `<span data-hx-upload-file-name="">` — nome del file                        |
| `data-hx-upload-file-ext-name`     | `UploadItemList`                                 | `<span data-hx-upload-file-ext-name="">` — estensione del file               |
| `data-hx-upload-file-size`         | `UploadItemList`                                 | `<span data-hx-upload-file-size="">` — dimensione del file                        |
| `data-hx-upload-file-upload`       | `UploadItemList`, `UploadItemGallery`          | `<button data-hx-upload-file-upload="">` — bottone retry upload          |
| `data-hx-upload-file-download`     | `UploadItemList`, `UploadItemGallery`          | `<button data-hx-upload-file-download="">` — bottone download            |
| `data-hx-upload-file-preview`      | `UploadItemGallery`                              | `<button data-hx-upload-file-preview="">` — bottone anteprima              |
| `data-hx-upload-file-delete`       | `UploadItemList`, `UploadItemGallery`          | `<button data-hx-upload-file-delete="">` — bottone elimina                |
| `data-hx-upload-file-uploading`    | `UploadItemList`                                 | `<span data-hx-upload-file-uploading="">` — icona dello stato di upload        |
| `data-hx-upload-file-action`       | `UploadItemList`                                 | `<span data-hx-upload-file-action="">` — riga che avvolge i bottoni di azione |
| `data-hx-upload-file-percentage`   | `UploadItemGallery`, `UploadItemList`          | `<span data-hx-upload-file-percentage="">` — percentuale di avanzamento upload |
| `data-hx-upload-file-error-msg`    | `UploadItemGallery`, `UploadItemList`          | `<span data-hx-upload-file-error-msg="">` — messaggio di errore per file      |
| `data-hx-upload-file-thumbnail`    | `UploadItemGallery`                              | `<div data-hx-upload-file-thumbnail="">` — contenitore della miniatura          |
| `data-hx-upload-file-icon`         | `UploadItemGallery`                              | `<span data-hx-upload-file-icon="">` — icona segnaposto per file non immagine  |
| `data-hx-upload-file-image`        | `UploadItemGallery`                              | `<img data-hx-upload-file-image="">` — immagine miniatura                  |
| `data-hx-upload-gallery-icon`      | `UploadGallery`                                  | `<span data-hx-upload-gallery-icon="">` — icona del trigger gallery          |
| `data-hx-upload-gallery-label`     | `UploadGallery`                                  | `<span data-hx-upload-gallery-label="">` — testo del trigger gallery         |
| `data-hx-upload-preview-backdrop`  | `UploadItemGalleryPreview`                       | `<div data-hx-upload-preview-backdrop="">` — sfondo modale             |
| `data-hx-upload-preview-state`     | `UploadItemGalleryPreview`                       | `<div data-hx-upload-preview-state="active">` — stato del modale di anteprima     |
| `data-hx-upload-preview-content`   | `UploadItemGalleryPreview`                       | `<div data-hx-upload-preview-content="">` — contenitore del contenuto dell'anteprima   |
| `data-hx-upload-preview-ratio`     | `UploadItemGalleryPreview`                       | `<div data-hx-upload-preview-ratio="1">` — rapporto di zoom dell'anteprima    |
| `data-hx-upload-preview-rect`      | `UploadItemGalleryPreview`                       | `<div data-hx-upload-preview-rect="">` — limiti del rettangolo di anteprima            |
| `data-hx-upload-preview-rect-image`| `UploadItemGalleryPreview`                       | `<div data-hx-upload-preview-rect-image="">` — l'elemento immagine con zoom |
| `data-hx-upload-preview-action`    | `UploadItemGalleryPreview`                       | `<div data-hx-upload-preview-action="">` — riga di azioni del piè di pagina dell'anteprima |

`data-hx-upload-color` è stato rimosso: l'upload scrive ora il condiviso `data-hx-color` (tramite la prop `color` attraverso il proprio computer). `data-hx-upload-variant` viene ancora scritto dalla prop `variant`.

### Separator

| Attributo                     | Componente     | Uso                                                             |
|-------------------------------|---------------|-------------------------------------------------------------------|
| `data-hx-separator-direction` | `HxSeparator` | `<div data-hx-separator-direction="dir-x">` — orizzontale/verticale |
| `data-hx-separator-size`      | `HxSeparator` | `<div data-hx-separator-size="sm">` — lunghezza della linea o altezza       |

### Callout

| Attributo                    | Componente   | Uso                                                          |
|------------------------------|-------------|----------------------------------------------------------------|
| `data-hx-callout-background` | `HxCallout` | `<div data-hx-callout-background="">` — area di sfondo        |
| `data-hx-callout-content`    | `HxCallout` | `<div data-hx-callout-content="">` — area del contenuto              |
| `data-hx-callout-icon`       | `HxCallout` | `<div data-hx-callout-icon="">` — area dell'icona                    |

Il colore del callout non ha un attributo proprio — `kind` si risolve in un colore della palette, che il componente scrive come
`data-hx-color` su `data-hx-callout-background`.

### Flex / Grid

| Attributo                | Componente | Uso                                                         |
|--------------------------|-----------|---------------------------------------------------------------|
| `data-hx-flex-direction` | `HxFlex`  | `<div data-hx-flex-direction="dir-x">` — direzione riga/colonna |
| `data-hx-flex-wrap`      | `HxFlex`  | `<div data-hx-flex-wrap="">` — wrapping abilitato               |
| `data-hx-grid-columns`   | `HxGrid`  | `<div data-hx-grid-columns="12">` — numero di colonne              |

### Panel

| Attributo                       | Componente                | Uso                                                                   |
|---------------------------------|--------------------------|-------------------------------------------------------------------------|
| `data-hx-panel-collapsible`     | `HxPanel`                | `<div data-hx-panel-collapsible="">` — pannello comprimibile                |
| `data-hx-panel-collapsed`       | `HxPanel`                | `<div data-hx-panel-collapsed="">` — stato compresso (tramite setAttribute) |
| `data-hx-panel-header`          | `HxPanelHeader`          | `<div data-hx-panel-header="">` — contenitore dell'intestazione                      |
| `data-hx-panel-title`           | `HxPanelHeader`          | `<span data-hx-panel-title="">` — testo del titolo                            |
| `data-hx-panel-collapse-button` | `HxPanelHeader`          | `<button data-hx-panel-collapse-button="">` — toggle di compressione           |
| `data-hx-panel-body`            | `HxPanelBody`, `HxPanel` | `<div data-hx-panel-body="">` — contenitore del corpo                          |

### Tabs

| Attributo                              | Componente                  | Uso                                                                                   |
|----------------------------------------|----------------------------|-----------------------------------------------------------------------------------------|
| `data-hx-tabs-active-mark`             | `HxTabs`                   | `el.setAttribute('data-hx-tabs-active-mark', '')` — marca la posizione dell'indicatore della scheda attiva |
| `data-hx-tabs-active-index`            | `HxTabs`                   | `el.setAttribute('data-hx-tabs-active-index', '2')` — indice della scheda attiva                  |
| `data-hx-tab-active`                   | `HxTabHeader`, `HxTabBody` | `el.setAttribute('data-hx-tab-active', '')` — marcatore della scheda attiva                         |
| `data-hx-tabs-header`                  | `HxTabsHeader`             | `<div data-hx-tabs-header="">` — contenitore delle intestazioni delle schede                                  |
| `data-hx-tab-header`                   | `HxTabHeader`              | `<div data-hx-tab-header="">` — intestazione della singola scheda                                   |
| `data-hx-tabs-body`                    | `HxTabsBody`               | `<div data-hx-tabs-body="">` — contenitore dei corpi delle schede                                     |
| `data-hx-tab-body`                     | `HxTabBody`                | `<div data-hx-tab-body="">` — corpo della singola scheda                                       |
| `data-hx-tab-mark`                     | `HxTabHeader`, `HxTabBody` | `<div data-hx-tab-mark="0">` — marcatore dell'indice della scheda                                         |
| `data-hx-tab-index`                    | `HxTabHeader`, `HxTabBody` | `<div data-hx-tab-index="0">` — indice della scheda                                               |
| `data-hx-tabs-header-active-indicator` | `HxTabsHeader`             | `<div data-hx-tabs-header-active-indicator="">` — indicatore sottolineato della scheda attiva        |
| `data-hx-tabs-header-more-tab`         | `HxTabsHeader`             | `<div data-hx-tabs-header-more-tab="">` — scheda "more" di overflow                           |
| `data-hx-tabs-state-indicator`         | `HxTabs` (internal)        | `<div data-hx-tabs-state-indicator="">` — elemento di stato interno dentro il contenuto; porta `data-hx-tabs-active-mark` / `data-hx-tabs-active-index` |

### Pagination

| Attributo                              | Componente      | Uso                                                              |
|----------------------------------------|----------------|--------------------------------------------------------------------|
| `data-hx-pagination-total-pages`       | `HxPagination` | `<span data-hx-pagination-total-pages="10">` — pagine totali         |
| `data-hx-pagination-total-items`       | `HxPagination` | `<span data-hx-pagination-total-items="">` — visualizzazione degli elementi totali   |
| `data-hx-pagination-total-items-key1`  | `HxPagination` | `<span data-hx-pagination-total-items-key1="">` — chiave i18n "Total" |
| `data-hx-pagination-total-items-key2`  | `HxPagination` | `<span data-hx-pagination-total-items-key2="">` — chiave i18n "Items" |
| `data-hx-pagination-page-size`         | `HxPagination` | `<span data-hx-pagination-page-size="">` — selettore della dimensione di pagina      |
| `data-hx-pagination-page-number`       | `HxPagination` | `<div data-hx-pagination-page-number="">` — numero di pagina corrente    |
| `data-hx-pagination-page-number-slash` | `HxPagination` | `<span data-hx-pagination-page-number-slash="">` — chiave i18n "/"    |
| `data-hx-pagination-total-comma-key`   | `HxPagination` | `<span data-hx-pagination-total-comma-key="">` — chiave i18n ","      |
| `data-hx-pagination-page-size-value`   | `HxPagination` | `<span data-hx-pagination-page-size-value="">` — valore della dimensione di pagina   |
| `data-hx-pagination-per-page-key`      | `HxPagination` | `<span data-hx-pagination-per-page-key="">` — chiave i18n "/ Page"    |
| `data-hx-pagination-total-items-value` | `HxPagination` | `<span data-hx-pagination-total-items-value="">` — conteggio totale     |
| `data-hx-pagination-previous-page`     | `HxPagination` | `<button data-hx-pagination-previous-page="">` — pagina precedente         |
| `data-hx-pagination-next-page`         | `HxPagination` | `<button data-hx-pagination-next-page="">` — pagina successiva             |
| `data-hx-pagination-loading`           | `HxPagination` | `<div data-hx-pagination-loading="">` — overlay di caricamento             |
| `data-hx-pagination-loading-position`  | `HxPagination` | `"start"` / `"end"` — posizione dello spinner                               |
| `data-hx-pagination-loading-state`     | `HxPagination` | `"on"` — overlay attivo mentre una callback di cambiamento è in corso        |

### Overlay

| Attributo                   | Componente           | Uso                                                                               |
|-----------------------------|---------------------|-------------------------------------------------------------------------------------|
| `data-hx-overlay-backdrop`  | `HxOverlayBackdrop` | `<div data-hx-overlay-backdrop="">` — elemento dello sfondo                              |
| `data-hx-overlay-state`     | `HxOverlayBackdrop` | `<div data-hx-overlay-state="active">` — stato dell'animazione dell'overlay (tramite setAttribute) |
| `data-hx-toast-container`   | `HxToast`           | `<div data-hx-toast-container="">` — wrapper del contenuto del toast                          |
| `data-hx-toast-content`     | `HxToast`           | `<div data-hx-toast-content="">` — riga icona + messaggio                               |
| `data-hx-toast-content-icon` | `HxToast`          | `<span data-hx-toast-content-icon="">` — icona del tipo                                  |
| `data-hx-toast-content-message` | `HxToast`       | `<span data-hx-toast-content-message="">` — testo del messaggio                            |
| `data-hx-toast-buttons`     | `HxToast`           | `<div data-hx-toast-buttons="">` — riga dei bottoni del piè di pagina                               |
| `data-hx-toast-dismiss-bar` | `HxToast`           | `<div data-hx-toast-dismiss-bar="">` — barra di avanzamento della chiusura automatica                    |
| `data-hx-toast-dismiss`     | `HxToast`           | `el.setAttribute('data-hx-toast-dismiss', 'dismissing')` — stato dell'animazione di chiusura  |
| `data-hx-alert-container`   | `HxAlert`           | `<div data-hx-alert-container="">` — wrapper del contenuto dell'alert                          |
| `data-hx-alert-content`     | `HxAlert`           | `<div data-hx-alert-content="">` — riga icona + messaggio                               |
| `data-hx-alert-content-icon` | `HxAlert`          | `<span data-hx-alert-content-icon="">` — icona del tipo                                  |
| `data-hx-alert-content-message` | `HxAlert`       | `<span data-hx-alert-content-message="">` — testo del messaggio                            |
| `data-hx-alert-buttons`     | `HxAlert`           | `<div data-hx-alert-buttons="">` — riga dei bottoni del piè di pagina                               |
| `data-hx-dialog`            | `HxDialog`          | `<div data-hx-dialog="">` — marcatore del dialogo                                           |
| `data-hx-drawer`            | `HxDrawer`          | `<div data-hx-drawer="">` — marcatore del drawer                                           |

### Popup

| Attributo                        | Componente          | Uso                                                                                |
|----------------------------------|--------------------|--------------------------------------------------------------------------------------|
| `data-hx-popup-state`            | `HxPopup`          | `<div data-hx-popup-state="active">` — stato del ciclo di vita del popup (tramite setAttribute)      |
| `data-hx-popup-avoid-transition` | `HxPopup`          | `el.setAttribute('data-hx-popup-avoid-transition', '')` — salta l'animazione di apertura/chiusura |
| `data-hx-popup-for-select`       | `HxSelect`         | `<div data-hx-popup-for-select="">` — con ambito al popup della select                         |
| `data-hx-popup-for-m-select`     | `HxMSelect`        | `<div data-hx-popup-for-m-select="">` — con ambito al popup della m-select                     |
| `data-hx-popup-for-actions`      | `HxActions`        | `<div data-hx-popup-for-actions="">` — con ambito al popup delle azioni                       |
| `data-hx-popup-for-dtp`          | `HxDateTimePicker` | `<div data-hx-popup-for-dtp="">` — con ambito al popup del datetime-picker                   |
| `data-hx-popup-for-table-sort`   | `HxTable`          | `<div data-hx-popup-for-table-sort="">` — con ambito al popup di ordinamento della tabella             |
| `data-hx-popup-for-table-filter` | `HxTable`          | `<div data-hx-popup-for-table-filter="">` — con ambito al popup di filtro della tabella         |

### Table

| Attributo | Componente | Uso |
|-----------|-----------|-------|
| `data-hx-table` | `HxTable` | `<div data-hx-table="">` — marcatore del componente |
| `data-hx-table-layout` | `HxTableLayout` | contenitore grid-template |
| `data-hx-table-header` / `data-hx-table-body` | `HxTableHeader` / `HxTableBody` | contenitori di intestazione / corpo |
| `data-hx-table-header-cell` / `data-hx-table-body-cell` | componenti cella | singole celle di intestazione / corpo |
| `data-hx-table-header-start-row` / `-start-column` / `-end-row` / `-end-column` | celle di intestazione | posizionamento della cella nella griglia |
| `data-hx-table-body-start-row` / `-start-column` / `-end-row` / `-end-column` | celle del corpo | posizionamento della cella nella griglia |
| `data-hx-table-cell-start-row` / `-start-column` / `-end-row` / `-end-column` | tutte le celle | valori di posizionamento nella griglia (numeri di riga / colonna); il calcolo dell'offset sticky li legge |
| `data-hx-table-cell-sticky` / `-sticky-left` / `-sticky-right` / `-sticky-top` | celle | marcatori del bordo sticky |
| `data-hx-table-cell-first-sticky-right` / `-last-sticky-left` | celle | la prima / ultima colonna dell'intervallo sticky; dove viene disegnata l'ombra del bordo sticky |
| `data-hx-table-cell-block-end` / `-inline-end` | celle del corpo | ultima riga / ultima colonna del blocco del corpo; segnaposto di simmetria per lo stile dei bordi |
| `data-hx-table-cell-last-row` | celle del corpo | presente sulle celle dell'ultima riga del corpo |
| `data-hx-table-cell-z-index` | celle del corpo | valore di ordine di impilamento per le celle sticky |
| `data-hx-table-cell-row-grid-line` / `-column-grid-line` | celle | visibilità delle linee della griglia |
| `data-hx-table-cell-odd-row` / `-even-row` / `-stripe-row` | celle | striatura delle righe |
| `data-hx-table-body-nested-cell` / `-nested-row-expanded` | celle del corpo | stato delle righe annidate |
| `data-hx-table-nested-row-collapsed` / `-nested-row-expanded` | righe del corpo | marcatore di riga annidata compressa / espansa sul wrapper della riga |
| `data-hx-table-body-group-cell` / `-group-full-line-cell` | celle del corpo | righe di gruppo |
| `data-hx-table-nested-row-operator` / `-operator-expand` / `-operator-collapse` | operatore della riga annidata | bottone espandi/comprimi |
| `data-hx-table-row-index` / `-row-index-label` / `-row-number` | colonna indice righe | numerazione delle righe |
| `data-hx-table-header-assist-empty-cell` / `data-hx-table-body-assist-empty-cell` | cella riempita automaticamente | segnaposto per i vuoti |
| `data-hx-table-body-no-data-cell` | corpo vuoto | cella "no data" |
| `data-hx-table-toolbar` | `HxTableToolbar` | contenitore della toolbar; viene renderizzata solo quando ordinamento/filtro/fuzzy sono dichiarati |
| `data-hx-table-toolbar-criteria` / `-criteria-spacer` | `HxTableToolbarCriteria` | riga dei criteri (input fuzzy + bottoni ordinamento/filtro) e il suo spacer flessibile |
| `data-hx-table-toolbar-criteria-applied` | `HxTableToolbarCriteriaApplied` | riga dei criteri applicati (renderizzata quando i criteri di ordinamento/filtro sono attivi) |
| `data-hx-table-toolbar-fuzzy` | `HxTableToolbarFuzzyInput` | l'input del filtro fuzzy |
| `data-hx-table-toolbar-button` | bottoni della toolbar | il valore è `sort` / `filter` / `clear-criteria` |
| `data-hx-table-toolbar-applied-sort` | riga applicata | un badge di criterio di ordinamento applicato (icona asc/desc) |
| `data-hx-table-toolbar-applied-filter` / `-applied-filter-method` | riga applicata | un badge di criterio di filtro applicato e la sua etichetta di metodo |
| `data-hx-table-sort-columns` / `-sort-column` | popup di ordinamento | contenitore dell'elenco ordinato di colonne / una riga per colonna di ordinamento |
| `data-hx-table-sort-column-index` / `-sort-column-key` / `-sort-column-button` | popup di ordinamento | indice di riga, chiave di colonna e toggle asc/desc |
| `data-hx-table-sort-more-column` / `-no-sort-column` | popup di ordinamento | select per aggiungere colonne / etichetta di stato vuoto |
| `data-hx-table-sort-button` / `-sort-operators` | popup di ordinamento | riga di bottoni confirm/cancel/clear |
| `data-hx-active` | popup di ordinamento | marca la direzione asc/desc attiva su una riga di ordinamento |
| `data-hx-table-filter-columns` / `-filter-column` | popup di filtro | contenitore dell'elenco ordinato di colonne / una riga per colonna di filtro |
| `data-hx-table-filter-column-index` / `-filter-column-key` / `-filter-column-method` / `-filter-column-value` | popup di filtro | indice di riga, chiave di colonna, selettore del metodo, editor del valore |
| `data-hx-table-filter-column-button` | popup di filtro | bottone di cancellazione per riga |
| `data-hx-table-filter-more-column` / `-no-filter-column` | popup di filtro | select per aggiungere colonne / etichetta di stato vuoto |
| `data-hx-table-filter-button` / `-filter-operators` | popup di filtro | riga di bottoni confirm/cancel/clear |
| `data-hx-table-footer` / `-footer-spreader` | `HxTableFooter` | piè di pagina e spacer |
| `data-hx-table-content` / `-content-layout` / `-content-sticky` / `-content-v-scroll` | area del contenuto | stato di scorrimento/sticky |

### Tooltip

| Attributo | Componente | Uso |
|-----------|-----------|-------|
| `data-hx-tooltip` | `HxTooltip` | marcatore radice |
| `data-hx-tooltip-content` | `HxTooltip` | elemento del contenuto |
| `data-hx-tooltip-arrow` | `HxTooltip` | elemento freccia |
| `data-hx-tooltip-handle` | `HxTooltip` | id dell'handle dell'istanza, scritto sul `[data-hx-portal-root]` del tooltip |
| `data-hx-tooltip-position` | `HxTooltip` | posizione risolta |
| `data-hx-tooltip-status` | `HxTooltip` | `prepare` / `ready` / `located` / `hidden` |
| `data-hx-tooltip-trigger-rtl` | `HxTooltip` | direzione del trigger in RTL |
| `data-hx-tooltip-podium` | qualsiasi componente con una prop `tooltip` | scritto da `usePropsToDomExpose` sugli elementi che portano tooltip; l'hover di un tooltip interno interrompe la propagazione al podio più vicino |

### Temporanei

| Attributo                                 | Componente  | Uso                                                                                                                                      |
|-------------------------------------------|------------|--------------------------------------------------------------------------------------------------------------------------------------------|
| `data-hx-select-option-temporary-display` | `HxSelect` | `el.setAttribute('data-hx-select-option-temporary-display', 'block')` — salva il valore display originale prima di nascondere un'opzione durante il filtraggio |
| `data-hx-m-select-option-temporary-display` | `HxMSelect` | stesso meccanismo di `HxSelect`, per il popup della multi-select                                                                               |
| `data-hx-temporary-paralysis` | `HxPagination` (imposta), `HxSelect` (rispetta) | blocca i punti di attivazione di una select senza uno stato visivo disabilitato — vedi [Concetti comuni](/components/common#temporary-paralysis) |
| `data-hx-aemt-<event>` | guardia di eventi ripetuti di `DOMUtils` | attributo transitorio mantenuto mentre un gestore protetto è in esecuzione (`data-hx-aemt-suppress-error-report=""` disattiva la segnalazione di errore per timeout) — vedi [Utilità](/components/utilities#repeated-event-guard) |

---

## Attributi impostabili dall'utente

Attributi che passi tu stesso per aderire a stile o comportamento condivisi. Alcuni di essi (ad esempio gli
attributi delle etichette embedded sotto) vengono impostati internamente anche dai componenti per il proprio markup, ma i
computer condivisi degli attributi data non li aggiungono al contenuto dell'utente. Passali come prop sull'elemento che
vuoi influenzare e i computer condivisi degli attributi data li inoltrano al DOM invariati.

| Attributo                        | Uso                                    |
|----------------------------------|------------------------------------------|
| `data-hx-svg-icon-animation`     | Controllo dell'animazione dell'icona                   |
| `data-hx-button-min-width`       | Larghezza minima personalizzata del bottone              |
| `data-hx-label-check-msg`        | Testo del messaggio di controllo della validazione            |
| `data-hx-label-svg-icon`         | Indicatore di icona dell'etichetta; combina con `data-hx-label-input-embed` per etichette icona dentro gli input (non aggiungere marcatori prefix/suffix alle etichette icona) |
| `data-hx-label-input-embed`      | Incorpora una `HxLabel` dentro un `prefix`/`suffix` di un input; si abbina a `data-hx-label-svg-icon` e ai marcatori di lato sotto |
| `data-hx-label-input-prefix`     | Marca un'etichetta di testo embedded come parte di un `prefix` dell'input (richiede `data-hx-label-input-embed`); aggiunge padding orizzontale predefinito 8px, 4px sul lato rivolto all'icona accanto a un'etichetta icona, e rimuove il padding sinistro duplicato da ogni etichetta di prefisso di testo successiva |
| `data-hx-label-input-suffix`     | Marca un'etichetta di testo embedded come parte di un `suffix` dell'input (richiede `data-hx-label-input-embed`); aggiunge padding orizzontale predefinito 8px, 4px sul lato rivolto all'icona accanto a un'etichetta icona, e rimuove il padding sinistro duplicato da ogni etichetta di suffisso di testo successiva |
| `data-hx-margin-t`               | Margine superiore personalizzato                        |
| `data-hx-margin-r`               | Margine destro personalizzato                      |
| `data-hx-margin-b`               | Margine inferiore personalizzato                     |
| `data-hx-margin-l`               | Margine sinistro personalizzato                       |
| `data-hx-flex-cell-grow`         | Fattore di crescita della cella flex                    |
| `data-hx-align-self`             | Auto-allineamento della cella Flex / Grid          |
| `data-hx-grid-cell-row`          | Inizio riga della cella grid                      |
| `data-hx-grid-cell-rows`         | Estensione riga della cella grid                       |
| `data-hx-grid-cell-col`          | Inizio colonna della cella grid                   |
| `data-hx-grid-cell-cols`         | Estensione colonna della cella grid                    |
| `data-hx-justify-self`           | Auto-giustificazione della cella grid             |
| `data-hx-first-element`          | Destinazione del focus impostata dall'utente per un overlay     |

---

## Stile con gli attributi data

Poiché ogni componente espone il proprio stato tramite attributi `data-hx-*`, puoi mirare a uno stato preciso direttamente in CSS:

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

Il marcatore di tipo del componente (`data-hx-button`, `data-hx-input`, …) è sempre scritto sull'elemento radice del componente, quindi è un'ancora di selettore affidabile.
