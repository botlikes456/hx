# Opções de formulário e seletores

Esta página cobre os controles baseados em opções, seletores de data/hora e upload. Como as entradas de formulário, eles se vinculam a um modelo reativo por `$field` (com `$model` herdável), suportam os campos with-check e with-label observados abaixo, e aceitam os grupos DOM e `$tooltip` onde o componente os permite.

## Fontes de opções compartilhadas

`mCheckbox`, `mRadio`, `select`, `mSelect` e `optionsLabel` compartilham um único modelo de opção.

Uma opção é `{value, label, selectedLabel?, $visible?, $disabled?}`. `label` e `selectedLabel` aceitam conteúdo de página (strings, nós de página, nós React).

`options` é obrigatório e aceita:

- um array estático de opções; ou
- uma função provedora síncrona/assíncrona `(model, context) => options | Promise<options>`.

O provedor recebe o modelo e o contexto HX, então pode ler o modelo vinculado. Use `optionsDependsOn` (um caminho ou array de caminhos) para recarregar opções dinâmicas quando caminhos do modelo mudam. `onOptionsChange` controla o que acontece quando as opções mudam: `'none'`, `'clear'` (padrão) ou uma função de mapeamento `(options) => option | undefined`.

Os campos de texto de carregamento/vazio aceitam conteúdo de página e têm como padrão as chaves de i18n do HX: `optionsOnLoadKey` (`~HxCommon.SelectOptionsOnLoad`) e `noOptionsKey` (`~HxCommon.SelectNoOptions`).

## `mCheckbox`

Construtor: `mCheckbox(options)`. `options` e `$field` são obrigatórios.

Grupo de checkboxes com várias opções. O valor vinculado do modelo é um array de valores selecionados.

| Opção | Tipo | Padrão | Descrição |
| --- | --- | --- | --- |
| `options` | fonte de opções | obrigatório | Array estático ou função provedora. |
| `$field` | string | obrigatório | Caminho do modelo vinculado ao array de selecionados. |
| `optionsDependsOn` | string \| string[] | — | Caminhos que recarregam opções dinâmicas. |
| `onOptionsChange` | `'none' \| 'clear' \| fn` | `'clear'` | Comportamento quando as opções mudam. |
| `toModel` / `fromModel` | função | — | Transforma entre o array de valores do controle e o valor armazenado no modelo. |
| `maxChecked` | `number` | — | Número máximo de opções que podem ser marcadas. |
| `direction` | `'dir-x' \| 'dir-y'` | `'dir-y'` | Direção de layout do grupo. |
| `lanes` | `number` | — | Número de faixas no layout. |
| `gapX`, `gapY` | `HxGap` | — | Espaçamentos entre opções. |
| `enterToSwitchValue` | `boolean` | — | Se Enter alterna uma opção. |
| `spaceToSwitchValue` | `boolean` | — | Se Espaço alterna uma opção. |
| `optionsOnLoadKey`, `noOptionsKey` | conteúdo de página | padrões de i18n | Texto de carregamento/vazio. |
| campos `$check` | campos with-check | — | Invólucro e mensagem de validação. |
| campos `$label` | campos with-label | — | Linha de rótulo. |

```ts
mCheckbox({
	$field: 'tags',
	options: [
		{value: 'a', label: label('Alpha')},
		{value: 'b', label: 'Beta'},
		{value: 'c', label: 'Gamma'}
	],
	direction: 'dir-x',
	maxChecked: 2,
	$label: 'Tags'
});
```

Veja [MCheckbox](/components/mcheckbox).

## `mRadio`

Construtor: `mRadio(options)`. `options` e `$field` são obrigatórios.

Grupo de radios com várias opções. O valor vinculado do modelo é o valor da opção selecionada.

Aceita os mesmos campos de fonte de opções que `mCheckbox` (`options`, `optionsDependsOn`, `onOptionsChange`, `direction` padrão `'dir-y'`, `lanes`, `gapX`, `gapY`, `enterToSwitchValue`, `spaceToSwitchValue`, `optionsOnLoadKey`, `noOptionsKey`, campos `$check` e campos `$label`). `mRadio` não aceita `toModel`/`fromModel` nem `maxChecked`.

```ts
mRadio({
	$field: 'tier',
	options: [
		{value: 'basic', label: 'Basic'},
		{value: 'pro', label: 'Pro'}
	],
	direction: 'dir-x',
	lanes: 2,
	$label: 'Tier'
});
```

Veja [MRadio](/components/mradio).

## `select`

Construtor: `select(options)`. `options` e `$field` são obrigatórios.

Dropdown de seleção única com opções estáticas, síncronas ou assíncronas, filtragem, ordenação, posicionamento de popup, suporte a teclado e invólucros opcionais de validação/rótulo.

