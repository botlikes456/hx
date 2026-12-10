# Composants PenetrableBasic

## Utilisation de base

Composants générés par fabrique enveloppant des éléments HTML natifs avec propagation automatique de `$model`. Tous les attributs supplémentaires sont étalés sur l'élément DOM sous-jacent.

```tsx
<HxMain $model={form}>
  <HxHeader>
    <HxH1>Dashboard</HxH1>
  </HxHeader>
  <HxSection style={{paddingInline: 16}}>
    <HxP>Welcome back.</HxP>
  </HxSection>
</HxMain>
```

## Props communes

| Prop | Type | Défaut | Description |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | Modèle réactif (propagé automatiquement aux enfants) |

Toutes les autres props sont transmises à l'élément HTML sous-jacent, y compris les événements DOM natifs de ce type d'élément. `ref` est également transmise à l'élément sous-jacent, de sorte que ces composants peuvent servir de cible de focus, de mesure ou de défilement.

Les props du système de design telles que `paddingX` ne sont **pas** interprétées ici — seul `$model` est consommé ; tout le reste devient un attribut DOM brut. Utiliser `style` ou `className` pour la mise en page.

La fabrique est exportée sous `PenetrableBasic(tag)`, qui renvoie un composant avec la même propagation de `$model` et le même transfert de ref. Les composants nommés ci-dessous en sont des instances prédéfinies.

## Éléments sémantiques

| Composant | Balise | Composant | Balise |
|-----------|-----|-----------|-----|
| `HxMain` | `<main>` | `HxNav` | `<nav>` |
| `HxHeader` | `<header>` | `HxAside` | `<aside>` |
| `HxFooter` | `<footer>` | `HxSection` | `<section>` |
| `HxArticle` | `<article>` | `HxBlockquote` | `<blockquote>` |

## Éléments génériques

| Composant | Balise | Composant | Balise |
|-----------|-----|-----------|-----|
| `HxDiv` | `<div>` | `HxSpan` | `<span>` |

## Éléments de titre

| Composant | Balise | Composant | Balise |
|-----------|-----|-----------|-----|
| `HxH1` | `<h1>` | `HxH4` | `<h4>` |
| `HxH2` | `<h2>` | `HxH5` | `<h5>` |
| `HxH3` | `<h3>` | `HxH6` | `<h6>` |

## Éléments de texte

| Composant | Balise | Composant | Balise |
|-----------|-----|-----------|-----|
| `HxP` | `<p>` | `HxPre` | `<pre>` |
| `HxCode` | `<code>` | | |

## Éléments de liste

| Composant | Balise | Composant | Balise |
|-----------|-----|-----------|-----|
| `HxUl` | `<ul>` | `HxLi` | `<li>` |
| `HxOl` | `<ol>` | `HxDl` | `<dl>` |
| `HxDd` | `<dd>` | `HxDt` | `<dt>` |

## HxFragment

Propage `$model` aux enfants sans ajouter d'enveloppe DOM. `$model` est **obligatoire** ici, et la propagation n'atteint que les composants hx — les éléments natifs ne reçoivent rien :

```tsx
<HxFragment $model={form}>
  <HxInput $field="name" />
  <HxInput $field="email" />
</HxFragment>
```

## Squelette de page

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxButton, HxH1, HxHeader, HxMain, HxP, HxSection} from '@hxbl/components';

const model = ERO.reactive({});

export default () => (
	<HxMain $model={model} style={{width: 360}}>
		<HxHeader>
			<HxH1>Dashboard</HxH1>
		</HxHeader>
		<HxSection style={{paddingInline: 16, display: 'flex', flexDirection: 'column', gap: 8}}>
			<HxP>Everything below the header flows in normal document order.</HxP>
			<HxButton text="Get started"/>
		</HxSection>
	</HxMain>
);
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxH1, HxHeader, HxMain, HxP, HxSection} from '@hxbl/components';

const model = ERO.reactive({});

export default () => (
	<HxMain $model={model} style={{width: 360}}>
		<HxHeader>
			<HxH1>Dashboard</HxH1>
		</HxHeader>
		<HxSection style={{paddingInline: 16}}>
			<HxP>Welcome back.</HxP>
		</HxSection>
	</HxMain>
);
```
