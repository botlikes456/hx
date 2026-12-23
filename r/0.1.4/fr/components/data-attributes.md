# Attributs data-hx-*

Tous les composants utilisent des attributs `data-hx-*` pour les sélecteurs CSS et l'état interne. Chaque attribut est produit par les
calculateurs d'attributs de données partagés dans `src/utils/props.ts`, pilotés soit par une prop dédiée, soit par une prop `data-*` transmise
directement :

## HxOmittedDataAttributes

Gérés **en interne** par les composants. Exclus des props publiques — les définir depuis l'extérieur est sans effet, car le composant écrit
toujours sa propre valeur. Certains sont des marqueurs de type (toujours présents), d'autres portent un état (présents uniquement lorsqu'ils
sont actifs).

### Marqueurs de type de composant

Chaque composant écrit son propre marqueur de type sur l'élément DOM racine sous la forme `<div data-hx-xxx="">`.

| Attribut               | Composant                              | Utilisation                       |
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
| `data-hx-with-check`   | `HxWithCheck` (HOC), `HxTextarea`, `HxUpload` | `<div data-hx-with-check="">` — écrit uniquement lorsqu'une règle `$check` (un `handle` non nul) est déclarée |
| `data-hx-with-check-box` | `HxWithCheck` (HOC) | `<div data-hx-with-check-box="">` — le conteneur de mise en page du HOC, écrit indépendamment de la règle |
| `data-hx-with-label-box` | `HxWithLabel` (HOC) | `<div data-hx-with-label-box="">` — le conteneur de mise en page du HOC |
| `data-hx-with-label-row` | `HxWithLabel` (HOC) | `<div data-hx-with-label-row="">` — première ligne contenant le libellé et l'icône |
| `data-hx-with-label-text` | `HxWithLabel` (HOC) | `<span data-hx-label="" data-hx-with-label-text="">` — span du texte du libellé |
| `data-hx-with-label-icon` | `HxWithLabel` (HOC) | `<span data-hx-label="" data-hx-with-label-icon="">` — span de l'icône d'infobulle |
| `data-hx-with-label-icon-kind` | `HxWithLabel` (HOC) | type d'icône prédéfinie `required` / `info` / `question` ; absent pour une icône personnalisée |

### Racine / Portail / Thème / Langue

| Attribut              | Composant                                           | Utilisation                                                                                                               |
|-----------------------|-----------------------------------------------------|---------------------------------------------------------------------------------------------------------------------------|
| `data-hx-root`        | `HxRoot`                                            | `<div data-hx-root="">` — conteneur d'application le plus externe                                                         |
| `data-hx-root-handle` | `HxRoot`                                            | `data-hx-root-handle="<id>"` — identifiant unique de cette racine, utilisé pour y limiter l'envoi d'une vérification       |
| `data-hx-portal-root` | `HxPopupProvider`, `HxOverlayPortalRoot`, `HxTooltipProvider`, `UploadItemGalleryPreview` | `<div data-hx-portal-root="">` — destination du portail dans `document.body`                                              |
| `data-hx-overlay-handle` | `HxOverlayPortalRoot`                           | `data-hx-overlay-handle="<id>"` — identifiant de l'instance de superposition, utilisé pour limiter l'envoi d'une vérification à cette superposition |
| `data-hx-theme`       | `HxRoot`, `HxPopupProvider`, `HxOverlayPortalRoot`, `HxTooltipProvider`, `UploadItemGalleryPreview` | `el.setAttribute('data-hx-theme', value)` sur `[data-hx-root]` et `[data-hx-portal-root]` — code du thème courant, disponible pour les sélecteurs CSS du consommateur |
| `data-hx-language`    | `HxRoot`, `HxPopupProvider`, `HxOverlayPortalRoot`, `HxTooltipProvider`, `UploadItemGalleryPreview` | `el.setAttribute('data-hx-language', value)` sur `[data-hx-root]` et `[data-hx-portal-root]` — langue courante           |
| `data-hx-reset-styles` | `HxRoot`                                | `el.setAttribute('data-hx-reset-styles', '')` sur `<html>` et `<body>` — appliquer la réinitialisation globale            |
| `data-hx-origin-pointer-events` | `BodyScrollLock`                      | défini sur `<body>` tant qu'une couche de popup est ouverte ; enregistre la valeur d'origine de `pointer-events` avant qu'elle ne soit définie sur `none` |
| `data-hx-hierarchy-context` | `HxHierarchyProvider` (racines liées : racine des onglets, en-tête d'onglet, corps d'onglet, racine du panneau, racine du portail de superposition) | écrit par `bind()` ; la valeur est le nom de contexte enregistré, l'élément porte aussi le handle de contexte indexé par symbole — voir [Hooks](/components/hooks#usehxhierarchy) |

### Communs

Ces attributs sont produits par des interfaces de props partagées (`CommonBorderProps`, `CommonPaddingProps`, `VisibleProps`, `DisabledProps`, etc.)
et écrits sur l'élément DOM racine de chaque composant via `DOMUtils.exposePropsToDOM`, ou contrôlés impérativement via `setAttribute`/
`removeAttribute`.

`DOMUtils.exposePropsToDOM` normalise les valeurs avant qu'elles n'atteignent le DOM, de sorte qu'une prop booléenne et la forme attribut sont interchangeables :

- `data-hx-visible` : `true` / `''` / toute valeur autre que `false` produit `''` ; seul `false` produit `'no'`
- `data-hx-disabled` / `data-hx-readonly` : `true` / `''` produit `''` ; toute autre valeur (y compris `false`) supprime entièrement l'attribut
- C'est pourquoi `data-hx-disabled={disabled}` peut passer un booléen brut sur un élément interne — le calculateur le convertit, ce n'est pas React qui rend `="true"`

