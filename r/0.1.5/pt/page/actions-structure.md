# Ações e estrutura

Esta página documenta os controles de ação e os nós estruturais que organizam dados: botões, menus suspensos, barras de botões, abas, tabelas e paginação.

## `button`

Construtor: `button(text, options?)`. `text` é obrigatório e pode ser uma string, nó de página ou nó React.

| Opção | Tipo | Padrão | Descrição |
| --- | --- | --- | --- |
| `color` | `HxColor` | `'primary'` | Esquema de cores. |
| `variant` | `'solid' \| 'outline' \| 'ghost' \| 'link'` | `'solid'` | Estilo visual. |
| `uppercase` | `boolean` | `true` | Transformação de texto em maiúsculas. Ignorado quando `$field` é especificado, a menos que `valueUseI18N` esteja definido. |
| `valueUseI18N` | `boolean` | `false` | Traduz o texto vinculado ao modelo quando `$field` está definido. |
| `$model`, `$field` | vinculação de modelo | — | Quando `$field` está definido, o texto do botão é lido do campo do modelo e `text` é ignorado. |

Botões suportam `$visible`, `$disabled`, `$change`, as props comuns de tamanho/espaçamento/borda/célula, grupos DOM e `$tooltip`. Cliques vão em `$events.onClick`; o handler recebe `(event, model, context)` e é protegido pela proteção de evento repetido (AEMT) do componente.

```ts
button('Save', {
	color: 'primary',
	$events: {onClick: (_event, model) => save(model)}
});
button('Export', {$tooltip: 'Download the current page'});
```

Veja [Button](/components/button).

## `actions`

Construtor: `actions({tailing, leading?, ...options})`. `tailing` é obrigatório.

Um menu suspenso de ações com gatilho configurável e botões de ação agrupados em um popup.

| Opção | Tipo | Padrão | Descrição |
| --- | --- | --- | --- |
| `tailing` | conteúdo de página / grupos de ação | obrigatório | Ações do popup: botão(ões), um grupo ou grupos aninhados; arrays aninhados formam grupos separados por divisores. |
| `leading` | conteúdo de página / grupos de ação | gatilho de menu apenas com ícone | Conteúdo do gatilho: string, nó de página/nó React (`HxLabel`/`HxButton`) ou grupo(s) de ação. |
| `color` | `HxColor` | `'primary'` | Esquema de cores do gatilho. |
| `variant` | `'solid' \| 'outline' \| 'ghost'` | `'solid'` | Variante do gatilho; `link` não é suportado. |
| `popupPosition` | `'top' \| 'bottom'` | — | Colocação do popup. |
| `popupAlignTo` | `'left' \| 'right'` | — | Alinhamento do popup em relação ao gatilho. |
| `zIndex`, `gapToEdge` | `number` | — | Camada do popup e distância até a borda da viewport. |
| `justifyContent`, `alignItems`, `alignContent` | valores de alinhamento flex | — | Alinhamento do contêiner flex de ações. |
| `gapX`, `gapY` | `HxGap` | — | Espaçamentos do contêiner flex de ações. |

`actions` suporta `$visible`, `$change`, `$disabled`, propagação de `$model`, as props comuns de tamanho/espaçamento/borda/célula, grupos DOM e `$tooltip`. Não tem `$field`.

```ts
actions({
	leading: 'Row actions',
	tailing: [
		button('Edit', {$events: {onClick: edit}}),
		button('Delete', {color: 'danger', $events: {onClick: remove}})
	],
	color: 'primary',
	variant: 'outline'
});
```

Veja [Actions](/components/actions).

## `buttonBar`

Construtores: `buttonBar(options?)` e `buttonBar.compact(options?)`.

Uma barra flexível de botões com grupos leading e tailing e alinhamento automático. `leading` e `tailing` aceitam conteúdo de página ou arrays de conteúdo de página.

| Opção | Tipo | Padrão | Descrição |
| --- | --- | --- | --- |
| `leading`, `tailing` | conteúdo de página ou array | — | Grupos de botões leading e tailing. |
| `direction` | `'dir-x' \| 'dir-y'` | `'dir-x'` | Direção de layout da barra. |
| `wrap` | `boolean` | `true` | Quebra os grupos de botões em várias linhas. |
| `alignItems`, `alignContent` | valores de alinhamento flex | — | Alinhamento do conteúdo da barra no eixo transversal. |
| `gapX`, `gapY` | `HxGap` | `'xs'` | Espaçamentos entre botões. |
| `compact` | `boolean` | — | Escrito por `buttonBar.compact`; renderiza `HxCompactButtonBar` com padding interno zero. |

