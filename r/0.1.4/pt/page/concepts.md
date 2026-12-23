# Conceitos

A DSL de páginas é a forma declarativa dos componentes React HX: cada nó renderiza exatamente um componente HX, então uma árvore de página é logicamente idêntica a escrever os mesmos componentes em React/JSX. Esta página explica as convenções compartilhadas por todo nó.

## Uma página é uma árvore de dados simples

Os construtores retornam objetos simples com um discriminador `$nodeType`. Os filhos de contêineres vivem em `$children`, sempre por último. Nenhum construtor renderiza nada; a renderização acontece apenas em `renderRoot` / `renderPage`.

```ts
page.flex.vertical({gapY: 'md'}, [button('Save')]);
// {
//   $nodeType: '$hx-flex',
//   direction: 'dir-y',
//   gapY: 'md',
//   $children: [{$nodeType: '$hx-button', text: 'Save'}]
// }
```

O discriminador tem prefixo `$` para nunca colidir com uma prop de componente ou um atributo DOM. Props de componente como `color`, `variant` e `$disabled` ficam no nível superior do nó.

Os nós de contêiner são `flex`, `grid`, `box`, `panel`, `basic`, `overlay`, `dialog` e `drawer`. Outros nós semelhantes a contêineres (`tabs`, células de tabela) carregam conteúdo de página aninhado em seus campos. Slots de conteúdo aceitam strings, números, elementos React, arrays e nós de página aninhados onde o tipo do campo é `PageContentOrReactNode`.

## Convenções de chamada dos construtores

Todo construtor recebe as opções do pai primeiro e os filhos por último; qualquer uma das partes pode ser omitida onde o componente faz sentido sem ela:

```ts
flex.vertical([...]);                    // children only
flex.vertical({gapY: 'md'});             // options only
flex.vertical({gapY: 'md'}, [...]);      // options then children
```

Fábricas com um argumento de conteúdo primeiro seguem a mesma ideia para seu rótulo ou mensagem:

| Chamada | Primeiro argumento | Notas |
| --- | --- | --- |
| `button(text, options?)` | texto ou conteúdo do rótulo | `text` é obrigatório. |
| `label(text?, options?)` | texto ou conteúdo do rótulo | Omita `text` quando vinculado por `$model`/`$field`; `label(options)` também é válido. |
| `badge(text?, options?)` | texto ou conteúdo do badge | Omita `text` quando vinculado por `$model`/`$field`; `badge(options)` também é válido. |
| `checkbox(text?, options?)` / `radio(text?, options?)` | texto ou conteúdo do rótulo do controle | Omita o texto quando o controle não tem rótulo; `checkbox(options)` também é válido. |
| `basic(tag, options?, children?)` | tag semântica | `tag` é um dos valores `HxBasicTag` ou `fragment`. |
| `icon(name, options?)` | nome predefinido do ícone | Usa um dos 62 nomes de ícone integrados. |
| `input(options)` / `input.text(options)` / `input.pwd(options)` | apenas opções | Variantes de formato recebem o padrão primeiro: `input.number(pattern, options)`. |
| `callout({kind, message, ...})` | apenas opções | `callout.<kind>({message, ...})` fornece o tipo predefinido. |
| `page.flex.*` / `page.grid.*` | opções e/ou filhos | Marca o nó construído como raiz da página. |

## Props e os quatro grupos

As props do componente são achatadas no nível superior de um nó. Quatro grupos são mantidos separados porque são preocupações DOM ou composição no nível da página, e não props de componente:

- `$attrs` — atributos DOM de repasse do elemento renderizado.
- `$style` — CSS inline (`CSSProperties`).
- `$events` — handlers de eventos DOM com a assinatura `(event, model, context)`.
- `$tooltip` — texto, conteúdo de página, ou `{content, position, zIndex, showDelay, hideDelay}`.

```ts
button('Export', {
	color: 'primary',
	$attrs: {'data-testid': 'export', 'data-clicks': model => model.clicks ?? 0},
	$style: {letterSpacing: '0.02em'},
	$events: {onClick: (event, model, context) => (void 0)},
	$tooltip: {content: 'Download the current page', position: 'top', showDelay: 100}
});
```

### `$attrs`

`$attrs` aceita um objeto ou um array de nomes de atributo:

- A forma de objeto mapeia atributos HTML para valores simples. Atributos `data-*` também aceitam uma função `(model, context) => value`, recalculada a partir do modelo em cada alteração. Para valores `data-*`, `true` renderiza um valor de atributo vazio, `false`/`null`/`undefined` omitem o atributo, e outros valores são convertidos em string.
- A forma de array é um atalho quando todo atributo é uma flag de string vazia, por exemplo `$attrs: ['data-hx-label-input-embed', 'data-hx-label-input-prefix']`.
- Dentro da forma de objeto, `emptyValued` lista atributos escritos como string vazia, para que flags e atributos com valor possam ser misturados em um objeto:

```ts
$attrs: {
	emptyValued: ['data-hx-label-input-embed', 'data-hx-label-input-prefix'],
	'data-testid': 'price-prefix',
	'data-active': true
}
```

Propriedades explícitas têm precedência sobre o mesmo nome em `emptyValued`. Os nomes de atributo disponíveis dependem do elemento renderizado; a seção `bases` do vocabulário os lista por tipo de elemento.

Para estilização personalizada ou localização de componentes, prefira atributos `data-*` a `className`. Os componentes também escrevem seus próprios atributos `data-hx-*` automaticamente (`data-hx-model-path`, `data-hx-visible`, `data-hx-disabled`, marcadores de invólucro, marcadores de estado, ...). Não passe esses atributos gerados por `$attrs`.

### `$events`

Os handlers recebem `(event, model, context)`:

- `event` é o evento sintético do React.
- `model` é o modelo reativo resolvido (explícito ou herdado; `undefined` quando nenhum).
- `context` é o contexto HX (`overlay`, `checks`, tooltip, hierarquia, tema e idioma).

Os nomes `onXxx` disponíveis dependem do elemento renderizado. Os handlers `onClick` de botão e rótulo são protegidos pela proteção de evento repetido (AEMT) do componente: enquanto um handler ainda está em execução, um segundo clique é ignorado; um handler que retorna promise mantém a proteção até que ela seja resolvida.

### `$tooltip`

```ts
$tooltip: 'Plain text';
$tooltip: label('Rich tooltip content');
$tooltip: {content: label('Rich tooltip content'), position: 'top-left', showDelay: 100, hideDelay: 50};
```

A forma de objeto aceita exatamente `content`, `position`, `zIndex`, `showDelay` e `hideDelay`. `content` pode ser texto, um nó de página ou um nó React. Ícones e elementos básicos aceitam apenas os grupos DOM que seu componente suporta; veja suas seções para detalhes.

## Props Hx compartilhadas

Cada nó lista apenas as props compartilhadas que seu componente realmente aceita. Elas não estão disponíveis em todo nó.

| Prop | Formas | Significado |
| --- | --- | --- |
| `$model` | `HxObject` | Modelo reativo que o nó lê e grava. Contêineres o propagam (ou o sub-modelo resolvido de seu próprio `$field`) aos filhos diretos. |
| `$field` | string de caminho | Caminho de campo relativo ao `$model` do nó; suporta `a.b`, `a.b.[0]`, `./`, `../` e `/abs`. O caminho resolvido é exposto automaticamente como `data-hx-model-path`. |
| `$visible` | booleano \| `(model) => boolean` \| monitor | Se o elemento está visível (padrão `true`). Elementos ocultos recebem `data-hx-visible="no"`. |
| `$disabled` | booleano \| `(model) => boolean` \| monitor | Se o elemento está desabilitado (padrão `false`). |
| `$readonly` | booleano \| `(model) => boolean` \| monitor | Estado somente leitura em input, format-input, textarea e seletores de datetime. |
| `$change` | `{on, handle}` \| array de regras | Ouvinte de alteração de modelo; retorne `'repaint'` (ou um array contendo-o) para pedir uma repintura. |
| Tamanhos | `minWidth`, `width`, `maxWidth`, `minHeight`, `height`, `maxHeight` | Tokens de tamanho (`xs`, `sm`, `md`, `lg`, `xl`). |
| Padding | `paddingX`, `paddingY`, `paddingT`, `paddingB` | Tokens de padding (`xs`, `sm`, `md`, `lg`, `xl`, `none`). |
| Margem | `marginX`, `marginY`, `marginT`, `marginR`, `marginB`, `marginL` | Tokens de margem (`xs`, `sm`, `md`, `lg`, `xl`, `none`). |
| Borda | `border`, `borderRadius` | Flag de borda e token de raio. |
| Posicionamento de célula | `flexGrow`, `flexAlignSelf`, `gridRow`, `gridRowSpan`, `gridColumn`, `gridColumnSpan`, `gridJustifySelf`, `gridAlignSelf` | Posicionamento de célula dentro de um pai flex ou grid. Mapeiam internamente para as props de estilo `fGrow` / `gCol` do componente. |