| Attribut                  | Composant                                                                                                                                                                                                                                                                                                                           | Utilisation                                           |
|---------------------------|-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|-------------------------------------------------------|
| `data-hx-model-path`      | `HxLabel`<br/>`HxBadge`<br/>`HxInput`<br/>`HxFormatInput`<br/>`HxTextarea`<br/>`HxCheckbox`<br/>`HxMCheckbox`<br/>`HxRadio`<br/>`HxMRadio`<br/>`HxSelect`<br/>`HxMSelect`<br/>`HxDateTimePicker`<br/>`HxButton`<br/>`HxActions`<br/>`HxSeparator`<br/>`HxBox`<br/>`HxFlex`<br/>`HxGrid`<br/>`HxPanel`<br/>`HxButtonBar`<br/>`HxTabs`<br/>`HxPagination`<br/>`HxTable`<br/>`HxInputBox` | `ERO.pathOf($model, $field)` — chemin de données réactives |
| `data-hx-visible`         | `HxLabel`<br/>`HxBadge`<br/>`HxInput`<br/>`HxFormatInput`<br/>`HxTextarea`<br/>`HxCheckbox`<br/>`HxMCheckbox`<br/>`HxRadio`<br/>`HxMRadio`<br/>`HxSelect`<br/>`HxMSelect`<br/>`HxDateTimePicker`<br/>`HxButton`<br/>`HxActions`<br/>`HxUpload`<br/>`HxSeparator`<br/>`HxBox`<br/>`HxFlex`<br/>`HxGrid`<br/>`HxPanel`<br/>`HxButtonBar`<br/>`HxTabs`<br/>`HxTable`<br/>`HxInputBox`     | `''` lorsqu'il est visible, `'no'` lorsqu'il est masqué |
| `data-hx-disabled`        | `HxLabel`<br/>`HxInput`<br/>`HxFormatInput`<br/>`HxTextarea`<br/>`HxCheckbox`<br/>`HxMCheckbox`<br/>`HxRadio`<br/>`HxMRadio`<br/>`HxSelect`<br/>`HxMSelect`<br/>`HxDateTimePicker`<br/>`HxButton`<br/>`HxActions`<br/>`HxUpload`<br/>`UploadButton`<br/>`UploadGallery`<br/>`UploadDnd`<br/>`HxInputBox`                                                      | `(void 0)` lorsqu'il est activé, `''` lorsqu'il est désactivé |
| `data-hx-readonly`        | `HxInput`, `HxFormatInput`, `HxTextarea`, `HxInputBox`                                                                                                                                                                                                                                                                              | `(void 0)` lorsqu'il n'est pas en lecture seule, `''` en lecture seule |
| `data-hx-focus`           | `HxSelect`, `HxDateTimePicker`                                                                                                                                                                                                                                                                                                      | `el.setAttribute('data-hx-focus', '')` à l'ouverture de la popup |
| `data-hx-hover`           | `HxActions`, `HxCheckbox`, `HxRadio`, `HxSelect`, `HxDateTimePicker`                                                                                                                                                                                                                                                                 | `el.setAttribute('data-hx-hover', '')` au survol de la souris |
| `data-hx-color`           | `HxLabel`, `HxButton`, `HxCallout`, `HxSeparator`, `HxToast`                                                                                                                                                                                                                                                                        | valeur de la prop `{color}`                           |
| `data-hx-border`          | `HxBox`, `HxFlex`, `HxGrid`, `HxPanel`, `HxTabs`                                                                                                                                                                                                                                                                                    | `''` lorsque la prop `border` est vraie, absent sinon  |
| `data-hx-border-color`    | `HxActions`                                                                                                                                                                                                                                                                                                                         | `{color}` — couleur de bordure                        |
| `data-hx-border-radius`   | `HxLabel`, `HxBox`, `HxFlex`, `HxGrid`, `HxPanel`, `HxActions`, `HxTabs`, `HxBadge`                                                                                                                                                                                                                                                            | `"atomic"`, `"round"` (HxBadge uniquement, la moitié de la hauteur du badge) ou la valeur de la prop `borderRadius` |
| `data-hx-padding-x`       | `HxLabel`, `HxBox`, `HxFlex`, `HxGrid`, `HxTabs`                                                                                                                                                                                                                                                                                    | valeur de la prop `{paddingX}`                        |
| `data-hx-padding-y`       | `HxLabel`                                                                                                                                                                                                                                                                                                                           | valeur de la prop `{paddingY}`                        |
| `data-hx-padding-t`       | `HxBox`, `HxFlex`, `HxGrid`, `HxTabs`                                                                                                                                                                                                                                                                                               | valeur de la prop `{paddingT}`                        |
| `data-hx-padding-b`       | `HxBox`, `HxFlex`, `HxGrid`, `HxTabs`                                                                                                                                                                                                                                                                                               | valeur de la prop `{paddingB}`                        |
| `data-hx-margin-x`        | `HxSeparator`                                                                                                                                                                                                                                                                                                                       | valeur de la prop `{marginX}`                         |
| `data-hx-margin-y`        | `HxSeparator`                                                                                                                                                                                                                                                                                                                       | valeur de la prop `{marginY}`                         |
| `data-hx-cell-gap-x`      | `HxFlex`, `HxGrid`, `HxMRadio`, `HxMCheckbox`                                                                                                                                                                                                                                                                                       | valeur de la prop `{gapX}`                            |
| `data-hx-cell-gap-y`      | `HxFlex`, `HxGrid`, `HxMRadio`, `HxMCheckbox`                                                                                                                                                                                                                                                                                       | valeur de la prop `{gapY}`                            |
| `data-hx-justify-items`   | `HxGrid`                                                                                                                                                                                                                                                                                                                            | valeur de la prop `{justifyItems}`                    |
| `data-hx-justify-content` | `HxFlex`, `HxGrid`                                                                                                                                                                                                                                                                                                                  | valeur de la prop `{justifyContent}`                  |
| `data-hx-align-items`     | `HxFlex`, `HxGrid`                                                                                                                                                                                                                                                                                                                  | valeur de la prop `{alignItems}`                      |
| `data-hx-align-content`   | `HxFlex`, `HxGrid`                                                                                                                                                                                                                                                                                                                  | valeur de la prop `{alignContent}`                    |
| `data-hx-min-width`       | `HxWidthConstrainedProps`                                                                                                                                                                                                                                                                                                           | valeur de la prop `{minWidth}`                        |
| `data-hx-width`           | `HxWidthConstrainedProps`, `HxOverlay`                                                                                                                                                                                                                                                                                              | valeur de la prop `{width}`                           |
| `data-hx-max-width`       | `HxWidthConstrainedProps`                                                                                                                                                                                                                                                                                                           | valeur de la prop `{maxWidth}`                        |
| `data-hx-min-height`      | `HxHeightConstrainedProps`                                                                                                                                                                                                                                                                                                          | valeur de la prop `{minHeight}`                       |
| `data-hx-height`          | `HxHeightConstrainedProps`, `HxOverlay`                                                                                                                                                                                                                                                                                             | valeur de la prop `{height}`                          |
| `data-hx-max-height`      | `HxHeightConstrainedProps`, `HxOverlay`                                                                                                                                                                                                                                                                                             | valeur de la prop `{maxHeight}`                       |
| `data-hx-checked`         | `HxCheckMessage`                                                                                                                                                                                                                                                 | `warn` ou `error` tant qu'un message est affiché, supprimé lorsque la vérification passe |

### Icône SVG

| Attribut                | Composant                                            | Utilisation                                                |
|-------------------------|------------------------------------------------------|------------------------------------------------------------|
| `data-hx-svg-icon-name` | Tous les 62 composants d'icône sous `src/components/icons/` | `<svg data-hx-svg-icon-name="calendar">` — identifiant de l'icône |

### Label

