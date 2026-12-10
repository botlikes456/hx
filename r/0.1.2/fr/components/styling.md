# Système de styles

Les styles hx sont de simples propriétés personnalisées CSS, organisées en tokens, slots par élément et états pilotés par attributs de données. Il n'y a pas de CSS-in-JS, pas de génération de styles à l'exécution ni d'API par noms de classes : la surface de styles publique d'un composant est constituée de ses **attributs de données** plus les **propriétés personnalisées qu'ils lisent**.

Cette page explique le mécanisme. Pour les valeurs de couleurs et les fichiers de thème, voir [Theming](/components/theming).

---

## Cascade et portée

Chaque feuille de styles de la bibliothèque est importée dans une couche de cascade :

```css
@layer hx;
```

À l'intérieur de la couche, `src/styles/` est divisé en quatre parties :

| Partie | Rôle |
|------|------|
| `variables/` | Tokens de design déclarés sur `div[data-hx-root], div[data-hx-portal-root]` |
| `common/` | Règles de slot par élément partagées par chaque composant (couleur, arrière-plan, bordure, espacement, marge, gap, largeur, hauteur, transition, visibilité) |
| `components/<name>/` | Modules par composant (`base`, `hover`, `active`, `focus`, `disabled`, `readonly`, ...) |
| `reset/` | Réinitialisation limitée aux deux racines, plus une réinitialisation de page facultative activée par `data-hx-reset-styles` |

Comme la bibliothèque réside dans `@layer hx`, toute règle applicative **non calquée** l'emporte sur toute règle hx sans astuce de spécificité ni `!important`. Si votre application utilise aussi des couches, les déclarer après `hx` pour obtenir le même résultat.

Rien en dehors de `div[data-hx-root]` et `div[data-hx-portal-root]` n'est stylé par la bibliothèque, et les portails sont thématisés avec la racine.

---

## Tokens

Toutes les décisions de design sont des tokens. Ce sont de simples propriétés personnalisées déclarées sur les deux racines, elles héritent donc partout et peuvent être lues ou surchargées depuis n'importe quel ancêtre.

| Groupe | Exemples |
|-------|----------|
| Couleurs de thème ×6 (`primary` `success` `danger` `warn` `info` `waive`) | `--hx-color-primary`, `--hx-color-hover-danger`, `--hx-color-contrast-warn`, `--hx-border-color-focus-info` |
| Surfaces | `--hx-bg-color`, `-hover`, `-active`, `-disabled`, `-readonly`, `-empty-table-cell`, `-shade` |
| Texte | `--hx-text-color`, `-strong`, `-placeholder`, `-assistant`, `-disabled`, `-readonly`, `-weekend` |
| Bordures et rayon | `--hx-border-color`, `-light`, `-fix`, `--hx-border-radius-*`, `--hx-border-width-*` |
| Espacement | `--hx-padding-x-*`, `--hx-padding-y-*`, `--hx-margin-*`, `--hx-gap-*` |
| Taille | `--hx-size-*`, `--hx-width-*`, `--hx-height-*` |
| Typographie | `--hx-font-*`, `--hx-line-height-*`, `--hx-text-height-*` |
| Mouvement | `--hx-transition-*`, `--hx-animation-*` |
| Superposition | `--hx-bg-color-backdrop`, `--hx-color-backdrop-contrast`, `--hx-color-box-shadow` |

Les tokens dérivés suivent automatiquement leurs entrées : `--hx-border-color-hover` est défini comme `var(--hx-border-color-hover-primary)`, et les couleurs de bordure désactivée/lecture seule sont mélangées à partir de `--hx-border-color` et `--hx-text-color-disabled` à l'exécution.

---

## Slots : `--hx-*-this` et `--hx-*-this-default`

Chaque élément participant à un slot de styles dérive le slot selon trois niveaux, vérifiés dans cet ordre :

```css
color: var(--hx-color-this, var(--hx-color-this-default, revert));
```

1. `--hx-color-this` — la **surcharge du consommateur**. La définir sur l'élément (en ligne ou via une classe) pour surcharger un seul élément sans toucher au CSS du composant.
2. `--hx-color-this-default` — la **valeur par défaut du composant**. Définie par les règles du composant lui-même ; c'est ce qui rend un bouton `primary` bleu.
3. Le repli — `revert` pour la couleur (héritage), `transparent` pour l'arrière-plan, `0` pour l'espacement, etc.

Le même schéma existe pour l'arrière-plan (`--hx-bg-color-this`), la couleur de bordure (`--hx-border-color-this`), l'espacement, la marge, le gap, la largeur, la hauteur, le rayon de bordure, l'épaisseur de bordure, la transition et l'affichage. Les internes de type icône utilisent des slots de taille.

Deux conséquences à retenir :

- Une variante de composant n'est qu'une règle qui assigne un `-this-default` ; surcharger `-this` sur l'élément l'emporte quelle que soit la variante.
- L'état désactivé utilise sa propre paire, `--hx-color-disabled-this` / `-default`, de sorte que désactiver un élément ne perd jamais les couleurs activées.

---

## Les états viennent des attributs de données

Les props sont compilées en attributs `data-hx-*` par un `HxDataPropToAttrValueComputer` par composant. Le CSS ne lit jamais les noms de classes ; il se base sur les attributs :

