# Tooltip

## Uso básico

Um acessório — não um componente independente — que qualquer componente que aceite props comuns pode anexar pela prop compartilhada `tooltip`. Suporta 12 posições de colocação, inversão consciente da viewport e espelhamento em RTL. Renderizado em um portal pelo `HxTooltipProvider`, que o `HxRoot` já inclui.

## Uso

Qualquer componente que aceite props comuns pode anexar uma prop `tooltip`; `usePropsToDomExpose` conecta `onMouseEnter` / `onMouseLeave` automaticamente. Não há conexão de tooltip baseada em foco.

```tsx
// Plain string content, default position 'top'
<HxButton text="Hover" tooltip="A short hint" />

// Any ReactNode as the content
<HxButton text="Hover" tooltip={<em>A short hint</em>} />

// Explicit options as an object
<HxButton text="Hover" tooltip={{ content: 'Below the button', position: 'bottom' }} />
```

`tooltip` aceita uma string, qualquer `ReactNode` ou um objeto de opções. Campos do objeto: `content` (obrigatório), `position`, `zIndex`, `showDelay`, `hideDelay`. Os atrasos são substituições por instância; `showDelay` é limitado a no mínimo 100 ms. Um tooltip exibido se oculta automaticamente após `hideDelay` (padrão 5 s) e em qualquer rolagem ou redimensionamento de ancestral.

## Posições

`HxTooltipPosition` — 12 colocações:

| Família | Posições |
|--------|-----------|
| Top | `top` `top-left` `top-right` |
| Bottom | `bottom` `bottom-left` `bottom-right` |
| Left | `left` `left-top` `left-bottom` |
| Right | `right` `right-top` `right-bottom` |

Se a posição solicitada não tem espaço, o tooltip inverte uma vez para sua oposta (`top`↔`bottom`, `left`↔`right`); quando nenhuma cabe, permanece na posição solicitada. As variantes top/bottom verificam apenas espaço vertical, e as variantes left/right apenas espaço horizontal.

## API de contexto

Componentes que precisam de controle total podem usar o contexto de tooltip (fornecido por `HxTooltipProvider` ou aninhado dentro de `HxRoot`).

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

O contexto também expõe `emit(type, ...args)` / `on(type, listener)` / `off(type, listener)` genéricos, além de `onShow` / `offShow` e `onHide` / `offHide` para observar o ciclo de vida do tooltip.

## Configuração

`configHxTooltip` ajusta os padrões globais:

| Configuração | Padrão | Notas |
|---------|---------|-------|
| `zIndex` | `1500` | mín 15 |
| `showDelay` | `300` | ms, mín 100 |
| `hideDelay` | `5000` | ms, mín 1000 |
| `paddingX` / `paddingY` | `'sm'` / `'xs'` | tokens de padding do sistema de design |
| `arrowSize` | `8` | px, mín 0 |
| `minTriggerSize` | `40` | px, mín 0; orienta setas alinhadas ao ombro |
| `animationGapSize` | `16` | px, mín 0; distância no movimento pronto/localizado |
| `gapToEdge` | `0` | px, mín 0; distância mínima até a borda da viewport |

## Posicionamento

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
