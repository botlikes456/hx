# Panel

## Uso básico

Painel recolhível com título no cabeçalho e área de conteúdo no corpo.

```tsx
// Simple panel
<HxPanel title="User Information" border borderRadius="md">
  <HxInput $model={form} $field="name" />
  <HxInput $model={form} $field="email" />
</HxPanel>

// Collapsible with scroll restoration
<HxPanel
  title="Advanced Settings"
  collapsible
  defaultCollapsed
  restoreScroll
>
  <HxInput $model={form} $field="apiKey" type="password" />
</HxPanel>

// Grid body layout
<HxPanel title="Details" bodyColumns={12}>
  <HxDiv style={{ gridColumn: 'span 6' }}>Left</HxDiv>
  <HxDiv style={{ gridColumn: 'span 6' }}>Right</HxDiv>
</HxPanel>
```

## Props

| Prop | Tipo | Padrão | Descrição |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | Modelo reativo |
| `$field` | `ModelPath<T> \| HxDataPath` | — | Caminho do campo do modelo |
| `title` | `ReactNode` | — | Conteúdo do título do cabeçalho |
| `border` | `boolean` | `true` | Exibir borda do painel |
| `borderRadius` | `HxBorderRadius` | `'md'` | Raio de borda |
| `collapsible` | `boolean` | `false` | Habilita a alternância recolher/expandir |
| `defaultCollapsed` | `boolean` | `false` | Iniciar recolhido |
| `restoreScroll` | `boolean` | `true` | Redefine a rolagem do corpo para o topo quando o painel é recolhido, de modo que reexpandir começa na posição inicial de rolagem |
| `bodyColumns` | `12 \| 15 \| 16` | `12` | Colunas da grade CSS para o conteúdo do corpo |
| `$domHeader` | atributos HTML | — | Atributos extras no elemento de cabeçalho |
| `$domBody` | atributos HTML | — | Atributos extras no elemento de corpo |

Props de layout do cabeçalho: `headerJustifyContent` (padrão `'space-between'`), `headerAlignItems` (`'start'`), `headerAlignContent` (`'start'`), `headerGapX`, `headerGapY`, `headerPaddingX`, `headerPaddingT`, `headerPaddingB`. Props de layout do corpo: `bodyJustifyItems`, `bodyJustifyContent`, `bodyAlignItems`, `bodyAlignContent` (todos `'normal'`), `bodyGapX`, `bodyGapY`, `bodyPaddingX`, `bodyPaddingT`, `bodyPaddingB`. Todo o conteúdo do corpo é colocado em uma grade CSS de `bodyColumns` colunas.

`$visible` e `$change` são herdados de `HxStdProps`.

## Subcomponentes

Estes componentes internos **não** são exportados pelo barrel do pacote.

- **`HxPanelHeader`** — Linha do cabeçalho: título mais um botão dedicado de recolher com estilo ghost (`data-hx-panel-collapse-button`). O cabeçalho/título em si não é clicável, e nenhum `aria-expanded` é escrito.
- **`HxPanelBody`** — Área de conteúdo do corpo. Permanece montada quando recolhida; o CSS `data-hx-panel-collapsed` da raiz a oculta.
- **`HxPanelProvider`** — Contexto orientado a eventos: `checkCollapsed`, `collapse`, `expand`, cada um com ouvintes `on…` / `off…`.

## Teclado (modo recolhível)

- **Enter / Space** no **botão** de recolher — Alterna recolher/expandir. O título não é um botão e não responde a teclas.

## Eventos DOM nativos

O botão de recolher encaminha eventos de botão; o corpo encaminha eventos de `<div>`. Recolher/expandir é disparado pelo botão dedicado.

## Configuração global

```ts
import { configHxPanel } from '@hxbl/components';
configHxPanel({ border: true, borderRadius: 'md', bodyColumns: 12, restoreScroll: true });
```

## Painel recolhível

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxInput, HxPanel} from '@hxbl/components';

const model = ERO.reactive({name: ''});

export default () => (
	<div style={{width: 320}}>
		<HxPanel title="Advanced Settings" collapsible defaultCollapsed border borderRadius="md" bodyPaddingX="md" bodyPaddingT="md" bodyPaddingB="md">
			<HxInput $model={model} $field="name" placeholder="Name" gCols={12}/>
		</HxPanel>
	</div>
);
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxInput, HxPanel} from '@hxbl/components';

const model = ERO.reactive({name: '', email: ''});

export default () => (
	<div style={{width: 320}}>
		<HxPanel title="User Information" border borderRadius="md" bodyGapY="sm" bodyPaddingX="md" bodyPaddingT="md" bodyPaddingB="md">
			<HxInput $model={model} $field="name" placeholder="Name" gCols={12}/>
			<HxInput $model={model} $field="email" placeholder="Email" gCols={12}/>
		</HxPanel>
	</div>
);
```