Notas de aplicabilidade:

- Componentes `HxStdProps` adicionam `$visible` + `$change`; `HxEditProps` adiciona `$disabled`; campos somente leitura adicionam `$readonly`; componentes de formulário de campo único adicionam `$model`/`$field` com `$field` obrigatório.
- `HxCommonProps` adiciona as props de tamanho, espaçamento, borda e posicionamento de célula; os nós também podem aceitar os grupos DOM e `$tooltip` conforme listado em seu conjunto de campos.
- `$disabled` está ausente em `flex`, `grid`, `panel`, `tabs`, `table` e `pagination`. Nós de overlay não aceitam tokens de tamanho/espaçamento; eles expõem campos específicos de overlay em vez disso.
- Elementos `basic` aceitam apenas `$model` e os grupos DOM; `icon` aceita apenas margens, `$style` e `data-hx-*` `$attrs`.
- A propagação de `$model` passa por `flex`, `grid`, `box`, `panel`, `tabs` e `basic`. Um `$model` explícito do filho substitui o herdado. Modelos de overlay recebem o modelo passado a `context.overlay.show(id, model)`.

### Formas de estado reativo

As formas booleana, de função e de monitor funcionam da mesma maneira para `$visible`, `$disabled` e `$readonly`:

```ts
$disabled: true;
$disabled: model => model.locked === true;
$disabled: {
	on: 'locked',
	handle: (event, model) => model.locked === true,
	default: false
};
```

A forma de função é avaliada na montagem e quando a identidade da função muda, mas não é reavaliada em alterações do modelo. Use a forma de monitor para estado controlado pelo modelo. Em um monitor, `on` é um caminho ou array de caminhos relativo a `$model`; `handle` retorna o novo booleano; `default` fornece o valor inicial sem chamar `handle`. Um retorno `undefined` é tratado como `true` para `$visible` e `false` para `$disabled`/`$readonly`.

### `$change`

```ts
$change: {
	on: ['order.locked', 'order.status'],
	handle: (event, model, context) => {
		// side effects here
		return 'repaint';
	}
};
```

`$change` aceita uma regra ou um array de regras. Ele requer `$model` para resolver e se inscrever nos caminhos. Retorne `null`, `undefined`, nada ou qualquer outro valor para não repintar.

## Vinculação de modelo e herança

Crie um modelo com `ERO.reactive` de [`@hxbl/data`](/data/overview), vincule o contêiner raiz com `$model` e deixe os descendentes usarem `$field`:

```ts
const form = ERO.reactive({customer: {name: '', email: ''}});

page.flex.vertical({$model: form}, [
	flex.vertical({$field: 'customer'}, [
		input({$field: 'name', $label: 'Name'}),
		input({$field: 'email', $label: 'Email'})
	])
]);
```

Um contêiner com `$field` resolve esse caminho como um sub-modelo antes de passá-lo aos filhos; contêineres aninhados continuam a propagação. Nós descendentes, portanto, podem omitir `$model` e usar `$field` relativo ao modelo herdado. A sintaxe de caminho suporta caminhos com pontos, índices de array (`items.[0].name`), relativo com pontos (`./name`), relativo ao pai (`../name`) e absoluto (`/customer.name`).

Quando um modelo é vinculado, o elemento renderizado recebe `data-hx-model-path` com o caminho resolvido, por exemplo `data-hx-model-path="customer.name"`. É omitido quando nenhum modelo reativo está vinculado.

## Invólucros With-Label e With-Check

Nós de formulário que suportam rótulo e validação aceitam os campos do invólucro diretamente, em vez de exigir nós de layout extras.

### Campos with-label

`$label`, `$labelTooltip` e `$labelBox` existem em label e badge e nos campos de formulário suportados. Com `$label` ou `$labelTooltip`, o nó renderiza via `HxWithLabel`, adicionando uma linha de rótulo acima do componente. Sem nenhum dos dois, o componente simples é renderizado e `$labelBox` é ignorado.

