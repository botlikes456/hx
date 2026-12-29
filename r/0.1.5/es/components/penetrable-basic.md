# Componentes PenetrableBasic

## Uso básico

Componentes generados por fábrica que envuelven elementos HTML nativos con propagación automática de `$model`. Todos los atributos extra se esparcen en el elemento DOM subyacente.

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

## Props comunes

| Prop | Tipo | Valor predeterminado | Descripción |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | Modelo reactivo (se propaga automáticamente a los hijos) |

Todas las demás props se reenvían al elemento HTML subyacente, incluidos los eventos DOM nativos de ese tipo de elemento. `ref` también se reenvía al elemento subyacente, por lo que estos componentes se pueden usar como destino de foco, medición o desplazamiento.

Las props del sistema de diseño como `paddingX` **no** se interpretan aquí: solo se consume `$model`; todo lo demás se convierte en un atributo DOM sin procesar. Usa `style` o `className` para la maquetación.

La fábrica se exporta como `PenetrableBasic(tag)`, que devuelve un componente con la misma propagación de `$model` y reenvío de ref. Los componentes con nombre siguientes son sus instancias predefinidas.

## Elementos semánticos

| Componente | Etiqueta | Componente | Etiqueta |
|-----------|-----|-----------|-----|
| `HxMain` | `<main>` | `HxNav` | `<nav>` |
| `HxHeader` | `<header>` | `HxAside` | `<aside>` |
| `HxFooter` | `<footer>` | `HxSection` | `<section>` |
| `HxArticle` | `<article>` | `HxBlockquote` | `<blockquote>` |

## Elementos genéricos

| Componente | Etiqueta | Componente | Etiqueta |
|-----------|-----|-----------|-----|
| `HxDiv` | `<div>` | `HxSpan` | `<span>` |

## Elementos de encabezado

| Componente | Etiqueta | Componente | Etiqueta |
|-----------|-----|-----------|-----|
| `HxH1` | `<h1>` | `HxH4` | `<h4>` |
| `HxH2` | `<h2>` | `HxH5` | `<h5>` |
| `HxH3` | `<h3>` | `HxH6` | `<h6>` |

## Elementos de texto

| Componente | Etiqueta | Componente | Etiqueta |
|-----------|-----|-----------|-----|
| `HxP` | `<p>` | `HxPre` | `<pre>` |
| `HxCode` | `<code>` | | |

## Elementos de lista

| Componente | Etiqueta | Componente | Etiqueta |
|-----------|-----|-----------|-----|
| `HxUl` | `<ul>` | `HxLi` | `<li>` |
| `HxOl` | `<ol>` | `HxDl` | `<dl>` |
| `HxDd` | `<dd>` | `HxDt` | `<dt>` |

## HxFragment

Propaga `$model` a los hijos sin añadir un contenedor DOM. `$model` es **obligatorio** aquí, y la propagación solo llega a los componentes hx: los elementos nativos no reciben nada:

```tsx
<HxFragment $model={form}>
  <HxInput $field="name" />
  <HxInput $field="email" />
</HxFragment>
```


## Esqueleto de página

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
