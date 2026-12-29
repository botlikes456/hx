# Exibição

Nós de exibição renderizam conteúdo somente leitura: texto, tags de status, faixas de callout e texto de exibição de opção. Eles suportam a vinculação compartilhada `$model`/`$field`, estado reativo e grupos DOM onde o componente subjacente os permite.

## `label`

Construtor: `label(text?, options?)` ou `label(options)`. O texto pode ser omitido quando o rótulo está vinculado ao modelo por `$model`/`$field`.

`label` renderiza `HxLabel`: texto estático, um valor de modelo ou um nó de página/React aninhado.

| Opção | Tipo | Padrão | Descrição |
| --- | --- | --- | --- |
| `text` | conteúdo de página | — | Texto, nó de página ou nó React; strings que começam com `~` são chaves de i18n. |
| `color` | `HxColor` | — | Token de cor do texto (`primary`, `success`, `warn`, `danger`, `info`, `waive`). |
| `opaque` | `boolean` | — | Renderiza um fundo opaco usando `color`. |
| `clickable` | `boolean` | — | Habilita estilização clicável. |
| `hoverable` | `boolean` | — | Habilita estilização de hover. |
| `hovered` | `boolean` | — | Força o estado de hover independentemente do ponteiro. |
| `active` | `boolean` | — | Marca o rótulo como ativo. |
| `indent` | `boolean` | — | Recua o conteúdo em linha em ambos os lados. |
| `valueUseI18N` | `boolean` | `false` | Executa tradução i18n no valor vinculado por `$model`/`$field`. |
| `format` | `HxFormats` | — | Formata o valor vinculado (`df`, `nf0`, `nf2`, ...); substitui a tradução i18n. |
| `$label`, `$labelTooltip`, `$labelBox` | campos with-label | — | Renderiza o rótulo via `HxWithLabel` quando `$label` ou `$labelTooltip` está definido. |

Rótulos vinculados ao modelo aceitam `$model`/`$field`; `$disabled`, `$visible` e `$change` são suportados. Ganchos de estilo de cenário como `data-hx-label-single-line-ellipsis` são atributos `data-hx-*` opcionais passados por `$attrs`. Veja [Componente Label](/components/label) para os detalhes do componente subjacente.

```ts
label('User name');
label('~Common.Save');
label({$field: 'createdAt', format: 'df', color: 'primary'});
label(createElement('em', null, 'Rich text'));
label('Reminder', {$label: 'Field', $labelTooltip: {content: 'Info', icon: 'info'}});
```

## `badge`

Construtor: `badge(text?, options?)` ou `badge(options)`. O texto pode ser omitido quando vinculado por `$model`/`$field`.

Um badge construído sobre `HxLabel` para tags de status, contagens e anotações.

| Opção | Tipo | Padrão | Descrição |
| --- | --- | --- | --- |
| `text` | conteúdo de página | — | Texto do badge, nó de página ou nó React. Quando `$model` e `$field` estão definidos, o texto do badge vem do valor do modelo em vez disso. |
| `color` | `HxColor` | `'primary'` | Tema de cor do badge. |
| `variant` | `'solid' \| 'outline' \| 'dashed'` | `'solid'` | Estilo visual. |
| `size` | `'sm' \| 'std'` | `'sm'` | Tamanho do badge. |
| `borderRadius` | `'none' \| 'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl' \| 'round'` | `'round'` | Raio dos cantos, incluindo o raio de pílula. |
| `paddingX` | `HxLabelPaddingX` | `'md'` | Padding horizontal, incluindo `text-indent` para alinhar com recuos de rótulo. |
| `clickable`, `hoverable`, `hovered`, `active` | `boolean` | — | Flags de estilização interativa. |
| `indent` | `boolean` | — | Recua o conteúdo em linha em ambos os lados. |
| `valueUseI18N` | `boolean` | `false` | Traduz o valor do modelo vinculado por `$model`/`$field`. |
| `format` | `HxFormats` | — | Formata o valor vinculado; substitui a tradução i18n. |
| `$label`, `$labelTooltip`, `$labelBox` | campos with-label | — | Envolve via `HxWithLabel`. |

Badges suportam `$disabled`, `$visible` e `$change`. Veja [Componente Badge](/components/badge).

