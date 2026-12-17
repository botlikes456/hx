# @hxbl/components

HX est une bibliothèque de composants React légère, pilotée par un système de design, destinée aux applications d'entreprise, accompagnée de la couche de données réactives sur laquelle elle repose. Cette section documente `@hxbl/components` ; la couche de données se trouve sous [`@hxbl/data`](/data/overview).

## Paquets

| Paquet | Description |
|---|---|
| [`@hxbl/data`](/data/overview) | Modèle de données réactif basé sur un proxy avec des événements de changement adressés par chemin et aucune dépendance d'exécution |
| [`@hxbl/components`](/components/overview) | Bibliothèque de composants React : contrôles de formulaire, mise en page, superpositions, tableau, onglets, téléversement et un sélecteur date-heure multi-calendrier |
| [`@hxbl/page`](/page/overview) | DSL de page lisible en forme d'arbre pour construire des pages HX à partir de données simples |

## Démarrage rapide

```bash
pnpm add @hxbl/components
```

```tsx
// Import the stylesheet first, so application styles can override it.
import '@hxbl/components/hx-components.css';
import { HxButton, HxInput, HxFlex } from '@hxbl/components';
import { reactive } from '@hxbl/data';

const form = reactive({ username: '', password: '' });

<HxFlex direction="dir-y" gapY="md" paddingX="lg">
  <HxInput $model={form} $field="username" placeholder="Username" />
  <HxInput $model={form} $field="password" type="password" />
  <HxButton text="Login" onClick={() => login(form)} />
</HxFlex>
```

Les libellés intégrés (boutons de boîte de dialogue, messages de téléversement, espaces réservés) sont des clés i18n. La bibliothèque n'installe pas de pack de langue par défaut : en installer un avant le rendu, par exemple `StdHxLanguages.install('en', HxI18NDefaults)`. Voir [I18n](/components/i18n).

## Index des composants

| Composant | Page | Description |
|-----------|------|-------------|
| **Formulaires** | | |
| Button | [→](/components/button) | Déclencheur d'action avec système de couleur/variante |
| Input | [→](/components/input) | Champ de saisie texte/mot de passe avec préfixe/suffixe |
| FormatInput | [→](/components/format-input) | Champ de saisie de nombre/date/heure formaté |
| Textarea | [→](/components/textarea) | Texte multiligne avec croissance automatique |
| Checkbox | [→](/components/checkbox) | Case à cocher unique avec paire de valeurs |
| Radio | [→](/components/radio) | Bouton radio unique avec prise en charge de la désélection |
| MCheckbox | [→](/components/mcheckbox) | Groupe de cases à cocher multiples |
| MRadio | [→](/components/mradio) | Groupe de boutons radio |
| Select | [→](/components/select) | Liste déroulante avec filtre/tri/effacement |
| MSelect | [→](/components/mselect) | Liste déroulante multi-sélection avec badges supprimables |
| DateTimePicker | [→](/components/date-time-picker) | Sélecteur date/heure avec popup de calendrier et prise en charge multi-calendrier |
| Upload | [→](/components/upload) | Téléversement de fichiers avec suivi de progression |
| Table | [→](/components/table) | Grille de données avec tri, filtrage, sélection |
| WithLabel | [→](/components/with-label) | HOC de ligne de libellé pour tout composant |
| **Mise en page** | | |
| Box | [→](/components/box) | Conteneur avec bordure/marge interne |
| Flex | [→](/components/flex) | Flexbox avec direction/alignement/espacement |
| Grid | [→](/components/grid) | CSS Grid avec 12/15/16 colonnes |
| Separator | [→](/components/separator) | Séparateur horizontal/vertical |
| Composants PenetrableBasic | [→](/components/penetrable-basic) | Enveloppes HTML sémantiques (HxDiv, HxH1, ...) |
| **Affichage** | | |
| Badge | [→](/components/badge) | Pastille/étiquette de statut |
| Label | [→](/components/label) | Texte stylé avec états de survol/actif |
| OptionsLabel | [→](/components/options-label) | Résoudre les valeurs liées en libellés d'options |
| Callout | [→](/components/callout) | Message d'alerte en ligne |
| Icônes | [→](/components/icons) | 62 composants d'icônes SVG |
| **Superposition** | | |
| Overlay | [→](/components/overlay) | Système de modale/tiroir/toast basé sur portail |
| Alert | [→](/components/alert) | Boîte de dialogue d'alerte modale |
| Toast | [→](/components/toast) | Notification non bloquante |
| Popup | [→](/components/popup) | Superposition popup ancrée |
| Actions | [→](/components/actions) | Menu d'actions déroulant |
| **Structure** | | |
| Tabs | [→](/components/tabs) | Contenu à onglets avec navigation d'en-tête |
| Panel | [→](/components/panel) | Panneau repliable avec en-tête |
| Pagination | [→](/components/pagination) | Navigation par pages avec sélecteur de taille |
| ButtonBar | [→](/components/button-bar) | Regroupement horizontal de boutons |
| **Validation** | | |
| WithCheck | [→](/components/with-check) | HOC de validation + variantes prédéfinies |
| **Partagé** | | |
| Concepts communs | [→](/components/common) | Configuration globale, convention de styles, transfert d'événements |
| Conception des composants | [→](/components/design) | Philosophie de conception du code des composants et ses avantages |
| Système de styles | [→](/components/styling) | Tokens, slots et CSS piloté par attributs de données |
| Thématisation | [→](/components/theming) | Changement de thème et palettes personnalisées |
| Internationalisation (i18n) | [→](/components/i18n) | Système d'internationalisation et clés intégrées |
| Attributs data-hx-* | [→](/components/data-attributes) | Tous les attributs `data-hx-*` par composant |
| Hooks | [→](/components/hooks) | useHxPopup, usePopupVisibleRef, hooks internes partagés |
| Utilitaires | [→](/components/utilities) | readPaginationData, parseFileName, localisation des dates, ... |
| Tooltip | [→](/components/tooltip) | La prop partagée `tooltip` et le contexte d'infobulle |

## Architecture

- **Liaison réactive** — schéma `$model` + `$field` via `ERO.getValue()`/`ERO.setValue()`. `$model` se propage automatiquement aux enfants.
- **Tokens de design** — Styles via attributs `data-*` (`data-hx-button`, `data-hx-color`). Pas de CSS-in-JS.
- **Configuration globale** — Chaque groupe de composants expose `configHx*()` pour les valeurs par défaut, lues au moment du rendu.
- **Basé sur les événements** — Popups, superpositions, onglets, téléversements utilisent un `EventEmitter` interne pour la communication entre composants.

## Licence

L'utilisation non commerciale est sous licence MIT. L'utilisation commerciale nécessite un enregistrement et une certification gratuits. Chaque projet commercial doit être enregistré séparément. Voir [LICENSE](https://github.com/botlikes456/hx/blob/main/LICENSE).

Pour s'enregistrer, au choix :

- **WeChat (plus rapide)** : rechercher le compte `bradwoo8621` et indiquer « demande pour HXBL » dans la demande d'ami.
- **Issue GitHub** : ouvrir une issue à [https://github.com/botlikes456/hx/issues](https://github.com/botlikes456/hx/issues). Les issues sont vérifiées de temps à autre, donc la voie WeChat est généralement plus rapide.

Contact pour la licence commerciale : [bradwoo8621](https://github.com/bradwoo8621).
