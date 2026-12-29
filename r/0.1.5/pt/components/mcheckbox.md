# MCheckbox

## Uso básico

Grupo de checkboxes multisseleção. Renderiza uma lista de checkboxes a partir de uma fonte de opções.

```tsx
const options = [
  { value: 'js', label: 'JavaScript' },
  { value: 'ts', label: 'TypeScript' },
  { value: 'rs', label: 'Rust' },
];

// Vertical layout (default)
<HxMCheckbox $model={form} $field="skills" options={options} />

// Horizontal with 3 columns
<HxMCheckbox $model={form} $field="items" options={opts} direction="dir-x" lanes={3} />

// Limit selections
<HxMCheckbox $model={form} $field="top3" options={opts} maxChecked={3} />

// Async options — receives the model and context, not a search string
<HxMCheckbox
  $model={form}
  $field="tags"
  options={async (model, context) => fetchTags(model, context)}
/>

// Custom spacing
<HxMCheckbox $model={form} $field="opts" options={opts} gapX="md" gapY="sm" />
```

## Props

| Prop | Tipo | Padrão | Descrição |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | Modelo reativo |
| `$field` | `ModelPath<T> \| HxDataPath` | — | Caminho do campo do modelo (contém um array de valores selecionados) |
| `options` | `HxSelectOptions<T>` | — | Fonte de opções — array estático ou uma função que retorna um array / promise ([veja Common](/components/common#select-options)) |
| `optionsDependsOn` | `HxDataPath \| HxDataPath[]` | — | Recarrega as opções quando o(s) caminho(s) informado(s) mudarem |
| `onOptionsChange` | `'none' \| 'clear' \| (options) => HxSelectOption \| undefined` | `'clear'` | O que fazer com o valor atual quando as opções mudam |
| `toModel` | `(value, context) => any` | — | Converte o array de exibição marcado no valor do modelo |
| `fromModel` | `(value, context) => Array<any>` | — | Converte o valor do modelo no array de exibição marcado |
| `maxChecked` | `number` | — | Número máximo de seleções simultâneas. No limite, opções desmarcadas ficam desabilitadas; as marcadas continuam habilitadas |
| `direction` | `'dir-x' \| 'dir-y'` | `'dir-y'` | Direção do layout |
| `lanes` | `number` | — | Número de colunas da grade, 1–10 (para layout `dir-x`, ignorado quando a direção é vertical) |
| `gapX` | token de tamanho | — | Espaçamento horizontal entre opções |
| `gapY` | token de tamanho | — | Espaçamento vertical entre opções |
| `enterToSwitchValue` | `boolean` | `false` | A tecla Enter alterna o valor |
| `spaceToSwitchValue` | `boolean` | `true` | A tecla Espaço alterna o valor |
| `$disabled` | `DisabledPropValue<T>` | — | Desabilita o grupo inteiro |
| `optionsOnLoadKey` | `ReactNode` | `~HxCommon.SelectOptionsOnLoad` | Texto do estado de carregamento |
| `noOptionsKey` | `ReactNode` | `~HxCommon.SelectNoOptions` | Texto de opções vazias |

`option.$disabled` desabilita uma opção individual. Uma seleção vazia é escrita como `(void 0)`, e a igualdade de seleção usa `==` flexível.

## Navegação por teclado

Não há navegação com setas no nível do grupo. Cada opção é seu próprio ponto de tabulação; Enter/Espaço alterna a opção focada.

## Renderização

Cada opção renderiza um `<span role="checkbox">` ARIA, não uma entrada nativa. Ouvintes de eventos individuais raramente são necessários — a seleção é tratada pela vinculação `$model`/`$field`.

## Configuração global

```ts
import { configHxMCheckbox } from '@hxbl/components';
configHxMCheckbox({ direction: 'dir-y' });
```

`enterToSwitchValue` / `spaceToSwitchValue` são resolvidos por opção a partir dos padrões da checkbox — configure-os via `configHxCheckbox`, não `configHxMCheckbox`. Existe uma variante pré-embrulhada `HxWithCheckMCheckbox` (veja [WithCheck](/components/with-check)).

## Veja também

- [HxMRadio](/components/mradio) — variante de radio de seleção única
- [HxSelectOptions](/components/common#select-options) — referência do tipo de opções

## Faixas horizontais

## Com validação

A validação é executada na alteração. Desmarque todas as opções.

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxMCheckbox} from '@hxbl/components';

const options = [
	{value: 'js', label: 'JavaScript'},
	{value: 'ts', label: 'TypeScript'},
	{value: 'rs', label: 'Rust'},
	{value: 'go', label: 'Go'},
	{value: 'py', label: 'Python'},
	{value: 'java', label: 'Java'}
];
const model = ERO.reactive({skills: ['ts', 'go']});

export default () => (
	<HxMCheckbox $model={model} $field="skills" options={options} direction="dir-x" lanes={3}/>
);
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxMCheckbox} from '@hxbl/components';

const options = [
	{value: 'js', label: 'JavaScript'},
	{value: 'ts', label: 'TypeScript'},
	{value: 'rs', label: 'Rust'}
];
const model = ERO.reactive({skills: ['ts']});

export default () => (
	<HxMCheckbox $model={model} $field="skills" options={options}/>
);
```


#### Demo: with-check

```tsx
import {ERO} from '@hxbl/data';
import {HxWithCheckMCheckbox} from '@hxbl/components';

const model = ERO.reactive({skills: ['js']});

export default () => (
	<div style={{width: 280}}>
		<HxWithCheckMCheckbox
			$model={model}
			$field="skills"
			options={[{value: 'js', label: 'JavaScript'}, {value: 'ts', label: 'TypeScript'}]}
			$check={{handle: (_event, m) => ((m as {skills?: string[]}).skills?.length ?? 0) > 0 ? void 0 : 'Pick at least one skill'}}
		/>
	</div>
);
```
