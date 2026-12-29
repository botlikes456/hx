# Tabs

## Uso básico

Conteúdo em abas com navegação no cabeçalho e troca de corpo. Cada aba é definida como um objeto no array `content`.

O indicador da aba ativa e a rolagem do cabeçalho usam deslocamentos lógicos. Em direção RTL, as abas são dispostas da direita para a esquerda, o indicador se posiciona a partir da borda inicial em linha (direita), e o menu suspenso de abas excedentes fica fixo na extremidade final em linha (esquerda).

```tsx
<HxTabs
  $model={form}
  content={[
    { mark: 'general', header: 'General', body: <GeneralTab />, defaultActive: true },
    { mark: 'security', header: 'Security', body: <SecurityTab /> },
    { mark: 'billing', header: 'Billing', body: <BillingTab />,
      $disabled: {on: 'canBill', handle: (_ev, m) => !m.canBill, default: (m) => !m.canBill} },
  ]}
  border
  borderRadius="md"
  contentPaddingX="lg"
  restoreScroll
/>
```

## Props

| Prop | Tipo | Padrão | Descrição |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | Modelo reativo, passado para todos os corpos de abas |
| `$field` | `ModelPath<T> \| HxDataPath` | — | Caminho de campo aninhado do modelo |
| `content` | `HxTab[]` | **obrigatório** | Array de definições de abas |
| `border` | `boolean` | `false` | Exibe uma borda ao redor da faixa do cabeçalho e da área de conteúdo; quando ativa, o indicador deslizante da aba ativa é ocultado |
| `borderRadius` | `HxTabsBorderRadius` | — | Raio de borda |
| `contentPaddingX` | `HxTabsPaddingX` | — | Padding horizontal do corpo. O fallback de 12px se aplica apenas quando nem `padding-x` nem `padding-y` estão definidos |
| `contentPaddingT` | `HxTabsPaddingT` | — | Padding superior do corpo |
| `contentPaddingB` | `HxTabsPaddingB` | — | Padding inferior do corpo |
| `contentContainerType` | `'block' \| 'flex' \| 'grid'` | `'grid'` | Display CSS do conteúdo do corpo da aba |
| `restoreScroll` | `boolean` | `true` | Restaura a posição de rolagem ao retornar a uma aba visualizada anteriormente |

## Definição de HxTab

Cada elemento em `content`:

| Prop | Tipo | Obrigatório | Descrição |
|------|------|----------|-------------|
| `mark` | `string` | não | Identificador único usado para navegação programática e como valor de `data-hx-tab-mark` |
| `header` | `ReactNode` | não | Conteúdo renderizado no cabeçalho da aba |
| `body` | `ReactNode` | não | Conteúdo renderizado quando esta aba está ativa |
| `defaultActive` | `boolean` | não | Aba inicialmente ativa; caso contrário, a primeira aba fica ativa |
| `$visible` | `VisiblePropValue<T>` | não | Booleano, função avaliada na montagem / re-renderização do pai, ou monitor `{on, handle}`. Abas ocultas ainda são renderizadas com `data-hx-visible="no"`; seus corpos permanecem montados (corpos inativos são `display: none`), então o estado da aba é preservado. Abas ocultas nunca entram no menu suspenso de excesso e não podem ser ativadas, inclusive via `active()`. Quando a aba ativa fica oculta, a ativação avança automaticamente para a aba disponível mais próxima |
| `$disabled` | `DisabledPropValue<T>` | não | Booleano, função avaliada na montagem / re-renderização do pai, ou monitor `{on, handle}` — não pode ser selecionada; uma aba ativa que fica desabilitada avança automaticamente da mesma forma |

## Subcomponentes

Os componentes internos `HxTabsHeader` / `HxTabsBody` / `HxTabHeader` / `HxTabBody` **não** são exportados pelo barrel do pacote.

- **`HxTabsHeader`** — Linha de cabeçalhos de abas, incluindo o indicador deslizante da aba ativa e o seletor "mais" de excesso
- **`HxTabsBody`** — Contêiner para todos os corpos de abas
- **`HxTabHeader`** — Cabeçalho individual de aba (clique ou teclado para alternar)
- **`HxTabBody`** — Corpo individual de aba; corpos inativos permanecem montados e são ocultados com `display: none`

## Navegação por teclado

- **Enter / Space** — Ativa o cabeçalho de aba focado
- **Tab** — Move o foco para a linha de cabeçalhos / conteúdo da aba ativa usando a ordem normal do navegador

Não há navegação com setas esquerda / direita no nível do grupo. Cada cabeçalho é seu próprio ponto de tabulação.

## Hooks

