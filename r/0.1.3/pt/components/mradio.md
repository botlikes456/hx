# MRadio

## Uso básico

Grupo de radio buttons de seleção única. Renderiza uma lista de radio buttons a partir de uma fonte de opções.

```tsx
const sizes = [
  { value: 's', label: 'Small' },
  { value: 'm', label: 'Medium' },
  { value: 'l', label: 'Large' },
];

// Vertical layout (default)
<HxMRadio $model={form} $field="size" options={sizes} />

// Horizontal with 3 columns
<HxMRadio $model={form} $field="size" options={sizes} direction="dir-x" lanes={3} />

// Async options — receives the model and context, not a search string
<HxMRadio
  $model={form}
  $field="category"
  options={async (model, context) => fetchCategories(model, context)}
/>
```

## Props

| Prop | Tipo | Padrão | Descrição |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | Modelo reativo |
| `$field` | `ModelPath<T> \| HxDataPath` | — | Caminho do campo do modelo |
| `options` | `HxSelectOptions<T>` | — | Fonte de opções ([veja Common](/components/common#select-options)) |
| `optionsDependsOn` | `HxDataPath \| HxDataPath[]` | — | Recarrega as opções quando o(s) caminho(s) informado(s) mudarem |
| `onOptionsChange` | `'none' \| 'clear' \| (options) => HxSelectOption \| undefined` | `'clear'` | O que fazer com o valor atual quando as opções mudam |
| `direction` | `'dir-x' \| 'dir-y'` | `'dir-y'` | Direção do layout |
| `lanes` | `number` | — | Número de colunas da grade, 1–10 (para layout `dir-x`, ignorado quando a direção é vertical) |
| `gapX` | token de tamanho | — | Espaçamento horizontal entre opções |
| `gapY` | token de tamanho | — | Espaçamento vertical entre opções |
| `enterToSwitchValue` | `boolean` | `false` | A tecla Enter alterna |
| `spaceToSwitchValue` | `boolean` | `true` | A tecla Espaço alterna |
| `$disabled` | `DisabledPropValue<T>` | — | Desabilita o grupo inteiro |
| `optionsOnLoadKey` | `ReactNode` | `~HxCommon.SelectOptionsOnLoad` | Texto do estado de carregamento |
| `noOptionsKey` | `ReactNode` | `~HxCommon.SelectNoOptions` | Texto de opções vazias |

`option.$disabled` desabilita uma opção individual. A igualdade de seleção é estrita `===`. Não há `toModel` / `fromModel`, e não há `allowUnchecked` no grupo — clicar na opção selecionada nunca a desmarca.

## Navegação por teclado

Não há navegação com setas no nível do grupo. Cada opção é seu próprio ponto de tabulação; Enter/Espaço seleciona a opção focada.

## Renderização

Cada opção renderiza um `<span role="radio">` ARIA, não uma entrada nativa. Ouvintes de eventos individuais raramente são necessários — a seleção é tratada pela vinculação `$model`/`$field`.

## Configuração global

```ts
import { configHxMRadio } from '@hxbl/components';
configHxMRadio({ direction: 'dir-y' });
```

`enterToSwitchValue` / `spaceToSwitchValue` são resolvidos por opção a partir dos padrões de radio — configure-os via `configHxRadio`, não `configHxMRadio`. Existe uma variante pré-embrulhada `HxWithCheckMRadio` (veja [WithCheck](/components/with-check)).

## Veja também

- [HxMCheckbox](/components/mcheckbox) — variante multisseleção
- [HxRadio](/components/radio) — radio button único

## Layout vertical

## Com validação

A validação é executada na alteração. Escolha Large.

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxMRadio} from '@hxbl/components';

const options = [
	{value: 's', label: 'Small'},
	{value: 'm', label: 'Medium'},
	{value: 'l', label: 'Large'}
];
const model = ERO.reactive({size: 's'});

export default () => (
	<HxMRadio $model={model} $field="size" options={options}/>
);
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxMRadio} from '@hxbl/components';

const options = [
	{value: 's', label: 'Small'},
	{value: 'm', label: 'Medium'},
	{value: 'l', label: 'Large'}
];
const model = ERO.reactive({size: 'm'});

export default () => (
	<HxMRadio $model={model} $field="size" options={options} direction="dir-x" lanes={3}/>
);
```


#### Demo: with-check

```tsx
import {ERO} from '@hxbl/data';
import {HxWithCheckMRadio} from '@hxbl/components';

const model = ERO.reactive({size: 's'});

export default () => (
	<div style={{width: 280}}>
		<HxWithCheckMRadio
			$model={model}
			$field="size"
			options={[{value: 's', label: 'Small'}, {value: 'm', label: 'Medium'}, {value: 'l', label: 'Large'}]}
			$check={{handle: (_event, m) => (m as {size?: string}).size === 'l' ? 'Large is out of stock' : void 0}}
		/>
	</div>
);
```
