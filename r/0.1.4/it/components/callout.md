# Callout

## Utilizzo base

Messaggio di avviso inline con icona e testo.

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

| Prop | Tipo | Predefinito | Descrizione |
|------|------|---------|-------------|
| `kind` | `HxCalloutKind \| ReactNode` | — | `'info'`, `'success'`, `'question'`, `'warn'`, `'error'` o elemento icona personalizzato |
| `message` | `ReactNode` | — | Contenuto del messaggio |

`HxCalloutProps` estende `HxFlexProps` (tranne `direction`, `wrap` e `children`), quindi sono accettati `$model`, `$field`, `justifyContent`, `alignItems`, `alignContent`, `gapX`, `gapY`, `border`, `borderRadius`, `paddingX/T/B`, le prop di cella flex/grid e il pass-through degli attributi data. `configHxCallout` fornisce i valori predefiniti per `border`, `borderRadius` e padding.

## Mappature dei tipi

| `kind` | Icona | Colore |
|--------|------|-------|
| `'info'` | `Info` | blu |
| `'success'` | `Success` | verde |
| `'question'` | `Question` | primario (blu) |
| `'warn'` | `Exclamation` | giallo |
| `'error'` | `Error` | rosso |

## Eventi DOM nativi

Tutti gli eventi standard di `<div>` vengono inoltrati. Callout è un elemento solo di visualizzazione — raramente ha bisogno di listener di eventi nella pratica.

## Configurazione globale

```ts
import { configHxCallout } from '@hxbl/components';
configHxCallout({border: false, borderRadius: 'lg', paddingX: 'xl', paddingT: 'xl', paddingB: 'xl'});
```

## Tipo question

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
