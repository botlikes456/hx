# Conceitos comuns

Padrões compartilhados que se aplicam a todos os componentes Hx: configuração global, contextos, convenção de estilização, encaminhamento de eventos nativos e tipos compartilhados de opções.

---

## Configuração global

Cada grupo de componentes expõe uma função `configHx*()`. Os padrões são lidos no momento da renderização (não capturados em closures), então a configuração se aplica globalmente e imediatamente.

```ts
import {
  configHxRoot,
  configHxCallout,
  configHxButton,
  configHxInput,
  configHxFormatInput,
  configHxSelect,
  configHxTextarea,
  configHxCheckbox,
  configHxMCheckbox,
  configHxMRadio,
  configHxMSelect,
  configHxRadio,
  configHxOptionsLabel,
  configHxBadge,
  configHxBox,
  configHxFlex,
  configHxGrid,
  configHxLabel,
  configHxSeparator,
  configHxPanel,
  configHxPagination,
  configHxTabs,
  configHxTable,
  configHxDateTimePicker,
  configHxUpload,
  configHxOverlay,
  configHxWithCheck,
  configHxWithCheckContext,
  configHxActions,
  configHxButtonBar,
  configHxTooltip,
  configHxWithPopup,
} from '@hxbl/components';
```

Para um único ponto de entrada, `HxSettings.setup(settings)` aceita um objeto indexado pelo nome do grupo (`root`, `overlay`, `tooltip`, `withCheck`, `withCheckContext`, `withPopup`, …) e chama as funções `configHx*` correspondentes.

### Formatos de modelo

`configHxRoot()` também define padrões globais de formato para a exibição de valores de modelo:

```ts
configHxRoot({
  datetimeValueFormat: 'y/m/dTh:n:s',  // default: year-month-day Thour:min:sec
  dateValueFormat: 'y/m/d',            // default: year-month-day
  timeValueFormat: 'h:n:s',            // default: hour:min:sec
});
```

---

## Contextos e tema

