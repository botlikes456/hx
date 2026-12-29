# Componenti PenetrableBasic

## Utilizzo base

Componenti generati da factory che avvolgono elementi HTML nativi con auto-propagazione di `$model`. Tutti gli attributi extra vengono sparsi sull'elemento DOM sottostante.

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

## Prop comuni

| Prop | Tipo | Predefinito | Descrizione |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | Modello reattivo (auto-propagato ai figli) |

Tutte le altre prop vengono inoltrate all'elemento HTML sottostante, inclusi gli eventi DOM nativi di quel tipo di elemento. Anche `ref` viene inoltrato all'elemento sottostante, quindi questi componenti possono essere usati come destinazione di focus, misurazione o scorrimento.

Le prop del design system come `paddingX` **non** vengono interpretate qui — viene consumato solo `$model`; tutto il resto diventa un attributo DOM grezzo. Usa `style` o `className` per il layout.

La factory è esportata come `PenetrableBasic(tag)`, che restituisce un componente con la stessa propagazione di `$model` e l'inoltro di ref. I componenti con nome elencati di seguito sono le sue istanze predefinite.

## Elementi semantici

| Componente | Tag | Componente | Tag |
|-----------|-----|-----------|-----|
| `HxMain` | `<main>` | `HxNav` | `<nav>` |
| `HxHeader` | `<header>` | `HxAside` | `<aside>` |
| `HxFooter` | `<footer>` | `HxSection` | `<section>` |
| `HxArticle` | `<article>` | `HxBlockquote` | `<blockquote>` |

## Elementi generici

| Componente | Tag | Componente | Tag |
|-----------|-----|-----------|-----|
| `HxDiv` | `<div>` | `HxSpan` | `<span>` |

## Elementi di intestazione

| Componente | Tag | Componente | Tag |
|-----------|-----|-----------|-----|
| `HxH1` | `<h1>` | `HxH4` | `<h4>` |
| `HxH2` | `<h2>` | `HxH5` | `<h5>` |
| `HxH3` | `<h3>` | `HxH6` | `<h6>` |

## Elementi di testo

| Componente | Tag | Componente | Tag |
|-----------|-----|-----------|-----|
| `HxP` | `<p>` | `HxPre` | `<pre>` |
| `HxCode` | `<code>` | | |

## Elementi di lista

| Componente | Tag | Componente | Tag |
|-----------|-----|-----------|-----|
| `HxUl` | `<ul>` | `HxLi` | `<li>` |
| `HxOl` | `<ol>` | `HxDl` | `<dl>` |
| `HxDd` | `<dd>` | `HxDt` | `<dt>` |

## HxFragment

Propaga `$model` ai figli senza aggiungere un wrapper DOM. `$model` è **obbligatorio** qui, e la propagazione raggiunge solo i componenti hx — gli elementi nativi non ricevono nulla:

```tsx
<HxFragment $model={form}>
  <HxInput $field="name" />
  <HxInput $field="email" />
</HxFragment>
```

## Scheletro della pagina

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