A justificação é automática: `space-between` quando ambos os grupos existem, `start` apenas com leading e `end` apenas com tailing. A barra aceita `$visible`, `$change`, props comuns de layout, grupos DOM e `$tooltip`; não tem `$disabled` nem `$field`.

```ts
buttonBar({
	leading: [button('Back', {variant: 'ghost'})],
	tailing: [button('Cancel', {variant: 'outline'}), button('Save', {color: 'primary'})]
});
buttonBar.compact({leading: button('Reset'), tailing: button('Publish', {color: 'success'})});
```

Veja [ButtonBar](/components/button-bar).

## `tabs`

Construtor: `tabs({content, ...options})`. `content` é um array não vazio de descritores de aba.

Cada descritor de aba é `{mark?, header?, body?, defaultActive?, $visible?, $disabled?}`. `header` e `body` aceitam conteúdo de página, então nós de página podem ser aninhados dentro de abas. `$visible`/`$disabled` por aba aceitam formas booleana, função e monitor. O nó tabs propaga seu modelo ao conteúdo das abas.

| Opção | Tipo | Padrão | Descrição |
| --- | --- | --- | --- |
| `content` | `PageTab[]` | obrigatório | Array não vazio de `{mark, header, body, defaultActive, $visible, $disabled}`. |
| `contentContainerType` | `'grid' \| 'flex' \| 'block'` | `'grid'` | Contêiner usado para o corpo da aba. |
| `contentPaddingX`, `contentPaddingT`, `contentPaddingB` | tokens de padding de aba | — | Padding dentro da área de conteúdo da aba. |
| `restoreScroll` | `boolean` | `true` | Restaura a posição de rolagem ao trocar de aba. |

`tabs` também aceita as props comuns de borda, tamanho/espaçamento e posicionamento de célula, `$visible`, `$change`, `$model`, grupos DOM e `$tooltip`; não tem `$disabled` nem `$field`.

```ts
tabs({
	content: [
		{mark: 'profile', header: 'Profile', body: grid.c12({gridColumnSpan: 12, gapX: 'md'}, [input({$field: 'name', gridColumnSpan: 6})]), defaultActive: true},
		{mark: 'notes', header: 'Notes', body: textarea({$field: 'notes'})},
		{mark: 'disabled', header: 'Disabled', body: label('Unavailable'), $disabled: true}
	]
});
```

O `contentContainerType: 'grid'` padrão envolve cada corpo de aba em uma grade de 12 colunas, então uma grade de corpo de largura total precisa de `gridColumnSpan: 12` (ou defina `contentContainerType: 'block'`).

Veja [Tabs](/components/tabs).

## `table`

Construtor: `table({headers, columns, $field, ...options})`. `headers`, `columns` e `$field` são obrigatórios; `$model` pode ser herdado.

O valor do modelo em `$field` é o array de linhas. Nós de página no conteúdo das células recebem cada linha como seu `$model`, então as células vinculam campos da linha com `$field` relativo à linha. Cabeçalhos, células, opções e chaves de i18n aceitam conteúdo de página.

- `headers` — array de células de cabeçalho; `title` aceita conteúdo de página, além das opções de cabeçalho de HxTable (`width`, ...).
- `columns` — array de entradas de coluna `{content}` ou uma função `(tableModel, rows, row, rowIndex) => column entries`. As colunas podem ser células regulares, células aninhadas ou células de grupo de linha inteira.