| Exportação | Propósito |
|--------|---------|
| `HxRoot` / `useHxContext` | Raiz do app; fornece suporte a interposição de `$model`, tema, idioma, overlay, tooltip, hierarquia, o registro de verificações `checks` e as flags globais de reset; renderiza `data-hx-root` com um `data-hx-root-handle` único |
| `HxThemeProvider` / `useHxTheme` | Controle de tema: `initialize`, `switchTo`, `light`, `dark`, `system`, `clear`, `current`, `currentForDOM`. A troca escreve `data-hx-theme` nos nós de raiz/portal e não re-renderiza os filhos |
| `HxLanguageProvider` / `useHxLanguage` | Controle de idioma (veja [I18n](/components/i18n)) |
| `HxOverlayProvider` / `useHxOverlay` | `show(id, $model, callback)` para modelos de overlay (veja [Overlay](/components/overlay)) |
| `HxOverlayTemplateProvider` / `useHxOverlayTemplate` | Registro de instâncias por modelo e conclusão de ocultação |
| `HxOverlayInstanceProvider` / `useHxOverlayInstance` | `getHandle()` e `hide` por instância; a partir de qualquer contexto via `findClosestHxOverlayInstance(useHxContext())` |
| `HxHierarchyProvider` | Envolve um contexto de componente na cadeia de ancestrais (espelha a árvore React); com `useHxHierarchy` / `useHxHierarchyBound` e os localizadores DOM (veja [Hooks](/components/hooks#usehxhierarchy)) |
| `HxTooltipProvider` / `useHxTooltip` | Portal e ciclo de vida do tooltip (veja [Tooltip](/components/tooltip)) |

O `HxRoot` já aninha os provedores de tema, idioma, overlay e tooltip; renderize os provedores individuais apenas ao construir fora dele.

## Tooltip (acessório)

Tooltips são um acessório, não um componente independente. Qualquer componente que aceite props comuns pode anexar um pela prop compartilhada `tooltip`; `usePropsToDomExpose` conecta `onMouseEnter` / `onMouseLeave` (apenas hover, não foco). Para controle total, os componentes usam o contexto de tooltip (`useHxTooltip`).

```tsx
<HxButton text="Hover" tooltip="A short hint" />
<HxButton text="Hover" tooltip={{ content: 'Below', position: 'bottom' }} />
```

Veja [Tooltip](/components/tooltip) para as 12 posições, a API de contexto e os padrões de `configHxTooltip`.

---

## Convenção de estilização

Os componentes usam atributos `data-*` para estilização — sem CSS-in-JS. Todos os tokens de design ficam em `src/styles/variables/`, divididos por categoria e agregados por `variables/index.css`. Os estilos dos componentes são organizados como regras compartilhadas em `src/styles/common/` mais módulos por componente em `src/styles/components/<name>/`; cada módulo define as variáveis de slot de estilização (`--hx-*-this` / `--hx-*-this-default`) que as regras compartilhadas consomem, de modo que um pai ou consumidor substitui um único aspecto de um componente definindo um slot em vez de reestilizar seus internos.

```html
<button data-hx-button data-hx-color="primary" data-hx-variant="solid">...</button>
```

Valores como `HxColor`, `HxSize`, `HxDirection` etc. são uniões de literais de string que mapeiam diretamente para propriedades personalizadas CSS.

### Camada de cascata

Toda folha de estilos é importada para a camada de cascata `hx`: `src/styles/index.css` importa cada arquivo com `layer(hx)`, e o `hx-components.css` compilado é distribuído como um único bloco `@layer hx { ... }`. Estilos de aplicação fora de camadas, portanto, sempre vencem os estilos hx, independentemente da especificidade do seletor — substituir uma regra de componente não exige nem `!important` nem um seletor mais forte.

```css
/* Unlayered rule, wins over any hx rule of the same property */
.my-button {
  text-transform: none;
}
```

Os tokens de design seguem a mesma regra: declarar um token em CSS fora de camadas substitui o padrão hx. Tokens de fonte de componentes (`--hx-button-font-family`, `--hx-input-font-family`, ...) têm padrão `--hx-font-family`, e cada declaração `font-family` consome seu token como toda a pilha de fontes, então inclua uma família genérica (como `system-ui`) no valor do token ao substituí-lo.

### Reset global

A biblioteca só reseta o que é dela. `box-sizing: border-box` e `div { position: relative }` são restritos às árvores `[data-hx-root]` e `[data-hx-portal-root]`, então a página hospedeira mantém seu próprio modelo de caixa.

O reset de `html` e `body` é controlado pelo atributo `data-hx-reset-styles`:

| Elemento | Atributo | Alternado por |
|---------|-----------|------------|
| `<html>` | `data-hx-reset-styles` | prop `resetHtmlStyles` do `HxRoot` |
| `<body>` | `data-hx-reset-styles` | prop `resetBodyStyles` do `HxRoot` |

Ambos têm padrão `true`. Desative por provedor ou globalmente:

```tsx
<HxRoot resetHtmlStyles={false} resetBodyStyles={false}>
  <App />
</HxRoot>
```

```ts
configHxRoot({ resetHtmlStyles: false, resetBodyStyles: false });
```

---

## Encaminhamento de eventos DOM nativos

Todos os componentes encaminham eventos DOM nativos ao elemento HTML subjacente. Eventos não consumidos internamente são repassados. Categorias de eventos suportadas por tipo de elemento:

| Elemento | Eventos |
|---------|--------|
| `<button>` | `onClick`, `onMouseDown/Up/Enter/Leave/Move/Over/Out`, `onKeyDown/Up/Press`, `onFocus`, `onBlur`, `onTouchStart/End/Move`, `onPointerDown/Up/Enter/Leave` |
| `<input>` | Todos os acima + `onChange`, `onInput`, `onBeforeInput`, `onCompositionStart/End/Update` |
| `<textarea>` | O mesmo que `<input>` |
| `<div>`, `<span>` | `onClick`, `onMouseDown/Up/Enter/Leave/Move/Over/Out`, `onKeyDown/Up`, `onFocus`, `onBlur`, `onScroll`, `onTouchStart/End/Move`, `onPointerDown/Up/Enter/Leave` |
| `<svg>` | Todos os eventos padrão de ponteiro/foco de SVG |

---

## Paralisia temporária

Um nome de atributo deliberadamente estranho que bloqueia um controle para uma operação curta:

```tsx
el.setAttribute('data-hx-temporary-paralysis', '');
```

Somente o `HxSelect` atualmente o respeita. Enquanto o atributo estiver presente, a
entrada do select ignora ativação por ponteiro, ativação por teclado e o botão
de limpar, então o dropdown não pode ser aberto. Não é um estado visual `disabled` —
o controle mantém sua aparência e foco — e ele protege apenas os pontos de
entrada: um popup já aberto está fora de seu alcance.

O `HxPagination` define o atributo em ambos os seus selects enquanto uma requisição
de página ou tamanho de página está em andamento, para que um select não possa iniciar
uma segunda requisição. Use-o apenas quando um controle precisar ser bloqueado sem
alterar seu estado `$disabled`; a desativação regular ainda deve usar `$disabled`.

---

## Opções de select

O sistema de opções (`HxSelectOptions`) é compartilhado por `HxSelect`, `HxMSelect`, `HxMCheckbox` e `HxMRadio`.

### HxSelectOption

```ts
interface HxSelectOption<V = any, T extends object = object> {
  value: V;
  label: ReactNode;
  selectedLabel?: ReactNode;          // label shown after selection
  $visible?: VisiblePropValue<T>;     // boolean, function, or monitor — same forms as $visible; invisible options don't render
  $disabled?: DisabledPropValue<T>;   // boolean, function, or monitor — same forms as $disabled
}
```

Não há campo `disabled` nem assinatura de índice aberta.

### HxSelectOptions (tipo união)

```ts
type HxSelectOptions<T extends object, V = any> =
  | Array<HxSelectOption<V>>
  | ((model: HxObject<T> | null | undefined, context: HxContext) => Array<HxSelectOption<V>>)
  | ((model: HxObject<T> | null | undefined, context: HxContext) => Promise<Array<HxSelectOption<V>>>);
```

A forma de função recebe o modelo e o contexto, **não** uma string de busca. Uma vez que as opções são carregadas, a filtragem é do lado do cliente sobre os rótulos; alterar o filtro não reconsulta.

```tsx
const opts = [
  { value: 'us', label: 'United States' },
  { value: 'cn', label: 'China' },
];

<HxSelect options={opts} />
<HxMCheckbox options={async (model, context) => fetchOptions(model, context)} />
<HxMRadio options={opts} />
```

Props relacionadas compartilhadas por esses consumidores: `optionsDependsOn` (atualiza quando o(s) caminho(s) informado(s) mudarem) e `onOptionsChange` (`'none' | 'clear' | (options) => HxSelectOption | undefined`, padrão `'clear'`).
