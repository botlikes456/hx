# Atributos data-hx-*

Todos os componentes usam atributos `data-hx-*` para seletores CSS e estado interno. Cada atributo é produzido pelos computadores
compartilhados de atributos de dados em `src/utils/props.ts`, acionados por uma prop dedicada ou por uma prop `data-*` repassada diretamente:

## HxOmittedDataAttributes

Gerenciados **internamente** pelos componentes. Excluídos das props públicas — defini-los externamente é ineficaz porque o componente sempre
escreve seu próprio valor. Alguns são marcadores de tipo (sempre presentes), outros carregam estado (presentes apenas quando ativos).

### Marcadores de tipo de componente

Cada componente escreve seu próprio marcador de tipo no elemento DOM raiz como `<div data-hx-xxx="">`.

| Atributo              | Componente                             | Uso                               |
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
| `data-hx-with-check`   | `HxWithCheck` (HOC), `HxTextarea`, `HxUpload` | `<div data-hx-with-check="">` — escrito apenas quando uma regra `$check` (um `handle` não nulo) é declarada |
| `data-hx-with-check-box` | `HxWithCheck` (HOC) | `<div data-hx-with-check-box="">` — o invólucro de layout do HOC, escrito independentemente da regra |
| `data-hx-with-label-box` | `HxWithLabel` (HOC) | `<div data-hx-with-label-box="">` — o invólucro de layout do HOC |
| `data-hx-with-label-row` | `HxWithLabel` (HOC) | `<div data-hx-with-label-row="">` — primeira linha contendo o rótulo e o ícone |
| `data-hx-with-label-text` | `HxWithLabel` (HOC) | `<span data-hx-label="" data-hx-with-label-text="">` — span do texto do rótulo |
| `data-hx-with-label-icon` | `HxWithLabel` (HOC) | `<span data-hx-label="" data-hx-with-label-icon="">` — span do ícone de tooltip |
| `data-hx-with-label-icon-kind` | `HxWithLabel` (HOC) | tipo de ícone predefinido `required` / `info` / `question`; ausente para um ícone personalizado |

### Raiz / Portal / Tema / Idioma

