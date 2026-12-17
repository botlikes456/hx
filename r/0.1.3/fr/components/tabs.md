# Tabs

## Utilisation de base

Contenu en onglets avec navigation d'en-tête et changement de corps. Chaque onglet est défini comme un objet dans le tableau `content`.

L'indicateur d'onglet actif et le défilement de l'en-tête utilisent des décalages logiques. En direction RTL, les onglets sont disposés de droite à gauche, l'indicateur se positionne depuis le bord inline-start (droite), et le menu déroulant « plus » de débordement reste collé au bord inline-end (gauche).

```tsx
<HxTabs
  $model={form}
  content={[
    { mark: 'general', header: 'General', body: <GeneralTab />, defaultActive: true },
    { mark: 'security', header: 'Security', body: <SecurityTab /> },
    { mark: 'billing', header: 'Billing', body: <BillingTab />,
      $disabled: {on: 'canBill', handle: (_ev, m) => !m.canBill, default: (m) => !m.canBill} },
  ]}
  border
  borderRadius="md"
  contentPaddingX="lg"
  restoreScroll
/>
```

## Props

| Prop | Type | Défaut | Description |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | Modèle réactif, transmis à tous les corps d'onglet |
| `$field` | `ModelPath<T> \| HxDataPath` | — | Chemin de champ imbriqué du modèle |
| `content` | `HxTab[]` | **obligatoire** | Tableau de définitions d'onglets |
| `border` | `boolean` | `false` | Afficher une bordure autour de la bande d'en-tête et de la zone de contenu ; lorsqu'elle est activée, l'indicateur actif glissant est masqué |
| `borderRadius` | `HxTabsBorderRadius` | — | Rayon de bordure |
| `contentPaddingX` | `HxTabsPaddingX` | — | Espacement horizontal du corps. Le repli à 12px ne s'applique que lorsque ni `padding-x` ni `padding-y` n'est défini |
| `contentPaddingT` | `HxTabsPaddingT` | — | Espacement supérieur du corps |
| `contentPaddingB` | `HxTabsPaddingB` | — | Espacement inférieur du corps |
| `contentContainerType` | `'block' \| 'flex' \| 'grid'` | `'grid'` | Affichage CSS du contenu du corps d'onglet |
| `restoreScroll` | `boolean` | `true` | Restaurer la position de défilement lors du retour à un onglet déjà consulté |

## Définition de HxTab

Chaque élément de `content` :

| Prop | Type | Obligatoire | Description |
|------|------|----------|-------------|
| `mark` | `string` | non | Identifiant unique utilisé pour la navigation programmatique et comme valeur de `data-hx-tab-mark` |
| `header` | `ReactNode` | non | Contenu rendu dans l'en-tête de l'onglet |
| `body` | `ReactNode` | non | Contenu rendu lorsque cet onglet est actif |
| `defaultActive` | `boolean` | non | Onglet actif au départ ; sinon, le premier onglet est actif |
| `$visible` | `VisiblePropValue<T>` | non | Booléen, fonction évaluée au montage / re-rendu du parent, ou moniteur `{on, handle}`. Les onglets masqués sont tout de même rendus avec `data-hx-visible="no"` ; leurs corps restent montés (les corps inactifs sont en `display: none`), de sorte que l'état des onglets est préservé. Les onglets masqués n'entrent jamais dans le menu déroulant « plus » de débordement et ne peuvent pas être activés, y compris via `active()`. Lorsque l'onglet actif devient masqué, l'activation avance automatiquement vers l'onglet disponible le plus proche |
| `$disabled` | `DisabledPropValue<T>` | non | Booléen, fonction évaluée au montage / re-rendu du parent, ou moniteur `{on, handle}` — ne peut pas être sélectionné ; un onglet actif qui devient désactivé avance automatiquement de la même manière |

## Sous-composants

Les composants internes `HxTabsHeader` / `HxTabsBody` / `HxTabHeader` / `HxTabBody` ne sont **pas** exportés depuis le barrel du paquet.

- **`HxTabsHeader`** — Ligne d'en-têtes d'onglets, incluant l'indicateur actif glissant et le sélecteur « plus » de débordement
- **`HxTabsBody`** — Conteneur de tous les corps d'onglet
- **`HxTabHeader`** — En-tête d'onglet individuel (clic ou clavier pour changer)
- **`HxTabBody`** — Corps d'onglet individuel ; les corps inactifs restent montés et sont masqués avec `display: none`

## Navigation au clavier

- **Entrée / Espace** — Activer l'en-tête d'onglet ciblé
- **Tab** — Déplacer le focus dans la ligne d'en-tête / le contenu de l'onglet actif selon l'ordre normal du navigateur

Il n'existe pas de navigation de groupe avec les flèches gauche / droite. Chaque en-tête constitue sa propre étape de tabulation.

## Hooks

