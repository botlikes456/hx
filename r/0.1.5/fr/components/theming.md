# Thématisation

Toutes les couleurs des composants hx sont des propriétés personnalisées CSS déclarées sur `div[data-hx-root]` et `div[data-hx-portal-root]`. Un thème n'est qu'un ensemble de valeurs pour ces propriétés, activé par l'attribut `data-hx-theme` sur les éléments racines. Il n'y a pas de CSS-in-JS ni de calcul de styles à l'exécution — changer de thème écrit un seul attribut et tout suit.

> **Les thèmes fournis sont des exemples, pas une déclaration de design.** Les palettes `dark` et `fresh` existent pour prouver que le système de tokens fonctionne de bout en bout. Les tokens sont le produit ; considérer chaque couleur fournie comme un espace réservé et restyler selon vos goûts — une palette personnalisée complète tient dans un fichier CSS.

---

## Thèmes intégrés

| Code | Palette | Notes |
|------|---------|-------|
| `light` | Base | Le thème par défaut ; aucun fichier de thème nécessaire, les tokens résident dans `styles/variables/` |
| `dark` | "Graphite" | Surfaces graphite, accents de graisse 400, encre sombre sur les remplissages d'accent |
| `fresh` | "Mint" | Primaire sarcelle, neutres gris-vert, surfaces quasi blanches |
| `system` | — | Suit `prefers-color-scheme`, en se résolvant en `light` ou `dark` |

### Changement de thème

```ts
import { HxThemeContext } from '@hxbl/components';

HxThemeContext.switchTo('dark');   // explicit code, stops system monitor
HxThemeContext.dark();             // shorthand for switchTo('dark')
HxThemeContext.light();
HxThemeContext.system();           // follow the OS setting
HxThemeContext.clear();            // back to the configured default
HxThemeContext.current();          // 'light' | 'dark' | 'system' | custom code
```

`switchTo` accepte n'importe quelle chaîne, un code de thème personnalisé fonctionne donc de la même manière. Le changement met à jour l'attribut `data-hx-theme` sur **chaque** `div[data-hx-root]` et `div[data-hx-portal-root]` du document — portails inclus — sans re-rendre quoi que ce soit. Le choix persiste dans `localStorage` (clé `HX-THEME`) et se synchronise entre les onglets du navigateur.

La valeur par défaut peut être définie globalement :

```ts
import { configHxRoot } from '@hxbl/components';

configHxRoot({ themeCode: 'dark' });
```

Dans l'arbre React, `useHxTheme()` expose les mêmes méthodes.

---

## Thèmes personnalisés

Un fichier de thème est un simple fichier CSS conditionné par l'attribut. Copier `styles/variables/theme-dark.css` comme squelette et remplacer les valeurs :

```css
/* my-theme.css */
div[data-hx-root][data-hx-theme="my-brand"],
div[data-hx-portal-root][data-hx-theme="my-brand"] {
    --hx-color-primary: #7c5cff;
    --hx-color-hover-primary: #9b7dff;
    --hx-color-focus-primary: #6a48e8;
    --hx-color-contrast-primary: #ffffff;
    --hx-bg-color: #ffffff;
    /* override as many or as few tokens as you like */
}
```

L'importer n'importe où après les styles des composants et changer : `HxThemeContext.switchTo('my-brand')`.

Ne surcharger que les tokens feuilles à modifier — les tokens dérivés suivent automatiquement. Par exemple `--hx-border-color-hover` dérive de `--hx-border-color-hover-primary`, et les couleurs de bordure désactivée/lecture seule sont mélangées à partir de `--hx-border-color` + `--hx-text-color-disabled` à l'exécution.

Si vos surfaces sont sombres, relever `--hx-opacity-muted` (la valeur par défaut en clair est `0.5` ; le thème sombre fournit `0.75`). L'opacité se mélange à la surface située derrière, donc les affordances atténuées au repos (les icônes d'effacement du sélecteur / datetime-picker) deviennent illisibles sur les surfaces sombres si elles ne sont pas relevées.

### Surcharges de sous-arbre

Les tokens sont des propriétés personnalisées héritées, il est donc possible de re-skinner une région sans thème :

```css
aside.cool-region {
    --hx-bg-color: #f6f8fc;
    --hx-text-color: #4a5560;
}
```

Chaque élément hx dans `aside.cool-region` les récupère. Noter que `--hx-bg-color` peint aussi le canevas racine lui-même, surcharger cette valeur à la racine retinte donc toute la surface.

---

## Référence des tokens

| Groupe | Tokens |
|-------|--------|
| Couleurs de thème ×6 (`primary` `success` `danger` `warn` `info` `waive`) | `--hx-color-{role}`, `--hx-color-hover-{role}`, `--hx-color-focus-{role}`, `--hx-color-contrast-{role}`, `--hx-border-color-{role}`, `--hx-border-color-hover-{role}`, `--hx-border-color-focus-{role}` |
| Surfaces | `--hx-bg-color`, `-hover`, `-active`, `-disabled`, `-readonly`, `-empty-table-cell`, `-shade`, `--hx-bg-color-toast-dismiss-bar-from` / `-to` |
| Texte | `--hx-text-color-strong`, `--hx-text-color`, `-placeholder`, `-assistant`, `-disabled`, `-readonly`, `-weekend` |
| Bordures | `--hx-border-color`, `-light`, `-fix` (`-atomic` / `-container` / `-disabled` / `-readonly` en dérivent) |
| Opacité | `--hx-opacity-muted` |
| Arrière-plan | `--hx-bg-color-backdrop`, `--hx-color-backdrop-contrast` |
| Ombre | `--hx-color-box-shadow` (`--hx-box-shadow` en dérive) |

Les tokens de contraste sont par rôle de couleur, et non une valeur globale unique — par exemple warn fournit une encre sombre car le blanc échoue sur l'ambre. Choisir le contraste de chaque rôle en fonction de son propre remplissage.

---

## Attributs de données

| Attribut | Défini sur | Valeur |
|-----------|--------|-------|
| `data-hx-theme` | `[data-hx-root]`, `[data-hx-portal-root]` | Code de thème résolu (`"light"`, `"dark"`, ou un code personnalisé) |

L'utiliser pour votre propre CSS conditionné par le thème :

```css
div[data-hx-root][data-hx-theme="my-brand"] div[data-hx-button] {
    /* your styles */
}
```

## Exemples interactifs

De vrais composants hx s'exécutent sur cette page, entièrement restylés par le thème actif. Basculer entre les thèmes intégrés et observer chaque couleur suivre — il s'agit de la même API `HxThemeContext.switchTo()` décrite ci-dessus, pilotée par la démo elle-même.

#### Demo: theme-toggle

```tsx
import {HxButton, HxThemeContext} from '@hxbl/components';
import {useEffect} from 'react';

const colors = ['primary', 'success', 'danger', 'warn', 'info', 'waive'] as const;

export default () => {
	// The docs site itself is rendered by hx components, so switching the theme restyles
	// this whole page. Restore the site default when the demo unmounts.
	useEffect(() => () => HxThemeContext.clear(), []);

	return (
		<div style={{display: 'flex', flexWrap: 'wrap', gap: 12, justifyContent: 'center', alignItems: 'center'}}>
			{colors.map(color => (
				<HxButton key={color} color={color} text={color}/>
			))}
			<HxButton
				variant="outline"
				text="Mint theme"
				onClick={() => HxThemeContext.switchTo('fresh')}
			/>
			<HxButton
				variant="outline"
				text="Default theme"
				onClick={() => HxThemeContext.clear()}
			/>
		</div>
	);
};
```
