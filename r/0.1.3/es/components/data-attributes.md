# Atributos data-hx-*

Todos los componentes usan atributos `data-hx-*` para selectores CSS y estado interno. Cada atributo es producido por los ordenadores de atributos de datos compartidos
en `src/utils/props.ts`, impulsado ya sea por una prop dedicada o por una prop `data-*` pasada directamente:

## HxOmittedDataAttributes

Gestionados **internamente** por los componentes. Excluidos de las props públicas: establecerlos externamente no surte efecto porque el componente siempre
escribe su propio valor. Algunos son marcadores de tipo (siempre presentes), otros llevan estado (presentes solo cuando están activos).

### Marcadores de tipo de componente

Cada componente escribe su propio marcador de tipo en el elemento DOM raíz como `<div data-hx-xxx="">`.

| Atributo              | Componente                              | Uso                             |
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
| `data-hx-with-check`   | `HxWithCheck` (HOC), `HxTextarea`, `HxUpload` | `<div data-hx-with-check="">` — se escribe solo cuando se declara una regla `$check` (un `handle` no nulo) |
| `data-hx-with-check-box` | `HxWithCheck` (HOC) | `<div data-hx-with-check-box="">` — el contenedor de maquetación del HOC, escrito independientemente de la regla |
| `data-hx-with-label-box` | `HxWithLabel` (HOC) | `<div data-hx-with-label-box="">` — el contenedor de maquetación del HOC |
| `data-hx-with-label-row` | `HxWithLabel` (HOC) | `<div data-hx-with-label-row="">` — primera fila que contiene la etiqueta y el icono |
| `data-hx-with-label-text` | `HxWithLabel` (HOC) | `<span data-hx-label="" data-hx-with-label-text="">` — span del texto de la etiqueta |
| `data-hx-with-label-icon` | `HxWithLabel` (HOC) | `<span data-hx-label="" data-hx-with-label-icon="">` — span del icono del tooltip |
| `data-hx-with-label-icon-kind` | `HxWithLabel` (HOC) | tipo de icono predefinido `required` / `info` / `question`; ausente para un icono personalizado |

### Raíz / Portal / Tema / Idioma

