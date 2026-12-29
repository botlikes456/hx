# ButtonBar

## Uso básico

Barra horizontal que agrupa botões em seções leading (esquerda) e tailing (direita). Estende `HxFlex`.

```tsx
<HxButtonBar
  leading={
    <>
      <HxButton text="Save" onClick={save} />
      <HxButton text="Save & Close" onClick={saveClose} />
    </>
  }
  tailing={
    <HxButton text="Cancel" variant="outline" onClick={close} />
  }
/>

// Compact variant (no horizontal padding)
<HxCompactButtonBar
  leading={<HxButton text="Back" variant="ghost" />}
  tailing={<HxButton text="Next" />}
/>
```

## Props

| Prop | Tipo | Padrão | Descrição |
|------|------|---------|-------------|
| `leading` | `ReactNode` | — | Botões à esquerda |
| `tailing` | `ReactNode` | — | Botões à direita |
| `gapX` | token de tamanho | `'xs'` | Espaçamento horizontal entre botões |
| `gapY` | token de tamanho | `'xs'` | Espaçamento vertical entre botões |
| `paddingX` | token de tamanho | `'lg'` | Padding horizontal |
| `paddingT` | token de tamanho | `'md'` | Padding superior |
| `paddingB` | token de tamanho | `'md'` | Padding inferior |

Herda todas as props de `HxFlex`, exceto `justifyContent` e `children`.

## Lógica de justificação

| Estado | `justify-content` |
|-------|-------------------|
| `leading` e `tailing` presentes | `space-between` |
| Apenas `leading` | `start` |
| Apenas `tailing` | `end` |

O valor é escrito como `data-hx-justify-content` (`start` / `end`, não `flex-start` / `flex-end`).

## HxCompactButtonBar

Igual ao `HxButtonBar`, mas com `paddingX`, `paddingT` e `paddingB` todos definidos como `'none'`; `gapX` / `gapY` permanecem `'xs'`.

## Eventos DOM nativos

O mesmo que `HxFlex`: todos os eventos de `<div>` encaminhados, raramente necessários para um contêiner de layout.

## Configuração global

```ts
import { configHxButtonBar } from '@hxbl/components';
configHxButtonBar({ gap: 'xs', paddingX: 'lg', paddingY: 'md' }); // config keys still use gap/paddingY
```

## Botões agrupados

#### Demo: advanced

```tsx
import {HxButton, HxButtonBar} from '@hxbl/components';

export default () => (
	<HxButtonBar
		leading={<>
			<HxButton text="New"/>
			<HxButton text="Import" variant="outline"/>
			<HxButton text="Export" variant="outline"/>
		</>}
		tailing={<>
			<HxButton text="Discard" variant="ghost"/>
			<HxButton text="Apply"/>
		</>}
	/>
);
```


#### Demo: basic

```tsx
import {HxButton, HxButtonBar} from '@hxbl/components';

export default () => (
	<HxButtonBar
		leading={<>
			<HxButton text="Save"/>
			<HxButton text="Save & Close" variant="outline"/>
		</>}
		tailing={<HxButton text="Cancel" variant="ghost"/>}
	/>
);
```
