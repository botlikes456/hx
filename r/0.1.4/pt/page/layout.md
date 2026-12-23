# Layout

Nós de layout espelham os componentes de layout do HX. Eles aceitam as props compartilhadas de tamanho, espaçamento, borda e posicionamento de célula descritas em [Conceitos](/page/concepts), além das opções específicas de contêiner abaixo. Contêineres flex, grid, box, panel e básicos propagam seu modelo (resolvido primeiro por seu próprio `$field` quando definido) aos seus filhos.

## Raízes de página

Uma raiz de página é um nó `$hx-flex` ou `$hx-grid` mais externo. Construa-a com o namespace `page` para que a raiz receba o marcador `data-hx-page`:

```ts
page.flex({gapY: 'md'}, [...]);            // bare flex root; HxFlex defaults direction to dir-x
page.flex.horizontal({gapX: 'md'}, [...]); // dir-x
page.flex.vertical({gapY: 'md'}, [...]);   // dir-y
page.grid({gapX: 'md'}, [...]);            // columns default to 12
page.grid.c12([...]);
page.grid.c15([...]);
page.grid.c16([...]);
```

## `flex`

Construtores: `flex`, `flex.horizontal`, `flex.vertical`. Chame `flex(options?, children?)` ou `flex(children)`.

| Opção | Tipo | Padrão | Descrição |
| --- | --- | --- | --- |
| `direction` | `'dir-x' \| 'dir-y'` | `'dir-x'` | Definido por `flex.horizontal` (`dir-x`) e `flex.vertical` (`dir-y`); nunca escreva à mão. |
| `wrap` | `boolean` | `true` | Permite que os filhos quebrem em várias linhas. |
| `justifyContent` | valor justify flex | `'normal'` | Distribuição no eixo principal (`start`, `end`, `center`, `normal`, `space-between`, `space-around`, `space-evenly`). |
| `alignItems` | valor align flex | `'normal'` | Alinhamento no eixo transversal (`start`, `end`, `center`, `baseline`, `stretch`, `normal`). |
| `alignContent` | valor align-content flex | `'normal'` | Distribuição no eixo transversal das linhas quebradas (`start`, `end`, `center`, `stretch`, `normal`, `space-between`, `space-around`). |
| `gapX`, `gapY` | `HxGap` | — | Tokens de espaçamento horizontal/vertical (`xs`, `sm`, `md`, `lg`, `xl`, `none`). |

O construtor `flex` simples deixa `direction` para `HxFlex`. As opções de layout também aparecem como atributos `data-hx-*` no elemento renderizado. Os filhos podem usar `flexGrow` e `flexAlignSelf` para posicionamento por célula.

## `grid`

Construtores: `grid`, `grid.c12`, `grid.c15`, `grid.c16`. Chame `grid(options?, children?)` ou `grid(children)`.

| Opção | Tipo | Padrão | Descrição |
| --- | --- | --- | --- |
| `columns` | `12 \| 15 \| 16` | `12` | Escrito por `grid.c12`/`c15`/`c16`; o construtor simples o deixa para `HxGrid`. |
| `justifyItems` | valor justify-items grid | `'normal'` | Alinhamento no eixo em linha dos itens (`start`, `end`, `center`, `stretch`, `normal`). |
| `justifyContent` | valor justify-content grid | `'normal'` | Distribuição das colunas (`start`, `end`, `center`, `stretch`, `normal`, `space-between`, `space-around`, `space-evenly`). |
| `alignItems` | `HxGridAlignItems` | `'normal'` | Alinhamento no eixo de bloco dos itens. |
| `alignContent` | `HxGridAlignContent` | `'normal'` | Distribuição das linhas. |
| `gapX`, `gapY` | `HxGap` | `gapX: 'md'` | Espaçamentos de coluna e linha. |

Os filhos se posicionam com `gridColumn`, `gridColumnSpan`, `gridRow`, `gridRowSpan`, `gridJustifySelf` e `gridAlignSelf`:

```ts
grid.c12({gapX: 'md', gapY: 'sm'}, [
	input({$field: 'name', gridColumnSpan: 6, $label: 'Name'}),
	input({$field: 'email', gridColumnSpan: 6, $label: 'Email'}),
	button('Save', {gridColumnSpan: 12})
]);
```

## `box`

Construtor: `box(options?, children?)` ou `box(children)`.

Um contêiner de agrupamento `HxBox` com as props compartilhadas de tamanho, espaçamento, borda e célula. Ele propaga seu modelo resolvido aos filhos diretos, então entradas aninhadas podem omitir `$model`.

```ts
box({border: true, borderRadius: 'md', paddingX: 'md', paddingY: 'sm'}, [
	label('Profile'),
	input({$field: 'name', $label: 'Name'})
]);
```

## `panel`

Construtor: `panel(options?, children?)`, `panel(options)`, `panel(children)`.

Um painel recolhível com linha de cabeçalho e corpo em grid. Os filhos renderizam dentro do `HxGrid` do corpo e herdam o modelo do painel.

