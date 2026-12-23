# Actions

## Uso básico

Menu suspenso de ações — combina um botão de gatilho com um popup contendo itens de ação.

`tailing` aceita apenas elementos `HxButton`, planos ou aninhados em arrays. Um array plano é um grupo; arrays aninhados são grupos separados por um divisor. Qualquer outro elemento é registrado em log e descartado. `leading` também aceita um `HxLabel` (renderizado como o rótulo do gatilho) ou um grupo de botões (um array de `HxButton`, não um fragmento), caso em que um botão de ícone "Mais" (reticências) é acrescentado para abrir o popup.

```tsx
<HxActions
  $model={form}
  leading={<HxButton text="Actions" />}
  tailing={[
    <HxButton text="Edit" onClick={edit} />,
    <HxButton text="Duplicate" onClick={dup} />,
    [
      <HxButton text="Delete" color="danger" onClick={del} />
    ]
  ]}
  color="primary"
  variant="outline"
/>
```

Os botões do popup são forçados para `variant="ghost"`; `color` é injetado apenas quando o item não define uma. Clicar em um item fecha o popup automaticamente.

## Props

| Prop | Tipo | Padrão | Descrição |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | Modelo reativo opcional |
| `$visible` | `VisiblePropValue<T>` | `true` | As mesmas três formas de `$disabled` |
| `$disabled` | `DisabledPropValue<T>` | — | Desativa o gatilho e o remove da ordem de tabulação |
| `$change` | `ChangePropValue<T>` | — | Ouvinte(s) invocado(s) com `(event, model, context)` quando um caminho monitorado muda |
| `color` | `HxColor` | `'primary'` | Cor do botão de gatilho |
| `variant` | `Exclude<HxButtonVariant, 'link'>` | `'solid'` | Variante do botão de gatilho |
| `leading` | `HxActionsLeading` | — | Conteúdo do gatilho (clique para alternar o popup); por padrão é um botão "Mais" (reticências) quando omitido |
| `tailing` | `HxActionsTailing` | **obrigatório** | Conteúdo do menu suspenso do popup |
| `zIndex` | `number` | `2000` | z-index do popup; `configHxActions({zIndex})` substitui o padrão compartilhado do popup |
| `gapToEdge` | `number` | `5` | Distância mínima entre o popup e a borda da viewport (px), não o gatilho; compartilha os padrões do popup, `configHxActions({gapToEdge})` substitui |
| `popupPosition` | `'top' \| 'bottom'` | — | Força o popup abaixo / acima do gatilho em vez de detectar automaticamente |
| `popupAlignTo` | `'left' \| 'right'` | — | Força o alinhamento horizontal com o gatilho; é lógico, portanto espelha em RTL |

Além das props de contêiner do `HxFlex` (padding / margin / border, `alignItems`, `alignContent`, `justifyContent`, `gapY` e as props de célula flex / grid; `direction` e `wrap` são fixas em `dir-x` / sem quebra no gatilho).

## Subcomponentes

Os componentes internos `HxActionsLeadingContent` / `HxActionsTailingContent` **não** são exportados pelo barrel do pacote. Suas responsabilidades: o leading cuida de mostrar/ocultar, detecção de clique externo e eventos de teclado; o tailing renderiza o popup e gerencia o hover via `data-hx-hover`.

A navegação por teclado dá a volta e ignora itens desabilitados. O popup tem pelo menos a mesma largura do gatilho (`sameWidthAtMinimum`).

## Navegação por teclado

- **Escape** — Fecha o popup
- **Enter / Space** — Com o popup aberto, seleciona o item atualmente em hover
- **Arrow Up / Down** — Com o popup fechado, abre-o; com ele aberto, move o hover para o item anterior / seguinte

## Eventos DOM nativos

Todos os eventos no botão de gatilho e no conteúdo do popup são encaminhados. Na prática, a interação ocorre pelos eventos do próprio conteúdo de `leading`/`tailing` (`onClick` nos itens de menu), com a navegação por teclado tratada internamente.

## Configuração global

```ts
import { configHxActions } from '@hxbl/components';
configHxActions({ color: 'primary', variant: 'solid' });
```

## Ações agrupadas

`leading` aceita um grupo de botões; um gatilho Mais (reticências) é acrescentado para abrir o popup.

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxActions, HxButton} from '@hxbl/components';

const model = ERO.reactive({});

export default () => (
	<HxActions
		$model={model}
		leading={[
			<HxButton text="Save"/>,
			<HxButton text="Cancel" variant="outline"/>
		]}
		tailing={[
			<HxButton text="Edit"/>,
			<HxButton text="Duplicate"/>,
			[<HxButton text="Archive"/>],
			[<HxButton text="Delete" color="danger"/>]
		]}
		color="primary"
		variant="outline"
	/>
);
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxActions, HxButton} from '@hxbl/components';

const model = ERO.reactive({});

export default () => (
	<HxActions
		$model={model}
		leading={<HxButton text="Actions"/>}
		tailing={[
			<HxButton text="Edit"/>,
			<HxButton text="Duplicate"/>,
			[<HxButton text="Delete" color="danger"/>]
		]}
		color="primary"
		variant="outline"
	/>
);
```
