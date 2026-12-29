# Flex

## Uso básico

Contêiner Flexbox com controles de direção, alinhamento, espaçamento e padding. Renderiza `<div>`.

```tsx
// Horizontal row, centered items
<HxFlex direction="dir-x" justifyContent="center" alignItems="center" gapX="md">
  <HxButton text="Cancel" />
  <HxButton text="Save" />
</HxFlex>

// Vertical stack with gap
<HxFlex direction="dir-y" gapY="sm" paddingX="lg">
  <HxInput $model={form} $field="name" />
  <HxInput $model={form} $field="email" />
</HxFlex>

// No-wrap, space-between
<HxFlex wrap={false} justifyContent="space-between" paddingX="md">
  <HxLabel text="Title" />
  <HxButton text="Edit" variant="ghost" />
</HxFlex>

// Alignment examples
<HxFlex alignItems="start">Top-aligned items</HxFlex>
<HxFlex alignItems="stretch">Full-height items</HxFlex>
<HxFlex alignItems="baseline">Baseline-aligned text</HxFlex>
```

## Props

| Prop | Tipo | Padrão | Descrição |
|------|------|---------|-------------|
| `direction` | `'dir-x' \| 'dir-y'` | `'dir-x'` | Direção flex (linha / coluna) |
| `wrap` | `boolean` | `true` | Habilita `flex-wrap` |
| `justifyContent` | `'start' \| 'end' \| 'center' \| 'space-between' \| 'space-around' \| 'space-evenly' \| 'normal'` | `'normal'` | Alinhamento no eixo principal |
| `alignItems` | `'start' \| 'end' \| 'center' \| 'baseline' \| 'stretch' \| 'normal'` | `'normal'` | Alinhamento no eixo transversal |
| `alignContent` | `'normal' \| 'start' \| 'end' \| 'center' \| 'stretch' \| 'space-between' \| 'space-around'` | `'normal'` | Alinhamento no eixo transversal em múltiplas linhas |
| `border` | `boolean` | `false` | Exibir borda |
| `borderRadius` | `HxBorderRadius` | — | Raio de borda |
| `gapX` | `HxGap` | — | Espaçamento horizontal (`column-gap`) |
| `gapY` | `HxGap` | — | Espaçamento vertical (`row-gap`) |
| `paddingX` | `HxPadding` | — | Padding horizontal |
| `paddingY` | `HxPadding` | — | Padding vertical |
| `paddingT` | `HxPadding` | — | Padding superior |
| `paddingB` | `HxPadding` | — | Padding inferior |

| `$model` | `HxObject<T>` | — | Modelo reativo (propagado automaticamente aos filhos) |
| `$field` | `ModelPath<T> \| HxDataPath` | — | Caminho do campo do modelo |

Todas as `HxCommonProps` também são aceitas: restrições de largura/altura, margens, bordas, props de célula flex/grid (`fGrow`, `fAlignSelf`, `gRow`, `gRows`, `gCol`, `gCols`, `gJustifySelf`, `gAlignSelf`), `color` e o repasse de `data-hx-*`.

## Eventos DOM nativos

Todos os eventos padrão de `<div>` são encaminhados. Como contêiner de layout, ouvintes de eventos DOM raramente são necessários na prática.

## Configuração global

```ts
import { configHxFlex } from '@hxbl/components';
configHxFlex({ direction: 'dir-x', wrap: true, alignItems: 'center' });
```

## Pilha vertical

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxFlex, HxInput} from '@hxbl/components';

const model = ERO.reactive({name: '', email: ''});

export default () => (
	<HxFlex direction="dir-y" gapY="sm" style={{width: 240}}>
		<HxInput $model={model} $field="name" placeholder="Name"/>
		<HxInput $model={model} $field="email" placeholder="Email"/>
	</HxFlex>
);
```


#### Demo: basic

```tsx
import {HxButton, HxFlex} from '@hxbl/components';

export default () => (
	<HxFlex direction="dir-x" gapX="sm" alignItems="center">
		<HxButton text="Cancel" variant="outline"/>
		<HxButton text="Save"/>
	</HxFlex>
);
```
