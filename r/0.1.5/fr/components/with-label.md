# WithLabel

## Utilisation de base

HOC de libellé qui place une ligne de libellé au-dessus de tout composant réactif. Le libellé est rendu via `HxLabel`, de sorte que les chaînes commençant par `~` sont traduites comme clés i18n. Une infobulle facultative s'attache à une icône placée à côté du libellé.

---

## HxWithLabel (HOC)

Enveloppe tout composant réactif d'une ligne de libellé : la première ligne contient `$label` et l'icône d'infobulle, la seconde ligne contient le composant enveloppé. Le conteneur est un flex vertical ; le composant enveloppé occupe toute la largeur. Le HOC résout `$visible`, `$disabled` et `$readonly` et transmet les booléens résolus au composant enveloppé, et consomme lui-même les props de mise en page (`fGrow`, `fAlignSelf`, `gRow`, `gRows`, `gCol`, `gCols`, `gJustifySelf`, `gAlignSelf`) en les écrivant sur le conteneur `<div data-hx-with-label-box="">`.

```tsx
import { HxWithLabel, HxInput } from '@hxbl/components';

const LabeledInput = HxWithLabel(HxInput);

<LabeledInput
  $model={form}
  $field="email"
  $label="Email"
  $labelTooltip={{ content: 'This field is required' }}
  placeholder="you@example.com"
/>
```

### Props

| Prop | Type | Défaut | Description |
|------|------|---------|-------------|
| `$label` | `ReactNode` | — | Contenu du libellé rendu via `HxLabel`. Préfixez par `~` pour les clés i18n |
| `$labelTooltip` | `HxWithLabelTooltipProps` | — | Infobulle affichée sur l'icône du libellé ; à omettre pour masquer l'icône |
| `$domLabelBox` | attributs HTML | — | Attributs supplémentaires sur le `<div>` conteneur |

### `$labelTooltip`

Étend les options d'infobulle partagées (`content`, `position`, `zIndex`, `showDelay`, `hideDelay`) d'un champ `icon`. L'infobulle est attachée uniquement à l'icône.

| `icon` | Icône rendue | Couleur |
|--------|---------------|-------|
| `'required'` (défaut) | `Asterisk` | `danger` |
| `'info'` | `Info` | `info` |
| `'question'` | `Question` | `primary` |
| n'importe quel `ReactNode` | rendu tel quel | — |

`info` et `question` reçoivent une marge de début en ligne supplémentaire afin que leur silhouette circulaire ne soit pas trop proche du texte du libellé.

### Attributs de données

| Attribut | Utilisation |
|-----------|-------|
| `data-hx-with-label-box` | `<div>` conteneur ; reçoit les props de mise en page et les props HTML du conteneur |
| `data-hx-with-label-row` | `<div>` de la première ligne contenant le libellé et l'icône |
| `data-hx-with-label-text` | Le `span` `HxLabel` du libellé |
| `data-hx-with-label-icon` | Le `span` `HxLabel` de l'icône |
| `data-hx-with-label-icon-kind` | Type d'icône prédéfinie : `required` / `info` / `question` ; absent pour une icône personnalisée |

---

## Créer un composant étiqueté

```tsx
import { HxWithLabel } from '@hxbl/components';

const LabeledSelect = HxWithLabel(HxSelect);
const LabeledTextarea = HxWithLabel(HxTextarea);
```

Gardez un composant enveloppé par module (ou par `const`) plutôt que d'appeler `HxWithLabel` dans une fonction de rendu, afin que React conserve une identité de composant stable.


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxInput, HxWithLabel} from '@hxbl/components';

const LabeledInput = HxWithLabel(HxInput);
const model = ERO.reactive({email: '', nickname: ''});

export default () => (
	<div style={{display: 'flex', flexDirection: 'column', gap: 16, width: 280}}>
		<LabeledInput
			$model={model}
			$field="email"
			$label="Email"
			$labelTooltip={{content: 'This field is required'}}
			placeholder="you@example.com"
		/>
		<LabeledInput
			$model={model}
			$field="nickname"
			$label="Nickname"
			$labelTooltip={{content: 'Shown to other users', icon: 'info'}}
			placeholder="Your nickname"
		/>
	</div>
);
```
