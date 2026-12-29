# MSelect

## Uso básico

Menu suspenso de seleção múltipla baseado no [Select](/components/select) único — mesmo popup, filtro e comportamento de teclado, com semântica de multisseleção: o valor do modelo é um array de valores de opções selecionadas, as seleções alternam no popup e as opções selecionadas são renderizadas como badges removíveis na entrada.

`HxWithCheckMSelect` adiciona validação (veja [WithCheck](/components/with-check)).

O valor do modelo pode ter qualquer formato via conversores `toModel`/`fromModel`; sem eles o campo contém o array de seleção simples. Uma seleção vazia escreve `(void 0)` no modelo.

No modo compacto, as opções selecionadas são renderizadas em uma única linha; opções em excesso se recolhem em um badge `+N`. No modo padrão (não compacto), cada opção selecionada é renderizada como um badge com um botão de remoção.

Delete (ou Backspace no Mac) na **entrada de seleção** limpa **todas** as seleções via `clearValue()` — esse caminho requer `clearable`. Em um **badge** individual, remove aquela seleção — o botão de remoção por badge e Delete / Backspace no nível do badge exigem apenas que o componente não esteja `$disabled`, independentemente de `clearable`. As opções selecionadas são marcadas com um ícone de check no popup e, no modo compacto, também são ordenadas para o topo (a ordenação de opções, quando habilitada, ainda se aplica dentro de cada grupo).

```tsx
// Static options
<HxMSelect $model={form} $field="country" options={[
  { value: 'us', label: 'United States' },
  { value: 'cn', label: 'China' },
]} />

// Async with filter and clear button — options receives (model, context), not a search string
<HxMSelect
  $model={form} $field="user"
  options={async (model, context) => fetchUsers(model, context)}
  filter
  clearable
/>

// Auto-show filter when options exceed 5
<HxMSelect
  $model={form} $field="city"
  options={cityList}
  filterWhenOptionExceed={5}
/>
```

## Props

As mesmas das [props do Select](/components/select#props), além de:

`clearable` tem padrão `true` para `HxMSelect` (o select único não tem padrão); configure-o globalmente com `configHxMSelect({ clearable: false })`.

| Prop | Tipo | Padrão | Descrição |
|------|------|---------|-------------|
| `toModel` | `(value, context) => any` | — | Converte o array de exibição selecionado no valor do modelo |
| `fromModel` | `(value, context) => Array<any>` | — | Converte o valor do modelo no array de exibição selecionado |
| `compact` | `boolean` | `false` | Renderização em linha única com excesso recolhido em um badge `+N`; opções selecionadas são ordenadas para o topo no popup |

Também suportadas (mesmos significados que em `HxSelect`): `downIcon`, `placeholderKey`, `filterPlaceholderKey`, `optionsOnLoadKey`, `noOptionsKey`, `optionsDependsOn`, `onOptionsChange` (padrão `'clear'`), `enterToOpenPopup` (padrão `false`), `spaceToOpenPopup` (padrão `true`), `sameWidthAtMinimum` (padrão `true`).

Não há prop `maxChecked` em `HxMSelect`; apenas `HxMCheckbox` limita a contagem de seleções. O popup permanece aberto ao alternar opções, e as opções são comparadas com `==` flexível.

## Props do popup (HxMSelectPopup)

As mesmas das [props do popup do Select](/components/select#popup-props-hxselectpopup), com os mesmos padrões de chaves de i18n do select único.

## Navegação por teclado

A mesma da [navegação por teclado do Select](/components/select#keyboard-navigation), com duas diferenças: Delete / Backspace na entrada limpa **todas** as seleções (Delete / Backspace no nível do badge remove apenas aquele badge), e Tab no gatilho foca a entrada de filtro apenas no modo compacto ou quando nada está selecionado — com badges renderizados, os badges participam da ordem padrão de Tab.

## Sistema interno de eventos

Espelha o `EventEmitter` do select sob os nomes `EvtHxMSelect_*`:
- `EvtHxMSelect_OptionSelectedChange` — opção clicada/alternada (a entrada atualiza o modelo)
- `EvtHxMSelect_OptionDeselect` — opção removida pelo botão de remoção do badge (o popup limpa sua marca ativa)
- `EvtHxMSelect_OptionDeselectAll` — todas as seleções limpas (o popup limpa todas as marcas ativas)
- `EvtHxMSelect_HoverPreviousOption` — Arrow Up
- `EvtHxMSelect_HoverNextOption` — Arrow Down
- `EvtHxMSelect_SelectHoverOption` — Enter sobre o item destacado
- `EvtHxMSelect_ClosePopup` — Escape ou clique fora
- `EvtHxMSelect_GetSelect` — o gatilho pede o nó DOM do select
- `EvtHxMSelect_GetFilterInput` — o gatilho pede o nó DOM da entrada de filtro

## Configuração global

```ts
import { configHxMSelect } from '@hxbl/components';
configHxMSelect({
  clearable: false, // default: true
  filterWhenOptionExceed: 8,
  maxPopupHeight: 258,
  showSelectedOnPopupOpen: true,
});
```

Também disponível pela API encadeada de configurações: `HxSettings.mSelect({...})`.

## Opções assíncronas

## Com validação

A validação é executada na alteração. Limpe a seleção com o botão ×.

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxMSelect} from '@hxbl/components';

const model = ERO.reactive({country: []});
const options = async () => {
	await new Promise(resolve => setTimeout(resolve, 400));
	return [
		{value: 'cn', label: 'China'},
		{value: 'us', label: 'United States'},
		{value: 'jp', label: 'Japan'}
	];
};

export default () => (
	<HxMSelect $model={model} $field="country" options={options} clearable/>
);
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxMSelect} from '@hxbl/components';

const options = [
	{value: 'cn', label: 'China'},
	{value: 'us', label: 'United States'},
	{value: 'jp', label: 'Japan'}
];
const model = ERO.reactive({country: ['cn']});

export default () => (
	<HxMSelect $model={model} $field="country" options={options} clearable/>
);
```


#### Demo: with-check

```tsx
import {ERO} from '@hxbl/data';
import {HxWithCheckMSelect} from '@hxbl/components';

const model = ERO.reactive({countries: ['cn']});

export default () => (
	<div style={{width: 280}}>
		<HxWithCheckMSelect
			$model={model}
			$field="countries"
			clearable options={[{value: 'cn', label: 'China'}, {value: 'us', label: 'United States'}]}
			$check={{handle: (_event, m) => ((m as {countries?: string[]}).countries?.length ?? 0) > 0 ? void 0 : 'Pick at least one country'}}
		/>
	</div>
);
```