| Attribut                          | Composant                | Utilisation                                                                       |
|-----------------------------------|--------------------------|-----------------------------------------------------------------------------------|
| `data-hx-label-text`              | `HxLabel`                | `<span data-hx-label-text="...">` — contenu textuel du label                      |
| `data-hx-label-opaque`            | `HxLabel`                | `<span data-hx-label-opaque="">` — fond opaque lorsque la prop `opaque` est vraie  |
| `data-hx-label-text-indent`       | `HxLabel`                | `<span data-hx-label-text-indent="">` — texte indenté lorsque la prop `indent` est vraie |
| `data-hx-label-clickable`         | `HxLabel`                | `<span data-hx-label-clickable="">` — curseur pointeur lorsque la prop `clickable` est définie |
| `data-hx-label-hoverable`         | `HxLabel`                | `<span data-hx-label-hoverable="">` — effet de survol lorsque la prop `hoverable` est définie |
| `data-hx-label-active`            | `HxLabel`, `HxSelect`    | `<span data-hx-label-active="">` — état actif/sélectionné                        |
| `data-hx-label-input-placeholder` | `HxInputBox`, `HxSelect` | `<span data-hx-label-input-placeholder="">` — texte d'espace réservé dans le champ de saisie |
| `data-hx-label-single-line-ellipsis` | `HxInputBox`, `HxSelect`, `HxMSelect` | `<span data-hx-label-single-line-ellipsis="">` — tronque le label ou l'espace réservé sur une ligne avec une ellipse |

### Badge

| Attribut                      | Composant | Utilisation                                                                           |
|-------------------------------|-----------|---------------------------------------------------------------------------------------|
| `data-hx-badge-variant`       | `HxBadge` | `<span data-hx-badge-variant="solid">` — variante issue de la prop `variant`          |
| `data-hx-badge-size`          | `HxBadge` | `<span data-hx-badge-size="sm">` — taille issue de la prop `size`                     |
| `data-hx-border-radius`       | `HxBadge` | `<span data-hx-border-radius="round">` — rayon de bordure issu de la prop `borderRadius`, `"round"` = la moitié de la hauteur du badge |

### Champ de saisie

| Attribut              | Composant    | Utilisation                                            |
|-----------------------|--------------|--------------------------------------------------------|
| `data-hx-input-box`   | `HxInputBox` | `<div data-hx-input-box="">` — conteneur du champ de saisie |
| `data-hx-input-inbox` | `HxInputBox` | `<input data-hx-input-inbox="">` — élément de saisie interne |

### Zone de texte

| Attribut                            | Composant    | Utilisation                                                                |
|-------------------------------------|--------------|----------------------------------------------------------------------------|
| `data-hx-textarea-box`              | `HxTextarea` | `<div data-hx-textarea-box="">` — conteneur de la zone de texte            |
| `data-hx-textarea-rows`             | `HxTextarea` | `<textarea data-hx-textarea-rows="3">` — nombre de lignes issu de la prop `rows` |
| `data-hx-textarea-max-rows`         | `HxTextarea` | `<textarea data-hx-textarea-max-rows="10">` — nombre maximal de lignes issu de la prop `autoRows` |
| `data-hx-textarea-resize`           | `HxTextarea` | `<textarea data-hx-textarea-resize="both">` — redimensionnement issu de la prop `resize` |
| `data-hx-textarea-placeholder`      | `HxTextarea` | `<span data-hx-textarea-placeholder="">` — superposition d'espace réservé   |
| `data-hx-label-textarea-char-limit` | `HxTextarea` | `<span data-hx-label-textarea-char-limit="">` — compteur de limite de caractères |

### Case à cocher / MCheckbox

| Attribut                       | Composant     | Utilisation                                                                           |
|--------------------------------|---------------|---------------------------------------------------------------------------------------|
| `data-hx-checkbox-checked`     | `HxCheckbox`  | `<div data-hx-checkbox-checked="">` — état coché                                     |
| `data-hx-checkbox-curtain`     | `HxCheckbox`  | `<span data-hx-checkbox-curtain="">` — élément d'animation de rideau                 |
| `data-hx-checkbox-icon`        | `HxCheckbox`  | `<svg data-hx-checkbox-icon="">` — icône de coche, dimensionnée par les règles de la case à cocher |
| `data-hx-m-checkbox-direction` | `HxMCheckbox` | `<div data-hx-m-checkbox-direction="dir-x">` — direction de mise en page issue de la prop `direction` |
| `data-hx-m-checkbox-lanes`     | `HxMCheckbox` | `<div data-hx-m-checkbox-lanes="3">` — nombre de voies, de 1 à 10, issu de `lanes`     |

### Bouton radio / MRadio

| Attribut                    | Composant  | Utilisation                                                    |
|-----------------------------|------------|----------------------------------------------------------------|
| `data-hx-radio-checked`     | `HxRadio`  | `<div data-hx-radio-checked="">` — état coché                  |
| `data-hx-radio-curtain`     | `HxRadio`  | `<span data-hx-radio-curtain="">` — élément d'animation de rideau |
| `data-hx-m-radio-direction` | `HxMRadio` | `<div data-hx-m-radio-direction="dir-x">` — direction de mise en page |
| `data-hx-m-radio-lanes`     | `HxMRadio` | `<div data-hx-m-radio-lanes="3">` — nombre de voies, de 1 à 10 |

### Sélecteur

| Attribut                 | Composant  | Utilisation                                                                                                  |
|--------------------------|------------|--------------------------------------------------------------------------------------------------------------|
| `data-hx-select-icon`    | `HxSelect` | `<button data-hx-select-icon="caret-down">` / `<button data-hx-select-icon="clear">` — icônes de chevron et d'effacement |
| `data-hx-select-input-label` | `HxSelect` | `<span data-hx-select-input-label="">` — le span du label sélectionné dans le déclencheur |
| `data-hx-select-options` | `HxSelect` | `<div data-hx-select-options="">` — conteneur des options dans la popup                                    |
| `data-hx-select-option`  | `HxSelect` | `<span data-hx-select-option="">` — éléments d'option individuels dans la popup                            |
| `data-hx-select-option-value` | `HxSelect` | `<span data-hx-select-option-value="us">` — la `value` de l'option                                       |
| `data-hx-select-input`   | `HxSelect` | `<input data-hx-select-input="">` — le champ de saisie de filtre dans la popup                             |

### MSelect

| Attribut                           | Composant   | Utilisation                                                                  |
|------------------------------------|-------------|------------------------------------------------------------------------------|
| `data-hx-m-select-input-label`     | `HxMSelect` | `<span data-hx-m-select-input-label="">` — span du label sélectionné dans le déclencheur |
| `data-hx-m-select-input-label-more`| `HxMSelect` | `<span data-hx-m-select-input-label-more="">` — le badge de dépassement `+N` |
| `data-hx-m-select-input-options`   | `HxMSelect` | `<span data-hx-m-select-input-options="">` — liste de badges dans le déclencheur |
| `data-hx-m-select-input-options-compact` | `HxMSelect` | présent lorsque le déclencheur est rendu en mode compact               |
| `data-hx-m-select-input`           | `HxMSelect` | `<input data-hx-m-select-input="">` — le champ de saisie de filtre dans la popup |
| `data-hx-m-select-icon`            | `HxMSelect` | `<button data-hx-m-select-icon="caret-down">` — bouton chevron              |
| `data-hx-m-select-options`         | `HxMSelect` | `<div data-hx-m-select-options="">` — conteneur des options dans la popup  |
| `data-hx-m-select-option`          | `HxMSelect` | `<span data-hx-m-select-option="">` — éléments d'option individuels dans la popup |
| `data-hx-m-select-option-value`    | `HxMSelect` | `<span data-hx-m-select-option-value="us">` — la `value` de l'option       |