```ts
badge('Active', {color: 'success', variant: 'outline'});
badge({$field: 'status', color: 'info', variant: 'outline'});
badge('1,234', {format: 'nf0', color: 'warn'});
```

## `callout`

Construtores: `callout({kind, message, ...options})` e as fábricas predefinidas `callout.info`, `callout.success`, `callout.question`, `callout.warn`, `callout.error`.

Uma faixa com ícone e mensagem. A forma base requer `kind`, que pode ser um valor predefinido `HxCalloutKind` (`info`, `success`, `question`, `warn`, `error`) ou um nó de página/React de ícone personalizado. As fábricas predefinidas preenchem o tipo e só requerem `message`.

| Opção | Tipo | Padrão | Descrição |
| --- | --- | --- | --- |
| `kind` | `HxCalloutKind` \| conteúdo de página | — | Obrigatório na fábrica base. Tipo predefinido ou nó de ícone personalizado. |
| `message` | conteúdo de página | — | Obrigatório. Conteúdo exibido ao lado do ícone. |
| `justifyContent`, `alignItems`, `alignContent` | valores de alinhamento flex | — | Alinhamento flex do contêiner do callout. |
| `gapX`, `gapY` | `HxGap` | — | Espaçamentos dentro do callout. |

Também aceita as props comuns padrão de `HxFlex` (tamanho, padding, margem, borda, posicionamento de célula), `$model`, grupos DOM e `$tooltip`.

```ts
callout.info({message: 'Saved successfully.'});
callout({
	kind: icon('magnifying-glass'),
	message: label('Results are limited to the last 90 days'),
	border: true,
	borderRadius: 'md'
});
```

Veja [Componente Callout](/components/callout).

## `optionsLabel`

Construtor: `optionsLabel({options, $field, ...options})`. `options` e `$field` são obrigatórios; `$model` pode ser herdado.

Renderiza o texto de exibição da opção selecionada no modelo (ou uma lista de opções selecionadas). Aceita a fonte de opções compartilhada descrita em [Opções de formulário e seletores](/page/form-options):

- `options` — um array estático de `{value, label, selectedLabel?, $visible?, $disabled?}`, ou uma função síncrona/assíncrona `(model, context) => options`.
- `optionsDependsOn` — caminho(s) cuja alteração recarrega opções dinâmicas.
- `onOptionsChange` — `'none'` ou `'clear'` ou uma função de mapeamento.
- `optionsOnLoadKey`, `noOptionsKey`, `optionNotFoundKey` — conteúdo de página para estados de carregamento, vazio e não encontrado (os padrões são chaves de i18n `~HxCommon.SelectOptionsOnLoad`, `~HxCommon.SelectNoOptions` e `~HxCommon.SelectOptionNotFound`).
- `$label`, `$labelTooltip`, `$labelBox` — invólucro with-label.

```ts
optionsLabel({
	$field: 'status',
	options: [
		{value: 'open', label: 'Open'},
		{value: 'closed', label: 'Closed'}
	],
	$label: 'Status'
});
```

Veja [Componente Options Label](/components/options-label).

#### Demo: display

```tsx
import {ERO} from '@hxbl/data';
import {badge, callout, flex, label, optionsLabel, page, renderPage} from '@hxbl/page';

const model = ERO.reactive({status: 'open', total: 1234});

export default () => renderPage(
	page.flex.vertical({gapY: 'md', paddingX: 'md', paddingY: 'md', $model: model}, [
		flex.horizontal({gapX: 'sm', wrap: true, alignItems: 'center'}, [
			label('Status:', {color: 'primary', opaque: true, paddingX: 'sm', borderRadius: 'sm'}),
			label({$field: 'status'}),
			badge({$field: 'status', color: 'info', variant: 'outline'}),
			badge({$field: 'total', format: 'nf0', color: 'warn'}),
			optionsLabel({
				$field: 'status',
				options: [
					{value: 'open', label: label('Open')},
					{value: 'closed', label: label('Closed')}
				],
				$label: 'Selected status'
			})
		]),
		callout.info({message: 'Preset callout built with callout.info.', border: true, borderRadius: 'md'}),
		callout.warn({message: label('Custom page content inside a callout banner.'), border: true, borderRadius: 'md'}),
		callout.success({message: 'Saved successfully.', border: true, borderRadius: 'md'})
	])
);
```
