# data-hx-*-Attribute

Alle Komponenten verwenden `data-hx-*`-Attribute für CSS-Selektoren und internen Zustand. Jedes Attribut wird von den gemeinsamen
Datenattribut-Computern in `src/utils/props.ts` erzeugt, gesteuert entweder durch eine eigene Prop oder durch eine direkt durchgereichte
`data-*`-Prop:

## HxOmittedDataAttributes

Werden **intern** von Komponenten verwaltet. Aus den öffentlichen Props ausgeschlossen — sie extern zu setzen ist wirkungslos, weil die Komponente immer
ihren eigenen Wert schreibt. Manche sind Typmarker (immer vorhanden), andere tragen Zustand (nur vorhanden, wenn aktiv).

### Komponenten-Typmarker

Jede Komponente schreibt ihren eigenen Typmarker auf das Wurzel-DOM-Element als `<div data-hx-xxx="">`.

| Attribut              | Komponente                              | Verwendung                             |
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
| `data-hx-with-check`   | `HxWithCheck` (HOC), `HxTextarea`, `HxUpload` | `<div data-hx-with-check="">` — wird nur geschrieben, wenn eine `$check`-Regel (ein nicht-null `handle`) deklariert ist |
| `data-hx-with-check-box` | `HxWithCheck` (HOC) | `<div data-hx-with-check-box="">` — der Layout-Wrapper des HOC, unabhängig von der Regel geschrieben |
| `data-hx-with-label-box` | `HxWithLabel` (HOC) | `<div data-hx-with-label-box="">` — der Layout-Wrapper des HOC |
| `data-hx-with-label-row` | `HxWithLabel` (HOC) | `<div data-hx-with-label-row="">` — erste Zeile mit Label und Icon |
| `data-hx-with-label-text` | `HxWithLabel` (HOC) | `<span data-hx-label="" data-hx-with-label-text="">` — Label-Text-Span |
| `data-hx-with-label-icon` | `HxWithLabel` (HOC) | `<span data-hx-label="" data-hx-with-label-icon="">` — Tooltip-Icon-Span |
| `data-hx-with-label-icon-kind` | `HxWithLabel` (HOC) | Preset-Icon-Art `required` / `info` / `question`; fehlt bei einem benutzerdefinierten Icon |

### Root / Portal / Theme / Sprache