| Attribut | Écrit par | Consommé comme |
|-----------|------------|-------------|
| `data-hx-color`, `data-hx-variant` | props `color` / `variant` | Associe `--hx-color-polychrome-this` aux tokens de rôle correspondants |
| `data-hx-padding-x`, `-padding-y`, `-padding-t`, `-padding-b`, `-margin-*`, `-gap-*` | props d'espacement | Assigne les valeurs de slot pour cet élément |
| `data-hx-disabled`, `data-hx-readonly` | `$disabled` / `$readonly` | Remplace par les valeurs de slot désactivé/lecture seule |
| `data-hx-visible` | `$visible` | Masque sans démonter |
| `data-hx-focus` | gestion du focus | Règles d'anneau de focus |
| `data-hx-theme` | contexte de thème | Sélectionne le bloc de tokens du fichier de thème |

Le contrat des attributs est unidirectionnel : la bibliothèque les définit et le CSS applicatif peut les cibler. Ne pas les renommer dans le code applicatif.

Les états interactifs sont pilotés par attribut ou pseudo-classe : `:hover`, `:focus`, `:active`, `[data-hx-disabled]`, `[data-hx-readonly]`, `[data-hx-focus]`. Les modules d'état par composant se trouvent à côté de `base.css` (`hover.css`, `active.css`, `focus.css`, `disabled.css`, `readonly.css`).

---

## Surcharge : trois niveaux

Choisir le niveau le plus étroit qui fait l'affaire.

**1. Niveau des tokens (global ou sous-arbre).** Les propriétés personnalisées héritent, donc un seul conteneur retinte tout ce qu'il contient :

```tsx
<div style={{'--hx-color-primary': '#7c3aed'}}>
  <HxButton text="Solid" />
  <HxButton text="Outline" variant="outline" />
</div>
```

**2. Niveau du slot (un élément).** Surcharger directement le slot `-this` quand un seul élément doit changer :

```tsx
<HxButton text="Solid" style={{'--hx-color-primary': '#7c3aed'}} />
```

**3. Niveau des règles (structure).** Pour ce que les tokens ne couvrent pas, écrire du CSS non calqué ciblant les attributs de données :

```css
div[data-hx-root] div[data-hx-table] div[data-hx-table-header-cell] {
  font-size: 13px;
}
```

Préférer les deux premiers : les tokens et les slots survivent aux changements de balisage interne, les sélecteurs au niveau des règles peuvent ne pas y survivre.

---

## Valeurs par défaut globales via `configHx*`

Les valeurs par défaut des composants sont aussi configurables sans CSS. Chaque composant exporte une fonction `configHx<Name>` ; les valeurs par défaut de mise en page/styles sont appliquées au calculateur d'attributs :

```ts
import {configHxButton, configHxBox} from '@hxbl/components';

configHxButton({variant: 'outline', uppercase: false});
configHxBox({border: true});
```

L'utiliser pour les conventions à l'échelle du projet, et les tokens/slots pour les valeurs visuelles.

---

## RTL et propriétés logiques

Toutes les règles d'espacement et de positionnement utilisent des propriétés logiques (`margin-inline-start`, `padding-block-end`, `inset-inline-end`, ...). La même feuille de styles pilote LTR et RTL ; la direction d'écriture vient du document (`dir`) et le portail en hérite. Les fichiers de thème et les règles de composants ne codent jamais en dur gauche/droite.

---

## Point d'accroche du thème

Un thème est un bloc de surcharges de tokens conditionné par `data-hx-theme`. Comme les slots lisent les tokens paresseusement, changer l'attribut retinte chaque composant sans re-rendre React. Voir [Theming](/components/theming) pour les thèmes intégrés, le squelette de thème personnalisé et `HxThemeContext`.

---

## Pièges

- Ne pas utiliser `!important` ; la couche de cascade donne déjà la priorité à vos règles non calquées.
- Ne pas se fier à la structure DOM interne (classes, profondeur d'imbrication) ; cibler plutôt les attributs de données.
- Les props raccourcies `paddingY` / `marginY` sont masquées là où un composant déclare ses propres valeurs par défaut supérieure/inférieure — pour `HxBox`, utiliser `paddingT` et `paddingB`.
- Les fichiers de tokens de thème ne surchargent que des valeurs ; si un composant code en dur un littéral en dehors de `variables/`, le thème ne peut pas l'atteindre. Signaler ces fuites plutôt que de les corriger thème par thème.


#### Demo: token-override

```tsx
import type {CSSProperties} from 'react';
import {HxButton, HxFlex, HxLabel} from '@hxbl/components';

const brand = {'--hx-color-primary': '#7c3aed'} as CSSProperties;

export default () => (
	<HxFlex direction="dir-y" gapY="sm" alignItems="start">
		<HxLabel text="Default primary"/>
		<HxFlex direction="dir-x" gapX="sm">
			<HxButton text="Solid"/>
			<HxButton text="Outline" variant="outline"/>
		</HxFlex>
		<HxLabel text="Same buttons inside a wrapper with --hx-color-primary overridden"/>
		<div style={brand}>
			<HxFlex direction="dir-x" gapX="sm">
				<HxButton text="Solid"/>
				<HxButton text="Outline" variant="outline"/>
			</HxFlex>
		</div>
	</HxFlex>
);
```
