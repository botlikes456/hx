# Entradas de formulário

Os nós de controle de formulário se vinculam diretamente a um modelo reativo: `$field` é obrigatório e nomeia o caminho de leitura/escrita, enquanto `$model` pode ser omitido quando herdado de um contêiner ancestral (`flex`, `grid`, `box`, `panel`, `tabs` ou `basic`). Todos eles suportam `$visible`, `$disabled`, `$change`, os campos with-label e os campos with-check descritos em [Conceitos](/page/concepts), a menos que indicado de outra forma.

## `input`

Construtores: `input(options)`, `input.text(options)`, `input.pwd(options)`.

- `input` deixa `type` para `HxInput`; `input.text` escreve `text`; `input.pwd` escreve `password`.
- `input.number(pattern, options)`, `input.integer(pattern, options)` e `input.datetime(pattern, options)` são fábricas de format-input descritas abaixo; elas também estão disponíveis no mesmo objeto de namespace `input`.

| Opção | Tipo | Padrão | Descrição |
| --- | --- | --- | --- |
| `$model` | `HxObject` | — | Modelo reativo; pode ser herdado. |
| `$field` | string | obrigatório | Caminho do campo a vincular. |
| `placeholder` | conteúdo de página | — | Placeholder exibido enquanto vazio; strings mantêm a semântica de i18n `~key`. |
| `prefix`, `suffix` | arrays de conteúdo de página | — | Conteúdo exibido antes/depois da entrada dentro do invólucro HxInputBox. |
| `selectAll` | `boolean` | `true` | Seleciona todo o texto ao receber foco. |
| `emitChangeOnBlur` | `boolean` | `false` | Atualiza o modelo apenas ao perder o foco ou com Enter; caso contrário aplica `emitChangeDelay`. |
| `emitChangeDelay` | `number` | `150` | Atraso de debounce em milissegundos antes de confirmar; valores negativos são limitados a `0`. |
| `toModel` | `(value, context) => any` | — | Converte o valor exibido no valor de modelo armazenado. |
| `fromModel` | `(value, context) => string` | — | Converte o valor do modelo no valor exibido. |
| `$box` | objeto de grupos DOM | — | `$attrs` / `$style` / `$events` da div invólucro do HxInputBox. |
| `$check`, `alwaysKeepMessageDOM`, `$checkBox`, `$checkMsg` | campos with-check | — | Invólucro with-check e mensagem de validação. |
| `$label`, `$labelTooltip`, `$labelBox` | campos with-label | — | Linha de rótulo acima da entrada. |

A renderização escolhe o componente HX correto automaticamente: `HxInput` simples, `HxWithCheckInput`, ou a composição correspondente `HxWithLabel` / `HxWithLabel(HxWithCheckInput)`.

### Rótulos incorporados de prefixo e sufixo

Para adornos incorporados, envolva o conteúdo em `label(...)` e passe os ganchos de estilo opcionais por `$attrs`:

```ts
input.number('@ngd8f2x', {
	$field: 'price',
	$label: 'Price',
	prefix: [
		label(icon('house'), {$attrs: ['data-hx-label-input-embed', 'data-hx-label-svg-icon']}),
		label('$', {$attrs: ['data-hx-label-input-embed', 'data-hx-label-input-prefix']})
	],
	suffix: [
		label('USD', {$attrs: ['data-hx-label-input-embed', 'data-hx-label-input-suffix']})
	]
});
```

- `data-hx-label-input-embed` — todo `HxLabel` incorporado dentro de um prefixo/sufixo.
- `data-hx-label-input-prefix` / `data-hx-label-input-suffix` — apenas rótulos de texto daquele lado (nunca rótulos de ícone). Rótulos de texto adjacentes no mesmo lado descartam padding duplicado automaticamente.
- `data-hx-label-svg-icon` — rótulos incorporados apenas com ícone; combine apenas com `data-hx-label-input-embed`.
- Se algum atributo precisar de valor, use a forma de objeto com `emptyValued` para as flags.

Os mesmos atributos funcionam em nós `input` e format-input porque todos renderizam via `HxInputBox`. Veja [Componente Input](/components/input) e [Format Input](/components/format-input).

## Entradas formatadas

Construtores:

```ts
input.number(pattern, options);    // @n... number pattern or parsed number pattern
input.integer(pattern, options);   // @i... integer pattern or parsed integer pattern
input.datetime(pattern, options);  // @d... datetime pattern or parsed datetime pattern
```

