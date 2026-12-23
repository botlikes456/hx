# Componentes PenetrableBasic

## Uso básico

Componentes gerados por fábrica que envolvem elementos HTML nativos com propagação automática de `$model`. Todos os atributos extras são espalhados no elemento DOM subjacente.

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

## Props comuns

| Prop | Tipo | Padrão | Descrição |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | Modelo reativo (propagado automaticamente aos filhos) |

Todas as outras props são encaminhadas para o elemento HTML subjacente, incluindo eventos DOM nativos para esse tipo de elemento. `ref` também é encaminhado ao elemento subjacente, então esses componentes podem ser usados como alvo de foco, medição ou rolagem.

Props do sistema de design como `paddingX` **não** são interpretadas aqui — apenas `$model` é consumido; tudo o mais se torna um atributo DOM bruto. Use `style` ou `className` para layout.

A fábrica é exportada como `PenetrableBasic(tag)`, que retorna um componente com a mesma propagação de `$model` e encaminhamento de ref. Os componentes nomeados abaixo são suas instâncias predefinidas.

## Elementos semânticos

| Componente | Tag | Componente | Tag |
|-----------|-----|-----------|-----|
| `HxMain` | `<main>` | `HxNav` | `<nav>` |
| `HxHeader` | `<header>` | `HxAside` | `<aside>` |
| `HxFooter` | `<footer>` | `HxSection` | `<section>` |
| `HxArticle` | `<article>` | `HxBlockquote` | `<blockquote>` |

## Elementos genéricos

| Componente | Tag | Componente | Tag |
|-----------|-----|-----------|-----|
| `HxDiv` | `<div>` | `HxSpan` | `<span>` |

## Elementos de título

| Componente | Tag | Componente | Tag |
|-----------|-----|-----------|-----|
| `HxH1` | `<h1>` | `HxH4` | `<h4>` |
| `HxH2` | `<h2>` | `HxH5` | `<h5>` |
| `HxH3` | `<h3>` | `HxH6` | `<h6>` |

## Elementos de texto

| Componente | Tag | Componente | Tag |
|-----------|-----|-----------|-----|
| `HxP` | `<p>` | `HxPre` | `<pre>` |
| `HxCode` | `<code>` | | |

## Elementos de lista

| Componente | Tag | Componente | Tag |
|-----------|-----|-----------|-----|
| `HxUl` | `<ul>` | `HxLi` | `<li>` |
| `HxOl` | `<ol>` | `HxDl` | `<dl>` |
| `HxDd` | `<dd>` | `HxDt` | `<dt>` |

## HxFragment

Propaga `$model` aos filhos sem adicionar um invólucro DOM. `$model` é **obrigatório** aqui, e a propagação alcança apenas componentes hx — elementos nativos não recebem nada:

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
