# Badge

## Uso básico

Pequena tag/pílula para indicação de status. Renderiza `<span>`.

```tsx
<HxBadge text="New" color="success" />
<HxBadge text="Draft" color="warn" variant="outline" size="std" />
<HxBadge text="Archived" color="waive" variant="dashed" />
<HxBadge text="~Status.Active" />

// Model-bound — text reflects field value
<HxBadge $model={form} $field="status" color="primary" />
```

## Props

| Prop | Tipo | Padrão | Descrição |
|------|------|---------|-------------|
| `text` | `ReactNode` | — | Conteúdo do badge |
| `color` | `HxColor` | `'primary'` | Cor do texto e do fundo |
| `variant` | `'solid' \| 'outline' \| 'dashed'` | `'solid'` | Estilo visual |
| `size` | `'sm' \| 'std'` | `'sm'` | Variante de tamanho |
| `borderRadius` | `HxBadgeBorderRadius` | `'round'` | Raio dos cantos. `'round'` = pílula totalmente arredondada |
| `paddingX` | `HxLabelPaddingX` | `'md'` | Padding horizontal |
| `valueUseI18N` | `boolean` | `false` | Aplica i18n ao valor lido de `$model` / `$field` |
| `$model` | `HxObject<T>` | — | Modelo reativo |
| `$field` | `ModelPath<T> \| HxDataPath` | — | Caminho do campo do modelo para texto reativo |

Além de todas as props de `HxLabel`, exceto `opaque` e `borderRadius`. `variant="solid"` (o padrão) renderiza o label subjacente opaco, de modo que a cor preenche o badge; `outline` e `dashed` não.

## Eventos DOM nativos

Todos os eventos padrão de `<span>` são encaminhados: `onClick`, `onMouseDown`, `onMouseUp`, `onMouseEnter`, `onMouseLeave`, `onMouseMove`, `onFocus`, `onBlur`. Na prática, o Badge costuma ser um elemento apenas de exibição.

## Configuração global

Define os padrões para todo `HxBadge`. Os padrões são lidos no momento da renderização, então a configuração se aplica globalmente e imediatamente; uma prop passada ao badge sempre prevalece.

```ts
import { configHxBadge } from '@hxbl/components';

configHxBadge({
  color: 'primary',       // default: primary
  variant: 'solid',       // default: solid
  size: 'sm',             // default: sm
  borderRadius: 'round',  // default: round
  paddingX: 'md',         // default: md
});
```

## Variantes de status

#### Demo: advanced

```tsx
import {HxBadge, HxFlex} from '@hxbl/components';

export default () => (
	<HxFlex direction="dir-y" gapY="xs" alignItems="start">
		<HxBadge text="Active" color="success"/>
		<HxBadge text="Pending" color="warn" variant="outline"/>
		<HxBadge text="Archived" color="waive" variant="dashed"/>
		<HxBadge text="Failed" color="danger"/>
	</HxFlex>
);
```


#### Demo: basic

```tsx
import {HxBadge} from '@hxbl/components';

export default () => (
	<div style={{display: 'flex', flexWrap: 'wrap', gap: 8}}>
		<HxBadge text="New" color="success"/>
		<HxBadge text="Draft" color="warn" variant="outline"/>
		<HxBadge text="Archived" color="waive" variant="dashed"/>
		<HxBadge text="Primary" color="primary"/>
		<HxBadge text="Danger" color="danger"/>
	</div>
);
```
