# Popup

## Utilisation de base

Superposition de popup ancrée, positionnée par rapport à un élément déclencheur. Le point d'entrée public est `HxPopupProvider` : il reçoit le déclencheur via la prop `trigger` et le corps du popup comme `children`. `HxPopup` lui-même n'est pas exporté par le barrel du paquet, donc ne pas le rendre directement.

Détecte automatiquement les limites de la fenêtre — préfère le dessous, se rabat sur le dessus. Passer `position` / `alignTo` pour forcer le placement. En RTL, l'alignement inline s'inverse.

```tsx
// The provider renders the trigger but does not wire it: the trigger opens the popup
// through usePopupVisibleRef (outside-click / scroll handling included).
const MenuTrigger = () => {
  const triggerRef = useRef<HTMLDivElement>(null);
  const {visibleRef} = usePopupVisibleRef({elementRef: triggerRef});
  return (
    <div ref={triggerRef} style={{display: 'inline-flex'}}>
      <HxButton text="Open Menu" onClick={() => visibleRef.current.show(false, {position: 'bottom'})} />
    </div>
  );
};

<HxPopupProvider
  zIndex={2000}
  gapToEdge={5}
  sameWidthAtMinimum
  trigger={<MenuTrigger />}
>
  <HxFlex direction="dir-y">
    <HxButton text="Edit" variant="ghost" onClick={edit} />
    <HxButton text="Delete" variant="ghost" color="danger" onClick={del} />
  </HxFlex>
</HxPopupProvider>

// Match trigger width (sameWidthAtMinimum is required on the provider)
<HxPopupProvider sameWidthAtMinimum trigger={<HxInput $model={form} $field="search" />}>
  {/* Popup width >= input width */}
</HxPopupProvider>
```

## Props (HxPopupProvider)

| Prop | Type | Par défaut | Description |
|------|------|---------|-------------|
| `trigger` | `ReactNode` | — | **Obligatoire.** Élément déclencheur |
| `children` | `ReactNode` | — | **Obligatoire.** Contenu du popup |
| `sameWidthAtMinimum` | `boolean` | — | **Obligatoire.** La largeur minimale du popup suit la largeur du déclencheur ; quand `false`, l'option de rendu `minWidth` est ignorée |
| `zIndex` | `number` | `2000` | z-index CSS, borné au minimum à `20` |
| `gapToEdge` | `number` | `5` | Écart minimal entre le popup et le bord de la **fenêtre** (px), borné au minimum à `2` |
| `steady` | `ReactNode` | — | Enfants à l'état stable qui persistent même lorsque le popup est fermé (par exemple des chargeurs de données) |

Les attributs de données (autres que `data-hx-popup` / `data-hx-popup-state`) passent à la racine du popup.

## Options de rendu (HxPopupRenderOptions)

Passées à `show()` / `relayout()`. Étendent `HxRectRange`.

| Option | Type | Par défaut | Description |
|--------|------|---------|-------------|
| `position` | `'top' \| 'bottom'` | auto | Force le popup au-dessus / en dessous du déclencheur |
| `alignTo` | `'left' \| 'right'` | auto | Force l'alignement horizontal par rapport au déclencheur. Logique : `left` signifie inline-start, donc s'inverse en RTL |
| `minWidth` / `maxWidth` / `minHeight` / `maxHeight` | `number` | — | Contraintes de taille. `minWidth` ne s'applique que lorsque `sameWidthAtMinimum` du provider vaut `true` |

## Rendu différé du portail

Le portail du popup n'est rendu dans le DOM que lorsque le popup est affiché. Lorsqu'il est masqué, aucun nœud DOM de portail n'existe. Utiliser `steady` pour les composants qui doivent rester montés quelle que soit la visibilité (par exemple `HxSelectOptionsHolder`).

## Machine à états du cycle de vie

```
hidden → prepare → prepared → active → hide → hidden
```

L'étape `hide → hidden` est pilotée par la transition de fermeture. Un repli basé sur le temps termine toujours l'étape, si bien qu'un popup dont la transition ne se déclenche jamais ne reste jamais bloqué en `hide`.

## Hook

`useHxPopup()` — accessible dans le contenu du popup :

```ts
const {hide, show, relayout, isVisible, checkFocusElement, on, off, emit} = useHxPopup();
```