```ts
input({
	$field: 'email',
	$label: 'Email',
	$labelTooltip: {content: 'Used for order updates', icon: 'info'},
	$labelBox: {$attrs: {'data-testid': 'email-label-box'}}
});
```

`$labelTooltip.content` é conteúdo de página. `icon` seleciona `'required'` (padrão), `'info'`, `'question'` ou qualquer conteúdo de página/nó React personalizado.

### Campos with-check

`$check`, `alwaysKeepMessageDOM`, `$checkBox` e `$checkMsg` existem em nós de formulário com invólucro with-check; upload suporta `$check` e `$checkMsg`, mas não `$checkBox`.

```ts
input({
	$field: 'email',
	$check: {
		on: 'email',
		handle: (event, model) =>
			model.email ? (model.email.includes('@') ? undefined : 'Invalid email') : 'Email is required'
	},
	alwaysKeepMessageDOM: true
});
```

`$check` é uma única regra:

- `on` — caminho(s) a monitorar; padrão igual ao `$field` do nó. Liste todo campo que `handle` lê.
- `handle(event, model, context)` — retorne `undefined` para passar, uma string para uma mensagem de erro, ou `{level: 'warn' | 'error', message: ReactNode}`.
- `scopes` — limita quais despachos manuais `context.checks.check(...)` executam a regra; alterações de valor a ignoram.
- `alwaysKeepMessageDOM` — sempre renderiza o elemento de mensagem para evitar deslocamento de layout.

Execute várias verificações de um campo dentro de um único `handle` e retorne a primeira falha.

## Internacionalização

Strings passadas a componentes são chaves de i18n quando prefixadas com `~`, por exemplo `label('~Common.Save')`. O prefixo `~` é resolvido pelo pacote de idioma HX instalado; escape um til literal com `\~`. Valores vinculados ao modelo podem optar por tradução com `valueUseI18N` em label, badge e button.

## Validação e renderização

`validatePage(tree)` coleta todo problema que encontra em vez de lançar exceção. `renderRoot` e `renderPage` validam primeiro e retornam um elemento de erro `<pre>` listando todo problema quando a árvore é inválida. Veja [Runtime e validação](/page/runtime).

#### Demo: model

```tsx
import {ERO} from '@hxbl/data';
import {button, flex, grid, input, label, page, renderPage} from '@hxbl/page';

const model = ERO.reactive({
	customer: {name: 'Ada Lovelace', email: 'ada@example.com', locked: false},
	submitted: false
});

const toggleLock = (_event: unknown, boundModel: unknown) => {
	if (boundModel != null) {
		const target = boundModel as {customer?: {locked?: boolean}};
		if (target.customer != null) {
			target.customer.locked = !target.customer.locked;
		}
	}
};

export default () => renderPage(
	page.flex.vertical({gapY: 'md', paddingX: 'md', paddingY: 'md', $model: model}, [
		flex.horizontal({gapX: 'sm', wrap: true, alignItems: 'center'}, [
			button('Toggle lock', {$events: {onClick: toggleLock}}),
			label('Customer:'),
			label({$field: 'customer.name', color: 'primary', opaque: true, paddingX: 'sm', borderRadius: 'sm'})
		]),
		grid.c12({gapX: 'md', gapY: 'sm', $field: 'customer'}, [
			input({
				$field: 'name',
				gridColumnSpan: 6,
				$label: 'Customer name',
				$labelTooltip: {content: 'Legal name', icon: 'required'},
				$readonly: {on: 'locked', handle: (_event, m) => Boolean((m as {locked?: boolean}).locked), default: false},
				$check: {
					handle: (_event, m) => {
						const name = (m as {name?: string}).name ?? '';
						return name.trim().length >= 3 ? (void 0) : 'At least 3 characters';
					}
				},
				alwaysKeepMessageDOM: true
			}),
			input({
				$field: 'email',
				gridColumnSpan: 6,
				$label: 'Email',
				$disabled: {on: 'locked', handle: (_event, m) => Boolean((m as {locked?: boolean}).locked), default: false},
				$check: {
					handle: (_event, m) => {
						const email = (m as {email?: string}).email ?? '';
						return email.includes('@') ? (void 0) : 'Enter a valid email';
					}
				},
				alwaysKeepMessageDOM: true
			})
		])
	])
);
```
