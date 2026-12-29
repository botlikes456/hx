# Callout

## Uso básico

Mensagem de alerta em linha com ícone e texto.

```tsx
<HxCallout kind="info" message="Changes saved." />
<HxCallout kind="success" message="Operation completed." />
<HxCallout kind="warn" message="Subscription expires in 3 days." />
<HxCallout kind="error" message="Payment failed." />
<HxCallout kind="question" message="Proceed with deletion?" />

// Custom icon
<HxCallout kind={<CustomWarning />} message="Custom callout" />
```

## Props

| Prop | Tipo | Padrão | Descrição |
|------|------|---------|-------------|
| `kind` | `HxCalloutKind \| ReactNode` | — | `'info'`, `'success'`, `'question'`, `'warn'`, `'error'`, ou elemento de ícone personalizado |
| `message` | `ReactNode` | — | Conteúdo da mensagem |

`HxCalloutProps` estende `HxFlexProps` (exceto `direction`, `wrap` e `children`), então `$model`, `$field`, `justifyContent`, `alignItems`, `alignContent`, `gapX`, `gapY`, `border`, `borderRadius`, `paddingX/T/B`, props de célula flex/grid e o repasse de atributos de dados são todos aceitos. `configHxCallout` fornece padrões para `border`, `borderRadius` e padding.

## Mapeamentos de tipo

| `kind` | Ícone | Cor |
|--------|------|-------|
| `'info'` | `Info` | azul |
| `'success'` | `Success` | verde |
| `'question'` | `Question` | primária (azul) |
| `'warn'` | `Exclamation` | amarelo |
| `'error'` | `Error` | vermelho |

## Eventos DOM nativos

Todos os eventos padrão de `<div>` são encaminhados. O Callout é um elemento apenas de exibição — raramente precisa de ouvintes de eventos na prática.

## Configuração global

```ts
import { configHxCallout } from '@hxbl/components';
configHxCallout({border: false, borderRadius: 'lg', paddingX: 'xl', paddingT: 'xl', paddingB: 'xl'});
```

## Variante de pergunta

#### Demo: advanced

```tsx
import {HxCallout} from '@hxbl/components';

export default () => (
	<div style={{width: 360}}>
		<HxCallout kind="question" message="Proceed with deletion?"/>
	</div>
);
```


#### Demo: basic

```tsx
import {HxCallout} from '@hxbl/components';

export default () => (
	<div style={{display: 'flex', flexDirection: 'column', gap: 8, width: 360}}>
		<HxCallout kind="info" message="Changes saved."/>
		<HxCallout kind="success" message="Operation completed."/>
		<HxCallout kind="warn" message="Subscription expires in 3 days."/>
		<HxCallout kind="error" message="Payment failed."/>
	</div>
);
```
