# Overlay

## Utilisation de base

Composant de superposition de base — système de modale/tiroir/toast basé sur des portails. Le contenu est rendu dans `document.body` via une racine de portail. Généralement consommé via les composants de niveau supérieur (`HxAlert`, `HxToast`, `HxDialog`, `HxDrawer`).

Les superpositions exigent `HxOverlayProvider` dans l'arbre ; `HxRoot` l'inclut déjà. Chaque superposition est un **gabarit** : `id` est obligatoire, le composant ne rend rien tant que `useHxOverlay().show(id, $model)` n'est pas appelé, et le même id peut être affiché plusieurs fois pour produire des instances simultanées. Le positionnement et les animations d'entrée par glissement utilisent des propriétés logiques, de sorte qu'en direction RTL les tiroirs et les toasts se reflètent vers le bord opposé.

```tsx
const overlay = useHxOverlay();

// Register the template
<HxDialog id="profile-dialog" width="md" hideOnClickBackdrop hideOnEscape>
  <h2>Dialog Title</h2>
  <p>Content here</p>
</HxDialog>

// Open it
overlay.show('profile-dialog', form);

// Thin wrappers
<HxDrawer id="side-drawer" position="right" width="xs">...</HxDrawer>
<HxToast id="saved-toast" message="Saved" />
```

## Props

| Prop | Type | Défaut | Description |
|------|------|---------|-------------|
| `id` | `string` | — | **Obligatoire.** Id du gabarit utilisé par `show()` |
| `role` | `HxOverlayRole` | — | Type de superposition (voir ci-dessous) |
| `width` | `HxSize` (`'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'`) | — | Largeur du contenu |
| `maxHeight` | `HxSize` (`'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'`) | — | Hauteur maximale du contenu |
| `zIndex` | `number` | `1000` | z-index CSS. La valeur par défaut (et celle définie via `configHxOverlay`) est limitée à au moins `10` ; une prop `zIndex` par instance est utilisée telle quelle |
| `hideOnClickBackdrop` | `boolean` | config (`false`) | Fermer la superposition au clic sur l'arrière-plan |
| `hideOnEscape` | `boolean` | config (`false`) | Fermer la superposition avec la touche Échap |
| `autoGrabFocus` | `boolean` | `true` | À l'ouverture, focaliser `[data-hx-first-element]` (ou le premier élément focalisable) ; se rabattre sur le conteneur de contenu quand rien n'est focalisable |
| `tabTrap` | `boolean` | `true` | Maintenir le cycle `Tab` / `Maj+Tab` à l'intérieur de la superposition |

## Affichage et masquage programmatiques

```tsx
const overlay = useHxOverlay();
overlay.show('confirm', model, handle => {
  // Called once after the instance is mounted; capture the handle here
});
```

- Le callback de show s'exécute **une seule fois**, après le montage de l'instance et l'existence de son portail dans le DOM, mais avant la fin de l'animation d'ouverture.
- `hide(handle, callback)` est accepté une fois la superposition à l'écran. Le callback reçoit `accepted: boolean` — `true` uniquement pour le masquage qui déclenche réellement la sortie ; un masquage émis pendant la phase de montage (par exemple depuis le callback de show) est rejeté avec un avertissement en console et `accepted` vaut `false`. Valider les données **avant** d'appeler `show()` plutôt que d'ouvrir puis de fermer immédiatement.
- À l'intérieur du contenu d'une superposition, `useHxOverlayInstance().hide(callback)` suit la même règle ; depuis n'importe quel contexte hx, il est aussi accessible via `findClosestHxOverlayInstance(useHxContext())?.hide(callback)`. Passer `AnyUtils.noop` (exporté du paquet) quand le résultat n'est pas nécessaire.

## Focus et clavier

Une superposition ouverte possède le clavier :

- Le conteneur de contenu et l'arrière-plan sont focalisables par programmation (`tabindex="-1"`), de sorte qu'un clic sur une zone vide maintient le focus à l'intérieur de la superposition.
- `Escape` ferme la superposition (quand `hideOnEscape` est activé), que le focus soit sur le contenu, l'arrière-plan ou tout contrôle à l'intérieur.
- La **racine du portail** implémente le piège à `Tab` / `Shift+Tab` (pas le conteneur de contenu). Depuis l'arrière-plan, en avançant, ils entrent à `[data-hx-first-element]` (ou au premier élément focalisable), et en reculant, au dernier élément focalisable.
- À la fermeture, le focus revient à l'élément qui était focalisé à l'ouverture de la superposition, pourvu qu'il soit toujours dans le document. `HxToast` n'effectue pas cette restauration.
- `HxToast` désactive les deux (`autoGrabFocus={false} tabTrap={false}`).

## Valeurs de rôle