| Opção | Tipo | Padrão | Descrição |
| --- | --- | --- | --- |
| `headers` | células de cabeçalho | obrigatório | Definições da linha de cabeçalho. |
| `columns` | entradas de coluna ou função | obrigatório | Renderizadores de célula; o conteúdo de página recebe cada linha como `$model`. |
| `$field` | string | obrigatório | Caminho do modelo do array de linhas. |
| `columnGridLines`, `rowGridLines` | `boolean` | `false` | Visibilidade das linhas de grade. |
| `stripeRow` | `boolean` | `true` | Fundo alternado de linha. |
| `scrollHeight` | `number` | — | Altura do contêiner de rolagem. |
| `fixedStartColumns`, `fixedEndColumns` | `number` | — | Fixa colunas iniciais/finais. |
| `rowIndex` | `boolean` | `false` | Exibe uma coluna de índice de linha. |
| `rowIndexMinWidth`, `rowIndexMaxWidth` | `number` | `40`, `48` | Dimensionamento da coluna de índice de linha. |
| `nestedRow`, `nestedRowOperatorWidth`, `nestedRowHover`, `nestedRowIndependentHover` | opções de linha aninhada | `32`, `false`, `true` | Layout e comportamento de hover de linha aninhada. |
| `pagination` | configuração de paginação da tabela | — | Configuração aninhada de `HxPagination` com chaves de conteúdo de página e seu próprio `$field`/`$model`. |
| `buttons` | configuração de botões da tabela | — | Botões de rodapé (`addInlineRow`, `removeSelectedRows`, `removeRenderedRows`, `removeAllRows`, `custom`). |
| `acrossPagesRemoveQueue` | `boolean` | `true` | Mantém a fila de remoção entre páginas. |
| `footerLayout` | `'page-start' \| 'page-end'` | `'page-end'` | Layout dos botões do rodapé. |
| `sortColumns` | entradas de coluna de ordenação | — | Habilita ordenação; as entradas têm `key`, `text` de conteúdo de página e `defaultMethod` (`asc`/`desc`). |
| `filterColumns` | entradas de coluna de filtro | — | Habilita filtragem; as entradas têm `key`, `text` de conteúdo de página, `type` (`words`, `select`, `m-select`, `range`), `defaultMethod` (`match`, `not-match`, `between`, `not-between`) e `options` de página. |
| `fuzzyFilter` | `'none' \| 'change' \| 'enter' \| 'enter+blur'` | `'none'` | Modo de disparo da busca fuzzy. |
| `onCriteriaChanged` | função | — | Busca do lado do servidor quando critérios de ordenação/filtro/fuzzy/paginação mudam. |
| `renderPrepare` | função | — | Preparação local de linhas para ordenação, filtragem, busca fuzzy e paginação. |
| `renderAsForm`, `ignoreHeaders` | `boolean` | — | Modos de renderização de formulário / omissão de cabeçalho. |
| `sortPopupZIndex`, `sortPopupGapToEdge`, `filterPopupZIndex`, `filterPopupGapToEdge` | `number` | — | Configurações de camada do popup para painéis de ordenação/filtro. |
| `noDataKey`, `fuzzyPlaceholderKey`, `sortPopupConfirmKey`, ... | conteúdo de página | padrões de i18n | Todas as chaves de texto da tabela aceitam conteúdo de página; os padrões são chaves `~HxCommon.Table*` / `~HxCommon.*Button`. |
| campos `$check` | campos with-check | — | Invólucro de validação; composto via `HxWithCheckWithSupplyOn` porque não existe um invólucro pré-embrulhado de tabela. |
| campos `$label` | campos with-label | — | Linha de rótulo. |

A renderização do lado do cliente combina `renderPrepare` com o objeto `pagination` aninhado; a renderização do lado do servidor troca linhas por `onCriteriaChanged`. A tabela não tem `$disabled`. Veja [Table](/components/table) para as formas completas de critérios e o contrato de preparação.

```ts
table({
	$field: 'orders',
	rowIndex: true,
	headers: [{title: 'Order', width: 120}, {title: 'Customer'}, {title: 'Actions'}],
	columns: [
		{content: label({$field: 'id'})},
		{content: label({$field: 'customer'})},
		{content: actions({tailing: button('Edit', {$events: {onClick: edit}}), leading: 'Manage'})}
	],
	sortColumns: [{key: 'customer', text: 'Customer'}],
	fuzzyFilter: 'change'
});
```

## `pagination`

Construtor: `pagination({$model?, $field?, ...options})`. `$model` é obrigatório a menos que herdado; `$field` é opcional.

O modelo (ou o subobjeto em `$field`) contém os campos de `HxPaginationData`: `pageNumber`, `pageSize`, `totalPages` e `totalItems`.