O padrão é o primeiro argumento; `$field` é obrigatório em `options`. Eles aceitam as mesmas opções comuns de entrada que `input` (`placeholder`, `prefix`, `suffix`, `selectAll`, `emitChangeOnBlur`, `emitChangeDelay`, `toModel`, `fromModel`, `$box`, campos `$check`, campos `$label`) e acrescentam:

| Opção | Tipo | Padrão | Descrição |
| --- | --- | --- | --- |
| `pattern` | string de padrão ou padrão analisado | obrigatório | Padrão `@n...`, `@i...` ou `@d...`. |
| `valueFormat` | `HxDateTimeRelatedFormat` | — | Formato do valor de modelo do padrão de datetime; válido apenas para padrões de datetime. |
| `defaultValue` | padrão temporal | — | Partes padrão do padrão de datetime; válido apenas para padrões de datetime. |
| `charPlaceholderOnEmpty` | `boolean` | — | Exibe placeholders de sublinhado enquanto uma entrada de padrão de datetime está vazia; válido apenas para padrões de datetime. |

A validação também verifica opções específicas do padrão: `valueFormat`, `defaultValue` e `charPlaceholderOnEmpty` são rejeitados em padrões numéricos e de inteiro. O nó renderiza `HxFormatInput`, ou as composições with-check / with-label conforme necessário.

```ts
input.number('@ngd8f2x', {$field: 'price', $label: 'Unit price'});
input.integer({type: 'integer', min: 0, max: 999, padZero: true}, {$field: 'quantity', $label: 'Quantity'});
input.datetime('@d/ymd :hns', {
	$field: 'createdAt',
	valueFormat: 'y-m-dTh:n:s',
	defaultValue: 'y2026m1d1h0n0s0',
	charPlaceholderOnEmpty: true
});
```

Para a sintaxe de padrão, veja a documentação de [Format Input](/components/format-input).

## `textarea`

Construtor: `textarea(options)`. `$field` é obrigatório; `$model` pode ser herdado.

| Opção | Tipo | Padrão | Descrição |
| --- | --- | --- | --- |
| `rows` | `number` | `5` | Linhas visíveis iniciais. |
| `autoRows` | `boolean \| number` | — | Comportamento de crescimento automático; um número define um limite de linhas. |
| `resize` | `'none' \| 'both' \| 'dir-x' \| 'dir-y'` | `'none'` | Comportamento de redimensionamento CSS. |
| `charLimit` | `number` | — | Contagem máxima de caracteres. |
| `placeholder` | conteúdo de página | — | Texto de placeholder. |
| `selectAll` | `boolean` | `true` | Seleciona todo o texto ao receber foco. |
| `emitChangeOnBlur` | `boolean` | `false` | Confirma apenas ao perder o foco/Enter. |
| `emitChangeDelay` | `number` | `150` | Atraso de debounce em milissegundos. |
| `$box` | objeto de grupos DOM | — | Grupos DOM da div invólucro; com validação, `$checkBox` é mesclado nele. |
| `$check`, `alwaysKeepMessageDOM`, `$checkBox`, `$checkMsg` | campos with-check | — | Invólucro e mensagem de validação. |
| `$label`, `$labelTooltip`, `$labelBox` | campos with-label | — | Linha de rótulo. |

Renderiza `HxTextarea`, `HxWithCheckTextarea`, ou a composição with-label. Veja [Textarea](/components/textarea).

## `checkbox`

Construtor: `checkbox(text?, options?)` ou `checkbox(options)`. `$field` é obrigatório; `$model` pode ser herdado.

| Opção | Tipo | Padrão | Descrição |
| --- | --- | --- | --- |
| `text` | conteúdo de página | — | Texto do rótulo, nó de página ou nó React; primeiro argumento opcional do construtor. |
| `values` | `HxCheckboxValuePair` | `[true, false]` | Par de valores marcado/desmarcado. Um terceiro elemento é um predicado que decide se um valor de modelo está marcado. |
| `enterToSwitchValue` | `boolean` | `false` | Se Enter alterna o valor. |
| `spaceToSwitchValue` | `boolean` | `true` | Se Espaço alterna o valor. |
| campos `$check` | campos with-check | — | Invólucro e mensagem de validação. |
| campos `$label` | campos with-label | — | Linha de rótulo. |