| Rôle | Comportement |
|------|----------|
| `'alert'` | Modale centrée avec arrière-plan |
| `'dialog'` | Modale centrée avec arrière-plan |
| `'drawer-left'` | Glisse depuis la gauche |
| `'drawer-right'` | Glisse depuis la droite |
| `'drawer-top'` | Glisse depuis le haut |
| `'drawer-bottom'` | Glisse depuis le bas |
| `'toast-tl'` | Fixe, coin supérieur gauche |
| `'toast-tr'` | Fixe, coin supérieur droit |
| `'toast-bl'` | Fixe, coin inférieur gauche |
| `'toast-br'` | Fixe, coin inférieur droit |

## Composants enveloppes

| Composant | Rôle écrit | Prop supplémentaire |
|-----------|--------------|------------|
| `HxDialog` | `role="dialog"` | — |
| `HxDrawer` | mappé depuis `position` | `position: 'top' \| 'right' \| 'bottom' \| 'left'` (par défaut `'right'`, ou `drawerPosition` depuis la configuration) |

Les props de `HxDialog` / `HxDrawer` omettent `role`.

## Sous-composants

| Composant | Rôle |
|-----------|------|
| `HxOverlayBackdrop` | Arrière-plan avec la transition animée ; gère le verrouillage du défilement du corps (ignoré pour les rôles toast) |
| `HxOverlayContent` | Conteneur de contenu ; effectue le focus automatique et la restauration du focus |
| `HxOverlayPortal` | Rend une instance de superposition dans `document.body` |
| `HxOverlayPortalRoot` | Destination du portail par instance ; gère aussi le piège à tabulation |
| `HxOverlayInternalContextProvider` | Contexte au niveau de l'instance : `hide`, `hideComplete`, `onHide` / `offHide` |

L'état observable du cycle de vie est écrit dans `data-hx-overlay-state` sur l'arrière-plan : `hidden → prepare → active → hide`. Il n'y a pas d'export `HxOverlayInternalProvider` ni de machine à états `entering → entered → exiting → exited`.

## Événements DOM natifs

Les composants d'arrière-plan et de contenu n'acceptent que des props d'attributs de données, pas de gestionnaires d'événements standard. Le comportement de la superposition est contrôlé via les props ; `HxToast` accepte en plus `onDismissed`.

## Configuration globale

```ts
import { configHxOverlay } from '@hxbl/components';
configHxOverlay({
  zIndex: 1000,               // min 10
  hideOnClickBackdrop: false,
  hideOnEscape: false,
  toastDismissDelay: 5000,    // min 2000
  toastPosition: 'top-right',
  drawerPosition: 'right'
});
```

## Contenu personnalisé

#### Demo: advanced

```tsx
import {useRef} from 'react';
import {ERO} from '@hxbl/data';
import {HxButton, HxDialog, HxFlex, HxInput, HxLabel, HxPanel, useHxOverlay} from '@hxbl/components';

const model = ERO.reactive({name: ''});

export default () => {
	const overlay = useHxOverlay();
	const handle = useRef<Parameters<ReturnType<typeof useHxOverlay>['hide']>[0] | null>(null);
	const close = () => handle.current && overlay.hide(handle.current, () => void 0);
	return <>
		<HxButton text="Open form dialog" onClick={() => {
			overlay.show('demo-dialog-form', model, instance => {
				handle.current = instance;
			});
		}}/>
		<HxDialog id="demo-dialog-form" width="sm">
			<HxPanel title="Rename" bodyGapY="sm">
				<HxLabel text="New name" gCols={12}/>
				<HxInput $model={model} $field="name" gCols={12}/>
				<HxFlex justifyContent="end" gapX="sm" gCols={12}>
					<HxButton text="Cancel" variant="outline" onClick={close}/>
					<HxButton text="Save" onClick={close}/>
				</HxFlex>
			</HxPanel>
		</HxDialog>
	</>;
};
```


#### Demo: basic

```tsx
import {useRef} from 'react';
import {ERO} from '@hxbl/data';
import {HxButton, HxDialog, HxLabel, useHxOverlay} from '@hxbl/components';

const model = ERO.reactive({});

export default () => {
	const overlay = useHxOverlay();
	const handle = useRef<Parameters<ReturnType<typeof useHxOverlay>['hide']>[0] | null>(null);
	return <>
		<HxButton text="Open dialog" onClick={() => {
			overlay.show('demo-dialog', model, instance => {
				handle.current = instance;
			});
		}}/>
		<HxDialog id="demo-dialog" width="sm" hideOnClickBackdrop hideOnEscape>
			<div style={{display: 'flex', flexDirection: 'column', gap: 12, padding: 20}}>
				<HxLabel text="Dialog content"/>
				<HxButton text="Close" onClick={() => {
					handle.current && overlay.hide(handle.current, () => void 0);
				}}/>
			</div>
		</HxDialog>
	</>;
};
```
