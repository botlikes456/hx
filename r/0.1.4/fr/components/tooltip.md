# Tooltip

## Utilisation de base

Un accessoire — et non un composant autonome — que tout composant acceptant les props communes peut attacher via la prop partagée `tooltip`. Prend en charge 12 positions de placement, un retournement selon la fenêtre d'affichage et un miroir RTL. Rendu dans un portail par `HxTooltipProvider`, déjà inclus par `HxRoot`.

## Utilisation

Tout composant acceptant les props communes peut attacher une prop `tooltip` ; `usePropsToDomExpose` câble automatiquement `onMouseEnter` / `onMouseLeave`. Il n'existe pas de câblage d'infobulle basé sur le focus.

```tsx
// Plain string content, default position 'top'
<HxButton text="Hover" tooltip="A short hint" />

// Any ReactNode as the content
<HxButton text="Hover" tooltip={<em>A short hint</em>} />

// Explicit options as an object
<HxButton text="Hover" tooltip={{ content: 'Below the button', position: 'bottom' }} />
```

`tooltip` accepte une chaîne, tout `ReactNode` ou un objet d'options. Champs de l'objet : `content` (obligatoire), `position`, `zIndex`, `showDelay`, `hideDelay`. Les délais sont des surcharges par instance ; `showDelay` est limité à au moins 100 ms. Une infobulle affichée se masque automatiquement après `hideDelay` (5 s par défaut), ainsi que lors du défilement ou du redimensionnement d'un ancêtre.

## Positions

`HxTooltipPosition` — 12 placements :

| Famille | Positions |
|--------|-----------|
| Haut | `top` `top-left` `top-right` |
| Bas | `bottom` `bottom-left` `bottom-right` |
| Gauche | `left` `left-top` `left-bottom` |
| Droite | `right` `right-top` `right-bottom` |

Si la position demandée manque de place, l'infobulle se retourne une fois vers son opposé (`top`↔`bottom`, `left`↔`right`) ; lorsque aucun des deux ne convient, elle reste à la position demandée. Les variantes haut/bas ne vérifient que l'espace vertical, et les variantes gauche/droite que l'espace horizontal.

## API de contexte

Les composants qui ont besoin d'un contrôle total peuvent utiliser le contexte d'infobulle (fourni par `HxTooltipProvider` ou imbriqué dans `HxRoot`).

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

Le contexte expose aussi les génériques `emit(type, ...args)` / `on(type, listener)` / `off(type, listener)`, ainsi que `onShow` / `offShow` et `onHide` / `offHide` pour observer le cycle de vie de l'infobulle.

## Configuration

`configHxTooltip` ajuste les valeurs par défaut globales :

| Paramètre | Défaut | Notes |
|---------|---------|-------|
| `zIndex` | `1500` | min 15 |
| `showDelay` | `300` | ms, min 100 |
| `hideDelay` | `5000` | ms, min 1000 |
| `paddingX` / `paddingY` | `'sm'` / `'xs'` | tokens d'espacement du système de design |
| `arrowSize` | `8` | px, min 0 |
| `minTriggerSize` | `40` | px, min 0 ; guide les flèches alignées sur les épaules |
| `animationGapSize` | `16` | px, min 0 ; écart dans le mouvement ready/located |
| `gapToEdge` | `0` | px, min 0 ; distance minimale au bord de la fenêtre d'affichage |

## Positionnement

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
