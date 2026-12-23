# Tooltip

## Uso básico

Un accesorio —no un componente independiente— que cualquier componente que acepte props comunes puede adjuntar mediante la prop compartida `tooltip`. Admite 12 posiciones de colocación, volteo consciente del viewport y espejado para RTL. Se renderiza en un portal mediante `HxTooltipProvider`, que `HxRoot` ya incluye.

## Uso

Cualquier componente que acepte props comunes puede adjuntar una prop `tooltip`; `usePropsToDomExpose` conecta automáticamente `onMouseEnter` / `onMouseLeave`. No hay conexión de tooltip basada en foco.

```tsx
// Plain string content, default position 'top'
<HxButton text="Hover" tooltip="A short hint" />

// Any ReactNode as the content
<HxButton text="Hover" tooltip={<em>A short hint</em>} />

// Explicit options as an object
<HxButton text="Hover" tooltip={{ content: 'Below the button', position: 'bottom' }} />
```

`tooltip` acepta una cadena, cualquier `ReactNode` o un objeto de opciones. Campos del objeto: `content` (obligatorio), `position`, `zIndex`, `showDelay`, `hideDelay`. Los retrasos son anulaciones por instancia; `showDelay` se limita a al menos 100 ms. Un tooltip mostrado se oculta automáticamente después de `hideDelay` (5 s por defecto), y al desplazarse o redimensionarse cualquier ancestro.

## Posiciones

`HxTooltipPosition` — 12 posiciones:

| Familia | Posiciones |
|--------|-----------|
| Superior | `top` `top-left` `top-right` |
| Inferior | `bottom` `bottom-left` `bottom-right` |
| Izquierda | `left` `left-top` `left-bottom` |
| Derecha | `right` `right-top` `right-bottom` |

Si la posición solicitada no tiene espacio, el tooltip se voltea una vez a su opuesta (`top`↔`bottom`, `left`↔`right`); cuando ninguna cabe, permanece en la posición solicitada. Las variantes superior/inferior comprueban solo el espacio vertical, y las de izquierda/derecha solo el espacio horizontal.

## API de contexto

Los componentes que necesitan control total pueden usar el contexto de tooltip (proporcionado por `HxTooltipProvider` o anidado dentro de `HxRoot`).

```tsx
const TooltipDemo = () => {
	const tooltip = useHxTooltip();
	const handleRef = useRef<HxTooltipInstanceHandle | undefined>(void 0);

	const show = (ev: MouseEvent<HTMLElement>) => {
		tooltip.show(
			{targetEl: ev.currentTarget, props: {content: 'Hello', position: 'top'}},
			handle => { handleRef.current = handle; }
		);
	};
	const hide = () => {
		if (handleRef.current != null) {
			tooltip.hide(handleRef.current);
			handleRef.current = (void 0);
		}
	};

	return <div onMouseEnter={show} onMouseLeave={hide}>Hover me</div>;
};
```

El contexto también expone `emit(type, ...args)` / `on(type, listener)` / `off(type, listener)` genéricos, además de `onShow` / `offShow` y `onHide` / `offHide` para observar el ciclo de vida del tooltip.

## Configuración

`configHxTooltip` ajusta los valores predeterminados globales:

| Ajuste | Valor predeterminado | Notas |
|---------|---------|-------|
| `zIndex` | `1500` | mín. 15 |
| `showDelay` | `300` | ms, mín. 100 |
| `hideDelay` | `5000` | ms, mín. 1000 |
| `paddingX` / `paddingY` | `'sm'` / `'xs'` | tokens de relleno del sistema de diseño |
| `arrowSize` | `8` | px, mín. 0 |
| `minTriggerSize` | `40` | px, mín. 0; guía las flechas alineadas al hombro |
| `animationGapSize` | `16` | px, mín. 0; separación en el movimiento ready/located |
| `gapToEdge` | `0` | px, mín. 0; distancia mínima al borde del viewport |


## Colocación

#### Demo: advanced

```tsx
import {HxButton, HxFlex} from '@hxbl/components';

export default () => (
	<HxFlex direction="dir-x" gapX="sm">
		<HxButton text="Top" tooltip={{content: 'Top side', position: 'top'}}/>
		<HxButton text="Right" tooltip={{content: 'Right side', position: 'right'}}/>
		<HxButton text="Bottom" tooltip={{content: 'Bottom side', position: 'bottom'}}/>
		<HxButton text="Left" tooltip={{content: 'Left side', position: 'left'}}/>
	</HxFlex>
);
```


#### Demo: basic

```tsx
import {HxButton, HxFlex} from '@hxbl/components';

export default () => (
	<HxFlex direction="dir-x" gapX="sm">
		<HxButton text="Top" tooltip="A short hint"/>
		<HxButton text="Bottom" tooltip={{content: 'Below the button', position: 'bottom'}}/>
	</HxFlex>
);
```