### Options-Label

| Attribut                         | Composant        | Utilisation                                                               |
|----------------------------------|------------------|---------------------------------------------------------------------------|
| `data-hx-options-label-state`    | `HxOptionsLabel` | `loading` / `no-options` / `no-value` / `option-not-found` / `some-option-not-found` / `option-found` |
| `data-hx-options-label-value`    | `HxOptionsLabel` | la valeur liée du modèle (les valeurs de tableau jointes par `,`)         |
| `data-hx-options-label-separator`| `HxOptionsLabel` | `<span data-hx-options-label-separator="">` — `,` entre les labels résolus |

### DateTimePicker

| Attribut            | Composant          | Utilisation                                                                                             |
|---------------------|--------------------|---------------------------------------------------------------------------------------------------------|
| `data-hx-dtp-icon`  | `HxDateTimePicker` | `<button data-hx-dtp-icon="calendar">` / `<button data-hx-dtp-icon="clear">` — icônes de calendrier et d'effacement |
| `data-hx-dtp-panel` | `HxDateTimePicker` | `<div data-hx-dtp-panel="">` — conteneur du panneau de popup                                            |
| `data-hx-dtp-panel-header` / `-footer` / `-time` | `HxDateTimePicker` | barre d'en-tête de popup, barre de pied de page (Aujourd'hui / effacer / OK), ligne de saisie de l'heure |
| `data-hx-dtp-panel-days` / `-months` / `-years` | `HxDateTimePicker` | conteneur du panneau jours / mois / années                                                  |
| `data-hx-dtp-panel-days-header-separator` | `HxDateTimePicker` | le trait entre l'en-tête des jours de la semaine et la grille des jours                    |
| `data-hx-dtp-panel-weekday-label` | `HxDateTimePicker` | label de colonne du jour de la semaine ; la valeur est la clé du jour (par ex. `mon`)      |
| `data-hx-dtp-panel-weekend` | `HxDateTimePicker` | marque les colonnes et les cellules des jours de week-end                                  |
| `data-hx-dtp-panel-btn` | `HxDateTimePicker` | boutons d'en-tête et de pied de page : `prev-year`, `prev-month`, `month`, `year`, `next-month`, `next-year`, `today`, `clear`, `confirm` |
| `data-hx-dtp-panel-day-era` / `-month-era` / `-year-era` | `HxDateTimePicker` | span inline dans le label d'une cellule avec le nom de l'ère pour cette date |
| `data-hx-dtp-panel-month-eras` / `-year-eras` | `HxDateTimePicker` | span inline avec les noms d'ère alternatifs joints par ` / ` (limites d'ère) |
| `data-hx-dtp-panel-day-gregory` / `-month-gregory` / `-year-gregory` | `HxDateTimePicker` | sur chaque cellule de la grille ; la valeur est la clé grégorienne de la cellule (jour du mois / mois / numéro d'année) |
| `data-hx-dtp-panel-day-bc` / `-month-bc` | `HxDateTimePicker` | marque les cellules avant notre ère dans les panneaux jours / mois             |
| `data-hx-dtp-panel-day-y10k` / `-month-y10k` | `HxDateTimePicker` | marque les cellules au-delà de l'année 9999                                     |
| `data-hx-dtp-panel-days-visible` / `-months-visible` / `-years-visible` | `HxDateTimePicker` | état d'affichage du panneau pendant le changement : `hide` / `prepare` / `show` |
| `data-hx-dtp-panel-state-day` / `-state-month` / `-state-year` | `HxDateTimePicker` | le jour / mois / année sur lequel repose le surlignage de la grille        |
| `data-hx-dtp-panel-model-day` / `-model-month` / `-model-year` | `HxDateTimePicker` | marque la cellule correspondant au jour / mois / année de la valeur du modèle |
| `data-hx-dtp-panel-this-month` | `HxDateTimePicker` | marque les cellules de jour appartenant au mois affiché                                   |
| `data-hx-dtp-panel-time-input` | `HxDateTimePicker` | un champ de saisie de partie d'heure : la valeur est `hour` / `minute` / `second`        |
| `data-hx-dtp-panel-time-separator` | `HxDateTimePicker` | trait décoratif de 1 px au début de la ligne d'heure                                |
| `data-hx-dtp-panel-time-colon` | `HxDateTimePicker` | le label `:` entre les champs de saisie de partie d'heure                               |
| `data-hx-dtp-panel-time-has-minute` / `-time-has-second` | `HxDateTimePicker` | présent lorsque le format inclut la partie minute / seconde         |
| `data-hx-dtp-panel-footer-separator` | `HxDateTimePicker` | élément séparateur dans la barre de pied de page                                    |

### Bouton

| Attribut                        | Composant                                                   | Utilisation                                                                  |
|---------------------------------|-------------------------------------------------------------|------------------------------------------------------------------------------|
| `data-hx-button-variant`        | `HxButton`                                                  | `<button data-hx-button-variant="outline">` — variante issue de la prop `variant` |
| `data-hx-button-text-uppercase` | `HxButton`                                                  | `<button data-hx-button-text-uppercase="">` — transformation du texte en majuscules |
| `data-hx-button-input-embed`    | `HxSelect`, `HxDateTimePicker`                              | `<button data-hx-button-input-embed="">` — bouton d'icône intégré dans le champ de saisie |
| `data-hx-button-svg-icon`       | `HxActions`, `HxPagination`, `HxSelect`, `HxDateTimePicker` | `<button data-hx-button-svg-icon="">` — bouton d'icône SVG uniquement        |

### Actions

| Attribut                  | Composant   | Utilisation                                                     |
|---------------------------|-------------|-----------------------------------------------------------------|
| `data-hx-actions-options` | `HxActions` | `<div data-hx-actions-options="">` — conteneur des options dans la popup |

### Téléversement

| Attribut                           | Composant                                          | Utilisation                                                             |
|------------------------------------|----------------------------------------------------|-------------------------------------------------------------------------|
| `data-hx-upload-trigger`           | `UploadButton`, `UploadGallery`, `UploadDnd` | `<div data-hx-upload-trigger="">` — conteneur du déclencheur            |
| `data-hx-upload-error-msg`         | `HxUploadError`                                    | `<span data-hx-upload-error-msg="">` — message d'erreur                 |
| `data-hx-upload-dnd-icon`          | `UploadDnd`                                      | `<span data-hx-upload-dnd-icon="">` — icône de glisser-déposer           |
| `data-hx-upload-dnd-label`         | `UploadDnd`                                      | `<span data-hx-upload-dnd-label="">` — texte de téléversement par glisser-déposer |
| `data-hx-upload-dnd-desc`          | `UploadDnd`                                      | `<span data-hx-upload-dnd-desc="">` — texte descriptif du glisser-déposer |
| `data-hx-upload-dnd-bottom-border` | `UploadDnd`                                      | `<div data-hx-upload-dnd-bottom-border="">` — décoration de bordure inférieure |
| `data-hx-upload-files`             | `UploadButton`, `UploadDnd`                    | `<div data-hx-upload-files="">` — conteneur de la liste de fichiers     |
| `data-hx-upload-file`              | `UploadItemGallery`, `UploadItemList`          | `<div data-hx-upload-file="">` — élément de fichier individuel          |
| `data-hx-upload-file-error`        | `UploadItemGallery`, `UploadItemList`          | `<div data-hx-upload-file-error="">` — élément de fichier en erreur     |
| `data-hx-upload-file-details`      | `UploadItemList`                                 | `<div data-hx-upload-file-details="">` — section des détails du fichier |
| `data-hx-upload-file-name`         | `UploadItemList`                                 | `<span data-hx-upload-file-name="">` — nom du fichier                   |
| `data-hx-upload-file-ext-name`     | `UploadItemList`                                 | `<span data-hx-upload-file-ext-name="">` — extension du fichier         |
| `data-hx-upload-file-size`         | `UploadItemList`                                 | `<span data-hx-upload-file-size="">` — taille du fichier                |
| `data-hx-upload-file-upload`       | `UploadItemList`, `UploadItemGallery`          | `<button data-hx-upload-file-upload="">` — bouton de nouvelle tentative de téléversement |
| `data-hx-upload-file-download`     | `UploadItemList`, `UploadItemGallery`          | `<button data-hx-upload-file-download="">` — bouton de téléchargement   |
| `data-hx-upload-file-preview`      | `UploadItemGallery`                              | `<button data-hx-upload-file-preview="">` — bouton d'aperçu             |
| `data-hx-upload-file-delete`       | `UploadItemList`, `UploadItemGallery`          | `<button data-hx-upload-file-delete="">` — bouton de suppression        |
| `data-hx-upload-file-uploading`    | `UploadItemList`                                 | `<span data-hx-upload-file-uploading="">` — icône d'état de téléversement |
| `data-hx-upload-file-action`       | `UploadItemList`                                 | `<span data-hx-upload-file-action="">` — ligne englobant les boutons d'action |
| `data-hx-upload-file-percentage`   | `UploadItemGallery`, `UploadItemList`          | `<span data-hx-upload-file-percentage="">` — pourcentage de progression du téléversement |
| `data-hx-upload-file-error-msg`    | `UploadItemGallery`, `UploadItemList`          | `<span data-hx-upload-file-error-msg="">` — message d'erreur par fichier |
| `data-hx-upload-file-thumbnail`    | `UploadItemGallery`                              | `<div data-hx-upload-file-thumbnail="">` — conteneur de la miniature    |
| `data-hx-upload-file-icon`         | `UploadItemGallery`                              | `<span data-hx-upload-file-icon="">` — icône d'espace réservé pour les fichiers non image |
| `data-hx-upload-file-image`        | `UploadItemGallery`                              | `<img data-hx-upload-file-image="">` — image miniature                  |
| `data-hx-upload-gallery-icon`      | `UploadGallery`                                  | `<span data-hx-upload-gallery-icon="">` — icône du déclencheur de galerie |
| `data-hx-upload-gallery-label`     | `UploadGallery`                                  | `<span data-hx-upload-gallery-label="">` — texte du déclencheur de galerie |
| `data-hx-upload-preview-backdrop`  | `UploadItemGalleryPreview`                       | `<div data-hx-upload-preview-backdrop="">` — arrière-plan de la modale  |
| `data-hx-upload-preview-state`     | `UploadItemGalleryPreview`                       | `<div data-hx-upload-preview-state="active">` — état de la modale d'aperçu |
| `data-hx-upload-preview-content`   | `UploadItemGalleryPreview`                       | `<div data-hx-upload-preview-content="">` — conteneur du contenu de l'aperçu |
| `data-hx-upload-preview-ratio`     | `UploadItemGalleryPreview`                       | `<div data-hx-upload-preview-ratio="1">` — rapport de zoom de l'aperçu  |
| `data-hx-upload-preview-rect`      | `UploadItemGalleryPreview`                       | `<div data-hx-upload-preview-rect="">` — limites du rectangle d'aperçu  |
| `data-hx-upload-preview-rect-image`| `UploadItemGalleryPreview`                       | `<div data-hx-upload-preview-rect-image="">` — l'élément image agrandi  |
| `data-hx-upload-preview-action`    | `UploadItemGalleryPreview`                       | `<div data-hx-upload-preview-action="">` — ligne d'actions de pied de page de l'aperçu |

`data-hx-upload-color` a disparu : le téléversement écrit désormais le `data-hx-color` partagé (via la prop `color` par son calculateur). `data-hx-upload-variant` est toujours écrit à partir de la prop `variant`.

### Séparateur

| Attribut                       | Composant     | Utilisation                                                       |
|-------------------------------|---------------|-------------------------------------------------------------------|
| `data-hx-separator-direction` | `HxSeparator` | `<div data-hx-separator-direction="dir-x">` — horizontal/vertical |
| `data-hx-separator-size`      | `HxSeparator` | `<div data-hx-separator-size="sm">` — longueur ou hauteur de la ligne |

### Callout

| Attribut                     | Composant   | Utilisation                                                    |
|------------------------------|-------------|----------------------------------------------------------------|
| `data-hx-callout-background` | `HxCallout` | `<div data-hx-callout-background="">` — zone d'arrière-plan    |
| `data-hx-callout-content`    | `HxCallout` | `<div data-hx-callout-content="">` — zone de contenu           |
| `data-hx-callout-icon`       | `HxCallout` | `<div data-hx-callout-icon="">` — zone d'icône                 |

La couleur du callout n'a pas d'attribut propre — `kind` se résout en une couleur de la palette, que le composant écrit sous la forme
`data-hx-color` sur `data-hx-callout-background`.

### Flex / Grid

| Attribut                 | Composant | Utilisation                                                   |
|--------------------------|-----------|---------------------------------------------------------------|
| `data-hx-flex-direction` | `HxFlex`  | `<div data-hx-flex-direction="dir-x">` — direction ligne/colonne |
| `data-hx-flex-wrap`      | `HxFlex`  | `<div data-hx-flex-wrap="">` — retour à la ligne activé       |
| `data-hx-grid-columns`   | `HxGrid`  | `<div data-hx-grid-columns="12">` — nombre de colonnes         |

### Panneau

| Attribut                        | Composant                | Utilisation                                                             |
|---------------------------------|--------------------------|-------------------------------------------------------------------------|
| `data-hx-panel-collapsible`     | `HxPanel`                | `<div data-hx-panel-collapsible="">` — panneau repliable                |
| `data-hx-panel-collapsed`       | `HxPanel`                | `<div data-hx-panel-collapsed="">` — état replié (via setAttribute)     |
| `data-hx-panel-header`          | `HxPanelHeader`          | `<div data-hx-panel-header="">` — conteneur d'en-tête                   |
| `data-hx-panel-title`           | `HxPanelHeader`          | `<span data-hx-panel-title="">` — texte du titre                        |
| `data-hx-panel-collapse-button` | `HxPanelHeader`          | `<button data-hx-panel-collapse-button="">` — bascule de repli          |
| `data-hx-panel-body`            | `HxPanelBody`, `HxPanel` | `<div data-hx-panel-body="">` — conteneur du corps                      |

### Onglets

| Attribut                               | Composant                  | Utilisation                                                                             |
|----------------------------------------|----------------------------|-----------------------------------------------------------------------------------------|
| `data-hx-tabs-active-mark`             | `HxTabs`                   | `el.setAttribute('data-hx-tabs-active-mark', '')` — marque la position de l'indicateur d'onglet actif |
| `data-hx-tabs-active-index`            | `HxTabs`                   | `el.setAttribute('data-hx-tabs-active-index', '2')` — index de l'onglet actif           |
| `data-hx-tab-active`                   | `HxTabHeader`, `HxTabBody` | `el.setAttribute('data-hx-tab-active', '')` — marqueur d'onglet actif                  |
| `data-hx-tabs-header`                  | `HxTabsHeader`             | `<div data-hx-tabs-header="">` — conteneur des en-têtes d'onglets                       |
| `data-hx-tab-header`                   | `HxTabHeader`              | `<div data-hx-tab-header="">` — en-tête d'onglet individuel                             |
| `data-hx-tabs-body`                    | `HxTabsBody`               | `<div data-hx-tabs-body="">` — conteneur des corps d'onglets                            |
| `data-hx-tab-body`                     | `HxTabBody`                | `<div data-hx-tab-body="">` — corps d'onglet individuel                                 |
| `data-hx-tab-mark`                     | `HxTabHeader`, `HxTabBody` | `<div data-hx-tab-mark="0">` — marqueur d'index d'onglet                                |
| `data-hx-tab-index`                    | `HxTabHeader`, `HxTabBody` | `<div data-hx-tab-index="0">` — index d'onglet                                          |
| `data-hx-tabs-header-active-indicator` | `HxTabsHeader`             | `<div data-hx-tabs-header-active-indicator="">` — indicateur de soulignement de l'onglet actif |
| `data-hx-tabs-header-more-tab`         | `HxTabsHeader`             | `<div data-hx-tabs-header-more-tab="">` — onglet « plus » de dépassement                 |
| `data-hx-tabs-state-indicator`         | `HxTabs` (interne)         | `<div data-hx-tabs-state-indicator="">` — élément d'état interne dans le contenu ; porte `data-hx-tabs-active-mark` / `data-hx-tabs-active-index` |

### Pagination

| Attribut                               | Composant      | Utilisation                                                        |
|----------------------------------------|----------------|--------------------------------------------------------------------|
| `data-hx-pagination-total-pages`       | `HxPagination` | `<span data-hx-pagination-total-pages="10">` — nombre total de pages |
| `data-hx-pagination-total-items`       | `HxPagination` | `<span data-hx-pagination-total-items="">` — affichage du nombre total d'éléments |
| `data-hx-pagination-total-items-key1`  | `HxPagination` | `<span data-hx-pagination-total-items-key1="">` — clé i18n « Total » |
| `data-hx-pagination-total-items-key2`  | `HxPagination` | `<span data-hx-pagination-total-items-key2="">` — clé i18n « Items » |
| `data-hx-pagination-page-size`         | `HxPagination` | `<span data-hx-pagination-page-size="">` — sélecteur de taille de page |
| `data-hx-pagination-page-number`       | `HxPagination` | `<div data-hx-pagination-page-number="">` — numéro de page courant  |
| `data-hx-pagination-page-number-slash` | `HxPagination` | `<span data-hx-pagination-page-number-slash="">` — clé i18n « / »   |
| `data-hx-pagination-total-comma-key`   | `HxPagination` | `<span data-hx-pagination-total-comma-key="">` — clé i18n « , »     |
| `data-hx-pagination-page-size-value`   | `HxPagination` | `<span data-hx-pagination-page-size-value="">` — valeur de taille de page |
| `data-hx-pagination-per-page-key`      | `HxPagination` | `<span data-hx-pagination-per-page-key="">` — clé i18n « / Page »   |
| `data-hx-pagination-total-items-value` | `HxPagination` | `<span data-hx-pagination-total-items-value="">` — nombre total     |
| `data-hx-pagination-previous-page`     | `HxPagination` | `<button data-hx-pagination-previous-page="">` — page précédente    |
| `data-hx-pagination-next-page`         | `HxPagination` | `<button data-hx-pagination-next-page="">` — page suivante          |
| `data-hx-pagination-loading`           | `HxPagination` | `<div data-hx-pagination-loading="">` — superposition de chargement |
| `data-hx-pagination-loading-position`  | `HxPagination` | `"start"` / `"end"` — position du spinner                            |
| `data-hx-pagination-loading-state`     | `HxPagination` | `"on"` — superposition active pendant qu'un callback de changement est en cours |

### Superposition

| Attribut                    | Composant           | Utilisation                                                                         |
|-----------------------------|---------------------|-------------------------------------------------------------------------------------|
| `data-hx-overlay-backdrop`  | `HxOverlayBackdrop` | `<div data-hx-overlay-backdrop="">` — élément d'arrière-plan                        |
| `data-hx-overlay-state`     | `HxOverlayBackdrop` | `<div data-hx-overlay-state="active">` — état d'animation de la superposition (via setAttribute) |
| `data-hx-toast-container`   | `HxToast`           | `<div data-hx-toast-container="">` — conteneur du contenu du toast                  |
| `data-hx-toast-content`     | `HxToast`           | `<div data-hx-toast-content="">` — ligne icône + message                            |
| `data-hx-toast-content-icon` | `HxToast`          | `<span data-hx-toast-content-icon="">` — icône de type                              |
| `data-hx-toast-content-message` | `HxToast`       | `<span data-hx-toast-content-message="">` — texte du message                        |
| `data-hx-toast-buttons`     | `HxToast`           | `<div data-hx-toast-buttons="">` — ligne de boutons de pied de page                 |
| `data-hx-toast-dismiss-bar` | `HxToast`           | `<div data-hx-toast-dismiss-bar="">` — barre de progression de fermeture automatique |
| `data-hx-toast-dismiss`     | `HxToast`           | `el.setAttribute('data-hx-toast-dismiss', 'dismissing')` — état d'animation de fermeture |
| `data-hx-alert-container`   | `HxAlert`           | `<div data-hx-alert-container="">` — conteneur du contenu de l'alerte               |
| `data-hx-alert-content`     | `HxAlert`           | `<div data-hx-alert-content="">` — ligne icône + message                            |
| `data-hx-alert-content-icon` | `HxAlert`          | `<span data-hx-alert-content-icon="">` — icône de type                              |
| `data-hx-alert-content-message` | `HxAlert`       | `<span data-hx-alert-content-message="">` — texte du message                        |
| `data-hx-alert-buttons`     | `HxAlert`           | `<div data-hx-alert-buttons="">` — ligne de boutons de pied de page                 |
| `data-hx-dialog`            | `HxDialog`          | `<div data-hx-dialog="">` — marqueur de dialogue                                    |
| `data-hx-drawer`            | `HxDrawer`          | `<div data-hx-drawer="">` — marqueur de tiroir                                      |

### Popup

| Attribut                         | Composant          | Utilisation                                                                          |
|----------------------------------|--------------------|--------------------------------------------------------------------------------------|
| `data-hx-popup-state`            | `HxPopup`          | `<div data-hx-popup-state="active">` — état du cycle de vie de la popup (via setAttribute) |
| `data-hx-popup-avoid-transition` | `HxPopup`          | `el.setAttribute('data-hx-popup-avoid-transition', '')` — ignore l'animation d'ouverture/fermeture |
| `data-hx-popup-for-select`       | `HxSelect`         | `<div data-hx-popup-for-select="">` — limité à la popup du sélecteur                 |
| `data-hx-popup-for-m-select`     | `HxMSelect`        | `<div data-hx-popup-for-m-select="">` — limité à la popup du m-select               |
| `data-hx-popup-for-actions`      | `HxActions`        | `<div data-hx-popup-for-actions="">` — limité à la popup des actions                |
| `data-hx-popup-for-dtp`          | `HxDateTimePicker` | `<div data-hx-popup-for-dtp="">` — limité à la popup du sélecteur de date et d'heure |
| `data-hx-popup-for-table-sort`   | `HxTable`          | `<div data-hx-popup-for-table-sort="">` — limité à la popup de tri du tableau        |
| `data-hx-popup-for-table-filter` | `HxTable`          | `<div data-hx-popup-for-table-filter="">` — limité à la popup de filtre du tableau  |

### Tableau

| Attribut | Composant | Utilisation |
|-----------|-----------|-------|
| `data-hx-table` | `HxTable` | `<div data-hx-table="">` — marqueur de composant |
| `data-hx-table-layout` | `HxTableLayout` | conteneur grid-template |
| `data-hx-table-header` / `data-hx-table-body` | `HxTableHeader` / `HxTableBody` | conteneurs d'en-tête / de corps |
| `data-hx-table-header-cell` / `data-hx-table-body-cell` | composants de cellule | cellules d'en-tête / de corps individuelles |
| `data-hx-table-header-start-row` / `-start-column` / `-end-row` / `-end-column` | cellules d'en-tête | placement de la cellule dans la grille |
| `data-hx-table-body-start-row` / `-start-column` / `-end-row` / `-end-column` | cellules de corps | placement de la cellule dans la grille |
| `data-hx-table-cell-start-row` / `-start-column` / `-end-row` / `-end-column` | toutes les cellules | valeurs de placement dans la grille (numéros de ligne / colonne) ; le calcul du décalage collant les lit |
| `data-hx-table-cell-sticky` / `-sticky-left` / `-sticky-right` / `-sticky-top` | cellules | marqueurs de bord collant |
| `data-hx-table-cell-first-sticky-right` / `-last-sticky-left` | cellules | la première / dernière colonne de la plage collante ; où l'ombre de bord collant est dessinée |
| `data-hx-table-cell-block-end` / `-inline-end` | cellules de corps | dernière ligne / dernière colonne du bloc de corps ; espaces réservés symétriques pour les styles de bord |
| `data-hx-table-cell-last-row` | cellules de corps | présent sur les cellules de la dernière ligne du corps |
| `data-hx-table-cell-z-index` | cellules de corps | valeur d'ordre d'empilement pour les cellules collantes |
| `data-hx-table-cell-row-grid-line` / `-column-grid-line` | cellules | visibilité des lignes de grille |
| `data-hx-table-cell-odd-row` / `-even-row` / `-stripe-row` | cellules | alternance des lignes |
| `data-hx-table-body-nested-cell` / `-nested-row-expanded` | cellules de corps | état de ligne imbriquée |
| `data-hx-table-nested-row-collapsed` / `-nested-row-expanded` | lignes de corps | marqueur de ligne imbriquée repliée / dépliée sur le conteneur de ligne |
| `data-hx-table-body-group-cell` / `-group-full-line-cell` | cellules de corps | lignes de groupe |
| `data-hx-table-nested-row-operator` / `-operator-expand` / `-operator-collapse` | opérateur de ligne imbriquée | bouton de dépliage/repli |
| `data-hx-table-row-index` / `-row-index-label` / `-row-number` | colonne d'index de ligne | numérotation des lignes |
| `data-hx-table-header-assist-empty-cell` / `data-hx-table-body-assist-empty-cell` | cellule auto-remplie | espaces réservés pour les trous |
| `data-hx-table-body-no-data-cell` | corps vide | cellule « aucune donnée » |
| `data-hx-table-toolbar` | `HxTableToolbar` | conteneur de la barre d'outils ; rendu uniquement lorsque le tri/filtrage/flou est déclaré |
| `data-hx-table-toolbar-criteria` / `-criteria-spacer` | `HxTableToolbarCriteria` | ligne de critères (champ de saisie flou + boutons de tri/filtre) et son espaceur flexible |
| `data-hx-table-toolbar-criteria-applied` | `HxTableToolbarCriteriaApplied` | ligne des critères appliqués (rendue lorsque des critères de tri/filtre sont actifs) |
| `data-hx-table-toolbar-fuzzy` | `HxTableToolbarFuzzyInput` | le champ de saisie du filtre flou |
| `data-hx-table-toolbar-button` | boutons de la barre d'outils | la valeur est `sort` / `filter` / `clear-criteria` |
| `data-hx-table-toolbar-applied-sort` | ligne appliquée | un badge de critère de tri appliqué (icône croissant/décroissant) |
| `data-hx-table-toolbar-applied-filter` / `-applied-filter-method` | ligne appliquée | un badge de critère de filtre appliqué et son label de méthode |
| `data-hx-table-sort-columns` / `-sort-column` | popup de tri | conteneur de la liste ordonnée de colonnes / une ligne par colonne de tri |
| `data-hx-table-sort-column-index` / `-sort-column-key` / `-sort-column-button` | popup de tri | index de ligne, clé de colonne et bascule croissant/décroissant |
| `data-hx-table-sort-more-column` / `-no-sort-column` | popup de tri | sélecteur d'ajout de colonne / label d'état vide |
| `data-hx-table-sort-button` / `-sort-operators` | popup de tri | ligne de boutons confirmer/annuler/effacer |
| `data-hx-active` | popup de tri | marque la direction croissant/décroissant active sur une ligne de tri |
| `data-hx-table-filter-columns` / `-filter-column` | popup de filtre | conteneur de la liste ordonnée de colonnes / une ligne par colonne de filtre |
| `data-hx-table-filter-column-index` / `-filter-column-key` / `-filter-column-method` / `-filter-column-value` | popup de filtre | index de ligne, clé de colonne, sélecteur de méthode, éditeur de valeur |
| `data-hx-table-filter-column-button` | popup de filtre | bouton d'effacement par ligne |
| `data-hx-table-filter-more-column` / `-no-filter-column` | popup de filtre | sélecteur d'ajout de colonne / label d'état vide |
| `data-hx-table-filter-button` / `-filter-operators` | popup de filtre | ligne de boutons confirmer/annuler/effacer |
| `data-hx-table-footer` / `-footer-spreader` | `HxTableFooter` | pied de page et espaceur |
| `data-hx-table-content` / `-content-layout` / `-content-sticky` / `-content-v-scroll` | zone de contenu | état de défilement/collant |

### Infobulle

| Attribut | Composant | Utilisation |
|-----------|-----------|-------|
| `data-hx-tooltip` | `HxTooltip` | marqueur racine |
| `data-hx-tooltip-content` | `HxTooltip` | élément de contenu |
| `data-hx-tooltip-arrow` | `HxTooltip` | élément de flèche |
| `data-hx-tooltip-handle` | `HxTooltip` | identifiant du handle de l'instance, écrit sur le `[data-hx-portal-root]` de l'infobulle |
| `data-hx-tooltip-position` | `HxTooltip` | position résolue |
| `data-hx-tooltip-status` | `HxTooltip` | `prepare` / `ready` / `located` / `hidden` |
| `data-hx-tooltip-trigger-rtl` | `HxTooltip` | la direction du déclencheur est RTL |
| `data-hx-tooltip-podium` | tout composant avec une prop `tooltip` | écrit par `usePropsToDomExpose` sur les éléments portant une infobulle ; le survol d'une infobulle interne arrête la propagation au podium le plus proche |

### Temporaire

| Attribut                                  | Composant  | Utilisation                                                                                                                                |
|-------------------------------------------|------------|--------------------------------------------------------------------------------------------------------------------------------------------|
| `data-hx-select-option-temporary-display` | `HxSelect` | `el.setAttribute('data-hx-select-option-temporary-display', 'block')` — enregistre la valeur d'affichage d'origine avant de masquer une option pendant le filtrage |
| `data-hx-m-select-option-temporary-display` | `HxMSelect` | même mécanisme que `HxSelect`, pour la popup de sélection multiple                                                                       |
| `data-hx-temporary-paralysis` | `HxPagination` (défini), `HxSelect` (respecté) | verrouille les points d'activation d'un sélecteur sans état désactivé visuel — voir [Concepts communs](/components/common#temporary-paralysis) |
| `data-hx-aemt-<event>` | garde d'événements répétés de `DOMUtils` | attribut transitoire conservé pendant l'exécution d'un gestionnaire protégé (`data-hx-aemt-suppress-error-report=""` désactive le rapport d'erreur de délai d'expiration) — voir [Utilitaires](/components/utilities#repeated-event-guard) |

---

## Attributs définissables par l'utilisateur

Attributs que vous passez vous-même pour activer un style ou un comportement partagé. Certains (par exemple les attributs de libellé intégré ci-dessous) sont aussi définis en interne par les composants pour leur propre balisage, mais les calculateurs d'attributs de données partagés ne les ajoutent pas à votre contenu. Les passer comme props sur l'élément à affecter et les calculateurs d'attributs de données partagés les transmettent au DOM sans modification.

| Attribut                         | Utilisation                              |
|----------------------------------|------------------------------------------|
| `data-hx-svg-icon-animation`     | Contrôle de l'animation de l'icône       |
| `data-hx-button-min-width`       | Largeur minimale personnalisée du bouton |
| `data-hx-label-check-msg`        | Texte du message de vérification de validation |
| `data-hx-label-svg-icon`         | Indicateur d'icône du label ; à combiner avec `data-hx-label-input-embed` pour les libellés icône dans les champs de saisie (ne pas ajouter les marqueurs prefix/suffix aux libellés icône) |
| `data-hx-label-input-embed`      | Intégrer un `HxLabel` dans le `prefix`/`suffix` d'un champ de saisie ; s'utilise avec `data-hx-label-svg-icon` et les marqueurs de côté ci-dessous |
| `data-hx-label-input-prefix`     | Marque un libellé texte intégré comme faisant partie du `prefix` d'un champ (requiert `data-hx-label-input-embed`) ; ajoute 8px de padding horizontal par défaut, 4px côté icône près d'un libellé icône, et supprime le padding gauche dupliqué de chaque libellé texte prefix ultérieur |
| `data-hx-label-input-suffix`     | Marque un libellé texte intégré comme faisant partie du `suffix` d'un champ (requiert `data-hx-label-input-embed`) ; ajoute 8px de padding horizontal par défaut, 4px côté icône près d'un libellé icône, et supprime le padding gauche dupliqué de chaque libellé texte suffix ultérieur |
| `data-hx-margin-t`               | Marge supérieure personnalisée           |
| `data-hx-margin-r`               | Marge droite personnalisée               |
| `data-hx-margin-b`               | Marge inférieure personnalisée           |
| `data-hx-margin-l`               | Marge gauche personnalisée               |
| `data-hx-flex-cell-grow`         | Facteur d'agrandissement de cellule flex |
| `data-hx-align-self`             | Alignement propre de la cellule Flex / Grid |
| `data-hx-grid-cell-row`          | Début de ligne de la cellule de grille   |
| `data-hx-grid-cell-rows`         | Portée de ligne de la cellule de grille  |
| `data-hx-grid-cell-col`          | Début de colonne de la cellule de grille |
| `data-hx-grid-cell-cols`         | Portée de colonne de la cellule de grille |
| `data-hx-justify-self`           | Justification propre de la cellule de grille |
| `data-hx-first-element`          | Cible de focus définie par l'utilisateur pour une superposition |

---

## Styles avec les attributs de données

Comme chaque composant expose son état via des attributs `data-hx-*`, il est possible de cibler un état précis directement en CSS :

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

Le marqueur de type de composant (`data-hx-button`, `data-hx-input`, etc.) est toujours écrit sur l'élément racine du composant, c'est donc un point d'ancrage de sélecteur fiable.