- `useHxTabs()` — contexto de contêiner orientado a eventos: `getActiveMarkAndIndex`, `checkActive`, `checkActiveable`, `active`, `doActive`, `activeChanged`, cada um com ouvintes `on…` / `off…`
- `useHxTabHeader()` — contexto de cabeçalho de aba orientado a eventos: `checkActive`, `active`, apenas registro de ouvintes
- `useHxTabBody()` — contexto de corpo de aba orientado a eventos: `checkActive`, `checkActiveable`, `active({markOrIndex, activeCheck?, activeableCheck?})` — permite que um componente dentro de uma aba ative uma aba por conta própria

Esses hooks são exportados pelo barrel do pacote. De fora de uma subárvore de abas, alcance-os pela hierarquia: `findClosestHxTabs(useHxContext())` / `findClosestHxTabBody(useHxContext())` (veja [Hooks](/components/hooks#usehxhierarchy)).

## Eventos DOM nativos

Todos os eventos são encaminhados. Na prática, a troca de abas é tratada internamente por cliques no cabeçalho e navegação por teclado. `onClick` nos cabeçalhos de abas está disponível, mas geralmente é desnecessário — reaja via vinculações `$model` ou pelo contexto compartilhado.

## Configuração global

```ts
import { configHxTabs } from '@hxbl/components';
configHxTabs({ restoreScroll: true, containerType: 'grid' });
```

## Aba desabilitada

## Sem borda

`border` vem desativado por padrão: o indicador ativo deslizante aparece e nenhuma moldura é desenhada ao redor do cabeçalho ou do corpo.

## Mais abas em excesso

Quando o cabeçalho fica sem espaço, as abas restantes se recolhem em um menu suspenso "mais" fixado na extremidade em linha (a borda esquerda em RTL).

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxTabs} from '@hxbl/components';

const model = ERO.reactive({canBill: false});

export default () => (
	<HxTabs
		$model={model}
		content={[
			{mark: 'general', header: 'General', body: <div style={{padding: 12}}>General settings.</div>, defaultActive: true},
			{
				mark: 'billing',
				header: 'Billing',
				body: <div style={{padding: 12}}>Billing requires the billing role.</div>,
				$disabled: {on: 'canBill', handle: (_event, m) => !(m as {canBill?: boolean}).canBill, default: (m) => !(m as {canBill?: boolean}).canBill}
			}
		]}
		border
		borderRadius="md"
	/>
);
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxTabs} from '@hxbl/components';

const model = ERO.reactive({});

export default () => (
	<HxTabs
		$model={model}
		content={[
			{
				mark: 'general',
				header: 'General',
				body: <div style={{padding: 12}}>General settings.</div>,
				defaultActive: true
			},
			{
				mark: 'security',
				header: 'Security',
				body: <div style={{padding: 12}}>Security settings.</div>
			}
		]}
		border
		borderRadius="md"
	/>
);
```


#### Demo: borderless

```tsx
import {ERO} from '@hxbl/data';
import {HxTabs} from '@hxbl/components';

const model = ERO.reactive({});

export default () => (
	<HxTabs
		$model={model}
		content={[
			{mark: 'general', header: 'General', body: <div style={{padding: 12}}>General settings.</div>, defaultActive: true},
			{mark: 'security', header: 'Security', body: <div style={{padding: 12}}>Security settings.</div>},
			{mark: 'billing', header: 'Billing', body: <div style={{padding: 12}}>Billing settings.</div>}
		]}
	/>
);
```


#### Demo: overflow

```tsx
import {ERO} from '@hxbl/data';
import {HxTabs} from '@hxbl/components';

const model = ERO.reactive({});

export default () => (
	<div style={{width: 420}}>
		<HxTabs
			$model={model}
			content={[
			{mark: 'tab-0', header: 'Overview', body: <div style={{padding: 12}}>Overview content.</div>, defaultActive: true},
			{mark: 'tab-1', header: 'Members', body: <div style={{padding: 12}}>Members content.</div>},
			{mark: 'tab-2', header: 'Billing', body: <div style={{padding: 12}}>Billing content.</div>},
			{mark: 'tab-3', header: 'Security', body: <div style={{padding: 12}}>Security content.</div>},
			{mark: 'tab-4', header: 'Integrations', body: <div style={{padding: 12}}>Integrations content.</div>},
			{mark: 'tab-5', header: 'Notifications', body: <div style={{padding: 12}}>Notifications content.</div>},
			{mark: 'tab-6', header: 'Audit log', body: <div style={{padding: 12}}>Audit log content.</div>},
			{mark: 'tab-7', header: 'API keys', body: <div style={{padding: 12}}>API keys content.</div>},
			{mark: 'tab-8', header: 'Danger zone', body: <div style={{padding: 12}}>Danger zone content.</div>}
			]}
		/>
	</div>
);
```