Opções comuns: `options`, `optionsDependsOn`, `onOptionsChange` (padrão `'clear'`), `clearable`, `filter`, `sort`, `selectedLabel`, `downIcon`, `placeholder` (padrão `true`), `placeholderKey` (`~HxCommon.SelectPlaceholder`), `filterPlaceholderKey` (`~HxCommon.SelectFilterPlaceholder`), `optionsOnLoadKey`, `noOptionsKey`, `showSelectedOnPopupOpen` (padrão `true`), `filterWhenOptionExceed` (padrão `8`), `minPopupWidth`, `maxPopupHeight` (padrão `258`), `zIndex`, `gapToEdge`, `sameWidthAtMinimum` (padrão `true`), `enterToOpenPopup` (padrão `false`), `spaceToOpenPopup` (padrão `true`), `popupPosition` (`top`/`bottom`), `popupAlignTo` (`left`/`right`), campos `$check` e campos `$label`.

```ts
select({
	$field: 'selected',
	options: loadOptions,
	optionsDependsOn: ['category'],
	clearable: true,
	filter: true,
	sort: true,
	$label: 'Fruit',
	$check: {handle: (_event, model) => (model.selected ? undefined : 'Required')}
});
```

Veja [Select](/components/select).

## `mSelect`

Construtor: `mSelect(options)`. `options` e `$field` são obrigatórios.

Dropdown de seleção múltipla. O valor do modelo é um array (ou transformado com `toModel`/`fromModel`). Compartilha as opções de `select` e acrescenta:

- `compact` — exibição compacta dos valores selecionados.
- `toModel` / `fromModel` — transforma entre o array de valores e o valor armazenado no modelo.
- `selectedLabel` — renderizador personalizado do rótulo selecionado.
- `clearable` tem padrão `true` (onde `select` tem padrão `false`).

```ts
mSelect({
	$field: 'multiple',
	options: fruitOptions,
	clearable: true,
	filter: true,
	sort: true,
	$label: 'Fruits'
});
```

Veja [MSelect](/components/mselect).

## Seletores de data e hora

Construtores: `datetime(options)`, `date(options)`, `time(options)`. `$field` é obrigatório; `$model` pode ser herdado.

Todos os três renderizam `HxDateTimePicker` (ou a composição with-check / with-label) com uma entrada formatada e popup de calendário/hora. Seus formatos de exibição têm padrão por tipo:

| Nó | `displayFormat` padrão |
| --- | --- |
| `datetime` | `@d/ymd :hns` |
| `date` | `@d/ymd` |
| `time` | `@d:hns` |

Se `displayFormat`/`availableParts` não cobre uma data completa ou uma sequência de hora válida, o seletor degrada para `HxFormatInput`. O formato do valor de modelo segue os padrões de raiz de datetime/date/time configurados, a menos que `valueFormat` seja definido.

| Opção | Tipo | Padrão | Descrição |
| --- | --- | --- | --- |
| `displayFormat` | string de formato ou função | padrão do tipo | Padrão de exibição Hx (`@d...`), string de formato dayjs ou uma função que retorna um ReactNode. |
| `availableParts` | `HxDateTimeRelatedFormat` | — | Partes de data/hora disponíveis quando `displayFormat` é uma string de formato ou função. |
| `defaultValue` | partes padrão | — | Usado quando o valor do modelo está ausente e para completar valores parciais. |
| `valueFormat` | `HxDateTimeRelatedFormat` | padrão configurado | Formato do valor de modelo. |
| `firstDayOfWeek` | `'sun' \| 'mon' \| 'default'` | `'default'` | Primeiro dia da semana. |
| `weekendDays` | lista de dias de fim de semana | `'default'` | Dias destacados como fim de semana. |
| `calendarLocale` | `'gregory' \| HxLanguageCode` | — | Locale de calendário; `'gregory'` força o calendário Gregoriano. |
| `enterToOpenPopup` | `boolean` | `false` | Se Enter abre o popup. |
| `spaceToOpenPopup` | `boolean` | `true` | Se Espaço abre o popup. |
| `popupPosition` | `'top' \| 'bottom'` | — | Colocação do popup. |
| `popupAlignTo` | `'left' \| 'right'` | — | Alinhamento do popup. |
| `clearable` | `boolean` | `false` | Se o valor pode ser limpo. |
| `placeholder` | `boolean` | `true` | Exibe texto de placeholder quando vazio. |
| `placeholderKey` | conteúdo de página | `~HxCommon.DtpPlaceholder` | Conteúdo do placeholder. |
| `calendarIcon` | conteúdo de página | — | Ícone de calendário personalizado. |
| `zIndex`, `gapToEdge` | `number` | — | Camadas do popup e distância das bordas. |
| `startOfDayKey`, `noonOfDayKey`, `endOfDayKey`, `todayKey`, `clearKey`, `confirmKey` | conteúdo de página | padrões de i18n | Conteúdos dos botões de ação do popup. |
| `valueSyncMode` | `'default' \| 'immediate'` | `'default'` | Se alterações de valor sincronizam com o modelo imediatamente ou na confirmação. |
| campos `$check` | campos with-check | — | Invólucro e mensagem de validação. |
| campos `$label` | campos with-label | — | Linha de rótulo. |

```ts
datetime({$field: 'createdAt', $label: 'Created at', clearable: true});
date({$field: 'dueDate', $label: 'Due date', firstDayOfWeek: 'mon'});
time({$field: 'reminder', $label: 'Reminder', valueSyncMode: 'immediate'});
```

