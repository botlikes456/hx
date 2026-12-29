# OptionsLabel

## Uso básico

Componente de exibição que resolve um valor vinculado (único ou array) em rótulos de opção. Usa o mesmo pipeline de opções do `HxSelect` (array estático ou opções de função síncrona/assíncrona). Renderiza `<span>`.

```tsx
// Static options, single value -> 'Odd'
<HxOptionsLabel $model={model} $field="value"
                options={[{value: 1, label: 'Odd'}, {value: 2, label: 'Even'}]}/>

// Array values are joined with commas -> 'Design,Marketing'
<HxOptionsLabel $model={model} $field="departments" options={departmentOptions}/>

// Async options show the loading state until resolved
<HxOptionsLabel $model={model} $field="value" options={fetchOptions}/>
```

Uma opção correspondente renderiza `option.selectedLabel ?? option.label`. A correspondência de valor é flexível (`==`), então um valor de modelo numérico corresponde a um valor de opção numérico. O valor correspondido também é espelhado no atributo `data-hx-options-label-value`.

## Estados (`data-hx-options-label-state`)

| Estado | Condição | Conteúdo |
|-------|-----------|---------|
| `loading` | opções ainda não resolvidas | `optionsOnLoadKey` |
| `no-options` | opções resolvidas em um array vazio | `noOptionsKey` |
| `no-value` | valor vinculado é null/undefined | vazio |
| `option-found` | valor único correspondido, ou todo valor do array correspondido | rótulo(s) correspondente(s), array unido com `,` |
| `some-option-not-found` | array com correspondências parciais | apenas rótulos correspondentes, valores ausentes ignorados |
| `option-not-found` | valor único sem correspondência, ou array sem nenhuma correspondência | `optionNotFoundKey` (único) / vazio (array) |

## Props

| Prop | Tipo | Padrão | Descrição |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | Modelo reativo (obrigatório) |
| `$field` | `ModelPath<T> \| HxDataPath` | — | Caminho do valor a exibir |
| `options` | `HxSelectOptions<T>` | — | Fonte de opções: array estático, função síncrona ou assíncrona |
| `optionsDependsOn` | `HxDataPath \| Array<HxDataPath>` | — | Caminhos do modelo que disparam uma recarga das opções |
| `onOptionsChange` | `'none' \| 'clear' \| ((options) => HxSelectOption \| undefined)` | — | Ajuste de valor quando as opções são recarregadas via `optionsDependsOn`; com `'clear'`, uma recarga define o valor como `null` sempre que ele não é nulo (não apenas quando ele desaparece das novas opções) |
| `optionsOnLoadKey` | `ReactNode` | `'~HxCommon.SelectOptionsOnLoad'` | Texto do estado de carregamento |
| `noOptionsKey` | `ReactNode` | `'~HxCommon.SelectNoOptions'` | Texto do estado sem opções |
| `optionNotFoundKey` | `ReactNode` | `'~HxCommon.SelectOptionNotFound'` | Texto do estado de não encontrado |

## Configuração global

```ts
import { configHxOptionsLabel } from '@hxbl/components';

configHxOptionsLabel({
  optionsOnLoadKey: '~MyApp.Loading',    // default: '~HxCommon.SelectOptionsOnLoad'
  noOptionsKey: '~MyApp.NoOptions',      // default: '~HxCommon.SelectNoOptions'
  optionNotFoundKey: '~MyApp.NotFound',  // default: '~HxCommon.SelectOptionNotFound'
});
```

## Valores de array

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxOptionsLabel} from '@hxbl/components';

const options = [
	{value: 'design', label: 'Design'},
	{value: 'marketing', label: 'Marketing'}
];
const model = ERO.reactive({departments: ['design', 'marketing']});

export default () => (
	<HxOptionsLabel $model={model} $field="departments" options={options}/>
);
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxOptionsLabel} from '@hxbl/components';

const options = [{value: 1, label: 'Odd'}, {value: 2, label: 'Even'}];
const model = ERO.reactive({value: 1});

export default () => (
	<HxOptionsLabel $model={model} $field="value" options={options}/>
);
```