`hide()` ferme le popup ; `relayout(triggerEl, options)` recalcule sa position ; `show(triggerEl, options)` exige l'élément déclencheur. `isVisible(callback)` répond de façon synchrone à partir de l'état du cycle de vie du portail.

## Le comportement du déclencheur réside dans `usePopupVisibleRef`

Le popup n'installe **pas** lui-même la détection du clic extérieur / du focus ni le recalcul de position au défilement / redimensionnement d'un ancêtre. Un déclencheur personnalisé doit utiliser `usePopupVisibleRef` pour cela ; sinon le popup reste ouvert.

Les popups imbriqués comptent comme intérieurs : un `HxPopupProvider` rendu dans le contenu de ce popup enregistre son élément de popup auprès de l'ancêtre le plus proche, si bien que cliquer sur une option d'un `HxSelect` (ou de tout autre contrôle porteur de popup) dans le contenu ne ferme pas le popup extérieur. Les popups frères restent indépendants et se ferment toujours mutuellement.

```ts
const {context, visibleRef} = usePopupVisibleRef({elementRef: triggerRef});
visibleRef.current.show(disabled, {position: 'bottom'});
visibleRef.current.hide();
```

Voir [Hooks](/components/hooks#usepopupvisibleref).

## Événements DOM natifs

`HxPopup` n'accepte que des props d'attributs de données (plus les props de dimensionnement listées ci-dessus), pas les gestionnaires d'événements DOM standard. Attacher les gestionnaires au déclencheur ou aux éléments du contenu du popup.

## Configuration globale

| Réglage | Type | Par défaut | Description |
|---------|------|---------|-------------|
| `zIndex` | `number` | `2000` | z-index de base des couches de popup, minimum `20` |
| `gapToEdge` | `number` | `5` | Écart minimal entre le popup et le bord de la fenêtre (px), minimum `2` |
| `showAnimationTime` | `number` | `200` | Attente de repli en ms à l'affichage. Utilisée uniquement lorsqu'aucune transition ni animation n'est déclarée |
| `closeAnimationTime` | `number` | `50` | Attente de repli en ms à la fermeture |

```ts
import { configHxWithPopup } from '@hxbl/components';
configHxWithPopup({zIndex: 2000, gapToEdge: 5, showAnimationTime: 200, closeAnimationTime: 50});
```

## Déclencheur personnalisé

#### Demo: advanced

```tsx
import {useRef} from 'react';
import {HxButton, HxFlex, HxPopupProvider, usePopupVisibleRef} from '@hxbl/components';

const ActionTrigger = () => {
	const triggerRef = useRef<HTMLDivElement>(null);
	const {visibleRef} = usePopupVisibleRef({elementRef: triggerRef});
	return (
		<div ref={triggerRef} style={{display: 'inline-flex'}}>
			<HxButton text="Select action" color="primary" onClick={() => visibleRef.current.show(false, {position: 'bottom'})}/>
		</div>
	);
};

export default () => (
	<HxPopupProvider sameWidthAtMinimum trigger={<ActionTrigger/>}>
		<HxFlex direction="dir-y" gapY="xs">
			<HxButton text="Open" variant="ghost"/>
			<HxButton text="Rename" variant="ghost"/>
			<HxButton text="Delete" variant="ghost" color="danger"/>
		</HxFlex>
	</HxPopupProvider>
);
```


#### Demo: basic

```tsx
import {useRef} from 'react';
import {HxButton, HxFlex, HxPopupProvider, usePopupVisibleRef} from '@hxbl/components';

const MenuTrigger = () => {
	const triggerRef = useRef<HTMLDivElement>(null);
	const {visibleRef} = usePopupVisibleRef({elementRef: triggerRef});
	return (
		<div ref={triggerRef} style={{display: 'inline-flex'}}>
			<HxButton text="Open menu" onClick={() => visibleRef.current.show(false, {position: 'bottom'})}/>
		</div>
	);
};

export default () => (
	<HxPopupProvider sameWidthAtMinimum trigger={<MenuTrigger/>}>
		<HxFlex direction="dir-y" gapY="xs">
			<HxButton text="Edit" variant="ghost"/>
			<HxButton text="Delete" variant="ghost" color="danger"/>
		</HxFlex>
	</HxPopupProvider>
);
```
