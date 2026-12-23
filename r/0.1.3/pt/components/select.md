# Select

## Uso básico

Select suspenso com filtragem, ordenação e limpeza opcionais. Usa `HxPopup` internamente para posicionamento.

`HxWithCheckSelect` adiciona validação (veja [WithCheck](/components/with-check)).

Rótulos selecionados longos são truncados com reticências (linha única).

```tsx
// Static options
<HxSelect $model={form} $field="country" options={[
  { value: 'us', label: 'United States' },
  { value: 'cn', label: 'China' },
]} />

// Async with filter and clear button — options receives (model, context), not a search string
<HxSelect
  $model={form} $field="user"
  options={async (model, context) => fetchUsers(model, context)}
  filter
  clearable
/>

// Auto-show filter when options exceed 5
<HxSelect
  $model={form} $field="city"
  options={cityList}
  filterWhenOptionExceed={5}
/>

// Full configuration
<HxSelect
  $model={form} $field="product"
  options={productOpts}
  filter
  sort
  clearable
  placeholderKey="Select a product..."
  minPopupWidth={300}
  maxPopupHeight={400}
  popupPosition="bottom"
  popupAlignTo="right"
  zIndex={1050}
  gapToEdge={4}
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
| `clearable` | `boolean` | — | Exibe um botão limpar/X para redefinir o valor; também habilita Delete (e Backspace no Mac) |
| `filter` | `boolean \| undefined` | — | Exibe a entrada de filtro. Quando omitido, aparece assim que a contagem de opções atinge `filterWhenOptionExceed`; `false` a desabilita |
| `sort` | `boolean` | — | Ordena as opções alfabeticamente por rótulo |
| `selectedLabel` | `(option: HxSelectOption) => ReactNode` | — | Renderiza o rótulo do controle fechado a partir da opção selecionada (o campo `selectedLabel` da própria opção ainda tem precedência) |
| `placeholder` | `boolean` | `true` | Se deve exibir o texto de placeholder quando nada está selecionado |
| `placeholderKey` | `ReactNode` | `'~HxCommon.SelectPlaceholder'` | Texto de placeholder ou chave de i18n |
| `downIcon` | `ReactNode` | — | Ícone de dropdown personalizado |
| `showSelectedOnPopupOpen` | `boolean` | `true` | Rola até / destaca a seleção atual ao abrir |
| `filterWhenOptionExceed` | `number` | `8` | Habilita automaticamente o filtro quando a contagem de opções é **>=** este valor (a configuração limita a no mínimo 8) |
| `minPopupWidth` | `number` | — | Largura mínima do popup (px) |
| `maxPopupHeight` | `number` | `258` | Altura máxima do popup (px); a configuração limita a no mínimo 200 |
| `sameWidthAtMinimum` | `boolean` | `true` | Popup pelo menos tão largo quanto o gatilho |
| `enterToOpenPopup` | `boolean` | `false` | Enter abre o popup quando fechado |
| `spaceToOpenPopup` | `boolean` | `true` | Espaço abre o popup quando fechado |
| `popupPosition` | `'top' \| 'bottom'` | — | Força o popup abaixo / acima do gatilho em vez de detectar automaticamente |
| `popupAlignTo` | `'left' \| 'right'` | — | Força o alinhamento horizontal com o gatilho; lógico, portanto espelha em RTL |
| `zIndex` | `number` | — | z-index do popup |
| `gapToEdge` | `number` | — | Distância mínima entre o popup e a borda da **viewport** (px) |

## Props do popup (HxSelectPopup)

| Prop | Tipo | Padrão | Descrição |
|------|------|---------|-------------|
| `optionsOnLoadKey` | `ReactNode` | `'~HxCommon.SelectOptionsOnLoad'` | Rótulo enquanto opções assíncronas carregam |
| `noOptionsKey` | `ReactNode` | `'~HxCommon.SelectNoOptions'` | Rótulo quando nenhuma opção corresponde |
| `filterPlaceholderKey` | `ReactNode` | `'~HxCommon.SelectFilterPlaceholder'` | Placeholder da entrada de filtro |

A filtragem é uma correspondência de substring de rótulo sem distinção de maiúsculas/minúsculas, realizada no lado do cliente sobre as opções carregadas; digitar no filtro não consulta novamente a fonte de opções. O texto do filtro sobrevive a uma alteração de opções: quando novas opções chegam, o texto permanece e é reaplicado a elas. Quando um carregamento posterior de opções fica abaixo de `filterWhenOptionExceed`, a entrada de filtro é ocultada e seu texto é limpo, restaurando quaisquer opções ocultas.

## Navegação por teclado

- **Arrow Up / Down** — Com o popup fechado, abre-o; com ele aberto, move o destaque (a manipulação de atributos DOM evita re-renderizações em listas grandes). Opções desabilitadas são ignoradas
- **Enter** — Seleciona a opção destacada; com o popup fechado, abre-o apenas quando `enterToOpenPopup` está definido
- **Space** — Com o popup fechado, abre-o quando `spaceToOpenPopup` está definido; com ele aberto, seleciona
- **Escape** — Fecha o popup
- **Delete** / **Backspace (Mac)** — Limpa o valor quando `clearable`
- **Tab** — Não há contenção de foco: no gatilho, Tab move o foco para a entrada de filtro; no filtro, Shift+Tab retorna ao gatilho e Tab move para o próximo nó tabulável

## Sistema interno de eventos

O select usa `EventEmitter` para a comunicação entre gatilho e popup:
- `EvtHxSelect_OptionSelect` — opção clicada/selecionada
- `EvtHxSelect_HoverPreviousOption` — Arrow Up
- `EvtHxSelect_HoverNextOption` — Arrow Down
- `EvtHxSelect_SelectHoverOption` — Enter sobre o item destacado
- `EvtHxSelect_ClosePopup` — Escape ou clique fora
- `EvtHxSelect_GetSelect` — o gatilho pede o nó DOM do select
- `EvtHxSelect_GetFilterInput` — o gatilho pede o nó DOM da entrada de filtro

## Eventos DOM nativos

A entrada do gatilho e o popup encaminham todos os eventos DOM padrão, mas na prática eles raramente são necessários — a seleção é gerenciada pela vinculação `$model`/`$field`, e a navegação por teclado é tratada internamente. Use `onFocus`/`onBlur` se precisar acompanhar o estado de foco.

## Configuração global

```ts
import { configHxSelect } from '@hxbl/components';
configHxSelect({
  filterWhenOptionExceed: 8,
  maxPopupHeight: 258,
  showSelectedOnPopupOpen: true,
});
```

## Opções assíncronas

## Com validação

A validação é executada na alteração. Escolha um país e depois limpe-o com o botão ×.

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxSelect} from '@hxbl/components';

const model = ERO.reactive({country: ''});
const options = async () => {
	await new Promise(resolve => setTimeout(resolve, 400));
	return [
		{value: 'cn', label: 'China'},
		{value: 'us', label: 'United States'},
		{value: 'jp', label: 'Japan'}
	];
};

export default () => (
	<HxSelect $model={model} $field="country" options={options} clearable filter/>
);
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxSelect} from '@hxbl/components';

const options = [
	{value: 'cn', label: 'China'},
	{value: 'us', label: 'United States'},
	{value: 'jp', label: 'Japan'}
];
const model = ERO.reactive({country: 'cn'});

export default () => (
	<HxSelect $model={model} $field="country" options={options} clearable/>
);
```


#### Demo: with-check

```tsx
import {ERO} from '@hxbl/data';
import {HxWithCheckSelect} from '@hxbl/components';

const model = ERO.reactive({country: 'cn'});

export default () => (
	<div style={{width: 280}}>
		<HxWithCheckSelect
			$model={model}
			$field="country"
			clearable options={[{value: 'cn', label: 'China'}, {value: 'us', label: 'United States'}]}
			$check={{handle: (_event, m) => (m as {country?: string}).country ? void 0 : 'Country is required'}}
		/>
	</div>
);
```
