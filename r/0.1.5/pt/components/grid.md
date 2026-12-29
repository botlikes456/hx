# Grid

## Uso básico

Contêiner CSS Grid. Renderiza `<div>`. Os filhos definem o posicionamento de sua célula com `gCols` (span), `gCol` (início), `gRow`, `gRows`, `gJustifySelf`, `gAlignSelf`; os atributos equivalentes `data-hx-grid-cell-*` também funcionam.

```tsx
// Standard 12-column layout
<HxGrid columns={12} gapX="md" gapY="md">
  <HxDiv gCols={4}>Sidebar</HxDiv>
  <HxDiv gCols={8}>Main Content</HxDiv>
</HxGrid>

// 15-column with center alignment
<HxGrid columns={15} gapX="sm" justifyContent="center">
  <HxDiv gCols={5}>Column A</HxDiv>
  <HxDiv gCols={10}>Column B</HxDiv>
</HxGrid>

// With border, centered items
<HxGrid columns={12} border borderRadius="md" gapX="md" gapY="md">
  <HxDiv gCols={6}>Left</HxDiv>
  <HxDiv gCols={6}>Right</HxDiv>
</HxGrid>
```

## Props

| Prop | Tipo | Padrão | Descrição |
|------|------|---------|-------------|
| `columns` | `12 \| 15 \| 16` | `12` | Número de colunas da grade |
| `justifyItems` | `'normal' \| 'start' \| 'end' \| 'center' \| 'stretch'` | `'normal'` | Alinhamento no eixo em linha de um item dentro de sua própria célula |
| `justifyContent` | `'normal' \| 'start' \| 'end' \| 'center' \| 'stretch' \| 'space-between' \| 'space-around' \| 'space-evenly'` | `'normal'` | Distribuição no eixo em linha das trilhas da grade |
| `alignItems` | `'normal' \| 'start' \| 'end' \| 'center' \| 'stretch' \| 'baseline'` | `'normal'` | Alinhamento no eixo de bloco de um item dentro de sua linha |
| `alignContent` | `'normal' \| 'start' \| 'end' \| 'center' \| 'stretch' \| 'space-between' \| 'space-around' \| 'space-evenly'` | `'normal'` | Distribuição no eixo de bloco das linhas |
| `border` | `boolean` | `false` | Exibir borda |
| `borderRadius` | `HxBorderRadius` | — | Raio de borda |
| `gapX` | `HxGap` | `'md'` | Espaçamento horizontal |
| `gapY` | `HxGap` | — | Espaçamento vertical |
| `paddingX` / `paddingY` | `HxPadding` | — | Padding horizontal / vertical |
| `paddingT` | `HxPadding` | — | Padding superior |
| `paddingB` | `HxPadding` | — | Padding inferior |
| `$model` | `HxObject<T>` | — | Modelo reativo (propagado automaticamente aos filhos) |
| `$field` | `ModelPath<T> \| HxDataPath` | — | Caminho do campo do modelo |

## Eventos DOM nativos

Todos os eventos padrão de `<div>` são encaminhados. Como contêiner de layout, ouvintes de eventos DOM raramente são necessários na prática.

## Configuração global

```ts
import { configHxGrid } from '@hxbl/components';
configHxGrid({ columns: 12, gapX: 'md', borderRadius: 'md' });
```

## Colunas centralizadas

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxGrid} from '@hxbl/components';

const model = ERO.reactive({});
const cell = {background: 'var(--hx-bg-color-hover)', padding: '8px 12px', borderRadius: 4};

export default () => (
	<HxGrid $model={model} columns={15} gapX="sm" justifyContent="center" style={{width: 420}}>
		<div data-hx-grid-cell-cols="5" style={cell}>5 / 15</div>
		<div data-hx-grid-cell-cols="10" style={cell}>10 / 15</div>
	</HxGrid>
);
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxGrid} from '@hxbl/components';

const model = ERO.reactive({});
const cell = {
	background: 'var(--hx-bg-color-hover)',
	padding: '8px 12px',
	borderRadius: 4
};

export default () => (
	<HxGrid $model={model} columns={12} gapX="sm" gapY="sm" style={{width: 420}}>
		<div data-hx-grid-cell-cols="4" style={cell}>4 / 12</div>
		<div data-hx-grid-cell-cols="8" style={cell}>8 / 12</div>
		<div data-hx-grid-cell-cols="6" style={cell}>6 / 12</div>
		<div data-hx-grid-cell-cols="6" style={cell}>6 / 12</div>
	</HxGrid>
);
```
