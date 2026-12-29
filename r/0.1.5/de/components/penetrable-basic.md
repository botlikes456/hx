# PenetrableBasic-Komponenten

## Grundlegende Verwendung

Factory-generierte Komponenten, die native HTML-Elemente mit automatischer Weitergabe von `$model` umschließen. Alle zusätzlichen Attribute werden auf das zugrunde liegende DOM-Element gestreut.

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

## Gemeinsame Props

| Prop | Typ | Standard | Beschreibung |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | Reaktives Modell (wird automatisch an Kinder weitergegeben) |

Alle anderen Props werden an das zugrunde liegende HTML-Element weitergeleitet, einschließlich der nativen DOM-Events dieses Elementtyps. Auch `ref` wird an das zugrunde liegende Element weitergeleitet, sodass diese Komponenten als Fokus-, Mess- oder Scroll-Ziel verwendet werden können.

Design-System-Props wie `paddingX` werden hier **nicht** interpretiert — nur `$model` wird ausgewertet; alles andere wird ein rohes DOM-Attribut. Verwende `style` oder `className` für das Layout.

Die Factory wird als `PenetrableBasic(tag)` exportiert und gibt eine Komponente mit derselben `$model`-Weitergabe und Ref-Weiterleitung zurück. Die unten genannten benannten Komponenten sind ihre vordefinierten Instanzen.

## Semantische Elemente

| Komponente | Tag | Komponente | Tag |
|-----------|-----|-----------|-----|
| `HxMain` | `<main>` | `HxNav` | `<nav>` |
| `HxHeader` | `<header>` | `HxAside` | `<aside>` |
| `HxFooter` | `<footer>` | `HxSection` | `<section>` |
| `HxArticle` | `<article>` | `HxBlockquote` | `<blockquote>` |

## Generische Elemente

| Komponente | Tag | Komponente | Tag |
|-----------|-----|-----------|-----|
| `HxDiv` | `<div>` | `HxSpan` | `<span>` |

## Überschriftselemente

| Komponente | Tag | Komponente | Tag |
|-----------|-----|-----------|-----|
| `HxH1` | `<h1>` | `HxH4` | `<h4>` |
| `HxH2` | `<h2>` | `HxH5` | `<h5>` |
| `HxH3` | `<h3>` | `HxH6` | `<h6>` |

## Textelemente

| Komponente | Tag | Komponente | Tag |
|-----------|-----|-----------|-----|
| `HxP` | `<p>` | `HxPre` | `<pre>` |
| `HxCode` | `<code>` | | |

## Listenelemente

| Komponente | Tag | Komponente | Tag |
|-----------|-----|-----------|-----|
| `HxUl` | `<ul>` | `HxLi` | `<li>` |
| `HxOl` | `<ol>` | `HxDl` | `<dl>` |
| `HxDd` | `<dd>` | `HxDt` | `<dt>` |

## HxFragment

Gibt `$model` an Kinder weiter, ohne einen DOM-Wrapper hinzuzufügen. `$model` ist hier **erforderlich**, und die Weitergabe erreicht nur hx-Komponenten — native Elemente erhalten nichts:

```tsx
<HxFragment $model={form}>
  <HxInput $field="name" />
  <HxInput $field="email" />
</HxFragment>
```

## Seitengerüst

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