| Atributo             | Componente                                          | Uso                                                                                                                     |
|-----------------------|-----------------------------------------------------|---------------------------------------------------------------------------------------------------------------------------|
| `data-hx-root`        | `HxRoot`                                            | `<div data-hx-root="">` — contêiner mais externo do app                                                                   |
| `data-hx-root-handle` | `HxRoot`                                            | `data-hx-root-handle="<id>"` — id único dessa raiz, usado para escopar um despacho de verificação a ela                 |
| `data-hx-portal-root` | `HxPopupProvider`, `HxOverlayPortalRoot`, `HxTooltipProvider`, `UploadItemGalleryPreview` | `<div data-hx-portal-root="">` — destino do portal em `document.body`                                                    |
| `data-hx-overlay-handle` | `HxOverlayPortalRoot`                           | `data-hx-overlay-handle="<id>"` — id da instância de overlay, usado para escopar um despacho de verificação a esse overlay |
| `data-hx-theme`       | `HxRoot`, `HxPopupProvider`, `HxOverlayPortalRoot`, `HxTooltipProvider`, `UploadItemGalleryPreview` | `el.setAttribute('data-hx-theme', value)` em `[data-hx-root]` e `[data-hx-portal-root]` — código do tema atual, disponível para seletores CSS do consumidor |
| `data-hx-language`    | `HxRoot`, `HxPopupProvider`, `HxOverlayPortalRoot`, `HxTooltipProvider`, `UploadItemGalleryPreview` | `el.setAttribute('data-hx-language', value)` em `[data-hx-root]` e `[data-hx-portal-root]` — idioma atual                 |
| `data-hx-reset-styles` | `HxRoot`                                | `el.setAttribute('data-hx-reset-styles', '')` em `<html>` e `<body>` — aplica o reset global                               |
| `data-hx-origin-pointer-events` | `BodyScrollLock`                        | definido em `<body>` enquanto uma camada de popup está aberta; salva o valor original de `pointer-events` antes de defini-lo como `none` |
| `data-hx-hierarchy-context` | `HxHierarchyProvider` (raízes vinculadas: raiz de abas, cabeçalho de aba, corpo de aba, raiz de painel, raiz do portal de overlay) | escrito por `bind()`; o valor é o nome do contexto registrado, o elemento também carrega o handle de contexto indexado por símbolo — veja [Hooks](/components/hooks#usehxhierarchy) |

### Comuns

Esses atributos são produzidos por interfaces de prop compartilhadas (`CommonBorderProps`, `CommonPaddingProps`, `VisibleProps`, `DisabledProps`, etc.)
e escritos no elemento DOM raiz de cada componente via `DOMUtils.exposePropsToDOM`, ou controlados imperativamente via `setAttribute`/
`removeAttribute`.

`DOMUtils.exposePropsToDOM` normaliza valores antes de chegarem ao DOM, então uma prop booleana e a forma de atributo são intercambiáveis:

- `data-hx-visible`: `true` / `''` / qualquer valor diferente de `false` renderiza `''`; apenas `false` renderiza `'no'`
- `data-hx-disabled` / `data-hx-readonly`: `true` / `''` renderiza `''`; qualquer outro valor (incluindo `false`) descarta o atributo por completo
- É por isso que `data-hx-disabled={disabled}` pode passar um booleano bruto em um elemento interno — o computador o converte, não é o React renderizando `="true"`

| Atributo                 | Componente                                                                                                                                                                                                                                                                                                                           | Uso                                                 |
|---------------------------|-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|-------------------------------------------------------|
| `data-hx-model-path`      | `HxLabel`<br/>`HxBadge`<br/>`HxInput`<br/>`HxFormatInput`<br/>`HxTextarea`<br/>`HxCheckbox`<br/>`HxMCheckbox`<br/>`HxRadio`<br/>`HxMRadio`<br/>`HxSelect`<br/>`HxMSelect`<br/>`HxDateTimePicker`<br/>`HxButton`<br/>`HxActions`<br/>`HxSeparator`<br/>`HxBox`<br/>`HxFlex`<br/>`HxGrid`<br/>`HxPanel`<br/>`HxButtonBar`<br/>`HxTabs`<br/>`HxPagination`<br/>`HxTable`<br/>`HxInputBox` | `ERO.pathOf($model, $field)` — caminho de dados reativo     |
| `data-hx-visible`         | `HxLabel`<br/>`HxBadge`<br/>`HxInput`<br/>`HxFormatInput`<br/>`HxTextarea`<br/>`HxCheckbox`<br/>`HxMCheckbox`<br/>`HxRadio`<br/>`HxMRadio`<br/>`HxSelect`<br/>`HxMSelect`<br/>`HxDateTimePicker`<br/>`HxButton`<br/>`HxActions`<br/>`HxUpload`<br/>`HxSeparator`<br/>`HxBox`<br/>`HxFlex`<br/>`HxGrid`<br/>`HxPanel`<br/>`HxButtonBar`<br/>`HxTabs`<br/>`HxTable`<br/>`HxInputBox`     | `''` quando visível, `'no'` quando oculto                 |
| `data-hx-disabled`        | `HxLabel`<br/>`HxInput`<br/>`HxFormatInput`<br/>`HxTextarea`<br/>`HxCheckbox`<br/>`HxMCheckbox`<br/>`HxRadio`<br/>`HxMRadio`<br/>`HxSelect`<br/>`HxMSelect`<br/>`HxDateTimePicker`<br/>`HxButton`<br/>`HxActions`<br/>`HxUpload`<br/>`UploadButton`<br/>`UploadGallery`<br/>`UploadDnd`<br/>`HxInputBox`                                                      | `(void 0)` quando habilitado, `''` quando desabilitado           |
| `data-hx-readonly`        | `HxInput`, `HxFormatInput`, `HxTextarea`, `HxInputBox`                                                                                                                                                                                                                                                                              | `(void 0)` quando não somente leitura, `''` quando somente leitura      |
| `data-hx-focus`           | `HxSelect`, `HxDateTimePicker`                                                                                                                                                                                                                                                                                                      | `el.setAttribute('data-hx-focus', '')` ao abrir o popup  |
| `data-hx-hover`           | `HxActions`, `HxCheckbox`, `HxRadio`, `HxSelect`, `HxDateTimePicker`                                                                                                                                                                                                                                                                 | `el.setAttribute('data-hx-hover', '')` ao entrar o mouse |
| `data-hx-color`           | `HxLabel`, `HxButton`, `HxCallout`, `HxSeparator`, `HxToast`                                                                                                                                                                                                                                                                        | valor da prop `{color}`                                  |
| `data-hx-border`          | `HxBox`, `HxFlex`, `HxGrid`, `HxPanel`, `HxTabs`                                                                                                                                                                                                                                                                                    | `''` quando a prop `border` é true, ausente caso contrário     |
| `data-hx-border-color`    | `HxActions`                                                                                                                                                                                                                                                                                                                         | `{color}` — cor da borda                              |
| `data-hx-border-radius`   | `HxLabel`, `HxBox`, `HxFlex`, `HxGrid`, `HxPanel`, `HxActions`, `HxTabs`, `HxBadge`                                                                                                                                                                                                                                                            | `"atomic"`, `"round"` (apenas HxBadge, metade da altura do badge) ou o valor da prop `borderRadius`          |
| `data-hx-padding-x`       | `HxLabel`, `HxBox`, `HxFlex`, `HxGrid`, `HxTabs`                                                                                                                                                                                                                                                                                    | valor da prop `{paddingX}`                               |
| `data-hx-padding-y`       | `HxLabel`                                                                                                                                                                                                                                                                                                                           | valor da prop `{paddingY}`                               |
| `data-hx-padding-t`       | `HxBox`, `HxFlex`, `HxGrid`, `HxTabs`                                                                                                                                                                                                                                                                                               | valor da prop `{paddingT}`                               |
| `data-hx-padding-b`       | `HxBox`, `HxFlex`, `HxGrid`, `HxTabs`                                                                                                                                                                                                                                                                                               | valor da prop `{paddingB}`                               |
| `data-hx-margin-x`        | `HxSeparator`                                                                                                                                                                                                                                                                                                                       | valor da prop `{marginX}`                                |
| `data-hx-margin-y`        | `HxSeparator`                                                                                                                                                                                                                                                                                                                       | valor da prop `{marginY}`                                |
| `data-hx-cell-gap-x`      | `HxFlex`, `HxGrid`, `HxMRadio`, `HxMCheckbox`                                                                                                                                                                                                                                                                                       | valor da prop `{gapX}`                                   |
| `data-hx-cell-gap-y`      | `HxFlex`, `HxGrid`, `HxMRadio`, `HxMCheckbox`                                                                                                                                                                                                                                                                                       | valor da prop `{gapY}`                                   |
| `data-hx-justify-items`   | `HxGrid`                                                                                                                                                                                                                                                                                                                            | valor da prop `{justifyItems}`                           |
| `data-hx-justify-content` | `HxFlex`, `HxGrid`                                                                                                                                                                                                                                                                                                                  | valor da prop `{justifyContent}`                         |
| `data-hx-align-items`     | `HxFlex`, `HxGrid`                                                                                                                                                                                                                                                                                                                  | valor da prop `{alignItems}`                             |
| `data-hx-align-content`   | `HxFlex`, `HxGrid`                                                                                                                                                                                                                                                                                                                  | valor da prop `{alignContent}`                           |
| `data-hx-min-width`       | `HxWidthConstrainedProps`                                                                                                                                                                                                                                                                                                           | valor da prop `{minWidth}`                               |
| `data-hx-width`           | `HxWidthConstrainedProps`, `HxOverlay`                                                                                                                                                                                                                                                                                              | valor da prop `{width}`                                  |
| `data-hx-max-width`       | `HxWidthConstrainedProps`                                                                                                                                                                                                                                                                                                           | valor da prop `{maxWidth}`                               |
| `data-hx-min-height`      | `HxHeightConstrainedProps`                                                                                                                                                                                                                                                                                                          | valor da prop `{minHeight}`                              |
| `data-hx-height`          | `HxHeightConstrainedProps`, `HxOverlay`                                                                                                                                                                                                                                                                                             | valor da prop `{height}`                                 |
| `data-hx-max-height`      | `HxHeightConstrainedProps`, `HxOverlay`                                                                                                                                                                                                                                                                                             | valor da prop `{maxHeight}`                              |
| `data-hx-checked`         | `HxCheckMessage`                                                                                                                                                                                                                                                 | `warn` ou `error` enquanto uma mensagem é exibida, descartado quando a verificação passa |

### Ícone SVG

| Atributo               | Componente                                           | Uso                                                      |
|-------------------------|------------------------------------------------------|------------------------------------------------------------|
| `data-hx-svg-icon-name` | Todos os 62 componentes de ícone em `src/components/icons/` | `<svg data-hx-svg-icon-name="calendar">` — identificador do ícone |

### Label

| Atributo                         | Componente               | Uso                                                                             |
|-----------------------------------|--------------------------|-----------------------------------------------------------------------------------|
| `data-hx-label-text`              | `HxLabel`                | `<span data-hx-label-text="...">` — conteúdo do texto do rótulo                            |
| `data-hx-label-opaque`            | `HxLabel`                | `<span data-hx-label-opaque="">` — fundo opaco quando a prop `opaque` é true   |
| `data-hx-label-text-indent`       | `HxLabel`                | `<span data-hx-label-text-indent="">` — texto recuado quando a prop `indent` é true  |
| `data-hx-label-clickable`         | `HxLabel`                | `<span data-hx-label-clickable="">` — cursor pointer quando a prop `clickable` está definida |
| `data-hx-label-hoverable`         | `HxLabel`                | `<span data-hx-label-hoverable="">` — efeito de hover quando a prop `hoverable` está definida   |
| `data-hx-label-active`            | `HxLabel`, `HxSelect`    | `<span data-hx-label-active="">` — estado ativo/selecionado                          |
| `data-hx-label-input-placeholder` | `HxInputBox`, `HxSelect` | `<span data-hx-label-input-placeholder="">` — texto de placeholder dentro da entrada       |
| `data-hx-label-single-line-ellipsis` | `HxInputBox`, `HxSelect`, `HxMSelect` | `<span data-hx-label-single-line-ellipsis="">` — recorta o rótulo/placeholder para uma linha com reticências |

### Badge

| Atributo                      | Componente | Uso                                                                                 |
|-------------------------------|-----------|---------------------------------------------------------------------------------------|
| `data-hx-badge-variant`       | `HxBadge` | `<span data-hx-badge-variant="solid">` — variante da prop `variant`                  |
| `data-hx-badge-size`          | `HxBadge` | `<span data-hx-badge-size="sm">` — tamanho da prop `size`                              |
| `data-hx-border-radius`       | `HxBadge` | `<span data-hx-border-radius="round">` — raio de borda da prop `borderRadius`, `"round"` = metade da altura do badge |

### Input

| Atributo              | Componente   | Uso                                                  |
|-----------------------|--------------|--------------------------------------------------------|
| `data-hx-input-box`   | `HxInputBox` | `<div data-hx-input-box="">` — invólucro da entrada           |
| `data-hx-input-inbox` | `HxInputBox` | `<input data-hx-input-inbox="">` — elemento de entrada interno |

### Textarea

| Atributo                            | Componente   | Uso                                                                      |
|-------------------------------------|--------------|----------------------------------------------------------------------------|
| `data-hx-textarea-box`              | `HxTextarea` | `<div data-hx-textarea-box="">` — invólucro do textarea                         |
| `data-hx-textarea-rows`             | `HxTextarea` | `<textarea data-hx-textarea-rows="3">` — contagem de linhas da prop `rows`        |
| `data-hx-textarea-max-rows`         | `HxTextarea` | `<textarea data-hx-textarea-max-rows="10">` — máximo de linhas da prop `autoRows` |
| `data-hx-textarea-resize`           | `HxTextarea` | `<textarea data-hx-textarea-resize="both">` — redimensionamento da prop `resize`    |
| `data-hx-textarea-placeholder`      | `HxTextarea` | `<span data-hx-textarea-placeholder="">` — sobreposição de placeholder             |
| `data-hx-label-textarea-char-limit` | `HxTextarea` | `<span data-hx-label-textarea-char-limit="">` — contador de limite de caracteres    |

### Checkbox / MCheckbox

| Atributo                       | Componente    | Uso                                                                                 |
|--------------------------------|---------------|---------------------------------------------------------------------------------------|
| `data-hx-checkbox-checked`     | `HxCheckbox`  | `<div data-hx-checkbox-checked="">` — estado marcado                                   |
| `data-hx-checkbox-curtain`     | `HxCheckbox`  | `<span data-hx-checkbox-curtain="">` — elemento de animação de cortina                      |
| `data-hx-checkbox-icon`        | `HxCheckbox`  | `<svg data-hx-checkbox-icon="">` — ícone de check, dimensionado pelas regras da checkbox            |
| `data-hx-m-checkbox-direction` | `HxMCheckbox` | `<div data-hx-m-checkbox-direction="dir-x">` — direção de layout da prop `direction` |
| `data-hx-m-checkbox-lanes`     | `HxMCheckbox` | `<div data-hx-m-checkbox-lanes="3">` — número de faixas, 1–10, de `lanes`            |

### Radio / MRadio

| Atributo                    | Componente | Uso                                                           |
|-----------------------------|------------|----------------------------------------------------------------|
| `data-hx-radio-checked`     | `HxRadio`  | `<div data-hx-radio-checked="">` — estado marcado               |
| `data-hx-radio-curtain`     | `HxRadio`  | `<span data-hx-radio-curtain="">` — elemento de animação de cortina  |
| `data-hx-m-radio-direction` | `HxMRadio` | `<div data-hx-m-radio-direction="dir-x">` — direção de layout   |
| `data-hx-m-radio-lanes`     | `HxMRadio` | `<div data-hx-m-radio-lanes="3">` — número de faixas, 1–10      |

### Select

| Atributo                 | Componente | Uso                                                                                                        |
|--------------------------|------------|--------------------------------------------------------------------------------------------------------------|
| `data-hx-select-icon`    | `HxSelect` | `<button data-hx-select-icon="caret-down">` / `<button data-hx-select-icon="clear">` — ícones de seta e limpar |
| `data-hx-select-input-label` | `HxSelect` | `<span data-hx-select-input-label="">` — o span do rótulo selecionado dentro do gatilho |
| `data-hx-select-options` | `HxSelect` | `<div data-hx-select-options="">` — contêiner de opções no popup                                               |
| `data-hx-select-option`  | `HxSelect` | `<span data-hx-select-option="">` — itens de opção individuais no popup                                         |
| `data-hx-select-option-value` | `HxSelect` | `<span data-hx-select-option-value="us">` — o `value` da opção                                             |
| `data-hx-select-input`   | `HxSelect` | `<input data-hx-select-input="">` — a entrada de filtro dentro do popup                                        |

### MSelect

| Atributo                           | Componente  | Uso                                                                        |
|------------------------------------|-------------|------------------------------------------------------------------------------|
| `data-hx-m-select-input-label`     | `HxMSelect` | `<span data-hx-m-select-input-label="">` — span do rótulo selecionado no gatilho |
| `data-hx-m-select-input-label-more`| `HxMSelect` | `<span data-hx-m-select-input-label-more="">` — o badge de excesso `+N`       |
| `data-hx-m-select-input-options`   | `HxMSelect` | `<span data-hx-m-select-input-options="">` — lista de badges no gatilho        |
| `data-hx-m-select-input-options-compact` | `HxMSelect` | presente quando o gatilho renderiza no modo compacto                       |
| `data-hx-m-select-input`           | `HxMSelect` | `<input data-hx-m-select-input="">` — a entrada de filtro dentro do popup       |
| `data-hx-m-select-icon`            | `HxMSelect` | `<button data-hx-m-select-icon="caret-down">` — botão de seta                 |
| `data-hx-m-select-options`         | `HxMSelect` | `<div data-hx-m-select-options="">` — contêiner de opções no popup             |
| `data-hx-m-select-option`          | `HxMSelect` | `<span data-hx-m-select-option="">` — itens de opção individuais no popup       |
| `data-hx-m-select-option-value`    | `HxMSelect` | `<span data-hx-m-select-option-value="us">` — o `value` da opção           |

### Options-Label

| Atributo                         | Componente      | Uso                                                                     |
|----------------------------------|-----------------|---------------------------------------------------------------------------|
| `data-hx-options-label-state`    | `HxOptionsLabel` | `loading` / `no-options` / `no-value` / `option-not-found` / `some-option-not-found` / `option-found` |
| `data-hx-options-label-value`    | `HxOptionsLabel` | o valor vinculado do modelo (valores de array unidos com `,`)                      |
| `data-hx-options-label-separator`| `HxOptionsLabel` | `<span data-hx-options-label-separator="">` — `,` entre rótulos resolvidos  |

### DateTimePicker

| Atributo            | Componente         | Uso                                                                                                   |
|---------------------|--------------------|---------------------------------------------------------------------------------------------------------|
| `data-hx-dtp-icon`  | `HxDateTimePicker` | `<button data-hx-dtp-icon="calendar">` / `<button data-hx-dtp-icon="clear">` — ícones de calendário e limpar |
| `data-hx-dtp-panel` | `HxDateTimePicker` | `<div data-hx-dtp-panel="">` — contêiner do painel do popup                                                    |
| `data-hx-dtp-panel-header` / `-footer` / `-time` | `HxDateTimePicker` | barra de cabeçalho do popup, barra de rodapé (Hoje / limpar / OK), linha de entrada de hora                     |
| `data-hx-dtp-panel-days` / `-months` / `-years` | `HxDateTimePicker` | contêiner do painel de dias / meses / anos                                                  |
| `data-hx-dtp-panel-days-header-separator` | `HxDateTimePicker` | a linha entre o cabeçalho de dias úteis e a grade de dias                                  |
| `data-hx-dtp-panel-weekday-label` | `HxDateTimePicker` | rótulo da coluna de dia útil; o valor é a chave do dia útil (por exemplo `mon`)                            |
| `data-hx-dtp-panel-weekend` | `HxDateTimePicker` | marca colunas de fim de semana e células de dia de fim de semana                                             |
| `data-hx-dtp-panel-btn` | `HxDateTimePicker` | botões de cabeçalho e rodapé: `prev-year`, `prev-month`, `month`, `year`, `next-month`, `next-year`, `today`, `clear`, `confirm` |
| `data-hx-dtp-panel-day-era` / `-month-era` / `-year-era` | `HxDateTimePicker` | span inline dentro do rótulo de uma célula com o nome da era para aquela data         |
| `data-hx-dtp-panel-month-eras` / `-year-eras` | `HxDateTimePicker` | span inline com nomes alternativos de era unidos por ` / ` (fronteiras de era) |
| `data-hx-dtp-panel-day-gregory` / `-month-gregory` / `-year-gregory` | `HxDateTimePicker` | em cada célula da grade; o valor é a chave Gregoriana da célula (dia do mês / mês / número do ano) |
| `data-hx-dtp-panel-day-bc` / `-month-bc` | `HxDateTimePicker` | marca células de BCE nos painéis de dias / meses                                             |
| `data-hx-dtp-panel-day-y10k` / `-month-y10k` | `HxDateTimePicker` | marca células além do ano 9999                                                            |
| `data-hx-dtp-panel-days-visible` / `-months-visible` / `-years-visible` | `HxDateTimePicker` | estado de exibição do painel durante a troca: `hide` / `prepare` / `show`     |
| `data-hx-dtp-panel-state-day` / `-state-month` / `-state-year` | `HxDateTimePicker` | o dia / mês / ano em que o destaque da grade repousa                     |
| `data-hx-dtp-panel-model-day` / `-model-month` / `-model-year` | `HxDateTimePicker` | marca a célula que corresponde ao dia / mês / ano do valor do modelo           |
| `data-hx-dtp-panel-this-month` | `HxDateTimePicker` | marca células de dia pertencentes ao mês exibido                                        |
| `data-hx-dtp-panel-time-input` | `HxDateTimePicker` | uma entrada de parte de hora: o valor é `hour` / `minute` / `second`                                |
| `data-hx-dtp-panel-time-separator` | `HxDateTimePicker` | linha decorativa de 1px no início da linha de hora                                        |
| `data-hx-dtp-panel-time-colon` | `HxDateTimePicker` | o rótulo `:` entre as entradas de parte de hora                                                  |
| `data-hx-dtp-panel-time-has-minute` / `-time-has-second` | `HxDateTimePicker` | presente quando o formato inclui a parte de minuto / segundo              |
| `data-hx-dtp-panel-footer-separator` | `HxDateTimePicker` | elemento separador dentro da barra de rodapé                                                 |

### Button

| Atributo                        | Componente                                                   | Uso                                                                        |
|---------------------------------|-------------------------------------------------------------|------------------------------------------------------------------------------|
| `data-hx-button-variant`        | `HxButton`                                                  | `<button data-hx-button-variant="outline">` — variante da prop `variant`    |
| `data-hx-button-text-uppercase` | `HxButton`                                                  | `<button data-hx-button-text-uppercase="">` — transformação de texto maiúsculo       |
| `data-hx-button-input-embed`    | `HxSelect`, `HxDateTimePicker`                              | `<button data-hx-button-input-embed="">` — botão de ícone incorporado dentro da entrada |
| `data-hx-button-svg-icon`       | `HxActions`, `HxPagination`, `HxSelect`, `HxDateTimePicker` | `<button data-hx-button-svg-icon="">` — botão de ícone apenas SVG                 |

### Actions

| Atributo                  | Componente  | Uso                                                           |
|---------------------------|-------------|-----------------------------------------------------------------|
| `data-hx-actions-options` | `HxActions` | `<div data-hx-actions-options="">` — contêiner de opções no popup |

### Upload

| Atributo                           | Componente                                         | Uso                                                                   |
|------------------------------------|----------------------------------------------------|-------------------------------------------------------------------------|
| `data-hx-upload-trigger`           | `UploadButton`, `UploadGallery`, `UploadDnd` | `<div data-hx-upload-trigger="">` — invólucro do gatilho                     |
| `data-hx-upload-error-msg`         | `HxUploadError`                                    | `<span data-hx-upload-error-msg="">` — mensagem de erro                    |
| `data-hx-upload-dnd-icon`          | `UploadDnd`                                      | `<span data-hx-upload-dnd-icon="">` — ícone de arrastar e soltar                |
| `data-hx-upload-dnd-label`         | `UploadDnd`                                      | `<span data-hx-upload-dnd-label="">` — texto de upload de arrastar e soltar        |
| `data-hx-upload-dnd-desc`          | `UploadDnd`                                      | `<span data-hx-upload-dnd-desc="">` — texto de descrição de arrastar e soltar    |
| `data-hx-upload-dnd-bottom-border` | `UploadDnd`                                      | `<div data-hx-upload-dnd-bottom-border="">` — decoração de borda inferior  |
| `data-hx-upload-files`             | `UploadButton`, `UploadDnd`                    | `<div data-hx-upload-files="">` — contêiner da lista de arquivos                   |
| `data-hx-upload-file`              | `UploadItemGallery`, `UploadItemList`          | `<div data-hx-upload-file="">` — item de arquivo individual                   |
| `data-hx-upload-file-error`        | `UploadItemGallery`, `UploadItemList`          | `<div data-hx-upload-file-error="">` — item de arquivo com erro             |
| `data-hx-upload-file-details`      | `UploadItemList`                                 | `<div data-hx-upload-file-details="">` — seção de detalhes do arquivo           |
| `data-hx-upload-file-name`         | `UploadItemList`                                 | `<span data-hx-upload-file-name="">` — nome do arquivo                        |
| `data-hx-upload-file-ext-name`     | `UploadItemList`                                 | `<span data-hx-upload-file-ext-name="">` — extensão do arquivo               |
| `data-hx-upload-file-size`         | `UploadItemList`                                 | `<span data-hx-upload-file-size="">` — tamanho do arquivo                        |
| `data-hx-upload-file-upload`       | `UploadItemList`, `UploadItemGallery`          | `<button data-hx-upload-file-upload="">` — botão de repetir upload          |
| `data-hx-upload-file-download`     | `UploadItemList`, `UploadItemGallery`          | `<button data-hx-upload-file-download="">` — botão de download            |
| `data-hx-upload-file-preview`      | `UploadItemGallery`                              | `<button data-hx-upload-file-preview="">` — botão de pré-visualização              |
| `data-hx-upload-file-delete`       | `UploadItemList`, `UploadItemGallery`          | `<button data-hx-upload-file-delete="">` — botão de excluir                |
| `data-hx-upload-file-uploading`    | `UploadItemList`                                 | `<span data-hx-upload-file-uploading="">` — ícone de estado de upload        |
| `data-hx-upload-file-action`       | `UploadItemList`                                 | `<span data-hx-upload-file-action="">` — linha que envolve os botões de ação |
| `data-hx-upload-file-percentage`   | `UploadItemGallery`, `UploadItemList`          | `<span data-hx-upload-file-percentage="">` — porcentagem de progresso do upload |
| `data-hx-upload-file-error-msg`    | `UploadItemGallery`, `UploadItemList`          | `<span data-hx-upload-file-error-msg="">` — mensagem de erro por arquivo      |
| `data-hx-upload-file-thumbnail`    | `UploadItemGallery`                              | `<div data-hx-upload-file-thumbnail="">` — contêiner da miniatura          |
| `data-hx-upload-file-icon`         | `UploadItemGallery`                              | `<span data-hx-upload-file-icon="">` — ícone de placeholder de arquivo não imagem  |
| `data-hx-upload-file-image`        | `UploadItemGallery`                              | `<img data-hx-upload-file-image="">` — imagem da miniatura                  |
| `data-hx-upload-gallery-icon`      | `UploadGallery`                                  | `<span data-hx-upload-gallery-icon="">` — ícone do gatilho da galeria          |
| `data-hx-upload-gallery-label`     | `UploadGallery`                                  | `<span data-hx-upload-gallery-label="">` — texto do gatilho da galeria         |
| `data-hx-upload-preview-backdrop`  | `UploadItemGalleryPreview`                       | `<div data-hx-upload-preview-backdrop="">` — backdrop modal             |
| `data-hx-upload-preview-state`     | `UploadItemGalleryPreview`                       | `<div data-hx-upload-preview-state="active">` — estado do modal de pré-visualização     |
| `data-hx-upload-preview-content`   | `UploadItemGalleryPreview`                       | `<div data-hx-upload-preview-content="">` — contêiner de conteúdo da pré-visualização   |
| `data-hx-upload-preview-ratio`     | `UploadItemGalleryPreview`                       | `<div data-hx-upload-preview-ratio="1">` — proporção de zoom da pré-visualização    |
| `data-hx-upload-preview-rect`      | `UploadItemGalleryPreview`                       | `<div data-hx-upload-preview-rect="">` — limites do retângulo de pré-visualização            |
| `data-hx-upload-preview-rect-image`| `UploadItemGalleryPreview`                       | `<div data-hx-upload-preview-rect-image="">` — o elemento da imagem ampliada |
| `data-hx-upload-preview-action`    | `UploadItemGalleryPreview`                       | `<div data-hx-upload-preview-action="">` — linha de ações do rodapé da pré-visualização |

`data-hx-upload-color` não existe mais: o upload agora escreve o `data-hx-color` compartilhado (via a prop `color` pelo seu computador). `data-hx-upload-variant` ainda é escrito a partir da prop `variant`.

### Separator

| Atributo                      | Componente    | Uso                                                             |
|-------------------------------|---------------|-------------------------------------------------------------------|
| `data-hx-separator-direction` | `HxSeparator` | `<div data-hx-separator-direction="dir-x">` — horizontal / vertical |
| `data-hx-separator-size`      | `HxSeparator` | `<div data-hx-separator-size="sm">` — comprimento ou altura da linha       |

### Callout

| Atributo                     | Componente  | Uso                                                          |
|------------------------------|-------------|----------------------------------------------------------------|
| `data-hx-callout-background` | `HxCallout` | `<div data-hx-callout-background="">` — área de fundo        |
| `data-hx-callout-content`    | `HxCallout` | `<div data-hx-callout-content="">` — área de conteúdo              |
| `data-hx-callout-icon`       | `HxCallout` | `<div data-hx-callout-icon="">` — área do ícone                    |

A cor do callout não tem atributo próprio — `kind` resolve para uma cor da paleta, que o componente escreve como
`data-hx-color` em `data-hx-callout-background`.

### Flex / Grid

| Atributo                 | Componente | Uso                                                         |
|--------------------------|-----------|---------------------------------------------------------------|
| `data-hx-flex-direction` | `HxFlex`  | `<div data-hx-flex-direction="dir-x">` — direção linha/coluna |
| `data-hx-flex-wrap`      | `HxFlex`  | `<div data-hx-flex-wrap="">` — quebra habilitada               |
| `data-hx-grid-columns`   | `HxGrid`  | `<div data-hx-grid-columns="12">` — contagem de colunas              |

### Panel

| Atributo                        | Componente               | Uso                                                                   |
|---------------------------------|--------------------------|-------------------------------------------------------------------------|
| `data-hx-panel-collapsible`     | `HxPanel`                | `<div data-hx-panel-collapsible="">` — painel recolhível                |
| `data-hx-panel-collapsed`       | `HxPanel`                | `<div data-hx-panel-collapsed="">` — estado recolhido (via setAttribute) |
| `data-hx-panel-header`          | `HxPanelHeader`          | `<div data-hx-panel-header="">` — contêiner do cabeçalho                      |
| `data-hx-panel-title`           | `HxPanelHeader`          | `<span data-hx-panel-title="">` — texto do título                            |
| `data-hx-panel-collapse-button` | `HxPanelHeader`          | `<button data-hx-panel-collapse-button="">` — alternância de recolher           |
| `data-hx-panel-body`            | `HxPanelBody`, `HxPanel` | `<div data-hx-panel-body="">` — contêiner do corpo                          |

### Tabs

| Atributo                               | Componente                 | Uso                                                                                   |
|----------------------------------------|----------------------------|-----------------------------------------------------------------------------------------|
| `data-hx-tabs-active-mark`             | `HxTabs`                   | `el.setAttribute('data-hx-tabs-active-mark', '')` — marca a posição do indicador da aba ativa |
| `data-hx-tabs-active-index`            | `HxTabs`                   | `el.setAttribute('data-hx-tabs-active-index', '2')` — índice da aba ativa                  |
| `data-hx-tab-active`                   | `HxTabHeader`, `HxTabBody` | `el.setAttribute('data-hx-tab-active', '')` — marcador da aba ativa                         |
| `data-hx-tabs-header`                  | `HxTabsHeader`             | `<div data-hx-tabs-header="">` — contêiner de cabeçalhos de abas                                  |
| `data-hx-tab-header`                   | `HxTabHeader`              | `<div data-hx-tab-header="">` — cabeçalho de aba individual                                   |
| `data-hx-tabs-body`                    | `HxTabsBody`               | `<div data-hx-tabs-body="">` — contêiner de corpos de abas                                     |
| `data-hx-tab-body`                     | `HxTabBody`                | `<div data-hx-tab-body="">` — corpo de aba individual                                       |
| `data-hx-tab-mark`                     | `HxTabHeader`, `HxTabBody` | `<div data-hx-tab-mark="0">` — marcador de índice da aba                                         |
| `data-hx-tab-index`                    | `HxTabHeader`, `HxTabBody` | `<div data-hx-tab-index="0">` — índice da aba                                               |
| `data-hx-tabs-header-active-indicator` | `HxTabsHeader`             | `<div data-hx-tabs-header-active-indicator="">` — indicador de sublinhado da aba ativa        |
| `data-hx-tabs-header-more-tab`         | `HxTabsHeader`             | `<div data-hx-tabs-header-more-tab="">` — aba "mais" de excesso                           |
| `data-hx-tabs-state-indicator`         | `HxTabs` (interno)        | `<div data-hx-tabs-state-indicator="">` — elemento de estado interno dentro do conteúdo; carrega `data-hx-tabs-active-mark` / `data-hx-tabs-active-index` |

### Pagination

| Atributo                               | Componente     | Uso                                                              |
|----------------------------------------|----------------|--------------------------------------------------------------------|
| `data-hx-pagination-total-pages`       | `HxPagination` | `<span data-hx-pagination-total-pages="10">` — total de páginas         |
| `data-hx-pagination-total-items`       | `HxPagination` | `<span data-hx-pagination-total-items="">` — exibição do total de itens   |
| `data-hx-pagination-total-items-key1`  | `HxPagination` | `<span data-hx-pagination-total-items-key1="">` — chave i18n "Total" |
| `data-hx-pagination-total-items-key2`  | `HxPagination` | `<span data-hx-pagination-total-items-key2="">` — chave i18n "Items" |
| `data-hx-pagination-page-size`         | `HxPagination` | `<span data-hx-pagination-page-size="">` — seletor de tamanho de página      |
| `data-hx-pagination-page-number`       | `HxPagination` | `<div data-hx-pagination-page-number="">` — número da página atual    |
| `data-hx-pagination-page-number-slash` | `HxPagination` | `<span data-hx-pagination-page-number-slash="">` — chave i18n "/"    |
| `data-hx-pagination-total-comma-key`   | `HxPagination` | `<span data-hx-pagination-total-comma-key="">` — chave i18n ","      |
| `data-hx-pagination-page-size-value`   | `HxPagination` | `<span data-hx-pagination-page-size-value="">` — valor do tamanho de página   |
| `data-hx-pagination-per-page-key`      | `HxPagination` | `<span data-hx-pagination-per-page-key="">` — chave i18n "/ Page"    |
| `data-hx-pagination-total-items-value` | `HxPagination` | `<span data-hx-pagination-total-items-value="">` — contagem total     |
| `data-hx-pagination-previous-page`     | `HxPagination` | `<button data-hx-pagination-previous-page="">` — página anterior         |
| `data-hx-pagination-next-page`         | `HxPagination` | `<button data-hx-pagination-next-page="">` — próxima página             |
| `data-hx-pagination-loading`           | `HxPagination` | `<div data-hx-pagination-loading="">` — overlay de carregamento             |
| `data-hx-pagination-loading-position`  | `HxPagination` | `"start"` / `"end"` — posição do indicador giratório                               |
| `data-hx-pagination-loading-state`     | `HxPagination` | `"on"` — overlay ativo enquanto um callback de alteração está em andamento        |

### Overlay

| Atributo                    | Componente          | Uso                                                                               |
|-----------------------------|---------------------|-------------------------------------------------------------------------------------|
| `data-hx-overlay-backdrop`  | `HxOverlayBackdrop` | `<div data-hx-overlay-backdrop="">` — elemento de backdrop                              |
| `data-hx-overlay-state`     | `HxOverlayBackdrop` | `<div data-hx-overlay-state="active">` — estado da animação do overlay (via setAttribute) |
| `data-hx-toast-container`   | `HxToast`           | `<div data-hx-toast-container="">` — invólucro do conteúdo do toast                          |
| `data-hx-toast-content`     | `HxToast`           | `<div data-hx-toast-content="">` — linha de ícone + mensagem                               |
| `data-hx-toast-content-icon` | `HxToast`          | `<span data-hx-toast-content-icon="">` — ícone de tipo                                  |
| `data-hx-toast-content-message` | `HxToast`       | `<span data-hx-toast-content-message="">` — texto da mensagem                            |
| `data-hx-toast-buttons`     | `HxToast`           | `<div data-hx-toast-buttons="">` — linha de botões do rodapé                               |
| `data-hx-toast-dismiss-bar` | `HxToast`           | `<div data-hx-toast-dismiss-bar="">` — barra de progresso de dispensa automática                    |
| `data-hx-toast-dismiss`     | `HxToast`           | `el.setAttribute('data-hx-toast-dismiss', 'dismissing')` — estado da animação de dispensa  |
| `data-hx-alert-container`   | `HxAlert`           | `<div data-hx-alert-container="">` — invólucro do conteúdo do alerta                          |
| `data-hx-alert-content`     | `HxAlert`           | `<div data-hx-alert-content="">` — linha de ícone + mensagem                               |
| `data-hx-alert-content-icon` | `HxAlert`          | `<span data-hx-alert-content-icon="">` — ícone do tipo                                  |
| `data-hx-alert-content-message` | `HxAlert`       | `<span data-hx-alert-content-message="">` — texto da mensagem                            |
| `data-hx-alert-buttons`     | `HxAlert`           | `<div data-hx-alert-buttons="">` — linha de botões do rodapé                               |
| `data-hx-dialog`            | `HxDialog`          | `<div data-hx-dialog="">` — marcador de diálogo                                           |
| `data-hx-drawer`            | `HxDrawer`          | `<div data-hx-drawer="">` — marcador de gaveta                                           |

### Popup

| Atributo                         | Componente         | Uso                                                                                |
|----------------------------------|--------------------|--------------------------------------------------------------------------------------|
| `data-hx-popup-state`            | `HxPopup`          | `<div data-hx-popup-state="active">` — estado do ciclo de vida do popup (via setAttribute)      |
| `data-hx-popup-avoid-transition` | `HxPopup`          | `el.setAttribute('data-hx-popup-avoid-transition', '')` — pula a animação de abrir/fechar |
| `data-hx-popup-for-select`       | `HxSelect`         | `<div data-hx-popup-for-select="">` — com escopo no popup de select                         |
| `data-hx-popup-for-m-select`     | `HxMSelect`        | `<div data-hx-popup-for-m-select="">` — com escopo no popup de m-select                     |
| `data-hx-popup-for-actions`      | `HxActions`        | `<div data-hx-popup-for-actions="">` — com escopo no popup de actions                       |
| `data-hx-popup-for-dtp`          | `HxDateTimePicker` | `<div data-hx-popup-for-dtp="">` — com escopo no popup do seletor de datetime                   |
| `data-hx-popup-for-table-sort`   | `HxTable`          | `<div data-hx-popup-for-table-sort="">` — com escopo no popup de ordenação da tabela             |
| `data-hx-popup-for-table-filter` | `HxTable`          | `<div data-hx-popup-for-table-filter="">` — com escopo no popup de filtro da tabela         |

### Table

| Atributo | Componente | Uso |
|-----------|-----------|-------|
| `data-hx-table` | `HxTable` | `<div data-hx-table="">` — marcador do componente |
| `data-hx-table-layout` | `HxTableLayout` | contêiner grid-template |
| `data-hx-table-header` / `data-hx-table-body` | `HxTableHeader` / `HxTableBody` | contêineres de cabeçalho / corpo |
| `data-hx-table-header-cell` / `data-hx-table-body-cell` | componentes de célula | células individuais de cabeçalho / corpo |
| `data-hx-table-header-start-row` / `-start-column` / `-end-row` / `-end-column` | células de cabeçalho | posicionamento da célula na grade |
| `data-hx-table-body-start-row` / `-start-column` / `-end-row` / `-end-column` | células de corpo | posicionamento da célula na grade |
| `data-hx-table-cell-start-row` / `-start-column` / `-end-row` / `-end-column` | todas as células | valores de posicionamento na grade (números de linha / coluna); o cálculo de deslocamento sticky os lê |
| `data-hx-table-cell-sticky` / `-sticky-left` / `-sticky-right` / `-sticky-top` | células | marcadores de borda sticky |
| `data-hx-table-cell-first-sticky-right` / `-last-sticky-left` | células | a primeira / última coluna do intervalo sticky; onde a sombra da borda sticky é desenhada |
| `data-hx-table-cell-block-end` / `-inline-end` | células de corpo | última linha / última coluna do bloco do corpo; placeholders de simetria para estilização de borda |
| `data-hx-table-cell-last-row` | células de corpo | presente nas células da última linha do corpo |
| `data-hx-table-cell-z-index` | células de corpo | valor de ordem de empilhamento para células sticky |
| `data-hx-table-cell-row-grid-line` / `-column-grid-line` | células | visibilidade das linhas de grade |
| `data-hx-table-cell-odd-row` / `-even-row` / `-stripe-row` | células | listras de linha |
| `data-hx-table-body-nested-cell` / `-nested-row-expanded` | células de corpo | estado de linha aninhada |
| `data-hx-table-nested-row-collapsed` / `-nested-row-expanded` | linhas de corpo | marcador de linha aninhada recolhida / expandida no invólucro da linha |
| `data-hx-table-body-group-cell` / `-group-full-line-cell` | células de corpo | linhas de grupo |
| `data-hx-table-nested-row-operator` / `-operator-expand` / `-operator-collapse` | operador de linha aninhada | botão expandir/recolher |
| `data-hx-table-row-index` / `-row-index-label` / `-row-number` | coluna de índice de linha | numeração de linhas |
| `data-hx-table-header-assist-empty-cell` / `data-hx-table-body-assist-empty-cell` | célula preenchida automaticamente | placeholders para lacunas |
| `data-hx-table-body-no-data-cell` | corpo vazio | célula "sem dados" |
| `data-hx-table-toolbar` | `HxTableToolbar` | contêiner da barra de ferramentas; renderiza apenas quando ordenação/filtro/fuzzy é declarado |
| `data-hx-table-toolbar-criteria` / `-criteria-spacer` | `HxTableToolbarCriteria` | linha de critérios (entrada fuzzy + botões de ordenação/filtro) e seu espaçador flexível |
| `data-hx-table-toolbar-criteria-applied` | `HxTableToolbarCriteriaApplied` | linha de critérios aplicados (renderiza quando critérios de ordenação/filtro estão ativos) |
| `data-hx-table-toolbar-fuzzy` | `HxTableToolbarFuzzyInput` | a entrada de filtro fuzzy |
| `data-hx-table-toolbar-button` | botões da barra de ferramentas | o valor é `sort` / `filter` / `clear-criteria` |
| `data-hx-table-toolbar-applied-sort` | linha aplicada | um badge de critério de ordenação aplicado (ícone asc/desc) |
| `data-hx-table-toolbar-applied-filter` / `-applied-filter-method` | linha aplicada | um badge de critério de filtro aplicado e seu rótulo de método |
| `data-hx-table-sort-columns` / `-sort-column` | popup de ordenação | contêiner da lista ordenada de colunas / uma linha por coluna de ordenação |
| `data-hx-table-sort-column-index` / `-sort-column-key` / `-sort-column-button` | popup de ordenação | índice da linha, chave da coluna e alternância asc/desc |
| `data-hx-table-sort-more-column` / `-no-sort-column` | popup de ordenação | select de adicionar coluna / rótulo de estado vazio |
| `data-hx-table-sort-button` / `-sort-operators` | popup de ordenação | linha de botões confirmar/cancelar/limpar |
| `data-hx-active` | popup de ordenação | marca a direção asc/desc ativa em uma linha de ordenação |
| `data-hx-table-filter-columns` / `-filter-column` | popup de filtro | contêiner da lista ordenada de colunas / uma linha por coluna de filtro |
| `data-hx-table-filter-column-index` / `-filter-column-key` / `-filter-column-method` / `-filter-column-value` | popup de filtro | índice da linha, chave da coluna, seletor de método, editor de valor |
| `data-hx-table-filter-column-button` | popup de filtro | botão de limpar por linha |
| `data-hx-table-filter-more-column` / `-no-filter-column` | popup de filtro | select de adicionar coluna / rótulo de estado vazio |
| `data-hx-table-filter-button` / `-filter-operators` | popup de filtro | linha de botões confirmar/cancelar/limpar |
| `data-hx-table-footer` / `-footer-spreader` | `HxTableFooter` | rodapé e espaçador |
| `data-hx-table-content` / `-content-layout` / `-content-sticky` / `-content-v-scroll` | área de conteúdo | estado de rolagem/sticky |

### Tooltip

| Atributo | Componente | Uso |
|-----------|-----------|-------|
| `data-hx-tooltip` | `HxTooltip` | marcador raiz |
| `data-hx-tooltip-content` | `HxTooltip` | elemento de conteúdo |
| `data-hx-tooltip-arrow` | `HxTooltip` | elemento de seta |
| `data-hx-tooltip-handle` | `HxTooltip` | id do handle da instância, escrito no `[data-hx-portal-root]` do tooltip |
| `data-hx-tooltip-position` | `HxTooltip` | posição resolvida |
| `data-hx-tooltip-status` | `HxTooltip` | `prepare` / `ready` / `located` / `hidden` |
| `data-hx-tooltip-trigger-rtl` | `HxTooltip` | direção do gatilho é RTL |
| `data-hx-tooltip-podium` | qualquer componente com uma prop `tooltip` | escrito por `usePropsToDomExpose` em elementos portadores de tooltip; um hover de tooltip interno interrompe a propagação no pódio mais próximo |

### Temporários

| Atributo                                  | Componente  | Uso                                                                                                                                      |
|-------------------------------------------|------------|--------------------------------------------------------------------------------------------------------------------------------------------|
| `data-hx-select-option-temporary-display` | `HxSelect` | `el.setAttribute('data-hx-select-option-temporary-display', 'block')` — salva o valor original de display antes de ocultar uma opção durante o filtro |
| `data-hx-m-select-option-temporary-display` | `HxMSelect` | o mesmo mecanismo do `HxSelect`, para o popup de multisseleção                                                                               |
| `data-hx-temporary-paralysis` | `HxPagination` (define), `HxSelect` (respeita) | bloqueia os pontos de ativação de um select sem um estado visual desabilitado — veja [Conceitos comuns](/components/common#temporary-paralysis) |
| `data-hx-aemt-<event>` | proteção de evento repetido do `DOMUtils` | atributo transitório mantido enquanto um handler protegido roda (`data-hx-aemt-suppress-error-report=""` opta por não receber o relatório de erro de timeout) — veja [Utilitários](/components/utilities#repeated-event-guard) |

---

## Atributos definidos pelo usuário

Atributos que você mesmo passa para optar por estilização ou comportamento compartilhados. Alguns deles (por exemplo os
atributos de rótulo incorporado abaixo) também são definidos internamente pelos componentes para sua própria marcação, mas os
computadores compartilhados de atributos de dados não os adicionam ao conteúdo do usuário. Passe-os como props no elemento que você
quer afetar e os computadores compartilhados de atributos de dados os encaminham ao DOM sem alteração.

| Atributo                         | Uso                                    |
|----------------------------------|------------------------------------------|
| `data-hx-svg-icon-animation`     | Controle de animação do ícone                   |
| `data-hx-button-min-width`       | Largura mínima personalizada de botão              |
| `data-hx-label-check-msg`        | Texto da mensagem de verificação de validação            |
| `data-hx-label-svg-icon`         | Indicador de ícone do rótulo; combine com `data-hx-label-input-embed` para rótulos de ícone dentro de entradas (não adicione marcadores de prefixo/sufixo a rótulos de ícone) |
| `data-hx-label-input-embed`      | Incorpora um `HxLabel` dentro de um `prefix`/`suffix` de entrada; combina com `data-hx-label-svg-icon` e os marcadores de lado abaixo |
| `data-hx-label-input-prefix`     | Marca um rótulo de texto incorporado como parte de um `prefix` de entrada (requer `data-hx-label-input-embed`); adiciona padding horizontal padrão de 8px, 4px no lado voltado para o ícone ao lado de um rótulo de ícone, e remove o padding esquerdo duplicado de todo rótulo de texto de prefixo subsequente |
| `data-hx-label-input-suffix`     | Marca um rótulo de texto incorporado como parte de um `suffix` de entrada (requer `data-hx-label-input-embed`); adiciona padding horizontal padrão de 8px, 4px no lado voltado para o ícone ao lado de um rótulo de ícone, e remove o padding esquerdo duplicado de todo rótulo de texto de sufixo subsequente |
| `data-hx-margin-t`               | Margem superior personalizada                        |
| `data-hx-margin-r`               | Margem direita personalizada                      |
| `data-hx-margin-b`               | Margem inferior personalizada                     |
| `data-hx-margin-l`               | Margem esquerda personalizada                       |
| `data-hx-flex-cell-grow`         | Fator de crescimento de célula flex                    |
| `data-hx-align-self`             | Autoalinhamento de célula Flex / Grid          |
| `data-hx-grid-cell-row`          | Início de linha da célula Grid                      |
| `data-hx-grid-cell-rows`         | Span de linhas da célula Grid                       |
| `data-hx-grid-cell-col`          | Início de coluna da célula Grid                   |
| `data-hx-grid-cell-cols`         | Span de colunas da célula Grid                    |
| `data-hx-justify-self`           | Autojustificação de célula Grid             |
| `data-hx-first-element`          | Alvo de foco definido pelo usuário para um overlay     |

---

## Estilização com atributos de dados

Como cada componente expõe seu estado por atributos `data-hx-*`, você pode visar um estado preciso diretamente em CSS:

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

O marcador de tipo do componente (`data-hx-button`, `data-hx-input`, …) é sempre escrito no elemento raiz do componente, então é uma âncora de seletor confiável.
