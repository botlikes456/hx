# @hxbl/page

`@hxbl/page` é uma DSL de páginas pequena e legível para o sistema de design HX. Uma página é escrita como uma árvore simples, então o código na tela tem a mesma forma que a página na tela. Os construtores retornam objetos simples e nunca renderizam nada por conta própria; `renderRoot` valida a árvore e a renderiza pelos mesmos componentes React HX documentados em [`@hxbl/components`](/components/overview).

```tsx
import '@hxbl/components/hx-components.css';
import {page, flex, button, renderRoot} from '@hxbl/page';

const ordersPage = page.flex.vertical(
	{gapY: 'md'},
	[
		flex.horizontal([
			button('New order', {color: 'primary'}),
			button('Export')
		])
	]
);

const element = renderRoot(ordersPage);
```

## Instalação

```bash
pnpm add @hxbl/page
```

`@hxbl/components` e `@hxbl/data` são trazidos automaticamente como dependências de runtime. Importe a folha de estilos dos componentes uma vez na entrada do seu app, por exemplo `import '@hxbl/components/hx-components.css';`. A DSL de páginas renderiza componentes HX mas não empacota o CSS deles.

## Início rápido

O exemplo constrói uma raiz de coluna flex com uma linha de ações e a renderiza com `renderRoot`. `renderRoot` valida a árvore, a renderiza e envolve o resultado em `HxRoot`, então o elemento retornado pode ser montado diretamente. Use `renderPage` quando a aplicação já fornece um `HxRoot`.

## Escolhendo o layout da página

A raiz da página deve escolher primeiro seu modo de layout:

```ts
page.flex.vertical({gapY: 'md'}, [...]);   // flex column
page.flex.horizontal({gapX: 'md'}, [...]); // flex row
page.grid({gapX: 'md'}, [...]);            // 12-column grid by default
page.grid.c15([...]);                      // 15-column grid
```

Todo construtor recebe as opções do pai primeiro e os filhos por último. Qualquer uma das partes pode ser omitida, então `page.flex.vertical([...])`, `page.flex.vertical({gapY: 'md'})` e `page.flex.vertical({gapY: 'md'}, [...])` são todos válidos.

`page.flex` e `page.grid` constroem os mesmos nós `$hx-flex` e `$hx-grid` que os construtores aninhados `flex` e `grid`; a única diferença é o marcador `data-hx-page` que adicionam ao nó raiz. A raiz da página é simplesmente o nó flex ou grid mais externo — não há um tipo de nó de página separado.

## Opções, props e grupos

O objeto de opções achata as props do componente no nível superior (`gapX`, `alignItems`, `$visible`, `$model`, ...). Atributos DOM, CSS, handlers de eventos e o tooltip são grupos separados:

```ts
flex.vertical(
	{
		gapY: 'md',
		$attrs: {'data-testid': 'orders', className: 'orders'},
		$style: {minHeight: '100vh'},
		$events: {onClick: (event, model, context) => (void 0)},
		$tooltip: {content: 'Orders', position: 'top'}
	},
	[...]
);
```

- `$attrs` — atributos DOM de repasse, incluindo valores `data-*` reativos.
- `$style` — CSS inline.
- `$events` — handlers `onXxx` com a assinatura `(event, model, context)`.
- `$tooltip` — texto, um nó de página ou `{content, position, showDelay, hideDelay}`.

Todo nó aceita os grupos que seu elemento renderizado suporta; veja [Conceitos](/page/concepts) para as regras completas e as props compartilhadas com prefixo `$`.

## Catálogo de nós