| Atributo             | Componente                                           | Uso                                                                                                                     |
|-----------------------|-----------------------------------------------------|---------------------------------------------------------------------------------------------------------------------------|
| `data-hx-root`        | `HxRoot`                                            | `<div data-hx-root="">` — contenedor de aplicación más externo                                                                         |
| `data-hx-root-handle` | `HxRoot`                                            | `data-hx-root-handle="<id>"` — id único de esa raíz, usado para acotar un despacho de chequeo a ella                               |
| `data-hx-portal-root` | `HxPopupProvider`, `HxOverlayPortalRoot`, `HxTooltipProvider`, `UploadItemGalleryPreview` | `<div data-hx-portal-root="">` — destino del portal en `document.body`                                                    |
| `data-hx-overlay-handle` | `HxOverlayPortalRoot`                           | `data-hx-overlay-handle="<id>"` — id de instancia de superposición, usado para acotar un despacho de chequeo a esa superposición                     |
| `data-hx-theme`       | `HxRoot`, `HxPopupProvider`, `HxOverlayPortalRoot`, `HxTooltipProvider`, `UploadItemGalleryPreview` | `el.setAttribute('data-hx-theme', value)` en `[data-hx-root]` y `[data-hx-portal-root]` — código de tema actual, disponible para selectores CSS del consumidor |
| `data-hx-language`    | `HxRoot`, `HxPopupProvider`, `HxOverlayPortalRoot`, `HxTooltipProvider`, `UploadItemGalleryPreview` | `el.setAttribute('data-hx-language', value)` en `[data-hx-root]` y `[data-hx-portal-root]` — idioma actual           |
| `data-hx-reset-styles` | `HxRoot`                                | `el.setAttribute('data-hx-reset-styles', '')` en `<html>` y `<body>` — aplicar el restablecimiento global                           |
| `data-hx-origin-pointer-events` | `BodyScrollLock`                              | establecido en `<body>` mientras una capa popup está abierta; guarda el valor original de `pointer-events` antes de establecerlo en `none`         |
| `data-hx-hierarchy-context` | `HxHierarchyProvider` (raíces vinculadas: raíz de tabs, encabezado de pestaña, cuerpo de pestaña, raíz de panel, raíz del portal de superposición) | escrito por `bind()`; el valor es el nombre de contexto registrado, el elemento también lleva el manejador de contexto con clave de símbolo — consulta [Hooks](/components/hooks#usehxhierarchy) |

### Comunes

Estos atributos son producidos por interfaces de props compartidas (`CommonBorderProps`, `CommonPaddingProps`, `VisibleProps`, `DisabledProps`, etc.)
y escritos en el elemento DOM raíz de cada componente mediante `DOMUtils.exposePropsToDOM`, o controlados imperativamente mediante `setAttribute`/
`removeAttribute`.

`DOMUtils.exposePropsToDOM` normaliza los valores antes de que lleguen al DOM, por lo que una prop booleana y la forma de atributo son intercambiables:

- `data-hx-visible`: `true` / `''` / cualquier valor distinto de `false` renderiza `''`; solo `false` renderiza `'no'`
- `data-hx-disabled` / `data-hx-readonly`: `true` / `''` renderiza `''`; cualquier otro valor (incluido `false`) elimina el atributo por completo
- Por esto `data-hx-disabled={disabled}` puede pasar un booleano sin procesar en un elemento interno: el ordenador lo convierte, no es React renderizando `="true"`

| Atributo                 | Componente                                                                                                                                                                                                                                                                                                                           | Uso                                                 |
|---------------------------|-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|-------------------------------------------------------|
| `data-hx-model-path`      | `HxLabel`<br/>`HxBadge`<br/>`HxInput`<br/>`HxFormatInput`<br/>`HxTextarea`<br/>`HxCheckbox`<br/>`HxMCheckbox`<br/>`HxRadio`<br/>`HxMRadio`<br/>`HxSelect`<br/>`HxMSelect`<br/>`HxDateTimePicker`<br/>`HxButton`<br/>`HxActions`<br/>`HxSeparator`<br/>`HxBox`<br/>`HxFlex`<br/>`HxGrid`<br/>`HxPanel`<br/>`HxButtonBar`<br/>`HxTabs`<br/>`HxPagination`<br/>`HxTable`<br/>`HxInputBox` | `ERO.pathOf($model, $field)` — ruta de datos reactiva     |
| `data-hx-visible`         | `HxLabel`<br/>`HxBadge`<br/>`HxInput`<br/>`HxFormatInput`<br/>`HxTextarea`<br/>`HxCheckbox`<br/>`HxMCheckbox`<br/>`HxRadio`<br/>`HxMRadio`<br/>`HxSelect`<br/>`HxMSelect`<br/>`HxDateTimePicker`<br/>`HxButton`<br/>`HxActions`<br/>`HxUpload`<br/>`HxSeparator`<br/>`HxBox`<br/>`HxFlex`<br/>`HxGrid`<br/>`HxPanel`<br/>`HxButtonBar`<br/>`HxTabs`<br/>`HxTable`<br/>`HxInputBox`     | `''` cuando es visible, `'no'` cuando está oculto                 |
| `data-hx-disabled`        | `HxLabel`<br/>`HxInput`<br/>`HxFormatInput`<br/>`HxTextarea`<br/>`HxCheckbox`<br/>`HxMCheckbox`<br/>`HxRadio`<br/>`HxMRadio`<br/>`HxSelect`<br/>`HxMSelect`<br/>`HxDateTimePicker`<br/>`HxButton`<br/>`HxActions`<br/>`HxUpload`<br/>`UploadButton`<br/>`UploadGallery`<br/>`UploadDnd`<br/>`HxInputBox`                                                      | `(void 0)` cuando está habilitado, `''` cuando está deshabilitado           |
| `data-hx-readonly`        | `HxInput`, `HxFormatInput`, `HxTextarea`, `HxInputBox`                                                                                                                                                                                                                                                                              | `(void 0)` cuando no es solo lectura, `''` cuando es solo lectura      |
| `data-hx-focus`           | `HxSelect`, `HxDateTimePicker`                                                                                                                                                                                                                                                                                                      | `el.setAttribute('data-hx-focus', '')` al abrir el popup  |
| `data-hx-hover`           | `HxActions`, `HxCheckbox`, `HxRadio`, `HxSelect`, `HxDateTimePicker`                                                                                                                                                                                                                                                                 | `el.setAttribute('data-hx-hover', '')` al entrar el ratón |
| `data-hx-color`           | `HxLabel`, `HxButton`, `HxCallout`, `HxSeparator`, `HxToast`                                                                                                                                                                                                                                                                        | valor de la prop `{color}`                                  |
| `data-hx-border`          | `HxBox`, `HxFlex`, `HxGrid`, `HxPanel`, `HxTabs`                                                                                                                                                                                                                                                                                    | `''` cuando la prop `border` es true, ausente en otro caso     |
| `data-hx-border-color`    | `HxActions`                                                                                                                                                                                                                                                                                                                         | `{color}` — color del borde                              |
| `data-hx-border-radius`   | `HxLabel`, `HxBox`, `HxFlex`, `HxGrid`, `HxPanel`, `HxActions`, `HxTabs`, `HxBadge`                                                                                                                                                                                                                                                            | `"atomic"`, `"round"` (solo HxBadge, mitad de la altura de la insignia) o el valor de la prop `borderRadius`          |
| `data-hx-padding-x`       | `HxLabel`, `HxBox`, `HxFlex`, `HxGrid`, `HxTabs`                                                                                                                                                                                                                                                                                    | valor de la prop `{paddingX}`                               |
| `data-hx-padding-y`       | `HxLabel`                                                                                                                                                                                                                                                                                                                           | valor de la prop `{paddingY}`                               |
| `data-hx-padding-t`       | `HxBox`, `HxFlex`, `HxGrid`, `HxTabs`                                                                                                                                                                                                                                                                                               | valor de la prop `{paddingT}`                               |
| `data-hx-padding-b`       | `HxBox`, `HxFlex`, `HxGrid`, `HxTabs`                                                                                                                                                                                                                                                                                               | valor de la prop `{paddingB}`                               |
| `data-hx-margin-x`        | `HxSeparator`                                                                                                                                                                                                                                                                                                                       | valor de la prop `{marginX}`                                |
| `data-hx-margin-y`        | `HxSeparator`                                                                                                                                                                                                                                                                                                                       | valor de la prop `{marginY}`                                |
| `data-hx-cell-gap-x`      | `HxFlex`, `HxGrid`, `HxMRadio`, `HxMCheckbox`                                                                                                                                                                                                                                                                                       | valor de la prop `{gapX}`                                   |
| `data-hx-cell-gap-y`      | `HxFlex`, `HxGrid`, `HxMRadio`, `HxMCheckbox`                                                                                                                                                                                                                                                                                       | valor de la prop `{gapY}`                                   |
| `data-hx-justify-items`   | `HxGrid`                                                                                                                                                                                                                                                                                                                            | valor de la prop `{justifyItems}`                           |
| `data-hx-justify-content` | `HxFlex`, `HxGrid`                                                                                                                                                                                                                                                                                                                  | valor de la prop `{justifyContent}`                         |
| `data-hx-align-items`     | `HxFlex`, `HxGrid`                                                                                                                                                                                                                                                                                                                  | valor de la prop `{alignItems}`                             |
| `data-hx-align-content`   | `HxFlex`, `HxGrid`                                                                                                                                                                                                                                                                                                                  | valor de la prop `{alignContent}`                           |
| `data-hx-min-width`       | `HxWidthConstrainedProps`                                                                                                                                                                                                                                                                                                           | valor de la prop `{minWidth}`                               |
| `data-hx-width`           | `HxWidthConstrainedProps`, `HxOverlay`                                                                                                                                                                                                                                                                                              | valor de la prop `{width}`                                  |
| `data-hx-max-width`       | `HxWidthConstrainedProps`                                                                                                                                                                                                                                                                                                           | valor de la prop `{maxWidth}`                               |
| `data-hx-min-height`      | `HxHeightConstrainedProps`                                                                                                                                                                                                                                                                                                          | valor de la prop `{minHeight}`                              |
| `data-hx-height`          | `HxHeightConstrainedProps`, `HxOverlay`                                                                                                                                                                                                                                                                                             | valor de la prop `{height}`                                 |
| `data-hx-max-height`      | `HxHeightConstrainedProps`, `HxOverlay`                                                                                                                                                                                                                                                                                             | valor de la prop `{maxHeight}`                              |
| `data-hx-checked`         | `HxCheckMessage`                                                                                                                                                                                                                                                 | `warn` o `error` mientras se muestra un mensaje, eliminado cuando el chequeo pasa |

### Icono SVG

| Atributo               | Componente                                            | Uso                                                      |
|-------------------------|------------------------------------------------------|------------------------------------------------------------|
| `data-hx-svg-icon-name` | Los 62 componentes de icono en `src/components/icons/` | `<svg data-hx-svg-icon-name="calendar">` — identificador del icono |

### Label

| Atributo                         | Componente                | Uso                                                                             |
|-----------------------------------|--------------------------|-----------------------------------------------------------------------------------|
| `data-hx-label-text`              | `HxLabel`                | `<span data-hx-label-text="...">` — contenido del texto de la etiqueta                            |
| `data-hx-label-opaque`            | `HxLabel`                | `<span data-hx-label-opaque="">` — fondo opaco cuando la prop `opaque` es true   |
| `data-hx-label-text-indent`       | `HxLabel`                | `<span data-hx-label-text-indent="">` — texto con sangría cuando la prop `indent` es true  |
| `data-hx-label-clickable`         | `HxLabel`                | `<span data-hx-label-clickable="">` — cursor pointer cuando se establece la prop `clickable` |
| `data-hx-label-hoverable`         | `HxLabel`                | `<span data-hx-label-hoverable="">` — efecto hover cuando se establece la prop `hoverable`   |
| `data-hx-label-active`            | `HxLabel`, `HxSelect`    | `<span data-hx-label-active="">` — estado activo/seleccionado                          |
| `data-hx-label-input-placeholder` | `HxInputBox`, `HxSelect` | `<span data-hx-label-input-placeholder="">` — texto de placeholder dentro de la entrada       |
| `data-hx-label-single-line-ellipsis` | `HxInputBox`, `HxSelect`, `HxMSelect` | `<span data-hx-label-single-line-ellipsis="">` — recorta la etiqueta/placeholder a una línea con puntos suspensivos |

### Badge

| Atributo                     | Componente | Uso                                                                                 |
|-------------------------------|-----------|---------------------------------------------------------------------------------------|
| `data-hx-badge-variant`       | `HxBadge` | `<span data-hx-badge-variant="solid">` — variante de la prop `variant`                  |
| `data-hx-badge-size`          | `HxBadge` | `<span data-hx-badge-size="sm">` — tamaño de la prop `size`                              |
| `data-hx-border-radius`       | `HxBadge` | `<span data-hx-border-radius="round">` — radio de borde de la prop `borderRadius`, `"round"` = mitad de la altura de la insignia |

### Input

| Atributo             | Componente    | Uso                                                  |
|-----------------------|--------------|--------------------------------------------------------|
| `data-hx-input-box`   | `HxInputBox` | `<div data-hx-input-box="">` — contenedor de la entrada           |
| `data-hx-input-inbox` | `HxInputBox` | `<input data-hx-input-inbox="">` — elemento de entrada interno |

### Textarea

| Atributo                           | Componente    | Uso                                                                      |
|-------------------------------------|--------------|----------------------------------------------------------------------------|
| `data-hx-textarea-box`              | `HxTextarea` | `<div data-hx-textarea-box="">` — contenedor del textarea                         |
| `data-hx-textarea-rows`             | `HxTextarea` | `<textarea data-hx-textarea-rows="3">` — número de filas de la prop `rows`        |
| `data-hx-textarea-max-rows`         | `HxTextarea` | `<textarea data-hx-textarea-max-rows="10">` — filas máximas de la prop `autoRows` |
| `data-hx-textarea-resize`           | `HxTextarea` | `<textarea data-hx-textarea-resize="both">` — redimensionamiento de la prop `resize`    |
| `data-hx-textarea-placeholder`      | `HxTextarea` | `<span data-hx-textarea-placeholder="">` — superposición de placeholder             |
| `data-hx-label-textarea-char-limit` | `HxTextarea` | `<span data-hx-label-textarea-char-limit="">` — contador del límite de caracteres    |

### Checkbox / MCheckbox

| Atributo                      | Componente     | Uso                                                                                 |
|--------------------------------|---------------|---------------------------------------------------------------------------------------|
| `data-hx-checkbox-checked`     | `HxCheckbox`  | `<div data-hx-checkbox-checked="">` — estado marcado                                   |
| `data-hx-checkbox-curtain`     | `HxCheckbox`  | `<span data-hx-checkbox-curtain="">` — elemento de animación de telón                      |
| `data-hx-checkbox-icon`        | `HxCheckbox`  | `<svg data-hx-checkbox-icon="">` — icono de check, dimensionado por las reglas de la casilla            |
| `data-hx-m-checkbox-direction` | `HxMCheckbox` | `<div data-hx-m-checkbox-direction="dir-x">` — dirección del diseño de la prop `direction` |
| `data-hx-m-checkbox-lanes`     | `HxMCheckbox` | `<div data-hx-m-checkbox-lanes="3">` — número de carriles, 1–10, de `lanes`            |

### Radio / MRadio

| Atributo                   | Componente  | Uso                                                          |
|-----------------------------|------------|----------------------------------------------------------------|
| `data-hx-radio-checked`     | `HxRadio`  | `<div data-hx-radio-checked="">` — estado marcado               |
| `data-hx-radio-curtain`     | `HxRadio`  | `<span data-hx-radio-curtain="">` — elemento de animación de telón  |
| `data-hx-m-radio-direction` | `HxMRadio` | `<div data-hx-m-radio-direction="dir-x">` — dirección del diseño   |
| `data-hx-m-radio-lanes`     | `HxMRadio` | `<div data-hx-m-radio-lanes="3">` — número de carriles, 1–10      |

### Select

| Atributo                | Componente  | Uso                                                                                                        |
|--------------------------|------------|--------------------------------------------------------------------------------------------------------------|
| `data-hx-select-icon`    | `HxSelect` | `<button data-hx-select-icon="caret-down">` / `<button data-hx-select-icon="clear">` — iconos de caret y borrar |
| `data-hx-select-input-label` | `HxSelect` | `<span data-hx-select-input-label="">` — el span de la etiqueta seleccionada dentro del activador |
| `data-hx-select-options` | `HxSelect` | `<div data-hx-select-options="">` — contenedor de opciones en el popup                                               |
| `data-hx-select-option`  | `HxSelect` | `<span data-hx-select-option="">` — elementos de opción individuales en el popup                                         |
| `data-hx-select-option-value` | `HxSelect` | `<span data-hx-select-option-value="us">` — el `value` de la opción                                             |
| `data-hx-select-input`   | `HxSelect` | `<input data-hx-select-input="">` — la entrada de filtro dentro del popup                                        |

### MSelect

| Atributo                          | Componente   | Uso                                                                        |
|------------------------------------|-------------|------------------------------------------------------------------------------|
| `data-hx-m-select-input-label`     | `HxMSelect` | `<span data-hx-m-select-input-label="">` — span de la etiqueta seleccionada en el activador |
| `data-hx-m-select-input-label-more`| `HxMSelect` | `<span data-hx-m-select-input-label-more="">` — la insignia de desbordamiento `+N`       |
| `data-hx-m-select-input-options`   | `HxMSelect` | `<span data-hx-m-select-input-options="">` — lista de insignias en el activador        |
| `data-hx-m-select-input-options-compact` | `HxMSelect` | presente cuando el activador se renderiza en modo compacto                       |
| `data-hx-m-select-input`           | `HxMSelect` | `<input data-hx-m-select-input="">` — la entrada de filtro dentro del popup       |
| `data-hx-m-select-icon`            | `HxMSelect` | `<button data-hx-m-select-icon="caret-down">` — botón de caret                 |
| `data-hx-m-select-options`         | `HxMSelect` | `<div data-hx-m-select-options="">` — contenedor de opciones en el popup             |
| `data-hx-m-select-option`          | `HxMSelect` | `<span data-hx-m-select-option="">` — elementos de opción individuales en el popup       |
| `data-hx-m-select-option-value`    | `HxMSelect` | `<span data-hx-m-select-option-value="us">` — el `value` de la opción           |

### Options-Label

| Atributo                        | Componente       | Uso                                                                     |
|----------------------------------|-----------------|---------------------------------------------------------------------------|
| `data-hx-options-label-state`    | `HxOptionsLabel` | `loading` / `no-options` / `no-value` / `option-not-found` / `some-option-not-found` / `option-found` |
| `data-hx-options-label-value`    | `HxOptionsLabel` | el valor del modelo enlazado (los valores de array se unen con `,`)                      |
| `data-hx-options-label-separator`| `HxOptionsLabel` | `<span data-hx-options-label-separator="">` — `,` entre etiquetas resueltas  |

### DateTimePicker

| Atributo           | Componente          | Uso                                                                                                   |
|---------------------|--------------------|---------------------------------------------------------------------------------------------------------|
| `data-hx-dtp-icon`  | `HxDateTimePicker` | `<button data-hx-dtp-icon="calendar">` / `<button data-hx-dtp-icon="clear">` — iconos de calendario y borrar |
| `data-hx-dtp-panel` | `HxDateTimePicker` | `<div data-hx-dtp-panel="">` — contenedor del panel del popup                                                    |
| `data-hx-dtp-panel-header` / `-footer` / `-time` | `HxDateTimePicker` | barra de encabezado, barra de pie (Today / clear / OK), fila de entrada de hora del popup                     |
| `data-hx-dtp-panel-days` / `-months` / `-years` | `HxDateTimePicker` | contenedor del panel de días / meses / años                                                  |
| `data-hx-dtp-panel-days-header-separator` | `HxDateTimePicker` | la regla entre el encabezado de días de la semana y la cuadrícula de días                                  |
| `data-hx-dtp-panel-weekday-label` | `HxDateTimePicker` | etiqueta de columna de día de la semana; el valor es la clave del día (p. ej. `mon`)                            |
| `data-hx-dtp-panel-weekend` | `HxDateTimePicker` | marca las columnas de fin de semana y las celdas de días de fin de semana                                             |
| `data-hx-dtp-panel-btn` | `HxDateTimePicker` | botones de encabezado y pie: `prev-year`, `prev-month`, `month`, `year`, `next-month`, `next-year`, `today`, `clear`, `confirm` |
| `data-hx-dtp-panel-day-era` / `-month-era` / `-year-era` | `HxDateTimePicker` | span inline dentro de la etiqueta de una celda con el nombre de era para esa fecha         |
| `data-hx-dtp-panel-month-eras` / `-year-eras` | `HxDateTimePicker` | span inline con nombres de era alternativos unidos por ` / ` (límites de era) |
| `data-hx-dtp-panel-day-gregory` / `-month-gregory` / `-year-gregory` | `HxDateTimePicker` | en cada celda de la cuadrícula; el valor es la clave gregoriana de la celda (día del mes / mes / número de año) |
| `data-hx-dtp-panel-day-bc` / `-month-bc` | `HxDateTimePicker` | marca las celdas a. C. en los paneles de días / meses                                             |
| `data-hx-dtp-panel-day-y10k` / `-month-y10k` | `HxDateTimePicker` | marca las celdas más allá del año 9999                                                            |
| `data-hx-dtp-panel-days-visible` / `-months-visible` / `-years-visible` | `HxDateTimePicker` | estado de visualización del panel durante el cambio: `hide` / `prepare` / `show`     |
| `data-hx-dtp-panel-state-day` / `-state-month` / `-state-year` | `HxDateTimePicker` | el día / mes / año en el que descansa el resaltado de la cuadrícula                     |
| `data-hx-dtp-panel-model-day` / `-model-month` / `-model-year` | `HxDateTimePicker` | marca la celda que coincide con el día / mes / año del valor del modelo           |
| `data-hx-dtp-panel-this-month` | `HxDateTimePicker` | marca las celdas de día que pertenecen al mes mostrado                                        |
| `data-hx-dtp-panel-time-input` | `HxDateTimePicker` | entrada de una parte de hora: el valor es `hour` / `minute` / `second`                                |
| `data-hx-dtp-panel-time-separator` | `HxDateTimePicker` | regla decorativa de 1px al inicio de la fila de hora                                        |
| `data-hx-dtp-panel-time-colon` | `HxDateTimePicker` | la etiqueta `:` entre las entradas de partes de hora                                                  |
| `data-hx-dtp-panel-time-has-minute` / `-time-has-second` | `HxDateTimePicker` | presente cuando el formato incluye la parte de minuto / segundo              |
| `data-hx-dtp-panel-footer-separator` | `HxDateTimePicker` | elemento separador dentro de la barra de pie                                                 |

### Button

| Atributo                       | Componente                                                   | Uso                                                                        |
|---------------------------------|-------------------------------------------------------------|------------------------------------------------------------------------------|
| `data-hx-button-variant`        | `HxButton`                                                  | `<button data-hx-button-variant="outline">` — variante de la prop `variant`    |
| `data-hx-button-text-uppercase` | `HxButton`                                                  | `<button data-hx-button-text-uppercase="">` — transformación de texto a mayúsculas       |
| `data-hx-button-input-embed`    | `HxSelect`, `HxDateTimePicker`                              | `<button data-hx-button-input-embed="">` — botón de icono incrustado dentro de la entrada |
| `data-hx-button-svg-icon`       | `HxActions`, `HxPagination`, `HxSelect`, `HxDateTimePicker` | `<button data-hx-button-svg-icon="">` — botón de icono solo SVG                 |

### Actions

| Atributo                 | Componente   | Uso                                                           |
|---------------------------|-------------|-----------------------------------------------------------------|
| `data-hx-actions-options` | `HxActions` | `<div data-hx-actions-options="">` — contenedor de opciones en el popup |

### Upload

| Atributo                          | Componente                                          | Uso                                                                   |
|------------------------------------|----------------------------------------------------|-------------------------------------------------------------------------|
| `data-hx-upload-trigger`           | `UploadButton`, `UploadGallery`, `UploadDnd` | `<div data-hx-upload-trigger="">` — contenedor del activador                     |
| `data-hx-upload-error-msg`         | `HxUploadError`                                    | `<span data-hx-upload-error-msg="">` — mensaje de error                    |
| `data-hx-upload-dnd-icon`          | `UploadDnd`                                      | `<span data-hx-upload-dnd-icon="">` — icono de arrastrar y soltar                |
| `data-hx-upload-dnd-label`         | `UploadDnd`                                      | `<span data-hx-upload-dnd-label="">` — texto de subida de arrastrar y soltar        |
| `data-hx-upload-dnd-desc`          | `UploadDnd`                                      | `<span data-hx-upload-dnd-desc="">` — texto descriptivo de arrastrar y soltar    |
| `data-hx-upload-dnd-bottom-border` | `UploadDnd`                                      | `<div data-hx-upload-dnd-bottom-border="">` — decoración del borde inferior  |
| `data-hx-upload-files`             | `UploadButton`, `UploadDnd`                    | `<div data-hx-upload-files="">` — contenedor de la lista de archivos                   |
| `data-hx-upload-file`              | `UploadItemGallery`, `UploadItemList`          | `<div data-hx-upload-file="">` — elemento de archivo individual                   |
| `data-hx-upload-file-error`        | `UploadItemGallery`, `UploadItemList`          | `<div data-hx-upload-file-error="">` — elemento de archivo con error             |
| `data-hx-upload-file-details`      | `UploadItemList`                                 | `<div data-hx-upload-file-details="">` — sección de detalles del archivo           |
| `data-hx-upload-file-name`         | `UploadItemList`                                 | `<span data-hx-upload-file-name="">` — nombre del archivo                        |
| `data-hx-upload-file-ext-name`     | `UploadItemList`                                 | `<span data-hx-upload-file-ext-name="">` — extensión del archivo               |
| `data-hx-upload-file-size`         | `UploadItemList`                                 | `<span data-hx-upload-file-size="">` — tamaño del archivo                        |
| `data-hx-upload-file-upload`       | `UploadItemList`, `UploadItemGallery`          | `<button data-hx-upload-file-upload="">` — botón de reintentar subida          |
| `data-hx-upload-file-download`     | `UploadItemList`, `UploadItemGallery`          | `<button data-hx-upload-file-download="">` — botón de descargar            |
| `data-hx-upload-file-preview`      | `UploadItemGallery`                              | `<button data-hx-upload-file-preview="">` — botón de vista previa              |
| `data-hx-upload-file-delete`       | `UploadItemList`, `UploadItemGallery`          | `<button data-hx-upload-file-delete="">` — botón de eliminar                |
| `data-hx-upload-file-uploading`    | `UploadItemList`                                 | `<span data-hx-upload-file-uploading="">` — icono del estado de subida        |
| `data-hx-upload-file-action`       | `UploadItemList`                                 | `<span data-hx-upload-file-action="">` — fila que envuelve los botones de acción |
| `data-hx-upload-file-percentage`   | `UploadItemGallery`, `UploadItemList`          | `<span data-hx-upload-file-percentage="">` — porcentaje de progreso de subida |
| `data-hx-upload-file-error-msg`    | `UploadItemGallery`, `UploadItemList`          | `<span data-hx-upload-file-error-msg="">` — mensaje de error por archivo      |
| `data-hx-upload-file-thumbnail`    | `UploadItemGallery`                              | `<div data-hx-upload-file-thumbnail="">` — contenedor de miniaturas          |
| `data-hx-upload-file-icon`         | `UploadItemGallery`                              | `<span data-hx-upload-file-icon="">` — icono de marcador para archivos que no son imágenes  |
| `data-hx-upload-file-image`        | `UploadItemGallery`                              | `<img data-hx-upload-file-image="">` — imagen de miniatura                  |
| `data-hx-upload-gallery-icon`      | `UploadGallery`                                  | `<span data-hx-upload-gallery-icon="">` — icono del activador de galería          |
| `data-hx-upload-gallery-label`     | `UploadGallery`                                  | `<span data-hx-upload-gallery-label="">` — texto del activador de galería         |
| `data-hx-upload-preview-backdrop`  | `UploadItemGalleryPreview`                       | `<div data-hx-upload-preview-backdrop="">` — fondo modal             |
| `data-hx-upload-preview-state`     | `UploadItemGalleryPreview`                       | `<div data-hx-upload-preview-state="active">` — estado del modal de vista previa     |
| `data-hx-upload-preview-content`   | `UploadItemGalleryPreview`                       | `<div data-hx-upload-preview-content="">` — contenedor del contenido de vista previa   |
| `data-hx-upload-preview-ratio`     | `UploadItemGalleryPreview`                       | `<div data-hx-upload-preview-ratio="1">` — relación de zoom de la vista previa    |
| `data-hx-upload-preview-rect`      | `UploadItemGalleryPreview`                       | `<div data-hx-upload-preview-rect="">` — límites del rectángulo de vista previa            |
| `data-hx-upload-preview-rect-image`| `UploadItemGalleryPreview`                       | `<div data-hx-upload-preview-rect-image="">` — elemento de imagen con zoom |
| `data-hx-upload-preview-action`    | `UploadItemGalleryPreview`                       | `<div data-hx-upload-preview-action="">` — fila de acciones del pie de la vista previa |

`data-hx-upload-color` ya no existe: el upload ahora escribe el `data-hx-color` compartido (mediante la prop `color` a través de su ordenador). `data-hx-upload-variant` todavía se escribe desde la prop `variant`.

### Separator

| Atributo                     | Componente     | Uso                                                             |
|-------------------------------|---------------|-------------------------------------------------------------------|
| `data-hx-separator-direction` | `HxSeparator` | `<div data-hx-separator-direction="dir-x">` — horizontal/vertical |
| `data-hx-separator-size`      | `HxSeparator` | `<div data-hx-separator-size="sm">` — longitud o altura de la línea       |

### Callout

| Atributo                    | Componente   | Uso                                                          |
|------------------------------|-------------|----------------------------------------------------------------|
| `data-hx-callout-background` | `HxCallout` | `<div data-hx-callout-background="">` — área de fondo        |
| `data-hx-callout-content`    | `HxCallout` | `<div data-hx-callout-content="">` — área de contenido              |
| `data-hx-callout-icon`       | `HxCallout` | `<div data-hx-callout-icon="">` — área del icono                    |

El color del callout no tiene atributo propio: `kind` se resuelve en un color de la paleta, que el componente escribe como
`data-hx-color` en `data-hx-callout-background`.

### Flex / Grid

| Atributo                | Componente | Uso                                                         |
|--------------------------|-----------|---------------------------------------------------------------|
| `data-hx-flex-direction` | `HxFlex`  | `<div data-hx-flex-direction="dir-x">` — dirección fila/columna |
| `data-hx-flex-wrap`      | `HxFlex`  | `<div data-hx-flex-wrap="">` — salto habilitado               |
| `data-hx-grid-columns`   | `HxGrid`  | `<div data-hx-grid-columns="12">` — número de columnas              |

### Panel

| Atributo                       | Componente                | Uso                                                                   |
|---------------------------------|--------------------------|-------------------------------------------------------------------------|
| `data-hx-panel-collapsible`     | `HxPanel`                | `<div data-hx-panel-collapsible="">` — panel plegable                |
| `data-hx-panel-collapsed`       | `HxPanel`                | `<div data-hx-panel-collapsed="">` — estado contraído (mediante setAttribute) |
| `data-hx-panel-header`          | `HxPanelHeader`          | `<div data-hx-panel-header="">` — contenedor del encabezado                      |
| `data-hx-panel-title`           | `HxPanelHeader`          | `<span data-hx-panel-title="">` — texto del título                            |
| `data-hx-panel-collapse-button` | `HxPanelHeader`          | `<button data-hx-panel-collapse-button="">` — alternancia de contraer           |
| `data-hx-panel-body`            | `HxPanelBody`, `HxPanel` | `<div data-hx-panel-body="">` — contenedor del cuerpo                          |

### Tabs

| Atributo                              | Componente                  | Uso                                                                                   |
|----------------------------------------|----------------------------|-----------------------------------------------------------------------------------------|
| `data-hx-tabs-active-mark`             | `HxTabs`                   | `el.setAttribute('data-hx-tabs-active-mark', '')` — marca la posición del indicador de pestaña activa |
| `data-hx-tabs-active-index`            | `HxTabs`                   | `el.setAttribute('data-hx-tabs-active-index', '2')` — índice de la pestaña activa                  |
| `data-hx-tab-active`                   | `HxTabHeader`, `HxTabBody` | `el.setAttribute('data-hx-tab-active', '')` — marcador de pestaña activa                         |
| `data-hx-tabs-header`                  | `HxTabsHeader`             | `<div data-hx-tabs-header="">` — contenedor de encabezados de pestaña                                  |
| `data-hx-tab-header`                   | `HxTabHeader`              | `<div data-hx-tab-header="">` — encabezado de pestaña individual                                   |
| `data-hx-tabs-body`                    | `HxTabsBody`               | `<div data-hx-tabs-body="">` — contenedor de cuerpos de pestaña                                     |
| `data-hx-tab-body`                     | `HxTabBody`                | `<div data-hx-tab-body="">` — cuerpo de pestaña individual                                       |
| `data-hx-tab-mark`                     | `HxTabHeader`, `HxTabBody` | `<div data-hx-tab-mark="0">` — marcador de índice de pestaña                                         |
| `data-hx-tab-index`                    | `HxTabHeader`, `HxTabBody` | `<div data-hx-tab-index="0">` — índice de pestaña                                               |
| `data-hx-tabs-header-active-indicator` | `HxTabsHeader`             | `<div data-hx-tabs-header-active-indicator="">` — indicador de subrayado de pestaña activa        |
| `data-hx-tabs-header-more-tab`         | `HxTabsHeader`             | `<div data-hx-tabs-header-more-tab="">` — pestaña «más» de desbordamiento                           |
| `data-hx-tabs-state-indicator`         | `HxTabs` (interno)        | `<div data-hx-tabs-state-indicator="">` — elemento de estado interno dentro del contenido; lleva `data-hx-tabs-active-mark` / `data-hx-tabs-active-index` |

### Pagination

| Atributo                              | Componente      | Uso                                                              |
|----------------------------------------|----------------|--------------------------------------------------------------------|
| `data-hx-pagination-total-pages`       | `HxPagination` | `<span data-hx-pagination-total-pages="10">` — páginas totales         |
| `data-hx-pagination-total-items`       | `HxPagination` | `<span data-hx-pagination-total-items="">` — visualización del total de elementos   |
| `data-hx-pagination-total-items-key1`  | `HxPagination` | `<span data-hx-pagination-total-items-key1="">` — clave i18n «Total» |
| `data-hx-pagination-total-items-key2`  | `HxPagination` | `<span data-hx-pagination-total-items-key2="">` — clave i18n «Items» |
| `data-hx-pagination-page-size`         | `HxPagination` | `<span data-hx-pagination-page-size="">` — selector de tamaño de página      |
| `data-hx-pagination-page-number`       | `HxPagination` | `<div data-hx-pagination-page-number="">` — número de página actual    |
| `data-hx-pagination-page-number-slash` | `HxPagination` | `<span data-hx-pagination-page-number-slash="">` — clave i18n «/»    |
| `data-hx-pagination-total-comma-key`   | `HxPagination` | `<span data-hx-pagination-total-comma-key="">` — clave i18n «,»      |
| `data-hx-pagination-page-size-value`   | `HxPagination` | `<span data-hx-pagination-page-size-value="">` — valor del tamaño de página   |
| `data-hx-pagination-per-page-key`      | `HxPagination` | `<span data-hx-pagination-per-page-key="">` — clave i18n «/ Page»    |
| `data-hx-pagination-total-items-value` | `HxPagination` | `<span data-hx-pagination-total-items-value="">` — recuento total     |
| `data-hx-pagination-previous-page`     | `HxPagination` | `<button data-hx-pagination-previous-page="">` — página anterior         |
| `data-hx-pagination-next-page`         | `HxPagination` | `<button data-hx-pagination-next-page="">` — página siguiente             |
| `data-hx-pagination-loading`           | `HxPagination` | `<div data-hx-pagination-loading="">` — superposición de carga             |
| `data-hx-pagination-loading-position`  | `HxPagination` | `"start"` / `"end"` — posición del indicador giratorio                               |
| `data-hx-pagination-loading-state`     | `HxPagination` | `"on"` — superposición activa mientras una devolución de llamada de cambio está en curso        |

### Overlay

| Atributo                   | Componente           | Uso                                                                               |
|-----------------------------|---------------------|-------------------------------------------------------------------------------------|
| `data-hx-overlay-backdrop`  | `HxOverlayBackdrop` | `<div data-hx-overlay-backdrop="">` — elemento de fondo                              |
| `data-hx-overlay-state`     | `HxOverlayBackdrop` | `<div data-hx-overlay-state="active">` — estado de animación de la superposición (mediante setAttribute) |
| `data-hx-toast-container`   | `HxToast`           | `<div data-hx-toast-container="">` — contenedor del contenido del toast                          |
| `data-hx-toast-content`     | `HxToast`           | `<div data-hx-toast-content="">` — fila de icono + mensaje                               |
| `data-hx-toast-content-icon` | `HxToast`          | `<span data-hx-toast-content-icon="">` — icono de tipo                                  |
| `data-hx-toast-content-message` | `HxToast`       | `<span data-hx-toast-content-message="">` — texto del mensaje                            |
| `data-hx-toast-buttons`     | `HxToast`           | `<div data-hx-toast-buttons="">` — fila de botones del pie                               |
| `data-hx-toast-dismiss-bar` | `HxToast`           | `<div data-hx-toast-dismiss-bar="">` — barra de progreso de descarte automático                    |
| `data-hx-toast-dismiss`     | `HxToast`           | `el.setAttribute('data-hx-toast-dismiss', 'dismissing')` — estado de animación de descarte  |
| `data-hx-alert-container`   | `HxAlert`           | `<div data-hx-alert-container="">` — contenedor del contenido de la alerta                          |
| `data-hx-alert-content`     | `HxAlert`           | `<div data-hx-alert-content="">` — fila de icono + mensaje                               |
| `data-hx-alert-content-icon` | `HxAlert`          | `<span data-hx-alert-content-icon="">` — icono del tipo                                  |
| `data-hx-alert-content-message` | `HxAlert`       | `<span data-hx-alert-content-message="">` — texto del mensaje                            |
| `data-hx-alert-buttons`     | `HxAlert`           | `<div data-hx-alert-buttons="">` — fila de botones del pie                               |
| `data-hx-dialog`            | `HxDialog`          | `<div data-hx-dialog="">` — marcador de diálogo                                           |
| `data-hx-drawer`            | `HxDrawer`          | `<div data-hx-drawer="">` — marcador de drawer                                           |

### Popup

| Atributo                        | Componente          | Uso                                                                                |
|----------------------------------|--------------------|--------------------------------------------------------------------------------------|
| `data-hx-popup-state`            | `HxPopup`          | `<div data-hx-popup-state="active">` — estado del ciclo de vida del popup (mediante setAttribute)      |
| `data-hx-popup-avoid-transition` | `HxPopup`          | `el.setAttribute('data-hx-popup-avoid-transition', '')` — omite la animación de apertura/cierre |
| `data-hx-popup-for-select`       | `HxSelect`         | `<div data-hx-popup-for-select="">` — con ámbito del popup de select                         |
| `data-hx-popup-for-m-select`     | `HxMSelect`        | `<div data-hx-popup-for-m-select="">` — con ámbito del popup de m-select                     |
| `data-hx-popup-for-actions`      | `HxActions`        | `<div data-hx-popup-for-actions="">` — con ámbito del popup de actions                       |
| `data-hx-popup-for-dtp`          | `HxDateTimePicker` | `<div data-hx-popup-for-dtp="">` — con ámbito del popup de datetime-picker                   |
| `data-hx-popup-for-table-sort`   | `HxTable`          | `<div data-hx-popup-for-table-sort="">` — con ámbito del popup de ordenación de la tabla             |
| `data-hx-popup-for-table-filter` | `HxTable`          | `<div data-hx-popup-for-table-filter="">` — con ámbito del popup de filtro de la tabla         |

### Table

| Atributo | Componente | Uso |
|-----------|-----------|-------|
| `data-hx-table` | `HxTable` | `<div data-hx-table="">` — marcador del componente |
| `data-hx-table-layout` | `HxTableLayout` | contenedor de grid-template |
| `data-hx-table-header` / `data-hx-table-body` | `HxTableHeader` / `HxTableBody` | contenedores de encabezado / cuerpo |
| `data-hx-table-header-cell` / `data-hx-table-body-cell` | componentes de celda | celdas individuales de encabezado / cuerpo |
| `data-hx-table-header-start-row` / `-start-column` / `-end-row` / `-end-column` | celdas de encabezado | ubicación en la cuadrícula de la celda |
| `data-hx-table-body-start-row` / `-start-column` / `-end-row` / `-end-column` | celdas de cuerpo | ubicación en la cuadrícula de la celda |
| `data-hx-table-cell-start-row` / `-start-column` / `-end-row` / `-end-column` | todas las celdas | valores de ubicación en la cuadrícula (números de fila / columna); el cálculo del desplazamiento sticky los lee |
| `data-hx-table-cell-sticky` / `-sticky-left` / `-sticky-right` / `-sticky-top` | celdas | marcadores de borde sticky |
| `data-hx-table-cell-first-sticky-right` / `-last-sticky-left` | celdas | la primera / última columna del rango sticky; donde se dibuja la sombra del borde sticky |
| `data-hx-table-cell-block-end` / `-inline-end` | celdas de cuerpo | última fila / última columna del bloque del cuerpo; marcadores de simetría para la estilización de bordes |
| `data-hx-table-cell-last-row` | celdas de cuerpo | presente en las celdas de la última fila del cuerpo |
| `data-hx-table-cell-z-index` | celdas de cuerpo | valor de orden de apilamiento para celdas sticky |
| `data-hx-table-cell-row-grid-line` / `-column-grid-line` | celdas | visibilidad de línea de cuadrícula |
| `data-hx-table-cell-odd-row` / `-even-row` / `-stripe-row` | celdas | rayado de filas |
| `data-hx-table-body-nested-cell` / `-nested-row-expanded` | celdas de cuerpo | estado de fila anidada |
| `data-hx-table-nested-row-collapsed` / `-nested-row-expanded` | filas de cuerpo | marcador de fila anidada contraída / expandida en el contenedor de la fila |
| `data-hx-table-body-group-cell` / `-group-full-line-cell` | celdas de cuerpo | filas de grupo |
| `data-hx-table-nested-row-operator` / `-operator-expand` / `-operator-collapse` | operador de fila anidada | botón expandir/contraer |
| `data-hx-table-row-index` / `-row-index-label` / `-row-number` | columna de índice de fila | numeración de filas |
| `data-hx-table-header-assist-empty-cell` / `data-hx-table-body-assist-empty-cell` | celda rellenada automáticamente | marcadores para huecos |
| `data-hx-table-body-no-data-cell` | cuerpo vacío | celda «no data» |
| `data-hx-table-toolbar` | `HxTableToolbar` | contenedor de la barra de herramientas; se renderiza solo cuando se declara ordenación/filtrado/fuzzy |
| `data-hx-table-toolbar-criteria` / `-criteria-spacer` | `HxTableToolbarCriteria` | fila de criterios (entrada fuzzy + botones de ordenación/filtro) y su espaciador flexible |
| `data-hx-table-toolbar-criteria-applied` | `HxTableToolbarCriteriaApplied` | fila de criterios aplicados (se renderiza cuando hay criterios de ordenación/filtro activos) |
| `data-hx-table-toolbar-fuzzy` | `HxTableToolbarFuzzyInput` | la entrada de filtro fuzzy |
| `data-hx-table-toolbar-button` | botones de la barra de herramientas | el valor es `sort` / `filter` / `clear-criteria` |
| `data-hx-table-toolbar-applied-sort` | fila aplicada | una insignia de criterio de ordenación aplicado (icono asc/desc) |
| `data-hx-table-toolbar-applied-filter` / `-applied-filter-method` | fila aplicada | una insignia de criterio de filtro aplicado y su etiqueta de método |
| `data-hx-table-sort-columns` / `-sort-column` | popup de ordenación | contenedor de la lista ordenada de columnas / una fila por columna de ordenación |
| `data-hx-table-sort-column-index` / `-sort-column-key` / `-sort-column-button` | popup de ordenación | índice de fila, clave de columna y alternancia asc/desc |
| `data-hx-table-sort-more-column` / `-no-sort-column` | popup de ordenación | select de añadir columna / etiqueta de estado vacío |
| `data-hx-table-sort-button` / `-sort-operators` | popup de ordenación | fila de botones confirmar/cancelar/borrar |
| `data-hx-active` | popup de ordenación | marca la dirección asc/desc activa en una fila de ordenación |
| `data-hx-table-filter-columns` / `-filter-column` | popup de filtro | contenedor de la lista ordenada de columnas / una fila por columna de filtro |
| `data-hx-table-filter-column-index` / `-filter-column-key` / `-filter-column-method` / `-filter-column-value` | popup de filtro | índice de fila, clave de columna, selector de método, editor de valor |
| `data-hx-table-filter-column-button` | popup de filtro | botón de borrar por fila |
| `data-hx-table-filter-more-column` / `-no-filter-column` | popup de filtro | select de añadir columna / etiqueta de estado vacío |
| `data-hx-table-filter-button` / `-filter-operators` | popup de filtro | fila de botones confirmar/cancelar/borrar |
| `data-hx-table-footer` / `-footer-spreader` | `HxTableFooter` | pie y espaciador |
| `data-hx-table-content` / `-content-layout` / `-content-sticky` / `-content-v-scroll` | área de contenido | estado de desplazamiento/sticky |

### Tooltip

| Atributo | Componente | Uso |
|-----------|-----------|-------|
| `data-hx-tooltip` | `HxTooltip` | marcador de raíz |
| `data-hx-tooltip-content` | `HxTooltip` | elemento de contenido |
| `data-hx-tooltip-arrow` | `HxTooltip` | elemento de flecha |
| `data-hx-tooltip-handle` | `HxTooltip` | id del manejador de instancia, escrito en el `[data-hx-portal-root]` del tooltip |
| `data-hx-tooltip-position` | `HxTooltip` | posición resuelta |
| `data-hx-tooltip-status` | `HxTooltip` | `prepare` / `ready` / `located` / `hidden` |
| `data-hx-tooltip-trigger-rtl` | `HxTooltip` | la dirección del activador es RTL |
| `data-hx-tooltip-podium` | cualquier componente con una prop `tooltip` | escrito por `usePropsToDomExpose` en elementos con tooltip; un hover de tooltip interno detiene la propagación en el podio más cercano |

### Temporales

| Atributo                                 | Componente  | Uso                                                                                                                                      |
|-------------------------------------------|------------|--------------------------------------------------------------------------------------------------------------------------------------------|
| `data-hx-select-option-temporary-display` | `HxSelect` | `el.setAttribute('data-hx-select-option-temporary-display', 'block')` — guarda el valor de visualización original antes de ocultar una opción durante el filtrado |
| `data-hx-m-select-option-temporary-display` | `HxMSelect` | mismo mecanismo que `HxSelect`, para el popup de selección múltiple                                                                               |
| `data-hx-temporary-paralysis` | `HxPagination` (establece), `HxSelect` (respeta) | bloquea los puntos de activación de un select sin un estado deshabilitado visual — consulta [Conceptos comunes](/components/common#temporary-paralysis) |
| `data-hx-aemt-<event>` | protección de eventos repetidos de `DOMUtils` | atributo transitorio mantenido mientras se ejecuta un manejador protegido (`data-hx-aemt-suppress-error-report=""` excluye el informe de error por tiempo de espera agotado) — consulta [Utilidades](/components/utilities#repeated-event-guard) |

---

## Atributos configurables por el usuario

Atributos que pasas tú mismo para optar por estilos o comportamiento compartidos. Algunos de ellos (por ejemplo los
atributos de etiqueta incrustada de abajo) también los establecen internamente los componentes para su propio marcado, pero los
ordenadores de atributos de datos compartidos no los añaden al contenido del usuario. Pásalos como props en el elemento que
quieras afectar y los ordenadores de atributos de datos compartidos los reenviarán al DOM sin cambios.

| Atributo                        | Uso                                    |
|----------------------------------|------------------------------------------|
| `data-hx-svg-icon-animation`     | Control de animación del icono                   |
| `data-hx-button-min-width`       | Ancho mínimo personalizado del botón              |
| `data-hx-label-check-msg`        | Texto del mensaje de chequeo de validación            |
| `data-hx-label-svg-icon`         | Indicador de etiqueta de icono; combínalo con `data-hx-label-input-embed` para etiquetas de icono dentro de entradas (no añadas marcadores de prefijo/sufijo a las etiquetas de icono) |
| `data-hx-label-input-embed`      | Incrusta un `HxLabel` dentro del `prefix`/`suffix` de una entrada; se combina con `data-hx-label-svg-icon` y los marcadores de lado de abajo |
| `data-hx-label-input-prefix`     | Marca una etiqueta incrustada de texto como parte del `prefix` de una entrada (requiere `data-hx-label-input-embed`); añade un relleno horizontal predeterminado de 8px, 4px en el lado orientado al icono junto a una etiqueta de icono, y elimina el relleno izquierdo duplicado de cada etiqueta de prefijo de texto posterior |
| `data-hx-label-input-suffix`     | Marca una etiqueta incrustada de texto como parte del `suffix` de una entrada (requiere `data-hx-label-input-embed`); añade un relleno horizontal predeterminado de 8px, 4px en el lado orientado al icono junto a una etiqueta de icono, y elimina el relleno izquierdo duplicado de cada etiqueta de sufijo de texto posterior |
| `data-hx-margin-t`               | Margen superior personalizado                        |
| `data-hx-margin-r`               | Margen derecho personalizado                      |
| `data-hx-margin-b`               | Margen inferior personalizado                     |
| `data-hx-margin-l`               | Margen izquierdo personalizado                       |
| `data-hx-flex-cell-grow`         | Factor de crecimiento de celda flex                    |
| `data-hx-align-self`             | Autoalineación de celda Flex / Grid          |
| `data-hx-grid-cell-row`          | Inicio de fila de celda de cuadrícula                      |
| `data-hx-grid-cell-rows`         | Span de filas de celda de cuadrícula                       |
| `data-hx-grid-cell-col`          | Inicio de columna de celda de cuadrícula                   |
| `data-hx-grid-cell-cols`         | Span de columnas de celda de cuadrícula                    |
| `data-hx-justify-self`           | Autojustificación de celda de cuadrícula             |
| `data-hx-first-element`          | Destino de foco establecido por el usuario para una superposición     |

---

## Estilizar con atributos de datos

Como cada componente expone su estado mediante atributos `data-hx-*`, puedes apuntar a un estado preciso directamente en CSS:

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

El marcador de tipo del componente (`data-hx-button`, `data-hx-input`, …) siempre se escribe en el elemento raíz del componente, por lo que es un ancla de selector fiable.

