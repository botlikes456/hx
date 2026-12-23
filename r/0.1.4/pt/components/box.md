# Box

## Uso básico

O contêiner de layout mais simples — um `<div>` com borda, padding e raio de borda configuráveis.

```tsx
<HxBox border borderRadius="md" paddingX="lg" paddingT="md" paddingB="md">
  <p>Boxed content</p>
</HxBox>

<HxBox paddingX="sm">
  <HxLabel text="Padded content" />
</HxBox>
```

## Props

| Prop | Tipo | Padrão | Descrição |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | Modelo reativo (propagado automaticamente aos filhos) |
| `$field` | `ModelPath<T> \| HxDataPath` | — | Caminho do campo do modelo |
| `border` | `boolean` | `false` | Exibir uma borda |
| `borderRadius` | `HxBorderRadius` | — | Token de tamanho do raio de borda |
| `paddingX` | `HxPadding` | — | Padding horizontal |
| `paddingY` | `HxPadding` | — | Padding vertical |
| `paddingT` | `HxPadding` | — | Padding superior |
| `paddingB` | `HxPadding` | — | Padding inferior |

O Box declara seus próprios padrões de padding superior/inferior, então `paddingY` é sobreposto por eles — use `paddingT` e `paddingB` juntos em vez disso.

Todas as `HxCommonProps` também são aceitas: restrições de largura/altura, margens, props de célula flex/grid, `color` e o repasse de `data-hx-*`.

## Eventos DOM nativos

Todos os eventos padrão de `<div>` são encaminhados: `onClick`, `onScroll`, `onMouseDown`, `onMouseUp`, `onMouseEnter`, `onMouseLeave`, `onMouseMove`, `onMouseOver`, `onMouseOut`, `onKeyDown`, `onKeyUp`, `onFocus`, `onBlur`, `onTouchStart`, `onTouchEnd`, `onTouchMove`, `onPointerDown`, `onPointerUp`, `onPointerEnter`, `onPointerLeave`.

Na prática, contêineres de layout raramente precisam de ouvintes de eventos DOM.

## Configuração global

```ts
import { configHxBox } from '@hxbl/components';
configHxBox({ border: false });
```

## Layout de cartão

#### Demo: advanced

```tsx
import {HxBox, HxButton, HxFlex, HxLabel} from '@hxbl/components';

export default () => (
	<HxBox border borderRadius="md" paddingX="md" paddingT="md" paddingB="md" style={{width: 260}}>
		<HxFlex direction="dir-y" gapY="sm" alignItems="start">
			<HxLabel text="Project settings"/>
			<HxLabel text="Manage members and permissions."/>
			<HxButton text="Open"/>
		</HxFlex>
	</HxBox>
);
```


#### Demo: basic

```tsx
import {HxBox, HxLabel} from '@hxbl/components';

export default () => (
	<HxBox border borderRadius="md" paddingX="md" paddingT="md" paddingB="md" style={{width: 240}}>
		<HxLabel text="Boxed content"/>
	</HxBox>
);
```