| Opção | Tipo | Padrão | Descrição |
| --- | --- | --- | --- |
| `allowedPageSizes` | `[number, ...number[]]` | — | Valores oferecidos no select de tamanho de página. |
| `showPageSize` | `boolean` | `false` | Exibe o seletor de tamanho de página. |
| `read` / `write` | função | — | Personaliza o armazenamento da paginação. |
| `onPageNumberChange` | callback assíncrono | — | Callback de alteração do número de página; pode rejeitar para reverter. |
| `onPageSizeChange` | callback assíncrono | — | Callback de alteração do tamanho de página; pode rejeitar para reverter. |
| `onPageChanged` | callback assíncrono | — | Callback combinado de alteração de página. |
| `loading` | `'none' \| 'start' \| 'end'` | `'none'` | Posição do indicador de carregamento. |
| `ofTotalPagesKey`, `perPageKey`, `totalItemsKey1`, `totalItemsKey2`, `totalCommaKey` | conteúdo de página | padrões de i18n | Chaves de texto de total/página. |
| `alignContent` | valor align-content flex | — | Layout do conteúdo da paginação. |
| `gapX`, `gapY` | `HxGap` | `gapX: 'xs'` | Espaçamentos entre controles de paginação. |

O nó pagination suporta `$visible`, `$change`, `$model`/`$field`, props comuns de flex/layout, grupos DOM e `$tooltip`. Não suporta `$disabled`. Veja [Pagination](/components/pagination).

```ts
pagination({
	$field: 'paging',
	allowedPageSizes: [10, 20, 50],
	showPageSize: true,
	onPageChanged: async () => (void 0)
});
```

#### Demo: structure

```tsx
import {ERO} from '@hxbl/data';
import {
	actions,
	badge,
	box,
	button,
	buttonBar,
	flex,
	grid,
	input,
	label,
	page,
	pagination,
	panel,
	renderPage,
	table,
	tabs
} from '@hxbl/page';

const model = ERO.reactive({
	selected: 'None',
	profile: {name: 'Ada Lovelace', email: 'ada@example.com'},
	orders: [
		{id: 'SO-1001', customer: 'Ada Lovelace', status: 'Open'},
		{id: 'SO-1002', customer: 'Grace Hopper', status: 'Shipped'},
		{id: 'SO-1003', customer: 'Alan Turing', status: 'Open'}
	],
	paging: {pageNumber: 1, pageSize: 10, totalPages: 4, totalItems: 36}
});

const mark = (name: string) => (_event: unknown, boundModel: unknown) => {
	if (boundModel != null) {
		const target = boundModel as {selected?: string};
		target.selected = name;
	}
};

export default () => renderPage(
	page.flex.vertical({gapY: 'md', paddingX: 'md', paddingY: 'md', $model: model}, [
		flex.horizontal({gapX: 'sm', wrap: true, alignItems: 'center'}, [
			actions({
				leading: 'Row actions',
				tailing: [
					button('Edit', {$events: {onClick: mark('edit')}}),
					button('Delete', {color: 'danger', $events: {onClick: mark('delete')}})
				]
			}),
			label('Last action:'),
			label({$field: 'selected', color: 'success', opaque: true, paddingX: 'sm', borderRadius: 'sm'})
		]),
		buttonBar({
			leading: [button('Back', {variant: 'ghost'})],
			tailing: [button('Cancel', {variant: 'outline'}), button('Save', {color: 'primary'})]
		}),
		panel({title: label('Customer'), collapsible: true, bodyColumns: 12, bodyGapX: 'md'}, [
			tabs({
				gridColumnSpan: 12,
				content: [
					{
						mark: 'profile',
						header: 'Profile',
						body: grid.c12({gridColumnSpan: 12, gapX: 'md'}, [
							input({$field: 'profile.name', gridColumnSpan: 6, $label: 'Name'}),
							input({$field: 'profile.email', gridColumnSpan: 6, $label: 'Email'})
						]),
						defaultActive: true
					},
					{
						mark: 'orders',
						header: 'Orders',
						body: grid.c12({gridColumnSpan: 12, gapX: 'md'}, [
							table({
								$field: 'orders',
								gridColumnSpan: 12,
								rowIndex: true,
								headers: [{title: 'Order', width: 110}, {title: 'Customer'}, {title: 'Status'}],
								columns: [
									{content: label({$field: 'id'})},
									{content: label({$field: 'customer'})},
									{content: badge({$field: 'status', color: 'info', variant: 'outline'})}
								]
							})
						])
					}
				]
			})
		]),
		box({border: true, borderRadius: 'md', paddingX: 'md', paddingY: 'sm'}, [
			pagination({
				$field: 'paging',
				allowedPageSizes: [10, 20, 50],
				showPageSize: true
			})
		])
	])
);
```
