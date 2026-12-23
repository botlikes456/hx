# Separator

## Uso básico

Linha divisória visual. Renderiza `<div>`.

```tsx
// Horizontal divider with vertical margin
<HxSeparator direction="dir-x" color="waive" marginY="md" />

// Vertical divider between inline elements
<HxFlex direction="dir-x" alignItems="center">
  <span>Left</span>
  <HxSeparator direction="dir-y" marginX="sm" />
  <span>Right</span>
</HxFlex>
```

## Props

| Prop | Tipo | Padrão | Descrição |
|------|------|---------|-------------|
| `direction` | `'dir-x' \| 'dir-y'` | `'dir-x'` | Orientação. `'dir-x'` = horizontal, `'dir-y'` = vertical |
| `color` | `HxColor` | — | Cor da linha |
| `size` | token de tamanho | — | Comprimento da linha (horizontal) ou altura (vertical). A espessura é fixada em 1px |
| `marginX` | token de tamanho | `none` | Margem horizontal |
| `marginY` | token de tamanho | `none` | Margem vertical |
| `$model` | `HxObject<T>` | — | Modelo reativo |

## Eventos DOM nativos

Todos os eventos padrão de `<div>` são encaminhados. Como uma linha divisória visual, ouvintes de eventos DOM raramente são necessários na prática.

## Configuração global

```ts
import { configHxSeparator } from '@hxbl/components';
configHxSeparator({ color: 'waive' });
```

## Divisor vertical

#### Demo: advanced

```tsx
import {HxFlex, HxSeparator} from '@hxbl/components';

export default () => (
	<HxFlex direction="dir-x" alignItems="center" gapX="sm" style={{width: 240}}>
		<span>Left</span>
		<HxSeparator direction="dir-y"/>
		<span>Middle</span>
		<HxSeparator direction="dir-y"/>
		<span>Right</span>
	</HxFlex>
);
```


#### Demo: basic

```tsx
import {HxFlex, HxSeparator} from '@hxbl/components';

export default () => (
	<div style={{display: 'flex', flexDirection: 'column', gap: 12, width: 240}}>
		<span>Above</span>
		<HxSeparator direction="dir-x" color="waive"/>
		<HxFlex direction="dir-x" alignItems="center" gapX="sm">
			<span>Left</span>
			<HxSeparator direction="dir-y"/>
			<span>Right</span>
		</HxFlex>
	</div>
);
```