- `useHxTabs()` — contexte de conteneur piloté par événements : `getActiveMarkAndIndex`, `checkActive`, `checkActiveable`, `active`, `doActive`, `activeChanged`, chacun avec des écouteurs `on…` / `off…`
- `useHxTabHeader()` — contexte d'en-tête d'onglet piloté par événements : `checkActive`, `active`, enregistrement d'écouteurs uniquement
- `useHxTabBody()` — contexte de corps d'onglet piloté par événements : `checkActive`, `checkActiveable`, `active({markOrIndex, activeCheck?, activeableCheck?})` — permet à un composant situé dans un onglet d'activer lui-même un onglet

Ces hooks sont exportés depuis le barrel du paquet. Depuis l'extérieur d'un sous-arbre d'onglets, y accéder via la hiérarchie : `findClosestHxTabs(useHxContext())` / `findClosestHxTabBody(useHxContext())` (voir [Hooks](/components/hooks#usehxhierarchy)).

## Événements DOM natifs

Tous les événements sont transmis. En pratique, le changement d'onglet est géré en interne via les clics sur l'en-tête et la navigation au clavier. `onClick` sur les en-têtes d'onglet est disponible mais généralement inutile — réagir plutôt via les liaisons `$model` ou le contexte partagé.

## Configuration globale

```ts
import { configHxTabs } from '@hxbl/components';
configHxTabs({ restoreScroll: true, containerType: 'grid' });
```

## Onglet désactivé

## Sans bordure

`border` est désactivé par défaut : l'indicateur actif glissant s'affiche et aucun cadre n'est dessiné autour de l'en-tête ou du corps.

## Onglets supplémentaires en débordement

Lorsque l'en-tête manque de place, les onglets restants se replient dans un menu déroulant « plus » ancré au bord inline-end (le bord gauche en RTL).

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxTabs} from '@hxbl/components';

const model = ERO.reactive({canBill: false});

export default () => (
	<HxTabs
		$model={model}
		content={[
			{mark: 'general', header: 'General', body: <div style={{padding: 12}}>General settings.</div>, defaultActive: true},
			{
				mark: 'billing',
				header: 'Billing',
				body: <div style={{padding: 12}}>Billing requires the billing role.</div>,
				$disabled: {on: 'canBill', handle: (_event, m) => !(m as {canBill?: boolean}).canBill, default: (m) => !(m as {canBill?: boolean}).canBill}
			}
		]}
		border
		borderRadius="md"
	/>
);
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxTabs} from '@hxbl/components';

const model = ERO.reactive({});

export default () => (
	<HxTabs
		$model={model}
		content={[
			{
				mark: 'general',
				header: 'General',
				body: <div style={{padding: 12}}>General settings.</div>,
				defaultActive: true
			},
			{
				mark: 'security',
				header: 'Security',
				body: <div style={{padding: 12}}>Security settings.</div>
			}
		]}
		border
		borderRadius="md"
	/>
);
```


#### Demo: borderless

```tsx
import {ERO} from '@hxbl/data';
import {HxTabs} from '@hxbl/components';

const model = ERO.reactive({});

export default () => (
	<HxTabs
		$model={model}
		content={[
			{mark: 'general', header: 'General', body: <div style={{padding: 12}}>General settings.</div>, defaultActive: true},
			{mark: 'security', header: 'Security', body: <div style={{padding: 12}}>Security settings.</div>},
			{mark: 'billing', header: 'Billing', body: <div style={{padding: 12}}>Billing settings.</div>}
		]}
	/>
);
```


#### Demo: overflow

```tsx
import {ERO} from '@hxbl/data';
import {HxTabs} from '@hxbl/components';

const model = ERO.reactive({});

export default () => (
	<div style={{width: 420}}>
		<HxTabs
			$model={model}
			content={[
			{mark: 'tab-0', header: 'Overview', body: <div style={{padding: 12}}>Overview content.</div>, defaultActive: true},
			{mark: 'tab-1', header: 'Members', body: <div style={{padding: 12}}>Members content.</div>},
			{mark: 'tab-2', header: 'Billing', body: <div style={{padding: 12}}>Billing content.</div>},
			{mark: 'tab-3', header: 'Security', body: <div style={{padding: 12}}>Security content.</div>},
			{mark: 'tab-4', header: 'Integrations', body: <div style={{padding: 12}}>Integrations content.</div>},
			{mark: 'tab-5', header: 'Notifications', body: <div style={{padding: 12}}>Notifications content.</div>},
			{mark: 'tab-6', header: 'Audit log', body: <div style={{padding: 12}}>Audit log content.</div>},
			{mark: 'tab-7', header: 'API keys', body: <div style={{padding: 12}}>API keys content.</div>},
			{mark: 'tab-8', header: 'Danger zone', body: <div style={{padding: 12}}>Danger zone content.</div>}
			]}
		/>
	</div>
);
```
