# Label

## Utilisation de base

Étiquette de texte stylisée avec états de survol/actif et liaison de modèle facultative. Rendu en `<span>`.

```tsx
<HxLabel text="Username" />
<HxLabel text="~Common.Price" />

// Model-bound with value format converter
<HxLabel $model={form} $field="price" format="nf2" />

// Interactive states
<HxLabel text="Click me" clickable hoverable onClick={handleClick} />
<HxLabel text="Selected" active />
```

## Props

| Prop | Type | Défaut | Description |
|------|------|---------|-------------|
| `text` | `ReactNode` | — | Contenu de l'étiquette. Préfixer par `~` pour les clés i18n ; écrire `\~` pour afficher un `~` initial littéral. Ignoré lorsque `$model` et `$field` sont tous deux spécifiés |
| `color` | `HxColor` | — | Couleur du texte |
| `opaque` | `boolean` | — | Afficher un arrière-plan opaque derrière le texte |
| `clickable` | `boolean` | — | Style `cursor: pointer` |
| `hoverable` | `boolean` | — | Activer l'effet visuel de survol |
| `hovered` | `boolean` | — | Forcer l'état survolé (contrôlé) |
| `active` | `boolean` | — | Forcer l'état actif/enfoncé (contrôlé) |
| `borderRadius` | `HxBorderRadius` | — | Rayon de bordure |
| `valueUseI18N` | `boolean` | `false` | Appliquer i18n à la valeur lue depuis `$model` / `$field`. Le `text` statique est résolu à partir de son préfixe `~` à la place |
| `format` | `HxFormats` | — | Convertisseur de format appliqué à tout texte d'étiquette, y compris le `text` statique. Un code prédéfini (`ng` / `nf0`-`nf6` (groupement anglais), `df` / `tf` / `dtf`) ou une fonction `(value) => ReactNode` ; tout autre code, y compris les variantes localisées des codes prédéfinis, doit d'abord être enregistré via `HxFmt.install(code, func, languageCode?)` |
| `paddingX` | `HxLabelPaddingX` | — | Espacement horizontal (`HxPadding` ou `'text-indent'`) |
| `paddingY` | `HxPadding` | — | Espacement vertical |
| `indent` | `boolean` | — | Conserver le contenu en retrait inline des deux côtés, comme `paddingX="text-indent"` |
| `singleLineEllipsis` *(attribut de données)* | — | — | Pas une prop ; les champs de saisie définissent `data-hx-label-single-line-ellipsis` sur les étiquettes textuelles afin qu'elles s'affichent sur une seule ligne avec une ellipse en cas de débordement (les enfants éléments conservent la mise en page flex par défaut) |
| `data-hx-label-input-embed` *(attribut de données)* | — | — | Marqueur défini par l'utilisateur pour un label intégré dans le prefix/suffix d'un champ de saisie ; lie hauteur, padding et couleurs d'état au champ environnant (les composants le définissent aussi en interne pour leurs propres libellés intégrés) |
| `data-hx-label-input-prefix` / `data-hx-label-input-suffix` *(attribut de données)* | — | — | Marqueur défini par l'utilisateur pour les libellés texte intégrés du côté début/fin d'un champ ; requiert `data-hx-label-input-embed`, ajoute le padding horizontal standard (réduit à 4px côté icône près d'un libellé icône) et supprime le padding gauche dupliqué entre les libellés texte suivants du même côté. Ne pas utiliser sur les libellés icône |
| `data-hx-label-svg-icon` *(attribut de données)* | — | — | Marqueur défini par l'utilisateur pour un label intégré composé uniquement d'une icône ; dimensionne le label en carré et centre l'icône. Requiert `data-hx-label-input-embed` et ne doit pas être combiné avec les marqueurs prefix/suffix |
| `$model` | `HxObject<T>` | — | Modèle réactif |
| `$field` | `ModelPath<T> \| HxDataPath` | — | Une fois lié, affiche la valeur du champ du modèle à la place de `text` |

## Événements DOM natifs

Tous les événements `<span>` sont transmis. Utiles lorsque `clickable` ou `hoverable` est activé : `onClick`, `onMouseEnter`, `onMouseLeave`. Sinon, Label est généralement purement d'affichage et n'a pas besoin d'écouteurs d'événements.

## Configuration globale

Définit les valeurs par défaut de chaque `HxLabel`. Les valeurs par défaut sont lues au moment du rendu, de sorte que la configuration s'applique globalement et immédiatement ; une prop passée à une étiquette l'emporte toujours.

```ts
import { configHxLabel } from '@hxbl/components';

configHxLabel({
  valueUseI18N: true,       // default: false
  paddingX: 'md',           // default: none, HxPadding only (the 'text-indent' mode is a component-prop value)
  paddingY: 'xs',           // default: none, HxPadding
});
```

## États interactifs

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxFlex, HxLabel} from '@hxbl/components';

const model = ERO.reactive({price: 1234.5});

export default () => (
	<HxFlex direction="dir-y" gapY="xs" alignItems="start">
		<HxLabel $model={model} $field="price" format="nf2"/>
		<HxLabel text="Clickable" clickable/>
		<HxLabel text="Selected" active/>
	</HxFlex>
);
```


#### Demo: basic

```tsx
import {HxLabel} from '@hxbl/components';

export default () => (
	<div style={{display: 'flex', gap: 16, alignItems: 'center'}}>
		<HxLabel text="Username"/>
		<HxLabel text="Clickable" clickable/>
		<HxLabel text="Selected" active/>
	</div>
);
```
