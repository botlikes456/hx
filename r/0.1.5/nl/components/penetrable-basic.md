# PenetrableBasic-componenten

## Basisgebruik

Door de fabriek gegenereerde componenten die native HTML-elementen omhullen met automatische `$model`-doorgifte. Alle extra attributen worden verspreid op het onderliggende DOM-element.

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

## Algemene props

| Prop | Type | Standaard | Beschrijving |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | Reactief model (automatisch doorgegeven aan kinderen) |

Alle andere props worden doorgegeven aan het onderliggende HTML-element, inclusief native DOM-events voor dat elementtype. `ref` wordt ook doorgegeven aan het onderliggende element, zodat deze componenten kunnen worden gebruikt als focus-, meet- of scrolltarget.

Design-systemprops zoals `paddingX` worden hier **niet** geïnterpreteerd — alleen `$model` wordt verbruikt; al het andere wordt een ruw DOM-attribuut. Gebruik `style` of `className` voor de layout.

De fabriek wordt geëxporteerd als `PenetrableBasic(tag)`, die een component teruggeeft met dezelfde `$model`-doorgifte en ref-doorgifte. De benoemde componenten hieronder zijn de vooraf gedefinieerde instanties.

## Semantische elementen

| Component | Tag | Component | Tag |
|-----------|-----|-----------|-----|
| `HxMain` | `<main>` | `HxNav` | `<nav>` |
| `HxHeader` | `<header>` | `HxAside` | `<aside>` |
| `HxFooter` | `<footer>` | `HxSection` | `<section>` |
| `HxArticle` | `<article>` | `HxBlockquote` | `<blockquote>` |

## Generieke elementen

| Component | Tag | Component | Tag |
|-----------|-----|-----------|-----|
| `HxDiv` | `<div>` | `HxSpan` | `<span>` |

## Kop-elementen

| Component | Tag | Component | Tag |
|-----------|-----|-----------|-----|
| `HxH1` | `<h1>` | `HxH4` | `<h4>` |
| `HxH2` | `<h2>` | `HxH5` | `<h5>` |
| `HxH3` | `<h3>` | `HxH6` | `<h6>` |

## Tekstelementen

| Component | Tag | Component | Tag |
|-----------|-----|-----------|-----|
| `HxP` | `<p>` | `HxPre` | `<pre>` |
| `HxCode` | `<code>` | | |

## Lijstelementen

| Component | Tag | Component | Tag |
|-----------|-----|-----------|-----|
| `HxUl` | `<ul>` | `HxLi` | `<li>` |
| `HxOl` | `<ol>` | `HxDl` | `<dl>` |
| `HxDd` | `<dd>` | `HxDt` | `<dt>` |

## HxFragment

Geeft `$model` door aan kinderen zonder een DOM-wrapper toe te voegen. `$model` is hier **vereist**, en de doorgifte bereikt alleen hx-componenten — native elementen ontvangen niets:

```tsx
<HxFragment $model={form}>
  <HxInput $field="name" />
  <HxInput $field="email" />
</HxFragment>
```

## Paginaskelet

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