| Opção | Tipo | Padrão | Descrição |
| --- | --- | --- | --- |
| `title` | conteúdo de página | — | Título do painel; aceita um nó de página aninhado. |
| `collapsible` | `boolean` | `false` | Se o painel pode recolher. |
| `defaultCollapsed` | `boolean` | `false` | Estado inicial recolhido. |
| `restoreScroll` | `boolean` | `true` | Restaura a posição de rolagem ao alternar. |
| `headerJustifyContent` | valor justify flex | `'space-between'` | Alinhamento do cabeçalho no eixo principal. |
| `headerAlignItems`, `headerAlignContent` | valores align flex | `'start'` | Alinhamento do cabeçalho no eixo transversal. |
| `headerGapX`, `headerGapY` | `HxGap` | — | Espaçamentos do cabeçalho. |
| `headerPaddingX`, `headerPaddingT`, `headerPaddingB` | `HxPadding` | — | Tokens de padding do cabeçalho. |
| `$header` | objeto de grupos DOM | — | `$attrs`, `$style`, `$events` da div do cabeçalho. |
| `bodyColumns` | `12 \| 15 \| 16` | `12` | Contagem de colunas da grade do corpo. |
| `bodyJustifyItems`, `bodyJustifyContent`, `bodyAlignItems`, `bodyAlignContent` | valores de alinhamento grid | `'normal'` | Alinhamento da grade do corpo. |
| `bodyGapX`, `bodyGapY` | `HxGap` | — | Espaçamentos do corpo. |
| `bodyPaddingX`, `bodyPaddingT`, `bodyPaddingB` | `HxPadding` | — | Tokens de padding do corpo. |
| `$body` | objeto de grupos DOM | — | `$attrs`, `$style`, `$events` da grade do corpo. |

```ts
panel({
	title: label('Customer details'),
	collapsible: true,
	bodyColumns: 12,
	bodyGapX: 'md',
	$field: 'customer'
}, [
	input({$field: 'name', gridColumnSpan: 6, $label: 'Name'}),
	input({$field: 'email', gridColumnSpan: 6, $label: 'Email'})
]);
```

## `separator`

Construtor: `separator(options?)`. Um nó folha sem filhos.

| Opção | Tipo | Padrão | Descrição |
| --- | --- | --- | --- |
| `direction` | `'dir-x' \| 'dir-y'` | `'dir-x'` | Divisor horizontal ou vertical. |
| `color` | `HxColor` | — | Token de cor do divisor. |
| `size` | `HxSize` | — | Comprimento da linha (horizontal) ou altura vertical. |

O espaçamento usa `marginX` / `marginY`.

## `basic`

Construtor: `basic(tag, options?, children?)`.

Renderiza um elemento básico semântico HX. `tag` é um de `main`, `header`, `footer`, `nav`, `aside`, `section`, `article`, `blockquote`, `div`, `span`, `h1`-`h6`, `p`, `pre`, `code`, `ul`, `ol`, `li`, `dl`, `dd`, `dt` ou `fragment`.

Elementos básicos não suportam os tokens de tamanho/espaçamento de HxCommonProps, `$visible` ou `$disabled`; eles aceitam apenas `$model` e os grupos `$attrs` / `$style` / `$events`. Os handlers de `$events` ainda usam a assinatura `(event, model, context)`. A tag `fragment` renderiza `HxFragment` e requer um modelo (próprio ou herdado).

```ts
basic('article', [
	basic('h1', ['Order details']),
	basic('p', ['Customer: ', label({$field: 'customer.name'})]),
	basic('ul', [basic('li', ['First item']), basic('li', ['Second item'])])
]);
```

## `icon`

Construtor: `icon(name, options?)`. `name` é um dos 62 presets de ícone integrados (`ICON_NAMES` exportado por `@hxbl/page`). Ícones são conteúdo, mais bem usados dentro de botões, rótulos e callouts.

Ícones aceitam apenas `marginT`/`marginR`/`marginB`/`marginL`, `$style` e `data-hx-*` `$attrs` (um objeto ou um array de nomes `data-hx-*`). Eles não suportam outras props comuns, tooltips ou handlers de eventos. Veja a página [Icons](/components/icons) para a lista completa de presets.

```ts
flex.horizontal({gapX: 'xs', alignItems: 'center'}, [
	icon('house', {marginR: 4, $style: {color: '#0088ff'}}),
	label('Home')
]);
```

#### Demo: layout

```tsx
import {ERO} from '@hxbl/data';
import {basic, box, flex, grid, icon, input, label, page, panel, renderPage, separator} from '@hxbl/page';

const model = ERO.reactive({customer: {name: 'Ada Lovelace', email: 'ada@example.com'}});

export default () => renderPage(
	page.flex.vertical({gapY: 'md', paddingX: 'md', paddingY: 'md', $model: model}, [
		basic('header', [
			flex.horizontal({gapX: 'xs', alignItems: 'center'}, [
				icon('house', {marginR: 4, $style: {color: '#0088ff'}}),
				basic('h1', ['Customer card'])
			])
		]),
		box({border: true, borderRadius: 'md', paddingX: 'md', paddingY: 'sm'}, [
			grid.c12({gapX: 'md', gapY: 'sm'}, [
				label('Profile', {gridColumnSpan: 12, color: 'primary', opaque: true, paddingX: 'sm', borderRadius: 'sm'}),
				input({$field: 'customer.name', gridColumnSpan: 6, $label: 'Name'}),
				input({$field: 'customer.email', gridColumnSpan: 6, $label: 'Email'})
			])
		]),
		separator({marginY: 'sm'}),
		panel({title: label('Preferences'), collapsible: true, bodyColumns: 12, bodyGapX: 'md'}, [
			label('Collapsible panel body in a 12-column grid', {gridColumnSpan: 12})
		])
	])
);
```