```ts
checkbox('Accept terms', {
	$field: 'accepted',
	$check: {handle: (_event, model) => (model.accepted ? undefined : 'Required')}
});
checkbox('Newsletter', {$field: 'newsletter', values: ['Y', 'N']});
```

Renderiza `HxCheckbox` ou `HxWithCheckCheckbox` com envolvimento with-label opcional. Veja [Checkbox](/components/checkbox).

## `radio`

Construtor: `radio(text?, options?)` ou `radio(options)`. `$field` é obrigatório; `$model` pode ser herdado.

| Opção | Tipo | Padrão | Descrição |
| --- | --- | --- | --- |
| `text` | conteúdo de página | — | Texto do rótulo, nó de página ou nó React; primeiro argumento opcional do construtor. |
| `values` | `HxRadioValuePair` | `[true, false]` | Par de valores marcado/desmarcado, opcionalmente com um predicado. |
| `allowUnchecked` | `boolean` | `false` | Permite limpar um radio já selecionado. |
| `enterToSwitchValue` | `boolean` | `false` | Se Enter seleciona o radio. |
| `spaceToSwitchValue` | `boolean` | `true` | Se Espaço seleciona o radio. |
| campos `$check` | campos with-check | — | Invólucro e mensagem de validação. |
| campos `$label` | campos with-label | — | Linha de rótulo. |

```ts
radio('Standard', {$field: 'tier', values: ['standard', 'gold']});
radio('Gold', {$field: 'tier', values: ['gold', 'standard'], allowUnchecked: true});
```

Renderiza `HxRadio` ou `HxWithCheckRadio` com envolvimento with-label opcional. Veja [Radio](/components/radio).

#### Demo: inputs

```tsx
import {ERO} from '@hxbl/data';
import {checkbox, flex, grid, icon, input, label, page, radio, renderPage, textarea} from '@hxbl/page';

const model = ERO.reactive({
	name: 'Ada Lovelace',
	password: 'hunter2',
	price: 1234.5,
	quantity: 12,
	createdAt: '2026-01-15T10:30:00',
	notes: '',
	accepted: true,
	newsletter: 'Y',
	tier: 'gold'
});

export default () => renderPage(
	page.flex.vertical({gapY: 'md', paddingX: 'md', paddingY: 'md', $model: model}, [
		grid.c12({gapX: 'md', gapY: 'md'}, [
			input({$field: 'name', gridColumnSpan: 6, $label: 'Name', placeholder: 'Your name'}),
			input.pwd({$field: 'password', gridColumnSpan: 6, $label: 'Password', placeholder: 'Password'}),
			input.number('@ngd8f2x', {
				$field: 'price',
				gridColumnSpan: 6,
				$label: 'Price',
				$labelTooltip: {content: 'Formatted amount', icon: 'info'},
				prefix: [
					label(icon('house'), {$attrs: ['data-hx-label-input-embed', 'data-hx-label-svg-icon']}),
					label('$', {$attrs: ['data-hx-label-input-embed', 'data-hx-label-input-prefix']})
				],
				suffix: [label('USD', {$attrs: ['data-hx-label-input-embed', 'data-hx-label-input-suffix']})]
			}),
			input.integer({type: 'integer', min: 0, max: 999}, {
				$field: 'quantity',
				gridColumnSpan: 6,
				$label: 'Quantity'
			}),
			input.datetime('@d/ymd :hns', {
				$field: 'createdAt',
				gridColumnSpan: 6,
				valueFormat: 'y-m-dTh:n:s',
				charPlaceholderOnEmpty: true,
				$label: 'Created at'
			}),
			textarea({
				$field: 'notes',
				gridColumnSpan: 6,
				rows: 3,
				autoRows: 6,
				resize: 'dir-y',
				placeholder: 'Add notes',
				$label: 'Notes'
			})
		]),
		flex.horizontal({gapX: 'lg', wrap: true, alignItems: 'center'}, [
			checkbox('Accept terms', {
				$field: 'accepted',
				$check: {handle: (_event, m) => ((m as {accepted?: boolean}).accepted ? (void 0) : 'Required')},
				alwaysKeepMessageDOM: true
			}),
			checkbox('Newsletter', {$field: 'newsletter', values: ['Y', 'N']}),
			radio('Standard', {$field: 'tier', values: ['standard', 'gold']}),
			radio('Gold', {$field: 'tier', values: ['gold', 'standard'], allowUnchecked: true})
		])
	])
);
```