Veja [DateTimePicker](/components/date-time-picker).

## `upload`

Construtor: `upload(options)`. `upload`, `download` e `$field` são obrigatórios.

O modelo armazena um array de valores `HxUploadFile`. `read`/`write` transformam o armazenamento do modelo; `upload`/`download`/`preview`/`thumbnail` implementam E/S.

| Opção | Tipo | Padrão | Descrição |
| --- | --- | --- | --- |
| `upload` | função | obrigatório | Envia arquivos e retorna entradas de arquivo de upload. |
| `download` | função | obrigatório | Baixa um arquivo armazenado. |
| `$field` | string | obrigatório | Caminho do modelo vinculado ao array de arquivos. |
| `color` | `HxUploadColor` | `'primary'` | Esquema de cores. |
| `variant` | `'solid' \| 'outline' \| 'ghost' \| 'link' \| 'dnd' \| 'gallery'` | `'solid'` | Apresentação de botão, arrastar e soltar ou galeria. |
| `maxFileCount` | `number` | — | Número máximo de arquivos. |
| `maxFileSize` | `number` | — | Tamanho máximo de arquivo. |
| `accept` | `string \| string[]` | — | Tipos MIME/extensões aceitos. |
| `capture` | `boolean \| 'environment' \| 'user'` | — | Dica de captura nativa. |
| `read` / `write` | função | — | Transforma o armazenamento do modelo. |
| `preview` / `thumbnail` | função | — | Provedores de pré-visualização / miniatura de arquivo. |
| `buttonUploadKey`, `galleryUploadKey`, `dndUploadKey`, `dndDescKey` | conteúdo de página | padrões de i18n | Texto do botão/área de upload. |
| `$check`, `alwaysKeepMessageDOM`, `$checkMsg` | campos with-check | — | Validação; upload suporta `$check` e `$checkMsg` mas **não** `$checkBox`. |
| `$label`, `$labelTooltip`, `$labelBox` | campos with-label | — | Linha de rótulo. |

```ts
upload({
	$field: 'documents',
	upload: uploadFiles,
	download: downloadFile,
	variant: 'dnd',
	$label: 'Documents'
});
```

Veja [Upload](/components/upload).

#### Demo: options

```tsx
import {ERO} from '@hxbl/data';
import {
	date,
	datetime,
	flex,
	grid,
	label,
	mCheckbox,
	mRadio,
	mSelect,
	optionsLabel,
	page,
	renderPage,
	select,
	time,
	upload
} from '@hxbl/page';

const model = ERO.reactive({
	tags: ['a'],
	tier: 'pro',
	selected: 'a',
	multiple: ['a'],
	createdAt: '2026-01-15T10:30:00',
	dueDate: '2026-02-03',
	reminder: '09:00:00',
	documents: [] as Array<{name: string}>
});

const options = () => [
	{value: 'a', label: label('Alpha'), selectedLabel: label('Alpha (selected)')},
	{value: 'b', label: 'Beta'},
	{value: 'c', label: 'Gamma'}
];

const uploadFiles = async (files: Array<File>) => files.map(file => ({
	details: {name: file.name, size: file.size, mimeType: file.type},
	upload: async () => ({name: file.name, size: file.size, mimeType: file.type})
}));
const downloadFile = async () => (void 0);

export default () => renderPage(
	page.flex.vertical({gapY: 'md', paddingX: 'md', paddingY: 'md', $model: model}, [
		grid.c12({gapX: 'md', gapY: 'md'}, [
			mCheckbox({
				$field: 'tags',
				options: options(),
				direction: 'dir-x',
				lanes: 3,
				maxChecked: 2,
				gridColumnSpan: 6,
				$label: 'Tags'
			}),
			mRadio({
				$field: 'tier',
				options: [
					{value: 'basic', label: 'Basic'},
					{value: 'pro', label: 'Pro'},
					{value: 'enterprise', label: 'Enterprise'}
				],
				direction: 'dir-x',
				gridColumnSpan: 6,
				$label: 'Tier'
			}),
			select({
				$field: 'selected',
				options: options(),
				clearable: true,
				filter: true,
				sort: true,
				gridColumnSpan: 6,
				$label: 'Select'
			}),
			mSelect({
				$field: 'multiple',
				options: options(),
				compact: false,
				clearable: true,
				gridColumnSpan: 6,
				$label: 'Multi-select'
			}),
			datetime({$field: 'createdAt', gridColumnSpan: 4, $label: 'Datetime'}),
			date({$field: 'dueDate', gridColumnSpan: 4, $label: 'Date'}),
			time({$field: 'reminder', gridColumnSpan: 4, $label: 'Time'})
		]),
		flex.horizontal({gapX: 'md', wrap: true, alignItems: 'center'}, [
			optionsLabel({$field: 'selected', options: options(), $label: 'Selected option'}),
			label('Tags:'),
			label({$field: 'tags'})
		]),
		upload({
			$field: 'documents',
			upload: uploadFiles,
			download: downloadFile,
			variant: 'dnd',
			$label: 'Documents'
		})
	])
);
```