| Nó | Significado |
| --- | --- |
| `page.flex.vertical(children)` ou `(options, children)` | Página flex disposta de cima para baixo. |
| `page.flex.horizontal(children)` ou `(options, children)` | Página flex disposta da esquerda para a direita. |
| `page.grid(children)` ou `(options, children)` | Página grid; `page.grid.c12/c15/c16` fixa a contagem de colunas. |
| `flex` / `flex.horizontal` / `flex.vertical` | Contêiner flex aninhado. |
| `grid` / `grid.c12` / `grid.c15` / `grid.c16` | Contêiner grid aninhado. |
| `box` | Contêiner de agrupamento estilizado com propagação de modelo. |
| `panel` | Painel recolhível com cabeçalho e corpo em grid. |
| `separator` | Divisor horizontal/vertical. |
| `basic(tag, options?, children?)` | Elemento básico semântico (`div`, `section`, `h1`-`h6`, listas, ...) ou `fragment`. |
| `icon(name, options?)` | Preset de ícone SVG integrado. |
| `label(text?, options?)` / `badge(text?, options?)` | Rótulo de texto e badge (vinculável a modelo, com i18n/formatação). |
| `callout({kind, message, ...})` / `callout.<kind>({message, ...})` | Faixa de callout com ícone + mensagem; `callout.info/success/question/warn/error` fornecem tipos predefinidos. |
| `optionsLabel({options, $field, ...})` | Texto de exibição da(s) opção(ões) selecionada(s). |
| `button(text, options?)` | Botão; `text` é uma string, nó React ou nó de página. |
| `actions({tailing, ...})` | Menu suspenso de ações com suporte nativo a popup/teclado. |
| `buttonBar` / `buttonBar.compact` | Barra de botões com grupos leading/tailing. |
| `input(options)` / `input.text(options)` / `input.pwd(options)` | Entrada de texto/senha vinculada a `$model`/`$field`. |
| `input.number(pattern, options)` / `input.integer(pattern, options)` / `input.datetime(pattern, options)` | Entrada formatada de número, inteiro ou datetime; padrões de datetime são donos de `valueFormat`, `defaultValue` e `charPlaceholderOnEmpty`. |
| `textarea(options)` | Entrada de texto multilinha. |
| `checkbox(text?, options?)` / `radio(text?, options?)` | Controles únicos checkbox/radio. |
| `mCheckbox` / `mRadio` / `select` / `mSelect` | Multi-controles e dropdowns baseados em opções com opções estáticas/síncronas/assíncronas. |
| `datetime({...})` / `date({...})` / `time({...})` | Seletores de data-hora, data e hora com popup de calendário/hora; padrões de exibição `@d/ymd :hns`, `@d/ymd` e `@d:hns`. |
| `upload({upload, download, ...})` | Upload de botão, arrastar e soltar ou galeria. |
| `tabs({content, ...})` | Abas com cabeçalhos/corpos de conteúdo de página. |
| `table({headers, columns, ...})` | Tabela de dados com ordenação, filtragem, busca fuzzy, paginação e ações de rodapé. |
| `pagination(options)` | Controle de paginação com vinculação de modelo e callbacks. |
| `overlay`, `dialog`, `drawer`, `alert`, `toast` | Modelos de overlay com um id único; atalhos de handle nomeado fixam o id no nome do método, e presets usam handles aninhados ou um `id` explícito em chamadas diretas. |
| `hxc(component, options?, children?)` | Mecanismo de escape para um componente React HX com props compartilhadas de página. |
| `rc(type, props?, children?)` | Mecanismo de escape avançado para componentes/tags React padrão. |

## Mapa da documentação

| Área | Página | Conteúdo |
| --- | --- | --- |
| Guia | [Overview](/page/overview) | Instalação, início rápido, raízes de layout, catálogo de nós. |
| Guia | [Concepts](/page/concepts) | Árvores de dados simples, props compartilhadas, vinculação de modelo, validação e renderização. |
| Layout | [Layout](/page/layout) | `flex`, `grid`, `box`, `panel`, `separator`, `basic`, `icon`, tokens de layout. |
| Exibição | [Display](/page/display) | `label`, `badge`, `callout`, `optionsLabel`. |
| Formulário | [Form Inputs](/page/form-inputs) | `input`, format inputs, `textarea`, `checkbox`, `radio`. |
| Formulário | [Form Options and Pickers](/page/form-options) | `mCheckbox`, `mRadio`, `select`, `mSelect`, `datetime`/`date`/`time`, `upload`. |
| Estrutura | [Actions and Structure](/page/actions-structure) | `button`, `actions`, `buttonBar`, `tabs`, `table`, `pagination`. |
| Overlay | [Overlays](/page/overlays) | `overlay`, `dialog`, `drawer`, `alert`, `toast`, handles nomeados, `context.overlay`. |
| Desenvolvimento | [Escape Hatches](/page/escape-hatch) | `hxc` e `rc`. |
| Desenvolvimento | [Runtime and Validation](/page/runtime) | `renderRoot`, `renderPage`, `validatePage`, resultados de erro. |
| Desenvolvimento | [AI Vocabulary](/page/ai-vocabulary) | `@hxbl/page/ai/vocabulary.json`, esquema, guia e padrões. |

## Dados simples e autoria por IA

Como a árvore é dado simples, ela pode ser inspecionada, testada, armazenada e gerada por IA:

```ts
page.flex.vertical({gapY: 'md'}, [button('Save')]);
// {
//   $nodeType: '$hx-flex',
//   direction: 'dir-y',
//   gapY: 'md',
//   $children: [{$nodeType: '$hx-button', text: 'Save'}]
// }
```

O vocabulário legível por máquina é um ativo JSON estático fornecido em `@hxbl/page/ai/vocabulary.json`; ele está disponível sem executar a biblioteca e sem depender de exportações de runtime. Veja [AI Vocabulary](/page/ai-vocabulary).

## Licença

O uso não comercial é licenciado sob os termos da MIT. O uso comercial requer registro e certificação gratuitos. Cada projeto comercial deve ser registrado separadamente. Veja [LICENSE](https://github.com/botlikes456/hx/blob/main/LICENSE).


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {button, flex, input, label, page, renderPage} from '@hxbl/page';

const model = ERO.reactive({customer: 'Ada Lovelace', orderNo: 'SO-1001'});

export default () => renderPage(
	page.flex.vertical({gapY: 'md', paddingX: 'md', paddingY: 'md', $model: model}, [
		label('New order', {color: 'primary', opaque: true, paddingX: 'sm', borderRadius: 'sm'}),
		flex.horizontal({gapX: 'md', wrap: true, alignItems: 'end'}, [
			input({$field: 'customer', placeholder: 'Customer', $label: 'Customer'}),
			input({$field: 'orderNo', placeholder: 'Order number', $label: 'Order number'})
		]),
		flex.horizontal({gapX: 'sm'}, [
			button('Save', {color: 'primary'}),
			button('Export', {variant: 'outline'})
		])
	])
);
```