| Attribut             | Komponente                                           | Verwendung                                                                                                                     |
|-----------------------|-----------------------------------------------------|---------------------------------------------------------------------------------------------------------------------------|
| `data-hx-root`        | `HxRoot`                                            | `<div data-hx-root="">` — äußerster App-Container                                                                         |
| `data-hx-root-handle` | `HxRoot`                                            | `data-hx-root-handle="<id>"` — eindeutige ID dieser Wurzel, um einen Check-Dispatch darauf zu beschränken                               |
| `data-hx-portal-root` | `HxPopupProvider`, `HxOverlayPortalRoot`, `HxTooltipProvider`, `UploadItemGalleryPreview` | `<div data-hx-portal-root="">` — Portal-Ziel in `document.body`                                                    |
| `data-hx-overlay-handle` | `HxOverlayPortalRoot`                           | `data-hx-overlay-handle="<id>"` — Overlay-Instanz-ID, um einen Check-Dispatch auf dieses Overlay zu beschränken                     |
| `data-hx-theme`       | `HxRoot`, `HxPopupProvider`, `HxOverlayPortalRoot`, `HxTooltipProvider`, `UploadItemGalleryPreview` | `el.setAttribute('data-hx-theme', value)` auf `[data-hx-root]` und `[data-hx-portal-root]` — aktueller Theme-Code, verfügbar für CSS-Selektoren von Konsumenten |
| `data-hx-language`    | `HxRoot`, `HxPopupProvider`, `HxOverlayPortalRoot`, `HxTooltipProvider`, `UploadItemGalleryPreview` | `el.setAttribute('data-hx-language', value)` auf `[data-hx-root]` und `[data-hx-portal-root]` — aktuelle Sprache           |
| `data-hx-reset-styles` | `HxRoot`                                | `el.setAttribute('data-hx-reset-styles', '')` auf `<html>` und `<body>` — den globalen Reset anwenden                           |
| `data-hx-origin-pointer-events` | `BodyScrollLock`                              | wird auf `<body>` gesetzt, solange eine Popup-Ebene offen ist; speichert den ursprünglichen `pointer-events`-Wert, bevor er auf `none` gesetzt wird         |
| `data-hx-hierarchy-context` | `HxHierarchyProvider` (gebundene Wurzeln: Tabs-Wurzel, Tab-Kopfzeile, Tab-Body, Panel-Wurzel, Overlay-Portal-Wurzel) | geschrieben von `bind()`; der Wert ist der registrierte Kontextname, das Element trägt außerdem den symboltypisierten Kontext-Handle — siehe [Hooks](/components/hooks#usehxhierarchy) |

### Allgemein

Diese Attribute werden von gemeinsamen Prop-Schnittstellen (`CommonBorderProps`, `CommonPaddingProps`, `VisibleProps`, `DisabledProps`, etc.)
erzeugt und über `DOMUtils.exposePropsToDOM` auf das Wurzel-DOM-Element jeder Komponente geschrieben, oder imperativ via `setAttribute`/
`removeAttribute` gesteuert.

`DOMUtils.exposePropsToDOM` normalisiert Werte, bevor sie das DOM erreichen, sodass eine Boolean-Prop und die Attributform austauschbar sind:

- `data-hx-visible`: `true` / `''` / jeder Wert ungleich `false` rendert `''`; nur `false` rendert `'no'`
- `data-hx-disabled` / `data-hx-readonly`: `true` / `''` rendert `''`; jeder andere Wert (einschließlich `false`) lässt das Attribut ganz weg
- Deshalb kann `data-hx-disabled={disabled}` an einem internen Element einen rohen Boolean übergeben — der Computer wandelt ihn um, es ist kein React-Rendering von `="true"`

| Attribut                 | Komponente                                                                                                                                                                                                                                                                                                                           | Verwendung                                                 |
|---------------------------|-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|-------------------------------------------------------|
| `data-hx-model-path`      | `HxLabel`<br/>`HxBadge`<br/>`HxInput`<br/>`HxFormatInput`<br/>`HxTextarea`<br/>`HxCheckbox`<br/>`HxMCheckbox`<br/>`HxRadio`<br/>`HxMRadio`<br/>`HxSelect`<br/>`HxMSelect`<br/>`HxDateTimePicker`<br/>`HxButton`<br/>`HxActions`<br/>`HxSeparator`<br/>`HxBox`<br/>`HxFlex`<br/>`HxGrid`<br/>`HxPanel`<br/>`HxButtonBar`<br/>`HxTabs`<br/>`HxPagination`<br/>`HxTable`<br/>`HxInputBox` | `ERO.pathOf($model, $field)` — reaktiver Datenpfad     |
| `data-hx-visible`         | `HxLabel`<br/>`HxBadge`<br/>`HxInput`<br/>`HxFormatInput`<br/>`HxTextarea`<br/>`HxCheckbox`<br/>`HxMCheckbox`<br/>`HxRadio`<br/>`HxMRadio`<br/>`HxSelect`<br/>`HxMSelect`<br/>`HxDateTimePicker`<br/>`HxButton`<br/>`HxActions`<br/>`HxUpload`<br/>`HxSeparator`<br/>`HxBox`<br/>`HxFlex`<br/>`HxGrid`<br/>`HxPanel`<br/>`HxButtonBar`<br/>`HxTabs`<br/>`HxTable`<br/>`HxInputBox`     | `''` wenn sichtbar, `'no'` wenn versteckt                 |
| `data-hx-disabled`        | `HxLabel`<br/>`HxInput`<br/>`HxFormatInput`<br/>`HxTextarea`<br/>`HxCheckbox`<br/>`HxMCheckbox`<br/>`HxRadio`<br/>`HxMRadio`<br/>`HxSelect`<br/>`HxMSelect`<br/>`HxDateTimePicker`<br/>`HxButton`<br/>`HxActions`<br/>`HxUpload`<br/>`UploadButton`<br/>`UploadGallery`<br/>`UploadDnd`<br/>`HxInputBox`                                                      | `(void 0)` wenn aktiviert, `''` wenn deaktiviert           |
| `data-hx-readonly`        | `HxInput`, `HxFormatInput`, `HxTextarea`, `HxInputBox`                                                                                                                                                                                                                                                                              | `(void 0)` wenn nicht schreibgeschützt, `''` wenn schreibgeschützt      |
| `data-hx-focus`           | `HxSelect`, `HxDateTimePicker`                                                                                                                                                                                                                                                                                                      | `el.setAttribute('data-hx-focus', '')` beim Öffnen des Popups  |
| `data-hx-hover`           | `HxActions`, `HxCheckbox`, `HxRadio`, `HxSelect`, `HxDateTimePicker`                                                                                                                                                                                                                                                                 | `el.setAttribute('data-hx-hover', '')` bei Mouse-Enter |
| `data-hx-color`           | `HxLabel`, `HxButton`, `HxCallout`, `HxSeparator`, `HxToast`                                                                                                                                                                                                                                                                        | Wert der `{color}`-Prop                                  |
| `data-hx-border`          | `HxBox`, `HxFlex`, `HxGrid`, `HxPanel`, `HxTabs`                                                                                                                                                                                                                                                                                    | `''` wenn die `border`-Prop true ist, sonst fehlend     |
| `data-hx-border-color`    | `HxActions`                                                                                                                                                                                                                                                                                                                         | `{color}` — Rahmenfarbe                              |
| `data-hx-border-radius`   | `HxLabel`, `HxBox`, `HxFlex`, `HxGrid`, `HxPanel`, `HxActions`, `HxTabs`, `HxBadge`                                                                                                                                                                                                                                                            | `"atomic"`, `"round"` (nur HxBadge, halbe Badge-Höhe) oder der Wert der `borderRadius`-Prop          |
| `data-hx-padding-x`       | `HxLabel`, `HxBox`, `HxFlex`, `HxGrid`, `HxTabs`                                                                                                                                                                                                                                                                                    | Wert der `{paddingX}`-Prop                               |
| `data-hx-padding-y`       | `HxLabel`                                                                                                                                                                                                                                                                                                                           | Wert der `{paddingY}`-Prop                               |
| `data-hx-padding-t`       | `HxBox`, `HxFlex`, `HxGrid`, `HxTabs`                                                                                                                                                                                                                                                                                               | Wert der `{paddingT}`-Prop                               |
| `data-hx-padding-b`       | `HxBox`, `HxFlex`, `HxGrid`, `HxTabs`                                                                                                                                                                                                                                                                                               | Wert der `{paddingB}`-Prop                               |
| `data-hx-margin-x`        | `HxSeparator`                                                                                                                                                                                                                                                                                                                       | Wert der `{marginX}`-Prop                                |
| `data-hx-margin-y`        | `HxSeparator`                                                                                                                                                                                                                                                                                                                       | Wert der `{marginY}`-Prop                                |
| `data-hx-cell-gap-x`      | `HxFlex`, `HxGrid`, `HxMRadio`, `HxMCheckbox`                                                                                                                                                                                                                                                                                       | Wert der `{gapX}`-Prop                                   |
| `data-hx-cell-gap-y`      | `HxFlex`, `HxGrid`, `HxMRadio`, `HxMCheckbox`                                                                                                                                                                                                                                                                                       | Wert der `{gapY}`-Prop                                   |
| `data-hx-justify-items`   | `HxGrid`                                                                                                                                                                                                                                                                                                                            | Wert der `{justifyItems}`-Prop                           |
| `data-hx-justify-content` | `HxFlex`, `HxGrid`                                                                                                                                                                                                                                                                                                                  | Wert der `{justifyContent}`-Prop                         |
| `data-hx-align-items`     | `HxFlex`, `HxGrid`                                                                                                                                                                                                                                                                                                                  | Wert der `{alignItems}`-Prop                             |
| `data-hx-align-content`   | `HxFlex`, `HxGrid`                                                                                                                                                                                                                                                                                                                  | Wert der `{alignContent}`-Prop                           |
| `data-hx-min-width`       | `HxWidthConstrainedProps`                                                                                                                                                                                                                                                                                                           | Wert der `{minWidth}`-Prop                               |
| `data-hx-width`           | `HxWidthConstrainedProps`, `HxOverlay`                                                                                                                                                                                                                                                                                              | Wert der `{width}`-Prop                                  |
| `data-hx-max-width`       | `HxWidthConstrainedProps`                                                                                                                                                                                                                                                                                                           | Wert der `{maxWidth}`-Prop                               |
| `data-hx-min-height`      | `HxHeightConstrainedProps`                                                                                                                                                                                                                                                                                                          | Wert der `{minHeight}`-Prop                              |
| `data-hx-height`          | `HxHeightConstrainedProps`, `HxOverlay`                                                                                                                                                                                                                                                                                             | Wert der `{height}`-Prop                                 |
| `data-hx-max-height`      | `HxHeightConstrainedProps`, `HxOverlay`                                                                                                                                                                                                                                                                                             | Wert der `{maxHeight}`-Prop                              |
| `data-hx-checked`         | `HxCheckMessage`                                                                                                                                                                                                                                                 | `warn` oder `error`, während eine Meldung angezeigt wird, entfernt, wenn die Prüfung besteht |

### SVG-Icon

| Attribut               | Komponente                                            | Verwendung                                                      |
|-------------------------|------------------------------------------------------|------------------------------------------------------------|
| `data-hx-svg-icon-name` | Alle 62 Icon-Komponenten unter `src/components/icons/` | `<svg data-hx-svg-icon-name="calendar">` — Icon-Bezeichner |

### Label

| Attribut                         | Komponente                | Verwendung                                                                             |
|-----------------------------------|--------------------------|-----------------------------------------------------------------------------------|
| `data-hx-label-text`              | `HxLabel`                | `<span data-hx-label-text="...">` — Inhalt des Label-Texts                            |
| `data-hx-label-opaque`            | `HxLabel`                | `<span data-hx-label-opaque="">` — deckender Hintergrund, wenn die `opaque`-Prop true ist   |
| `data-hx-label-text-indent`       | `HxLabel`                | `<span data-hx-label-text-indent="">` — Text eingerückt, wenn die `indent`-Prop true ist  |
| `data-hx-label-clickable`         | `HxLabel`                | `<span data-hx-label-clickable="">` — Cursor-Pointer, wenn die `clickable`-Prop gesetzt ist |
| `data-hx-label-hoverable`         | `HxLabel`                | `<span data-hx-label-hoverable="">` — Hover-Effekt, wenn die `hoverable`-Prop gesetzt ist   |
| `data-hx-label-active`            | `HxLabel`, `HxSelect`    | `<span data-hx-label-active="">` — Aktiv-/Auswahlzustand                          |
| `data-hx-label-input-placeholder` | `HxInputBox`, `HxSelect` | `<span data-hx-label-input-placeholder="">` — Platzhaltertext im Eingabefeld       |
| `data-hx-label-single-line-ellipsis` | `HxInputBox`, `HxSelect`, `HxMSelect` | `<span data-hx-label-single-line-ellipsis="">` — beschneidet Label/Platzhalter auf eine Zeile mit Auslassungspunkten |

### Badge

| Attribut                     | Komponente | Verwendung                                                                                 |
|-------------------------------|-----------|---------------------------------------------------------------------------------------|
| `data-hx-badge-variant`       | `HxBadge` | `<span data-hx-badge-variant="solid">` — Variante aus der `variant`-Prop                  |
| `data-hx-badge-size`          | `HxBadge` | `<span data-hx-badge-size="sm">` — Größe aus der `size`-Prop                              |
| `data-hx-border-radius`       | `HxBadge` | `<span data-hx-border-radius="round">` — Rahmenradius aus der `borderRadius`-Prop, `"round"` = halbe Badge-Höhe |

### Input

| Attribut             | Komponente    | Verwendung                                                  |
|-----------------------|--------------|--------------------------------------------------------|
| `data-hx-input-box`   | `HxInputBox` | `<div data-hx-input-box="">` — Eingabefeld-Wrapper           |
| `data-hx-input-inbox` | `HxInputBox` | `<input data-hx-input-inbox="">` — inneres Eingabeelement |

### Textarea

| Attribut                           | Komponente    | Verwendung                                                                      |
|-------------------------------------|--------------|----------------------------------------------------------------------------|
| `data-hx-textarea-box`              | `HxTextarea` | `<div data-hx-textarea-box="">` — Textarea-Wrapper                         |
| `data-hx-textarea-rows`             | `HxTextarea` | `<textarea data-hx-textarea-rows="3">` — Zeilenanzahl aus der `rows`-Prop        |
| `data-hx-textarea-max-rows`         | `HxTextarea` | `<textarea data-hx-textarea-max-rows="10">` — maximale Zeilen aus der `autoRows`-Prop |
| `data-hx-textarea-resize`           | `HxTextarea` | `<textarea data-hx-textarea-resize="both">` — Größenänderung aus der `resize`-Prop    |
| `data-hx-textarea-placeholder`      | `HxTextarea` | `<span data-hx-textarea-placeholder="">` — Platzhalter-Overlay             |
| `data-hx-label-textarea-char-limit` | `HxTextarea` | `<span data-hx-label-textarea-char-limit="">` — Zeichenlimit-Zähler    |

### Checkbox / MCheckbox

| Attribut                      | Komponente     | Verwendung                                                                                 |
|--------------------------------|---------------|---------------------------------------------------------------------------------------|
| `data-hx-checkbox-checked`     | `HxCheckbox`  | `<div data-hx-checkbox-checked="">` — Geprüft-Zustand                                   |
| `data-hx-checkbox-curtain`     | `HxCheckbox`  | `<span data-hx-checkbox-curtain="">` — Vorhang-Animations-Element                      |
| `data-hx-checkbox-icon`        | `HxCheckbox`  | `<svg data-hx-checkbox-icon="">` — Häkchen-Icon, dimensioniert durch die Checkbox-Regeln            |
| `data-hx-m-checkbox-direction` | `HxMCheckbox` | `<div data-hx-m-checkbox-direction="dir-x">` — Layout-Richtung aus der `direction`-Prop |
| `data-hx-m-checkbox-lanes`     | `HxMCheckbox` | `<div data-hx-m-checkbox-lanes="3">` — Anzahl der Spuren, 1–10, aus `lanes`            |

### Radio / MRadio

| Attribut                   | Komponente  | Verwendung                                                          |
|-----------------------------|------------|----------------------------------------------------------------|
| `data-hx-radio-checked`     | `HxRadio`  | `<div data-hx-radio-checked="">` — Ausgewählt-Zustand               |
| `data-hx-radio-curtain`     | `HxRadio`  | `<span data-hx-radio-curtain="">` — Vorhang-Animations-Element  |
| `data-hx-m-radio-direction` | `HxMRadio` | `<div data-hx-m-radio-direction="dir-x">` — Layout-Richtung   |
| `data-hx-m-radio-lanes`     | `HxMRadio` | `<div data-hx-m-radio-lanes="3">` — Anzahl der Spuren, 1–10      |

### Select

| Attribut                | Komponente  | Verwendung                                                                                                        |
|--------------------------|------------|--------------------------------------------------------------------------------------------------------------|
| `data-hx-select-icon`    | `HxSelect` | `<button data-hx-select-icon="caret-down">` / `<button data-hx-select-icon="clear">` — Caret- und Leeren-Icons |
| `data-hx-select-input-label` | `HxSelect` | `<span data-hx-select-input-label="">` — der Span des ausgewählten Labels im Trigger |
| `data-hx-select-options` | `HxSelect` | `<div data-hx-select-options="">` — Options-Container im Popup                                               |
| `data-hx-select-option`  | `HxSelect` | `<span data-hx-select-option="">` — einzelne Optionselemente im Popup                                         |
| `data-hx-select-option-value` | `HxSelect` | `<span data-hx-select-option-value="us">` — die `value` der Option                                             |
| `data-hx-select-input`   | `HxSelect` | `<input data-hx-select-input="">` — das Filter-Eingabefeld im Popup                                        |

### MSelect

| Attribut                          | Komponente   | Verwendung                                                                        |
|------------------------------------|-------------|------------------------------------------------------------------------------|
| `data-hx-m-select-input-label`     | `HxMSelect` | `<span data-hx-m-select-input-label="">` — Span des ausgewählten Labels im Trigger |
| `data-hx-m-select-input-label-more`| `HxMSelect` | `<span data-hx-m-select-input-label-more="">` — das `+N`-Überlauf-Badge       |
| `data-hx-m-select-input-options`   | `HxMSelect` | `<span data-hx-m-select-input-options="">` — Badge-Liste im Trigger        |
| `data-hx-m-select-input-options-compact` | `HxMSelect` | vorhanden, wenn der Trigger im kompakten Modus rendert                       |
| `data-hx-m-select-input`           | `HxMSelect` | `<input data-hx-m-select-input="">` — das Filter-Eingabefeld im Popup       |
| `data-hx-m-select-icon`            | `HxMSelect` | `<button data-hx-m-select-icon="caret-down">` — Caret-Button                 |
| `data-hx-m-select-options`         | `HxMSelect` | `<div data-hx-m-select-options="">` — Options-Container im Popup             |
| `data-hx-m-select-option`          | `HxMSelect` | `<span data-hx-m-select-option="">` — einzelne Optionselemente im Popup       |
| `data-hx-m-select-option-value`    | `HxMSelect` | `<span data-hx-m-select-option-value="us">` — die `value` der Option           |

### Options-Label

| Attribut                        | Komponente       | Verwendung                                                                     |
|----------------------------------|-----------------|---------------------------------------------------------------------------|
| `data-hx-options-label-state`    | `HxOptionsLabel` | `loading` / `no-options` / `no-value` / `option-not-found` / `some-option-not-found` / `option-found` |
| `data-hx-options-label-value`    | `HxOptionsLabel` | der gebundene Modellwert (Array-Werte mit `,` verbunden)                      |
| `data-hx-options-label-separator`| `HxOptionsLabel` | `<span data-hx-options-label-separator="">` — `,` zwischen aufgelösten Labels  |

### DateTimePicker

| Attribut           | Komponente          | Verwendung                                                                                                   |
|---------------------|--------------------|---------------------------------------------------------------------------------------------------------|
| `data-hx-dtp-icon`  | `HxDateTimePicker` | `<button data-hx-dtp-icon="calendar">` / `<button data-hx-dtp-icon="clear">` — Kalender- und Leeren-Icons |
| `data-hx-dtp-panel` | `HxDateTimePicker` | `<div data-hx-dtp-panel="">` — Popup-Panel-Container                                                    |
| `data-hx-dtp-panel-header` / `-footer` / `-time` | `HxDateTimePicker` | Popup-Kopfleiste, Fußleiste (Heute / Leeren / OK), Zeiteingabe-Zeile                     |
| `data-hx-dtp-panel-days` / `-months` / `-years` | `HxDateTimePicker` | Container für Tages-/Monats-/Jahres-Panel                                                  |
| `data-hx-dtp-panel-days-header-separator` | `HxDateTimePicker` | die Linie zwischen Wochentagskopf und Tagesraster                                  |
| `data-hx-dtp-panel-weekday-label` | `HxDateTimePicker` | Wochentagsspalten-Label; Wert ist der Wochentagsschlüssel (z. B. `mon`)                            |
| `data-hx-dtp-panel-weekend` | `HxDateTimePicker` | markiert Wochenendspalten und Wochenend-Tageszellen                                             |
| `data-hx-dtp-panel-btn` | `HxDateTimePicker` | Kopf- und Fußzeilen-Buttons: `prev-year`, `prev-month`, `month`, `year`, `next-month`, `next-year`, `today`, `clear`, `confirm` |
| `data-hx-dtp-panel-day-era` / `-month-era` / `-year-era` | `HxDateTimePicker` | Inline-Span in einem Zelllabel mit dem Epochennamen für dieses Datum         |
| `data-hx-dtp-panel-month-eras` / `-year-eras` | `HxDateTimePicker` | Inline-Span mit alternativen Epochennamen, verbunden durch ` / ` (Epochengrenzen) |
| `data-hx-dtp-panel-day-gregory` / `-month-gregory` / `-year-gregory` | `HxDateTimePicker` | auf jeder Rasterzelle; Wert ist der gregorianische Schlüssel der Zelle (Tag-des-Monats- / Monats- / Jahreszahl) |
| `data-hx-dtp-panel-day-bc` / `-month-bc` | `HxDateTimePicker` | markiert BCE-Zellen in den Tages-/Monats-Panels                                             |
| `data-hx-dtp-panel-day-y10k` / `-month-y10k` | `HxDateTimePicker` | markiert Zellen jenseits von Jahr 9999                                                            |
| `data-hx-dtp-panel-days-visible` / `-months-visible` / `-years-visible` | `HxDateTimePicker` | Panel-Anzeigezustand während des Umschaltens: `hide` / `prepare` / `show`     |
| `data-hx-dtp-panel-state-day` / `-state-month` / `-state-year` | `HxDateTimePicker` | der Tag / Monat / das Jahr, auf dem die Rasterhervorhebung ruht                     |
| `data-hx-dtp-panel-model-day` / `-model-month` / `-model-year` | `HxDateTimePicker` | markiert die Zelle, die dem Tag / Monat / Jahr des Modellwerts entspricht           |
| `data-hx-dtp-panel-this-month` | `HxDateTimePicker` | markiert Tageszellen, die zum angezeigten Monat gehören                                        |
| `data-hx-dtp-panel-time-input` | `HxDateTimePicker` | eine Uhrzeitteil-Eingabe: Wert ist `hour` / `minute` / `second`                                |
| `data-hx-dtp-panel-time-separator` | `HxDateTimePicker` | dekorative 1px-Linie am Beginn der Uhrzeitzeile                                        |
| `data-hx-dtp-panel-time-colon` | `HxDateTimePicker` | das `:`-Label zwischen Uhrzeitteil-Eingaben                                                  |
| `data-hx-dtp-panel-time-has-minute` / `-time-has-second` | `HxDateTimePicker` | vorhanden, wenn das Format den Minuten-/Sekundenteil enthält              |
| `data-hx-dtp-panel-footer-separator` | `HxDateTimePicker` | Trennzeichen-Element innerhalb der Fußleiste                                                 |

### Button

| Attribut                       | Komponente                                                   | Verwendung                                                                        |
|---------------------------------|-------------------------------------------------------------|------------------------------------------------------------------------------|
| `data-hx-button-variant`        | `HxButton`                                                  | `<button data-hx-button-variant="outline">` — Variante aus der `variant`-Prop    |
| `data-hx-button-text-uppercase` | `HxButton`                                                  | `<button data-hx-button-text-uppercase="">` — Text in Großbuchstaben umwandeln       |
| `data-hx-button-input-embed`    | `HxSelect`, `HxDateTimePicker`                              | `<button data-hx-button-input-embed="">` — Icon-Button, eingebettet im Eingabefeld |
| `data-hx-button-svg-icon`       | `HxActions`, `HxPagination`, `HxSelect`, `HxDateTimePicker` | `<button data-hx-button-svg-icon="">` — reiner SVG-Icon-Button                 |

### Actions

| Attribut                 | Komponente   | Verwendung                                                           |
|---------------------------|-------------|-----------------------------------------------------------------|
| `data-hx-actions-options` | `HxActions` | `<div data-hx-actions-options="">` — Options-Container im Popup |

### Upload

| Attribut                          | Komponente                                          | Verwendung                                                                   |
|------------------------------------|----------------------------------------------------|-------------------------------------------------------------------------|
| `data-hx-upload-trigger`           | `UploadButton`, `UploadGallery`, `UploadDnd` | `<div data-hx-upload-trigger="">` — Trigger-Wrapper                     |
| `data-hx-upload-error-msg`         | `HxUploadError`                                    | `<span data-hx-upload-error-msg="">` — Fehlermeldung                    |
| `data-hx-upload-dnd-icon`          | `UploadDnd`                                      | `<span data-hx-upload-dnd-icon="">` — Drag-and-Drop-Icon                |
| `data-hx-upload-dnd-label`         | `UploadDnd`                                      | `<span data-hx-upload-dnd-label="">` — Drag-and-Drop-Uploadtext        |
| `data-hx-upload-dnd-desc`          | `UploadDnd`                                      | `<span data-hx-upload-dnd-desc="">` — Drag-and-Drop-Beschreibungstext    |
| `data-hx-upload-dnd-bottom-border` | `UploadDnd`                                      | `<div data-hx-upload-dnd-bottom-border="">` — untere Rahmenverzierung  |
| `data-hx-upload-files`             | `UploadButton`, `UploadDnd`                    | `<div data-hx-upload-files="">` — Dateilisten-Container                   |
| `data-hx-upload-file`              | `UploadItemGallery`, `UploadItemList`          | `<div data-hx-upload-file="">` — einzelnes Dateielement                   |
| `data-hx-upload-file-error`        | `UploadItemGallery`, `UploadItemList`          | `<div data-hx-upload-file-error="">` — Dateielement mit Fehler             |
| `data-hx-upload-file-details`      | `UploadItemList`                                 | `<div data-hx-upload-file-details="">` — Dateidetail-Bereich           |
| `data-hx-upload-file-name`         | `UploadItemList`                                 | `<span data-hx-upload-file-name="">` — Dateiname                        |
| `data-hx-upload-file-ext-name`     | `UploadItemList`                                 | `<span data-hx-upload-file-ext-name="">` — Dateierweiterung               |
| `data-hx-upload-file-size`         | `UploadItemList`                                 | `<span data-hx-upload-file-size="">` — Dateigröße                        |
| `data-hx-upload-file-upload`       | `UploadItemList`, `UploadItemGallery`          | `<button data-hx-upload-file-upload="">` — Upload-Wiederholen-Button          |
| `data-hx-upload-file-download`     | `UploadItemList`, `UploadItemGallery`          | `<button data-hx-upload-file-download="">` — Download-Button            |
| `data-hx-upload-file-preview`      | `UploadItemGallery`                              | `<button data-hx-upload-file-preview="">` — Vorschau-Button              |
| `data-hx-upload-file-delete`       | `UploadItemList`, `UploadItemGallery`          | `<button data-hx-upload-file-delete="">` — Löschen-Button                |
| `data-hx-upload-file-uploading`    | `UploadItemList`                                 | `<span data-hx-upload-file-uploading="">` — Upload-Zustandsicon        |
| `data-hx-upload-file-action`       | `UploadItemList`                                 | `<span data-hx-upload-file-action="">` — Zeile mit den Aktions-Buttons |
| `data-hx-upload-file-percentage`   | `UploadItemGallery`, `UploadItemList`          | `<span data-hx-upload-file-percentage="">` — Upload-Fortschritt in Prozent |
| `data-hx-upload-file-error-msg`    | `UploadItemGallery`, `UploadItemList`          | `<span data-hx-upload-file-error-msg="">` — Fehlermeldung pro Datei      |
| `data-hx-upload-file-thumbnail`    | `UploadItemGallery`                              | `<div data-hx-upload-file-thumbnail="">` — Thumbnail-Container          |
| `data-hx-upload-file-icon`         | `UploadItemGallery`                              | `<span data-hx-upload-file-icon="">` — Platzhalter-Icon für Nicht-Bilddateien  |
| `data-hx-upload-file-image`        | `UploadItemGallery`                              | `<img data-hx-upload-file-image="">` — Thumbnail-Bild                  |
| `data-hx-upload-gallery-icon`      | `UploadGallery`                                  | `<span data-hx-upload-gallery-icon="">` — Galerie-Trigger-Icon          |
| `data-hx-upload-gallery-label`     | `UploadGallery`                                  | `<span data-hx-upload-gallery-label="">` — Galerie-Trigger-Text         |
| `data-hx-upload-preview-backdrop`  | `UploadItemGalleryPreview`                       | `<div data-hx-upload-preview-backdrop="">` — modaler Hintergrund             |
| `data-hx-upload-preview-state`     | `UploadItemGalleryPreview`                       | `<div data-hx-upload-preview-state="active">` — Zustand des Vorschau-Modals     |
| `data-hx-upload-preview-content`   | `UploadItemGalleryPreview`                       | `<div data-hx-upload-preview-content="">` — Vorschau-Inhalts-Container   |
| `data-hx-upload-preview-ratio`     | `UploadItemGalleryPreview`                       | `<div data-hx-upload-preview-ratio="1">` — Zoom-Faktor der Vorschau    |
| `data-hx-upload-preview-rect`      | `UploadItemGalleryPreview`                       | `<div data-hx-upload-preview-rect="">` — Grenzen des Vorschau-Rects            |
| `data-hx-upload-preview-rect-image`| `UploadItemGalleryPreview`                       | `<div data-hx-upload-preview-rect-image="">` — das gezoomte Bildelement |
| `data-hx-upload-preview-action`    | `UploadItemGalleryPreview`                       | `<div data-hx-upload-preview-action="">` — Aktionszeile der Vorschau-Fußzeile |

`data-hx-upload-color` ist verschwunden: Der Upload schreibt jetzt das gemeinsame `data-hx-color` (über die `color`-Prop durch seinen Computer). `data-hx-upload-variant` wird weiterhin aus der `variant`-Prop geschrieben.

### Separator

| Attribut                     | Komponente     | Verwendung                                                             |
|-------------------------------|---------------|-------------------------------------------------------------------|
| `data-hx-separator-direction` | `HxSeparator` | `<div data-hx-separator-direction="dir-x">` — horizontal/vertikal |
| `data-hx-separator-size`      | `HxSeparator` | `<div data-hx-separator-size="sm">` — Linienlänge oder Höhe       |

### Callout

| Attribut                    | Komponente   | Verwendung                                                          |
|------------------------------|-------------|----------------------------------------------------------------|
| `data-hx-callout-background` | `HxCallout` | `<div data-hx-callout-background="">` — Hintergrundbereich        |
| `data-hx-callout-content`    | `HxCallout` | `<div data-hx-callout-content="">` — Inhaltsbereich              |
| `data-hx-callout-icon`       | `HxCallout` | `<div data-hx-callout-icon="">` — Icon-Bereich                    |

Die Callout-Farbe hat kein eigenes Attribut — `kind` löst zu einer Palettenfarbe auf, die die Komponente als
`data-hx-color` auf `data-hx-callout-background` schreibt.

### Flex / Grid

| Attribut                | Komponente | Verwendung                                                         |
|--------------------------|-----------|---------------------------------------------------------------|
| `data-hx-flex-direction` | `HxFlex`  | `<div data-hx-flex-direction="dir-x">` — Zeilen-/Spaltenrichtung |
| `data-hx-flex-wrap`      | `HxFlex`  | `<div data-hx-flex-wrap="">` — Umbruch aktiviert               |
| `data-hx-grid-columns`   | `HxGrid`  | `<div data-hx-grid-columns="12">` — Spaltenanzahl              |

### Panel

| Attribut                       | Komponente                | Verwendung                                                                   |
|---------------------------------|--------------------------|-------------------------------------------------------------------------|
| `data-hx-panel-collapsible`     | `HxPanel`                | `<div data-hx-panel-collapsible="">` — einklappbares Panel                |
| `data-hx-panel-collapsed`       | `HxPanel`                | `<div data-hx-panel-collapsed="">` — Einklappzustand (via setAttribute) |
| `data-hx-panel-header`          | `HxPanelHeader`          | `<div data-hx-panel-header="">` — Kopf-Container                      |
| `data-hx-panel-title`           | `HxPanelHeader`          | `<span data-hx-panel-title="">` — Titeltext                            |
| `data-hx-panel-collapse-button` | `HxPanelHeader`          | `<button data-hx-panel-collapse-button="">` — Einklapp-Umschalter           |
| `data-hx-panel-body`            | `HxPanelBody`, `HxPanel` | `<div data-hx-panel-body="">` — Body-Container                          |

### Tabs

| Attribut                              | Komponente                  | Verwendung                                                                                   |
|----------------------------------------|----------------------------|-----------------------------------------------------------------------------------------|
| `data-hx-tabs-active-mark`             | `HxTabs`                   | `el.setAttribute('data-hx-tabs-active-mark', '')` — markiert die Position des aktiven Tab-Indikators |
| `data-hx-tabs-active-index`            | `HxTabs`                   | `el.setAttribute('data-hx-tabs-active-index', '2')` — Index des aktiven Tabs                  |
| `data-hx-tab-active`                   | `HxTabHeader`, `HxTabBody` | `el.setAttribute('data-hx-tab-active', '')` — Marker für aktiven Tab                         |
| `data-hx-tabs-header`                  | `HxTabsHeader`             | `<div data-hx-tabs-header="">` — Tab-Kopfzeilen-Container                                  |
| `data-hx-tab-header`                   | `HxTabHeader`              | `<div data-hx-tab-header="">` — einzelne Tab-Kopfzeile                                   |
| `data-hx-tabs-body`                    | `HxTabsBody`               | `<div data-hx-tabs-body="">` — Tab-Body-Container                                     |
| `data-hx-tab-body`                     | `HxTabBody`                | `<div data-hx-tab-body="">` — einzelner Tab-Body                                       |
| `data-hx-tab-mark`                     | `HxTabHeader`, `HxTabBody` | `<div data-hx-tab-mark="0">` — Tab-Index-Marker                                         |
| `data-hx-tab-index`                    | `HxTabHeader`, `HxTabBody` | `<div data-hx-tab-index="0">` — Tab-Index                                               |
| `data-hx-tabs-header-active-indicator` | `HxTabsHeader`             | `<div data-hx-tabs-header-active-indicator="">` — Unterstreichungs-Indikator des aktiven Tabs        |
| `data-hx-tabs-header-more-tab`         | `HxTabsHeader`             | `<div data-hx-tabs-header-more-tab="">` — Überlauf-„More“-Tab                           |
| `data-hx-tabs-state-indicator`         | `HxTabs` (intern)        | `<div data-hx-tabs-state-indicator="">` — internes Zustandselement im Inhalt; trägt `data-hx-tabs-active-mark` / `data-hx-tabs-active-index` |

### Pagination

| Attribut                              | Komponente      | Verwendung                                                              |
|----------------------------------------|----------------|--------------------------------------------------------------------|
| `data-hx-pagination-total-pages`       | `HxPagination` | `<span data-hx-pagination-total-pages="10">` — Gesamtseiten         |
| `data-hx-pagination-total-items`       | `HxPagination` | `<span data-hx-pagination-total-items="">` — Anzeige der Gesamtanzahl   |
| `data-hx-pagination-total-items-key1`  | `HxPagination` | `<span data-hx-pagination-total-items-key1="">` — i18n-Schlüssel „Total“ |
| `data-hx-pagination-total-items-key2`  | `HxPagination` | `<span data-hx-pagination-total-items-key2="">` — i18n-Schlüssel „Items“ |
| `data-hx-pagination-page-size`         | `HxPagination` | `<span data-hx-pagination-page-size="">` — Seitenmodus-Auswahl      |
| `data-hx-pagination-page-number`       | `HxPagination` | `<div data-hx-pagination-page-number="">` — aktuelle Seitenzahl    |
| `data-hx-pagination-page-number-slash` | `HxPagination` | `<span data-hx-pagination-page-number-slash="">` — i18n-Schlüssel „/“    |
| `data-hx-pagination-total-comma-key`   | `HxPagination` | `<span data-hx-pagination-total-comma-key="">` — i18n-Schlüssel „,“      |
| `data-hx-pagination-page-size-value`   | `HxPagination` | `<span data-hx-pagination-page-size-value="">` — Wert des Seitenmodus   |
| `data-hx-pagination-per-page-key`      | `HxPagination` | `<span data-hx-pagination-per-page-key="">` — i18n-Schlüssel „/ Page“    |
| `data-hx-pagination-total-items-value` | `HxPagination` | `<span data-hx-pagination-total-items-value="">` — Gesamtanzahl     |
| `data-hx-pagination-previous-page`     | `HxPagination` | `<button data-hx-pagination-previous-page="">` — vorherige Seite         |
| `data-hx-pagination-next-page`         | `HxPagination` | `<button data-hx-pagination-next-page="">` — nächste Seite             |
| `data-hx-pagination-loading`           | `HxPagination` | `<div data-hx-pagination-loading="">` — Lade-Overlay             |
| `data-hx-pagination-loading-position`  | `HxPagination` | `"start"` / `"end"` — Spinner-Position                               |
| `data-hx-pagination-loading-state`     | `HxPagination` | `"on"` — Overlay aktiv, während ein Änderungs-Callback läuft        |

### Overlay

| Attribut                   | Komponente           | Verwendung                                                                               |
|-----------------------------|---------------------|-------------------------------------------------------------------------------------|
| `data-hx-overlay-backdrop`  | `HxOverlayBackdrop` | `<div data-hx-overlay-backdrop="">` — Hintergrund-Element                              |
| `data-hx-overlay-state`     | `HxOverlayBackdrop` | `<div data-hx-overlay-state="active">` — Overlay-Animationszustand (via setAttribute) |
| `data-hx-toast-container`   | `HxToast`           | `<div data-hx-toast-container="">` — Toast-Inhalts-Wrapper                          |
| `data-hx-toast-content`     | `HxToast`           | `<div data-hx-toast-content="">` — Zeile mit Icon + Nachricht                               |
| `data-hx-toast-content-icon` | `HxToast`          | `<span data-hx-toast-content-icon="">` — Typ-Icon                                  |
| `data-hx-toast-content-message` | `HxToast`       | `<span data-hx-toast-content-message="">` — Nachrichtentext                            |
| `data-hx-toast-buttons`     | `HxToast`           | `<div data-hx-toast-buttons="">` — Fußzeilen-Button-Zeile                               |
| `data-hx-toast-dismiss-bar` | `HxToast`           | `<div data-hx-toast-dismiss-bar="">` — Fortschrittsbalken für automatisches Ausblenden                    |
| `data-hx-toast-dismiss`     | `HxToast`           | `el.setAttribute('data-hx-toast-dismiss', 'dismissing')` — Ausblend-Animationszustand  |
| `data-hx-alert-container`   | `HxAlert`           | `<div data-hx-alert-container="">` — Alert-Inhalts-Wrapper                          |
| `data-hx-alert-content`     | `HxAlert`           | `<div data-hx-alert-content="">` — Zeile mit Icon + Nachricht                               |
| `data-hx-alert-content-icon` | `HxAlert`          | `<span data-hx-alert-content-icon="">` — Art-Icon                                  |
| `data-hx-alert-content-message` | `HxAlert`       | `<span data-hx-alert-content-message="">` — Nachrichtentext                            |
| `data-hx-alert-buttons`     | `HxAlert`           | `<div data-hx-alert-buttons="">` — Fußzeilen-Button-Zeile                               |
| `data-hx-dialog`            | `HxDialog`          | `<div data-hx-dialog="">` — Dialog-Marker                                           |
| `data-hx-drawer`            | `HxDrawer`          | `<div data-hx-drawer="">` — Drawer-Marker                                           |

### Popup

| Attribut                        | Komponente          | Verwendung                                                                                |
|----------------------------------|--------------------|--------------------------------------------------------------------------------------|
| `data-hx-popup-state`            | `HxPopup`          | `<div data-hx-popup-state="active">` — Popup-Lebenszyklus-Zustand (via setAttribute)      |
| `data-hx-popup-avoid-transition` | `HxPopup`          | `el.setAttribute('data-hx-popup-avoid-transition', '')` — überspringt Öffnen-/Schließen-Animation |
| `data-hx-popup-for-select`       | `HxSelect`         | `<div data-hx-popup-for-select="">` — auf Select-Popup beschränkt                         |
| `data-hx-popup-for-m-select`     | `HxMSelect`        | `<div data-hx-popup-for-m-select="">` — auf MSelect-Popup beschränkt                     |
| `data-hx-popup-for-actions`      | `HxActions`        | `<div data-hx-popup-for-actions="">` — auf Actions-Popup beschränkt                       |
| `data-hx-popup-for-dtp`          | `HxDateTimePicker` | `<div data-hx-popup-for-dtp="">` — auf DateTimePicker-Popup beschränkt                   |
| `data-hx-popup-for-table-sort`   | `HxTable`          | `<div data-hx-popup-for-table-sort="">` — auf das Tabellen-Sortier-Popup beschränkt             |
| `data-hx-popup-for-table-filter` | `HxTable`          | `<div data-hx-popup-for-table-filter="">` — auf das Tabellen-Filter-Popup beschränkt         |

### Table

| Attribut | Komponente | Verwendung |
|-----------|-----------|-------|
| `data-hx-table` | `HxTable` | `<div data-hx-table="">` — Komponenten-Marker |
| `data-hx-table-layout` | `HxTableLayout` | Container für grid-template |
| `data-hx-table-header` / `data-hx-table-body` | `HxTableHeader` / `HxTableBody` | Kopf-/Body-Container |
| `data-hx-table-header-cell` / `data-hx-table-body-cell` | Zellkomponenten | einzelne Kopf-/Body-Zellen |
| `data-hx-table-header-start-row` / `-start-column` / `-end-row` / `-end-column` | Kopfzellen | Grid-Platzierung der Zelle |
| `data-hx-table-body-start-row` / `-start-column` / `-end-row` / `-end-column` | Body-Zellen | Grid-Platzierung der Zelle |
| `data-hx-table-cell-start-row` / `-start-column` / `-end-row` / `-end-column` | alle Zellen | Grid-Platzierungswerte (Zeilen-/Spaltennummern); die Berechnung der Sticky-Offsets liest sie |
| `data-hx-table-cell-sticky` / `-sticky-left` / `-sticky-right` / `-sticky-top` | Zellen | Sticky-Randmarker |
| `data-hx-table-cell-first-sticky-right` / `-last-sticky-left` | Zellen | die erste/letzte Spalte des Sticky-Bereichs; wo der Sticky-Randschatten gezeichnet wird |
| `data-hx-table-cell-block-end` / `-inline-end` | Body-Zellen | letzte Zeile/letzte Spalte des Body-Blocks; Symmetrie-Platzhalter für Randstyling |
| `data-hx-table-cell-last-row` | Body-Zellen | auf Zellen der letzten Body-Zeile vorhanden |
| `data-hx-table-cell-z-index` | Body-Zellen | Stapelreihenfolge-Wert für Sticky-Zellen |
| `data-hx-table-cell-row-grid-line` / `-column-grid-line` | Zellen | Sichtbarkeit der Gitterlinien |
| `data-hx-table-cell-odd-row` / `-even-row` / `-stripe-row` | Zellen | Zeilenstreifung |
| `data-hx-table-body-nested-cell` / `-nested-row-expanded` | Body-Zellen | Zustand verschachtelter Zeilen |
| `data-hx-table-nested-row-collapsed` / `-nested-row-expanded` | Body-Zeilen | Marker für eingeklappte/ausgeklappte verschachtelte Zeilen am Zeilenwrapper |
| `data-hx-table-body-group-cell` / `-group-full-line-cell` | Body-Zellen | Gruppierungszeilen |
| `data-hx-table-nested-row-operator` / `-operator-expand` / `-operator-collapse` | Operator verschachtelter Zeilen | Button zum Aus-/Einklappen |
| `data-hx-table-row-index` / `-row-index-label` / `-row-number` | Zeilenindex-Spalte | Zeilennummerierung |
| `data-hx-table-header-assist-empty-cell` / `data-hx-table-body-assist-empty-cell` | automatisch gefüllte Zelle | Platzhalter für Lücken |
| `data-hx-table-body-no-data-cell` | leerer Body | Zelle für „keine Daten“ |
| `data-hx-table-toolbar` | `HxTableToolbar` | Toolbar-Container; rendert nur, wenn Sortierung/Filterung/Fuzzy deklariert ist |
| `data-hx-table-toolbar-criteria` / `-criteria-spacer` | `HxTableToolbarCriteria` | Kriterienzeile (Fuzzy-Eingabe + Sortier-/Filter-Buttons) und ihr flexibler Spacer |
| `data-hx-table-toolbar-criteria-applied` | `HxTableToolbarCriteriaApplied` | Zeile der angewendeten Kriterien (rendert, wenn Sortier-/Filterkriterien aktiv sind) |
| `data-hx-table-toolbar-fuzzy` | `HxTableToolbarFuzzyInput` | das Fuzzy-Filter-Eingabefeld |
| `data-hx-table-toolbar-button` | Toolbar-Buttons | Wert ist `sort` / `filter` / `clear-criteria` |
| `data-hx-table-toolbar-applied-sort` | angewendete Zeile | ein Badge für ein angewendetes Sortierkriterium (Asc/Desc-Icon) |
| `data-hx-table-toolbar-applied-filter` / `-applied-filter-method` | angewendete Zeile | ein Badge für ein angewendetes Filterkriterium und sein Methodenlabel |
| `data-hx-table-sort-columns` / `-sort-column` | Sortier-Popup | Container der geordneten Spaltenliste / eine Zeile pro Sortierspalte |
| `data-hx-table-sort-column-index` / `-sort-column-key` / `-sort-column-button` | Sortier-Popup | Zeilenindex, Spaltenschlüssel und Asc/Desc-Umschalter |
| `data-hx-table-sort-more-column` / `-no-sort-column` | Sortier-Popup | Select zum Hinzufügen einer Spalte / Label für den Leerzustand |
| `data-hx-table-sort-button` / `-sort-operators` | Sortier-Popup | Zeile mit Bestätigen/Abbrechen/Leeren-Buttons |
| `data-hx-active` | Sortier-Popup | markiert die aktive Asc/Desc-Richtung auf einer Sortierzeile |
| `data-hx-table-filter-columns` / `-filter-column` | Filter-Popup | Container der geordneten Spaltenliste / eine Zeile pro Filterspalte |
| `data-hx-table-filter-column-index` / `-filter-column-key` / `-filter-column-method` / `-filter-column-value` | Filter-Popup | Zeilenindex, Spaltenschlüssel, Methodenauswahl, Werteditor |
| `data-hx-table-filter-column-button` | Filter-Popup | Leeren-Button pro Zeile |
| `data-hx-table-filter-more-column` / `-no-filter-column` | Filter-Popup | Select zum Hinzufügen einer Spalte / Label für den Leerzustand |
| `data-hx-table-filter-button` / `-filter-operators` | Filter-Popup | Zeile mit Bestätigen/Abbrechen/Leeren-Buttons |
| `data-hx-table-footer` / `-footer-spreader` | `HxTableFooter` | Fußzeile und Spacer |
| `data-hx-table-content` / `-content-layout` / `-content-sticky` / `-content-v-scroll` | Inhaltsbereich | Scroll-/Sticky-Zustand |

### Tooltip

| Attribut | Komponente | Verwendung |
|-----------|-----------|-------|
| `data-hx-tooltip` | `HxTooltip` | Wurzel-Marker |
| `data-hx-tooltip-content` | `HxTooltip` | Inhaltselement |
| `data-hx-tooltip-arrow` | `HxTooltip` | Pfeil-Element |
| `data-hx-tooltip-handle` | `HxTooltip` | Instanz-Handle-ID, geschrieben auf den Tooltip `[data-hx-portal-root]` |
| `data-hx-tooltip-position` | `HxTooltip` | aufgelöste Position |
| `data-hx-tooltip-status` | `HxTooltip` | `prepare` / `ready` / `located` / `hidden` |
| `data-hx-tooltip-trigger-rtl` | `HxTooltip` | Trigger-Richtung ist RTL |
| `data-hx-tooltip-podium` | jede Komponente mit einer `tooltip`-Prop | geschrieben von `usePropsToDomExpose` auf tooltip-tragenden Elementen; ein innerer Tooltip-Hover stoppt die Weitergabe an der nächsten Podium |

### Temporär

| Attribut                                 | Komponente  | Verwendung                                                                                                                                      |
|-------------------------------------------|------------|--------------------------------------------------------------------------------------------------------------------------------------------|
| `data-hx-select-option-temporary-display` | `HxSelect` | `el.setAttribute('data-hx-select-option-temporary-display', 'block')` — speichert den ursprünglichen display-Wert, bevor eine Option während des Filterns versteckt wird |
| `data-hx-m-select-option-temporary-display` | `HxMSelect` | derselbe Mechanismus wie bei `HxSelect`, für das Multi-Select-Popup                                                                               |
| `data-hx-temporary-paralysis` | `HxPagination` (setzt), `HxSelect` (beachtet) | sperrt die Aktivierungspunkte eines Selects ohne visuellen deaktivierten Zustand — siehe [Allgemeine Konzepte](/components/common#temporary-paralysis) |
| `data-hx-aemt-<event>` | `DOMUtils` Schutz vor wiederholten Events | temporäres Attribut, das gehalten wird, solange ein geschützter Handler läuft (`data-hx-aemt-suppress-error-report=""` meldet die Timeout-Fehlermeldung ab) — siehe [Dienstprogramme](/components/utilities#repeated-event-guard) |

---

## Benutzerdefinierbare Attribute

Attribute, die du selbst übergibst, um gemeinsames Styling oder Verhalten einzuwählen. Einige davon (zum Beispiel die
eingebetteten Label-Attribute unten) werden auch intern von Komponenten für ihr eigenes Markup gesetzt, aber die
gemeinsamen Datenattribut-Computer fügen sie nicht zu Benutzerinhalten hinzu. Übergib sie als Props am Element, das du
beeinflussen willst, und die gemeinsamen Datenattribut-Computer reichen sie unverändert an das DOM durch.

| Attribut                        | Verwendung                                    |
|----------------------------------|------------------------------------------|
| `data-hx-svg-icon-animation`     | Steuerung der Icon-Animation                   |
| `data-hx-button-min-width`       | Benutzerdefinierte Mindestbreite des Buttons              |
| `data-hx-label-check-msg`        | Text der Validierungsprüfungsmeldung            |
| `data-hx-label-svg-icon`         | Label-Icon-Indikator; mit `data-hx-label-input-embed` für Icon-Labels in Eingabefeldern kombinieren (keine Präfix-/Suffix-Marker an Icon-Labels anhängen) |
| `data-hx-label-input-embed`      | Ein `HxLabel` in ein Eingabe-`prefix`/`suffix` einbetten; paart mit `data-hx-label-svg-icon` und den Seitenmarkern unten |
| `data-hx-label-input-prefix`     | Markiert ein eingebettetes Text-Label als Teil eines Eingabe-`prefix` (erfordert `data-hx-label-input-embed`); fügt standardmäßig 8px horizontales Padding hinzu, 4px auf der iconzugewandten Seite neben einem Icon-Label, und entfernt doppeltes linkes Padding von jedem folgenden Text-Präfix-Label |
| `data-hx-label-input-suffix`     | Markiert ein eingebettetes Text-Label als Teil eines Eingabe-`suffix` (erfordert `data-hx-label-input-embed`); fügt standardmäßig 8px horizontales Padding hinzu, 4px auf der iconzugewandten Seite neben einem Icon-Label, und entfernt doppeltes linkes Padding von jedem folgenden Text-Suffix-Label |
| `data-hx-margin-t`               | Benutzerdefinierter oberer Margin                        |
| `data-hx-margin-r`               | Benutzerdefinierter rechter Margin                      |
| `data-hx-margin-b`               | Benutzerdefinierter unterer Margin                     |
| `data-hx-margin-l`               | Benutzerdefinierter linker Margin                       |
| `data-hx-flex-cell-grow`         | Grow-Faktor der Flex-Zelle                    |
| `data-hx-align-self`             | Selbstausrichtung der Flex-/Grid-Zelle          |
| `data-hx-grid-cell-row`          | Startzeile der Grid-Zelle                      |
| `data-hx-grid-cell-rows`         | Zeilenspanne der Grid-Zelle                       |
| `data-hx-grid-cell-col`          | Startspalte der Grid-Zelle                   |
| `data-hx-grid-cell-cols`         | Spaltenspanne der Grid-Zelle                    |
| `data-hx-justify-self`           | Selbstjustierung der Grid-Zelle             |
| `data-hx-first-element`          | Vom Benutzer gesetztes Fokusziel für ein Overlay     |

---

## Styling mit Datenattributen

Weil jede Komponente ihren Zustand über `data-hx-*`-Attribute offenlegt, kannst du einen präzisen Zustand direkt in CSS adressieren:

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

Der Komponenten-Typmarker (`data-hx-button`, `data-hx-input`, …) wird immer auf das Wurzelelement der Komponente geschrieben, sodass er ein verlässlicher Selektor-Anker ist.
