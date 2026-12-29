# Sistema de estilização

Os estilos hx são propriedades personalizadas CSS simples, organizadas como tokens, slots por elemento e estados orientados por atributos de dados. Não há CSS-in-JS, nem geração de estilos em runtime, nem API de nomes de classe: a superfície pública de estilização de um componente são seus **atributos de dados** mais as **propriedades personalizadas que eles leem**.

Esta página explica o mecanismo. Para valores de cor e arquivos de tema, veja [Tematização](/components/theming).

---

## Cascata e escopo

Toda folha de estilos da biblioteca é importada dentro de uma camada de cascata:

```css
@layer hx;
```

Dentro da camada, `src/styles/` é dividido em quatro partes:

| Parte | Papel |
|------|------|
| `variables/` | Tokens de design declarados em `div[data-hx-root], div[data-hx-portal-root]` |
| `common/` | Regras de slot por elemento compartilhadas por todos os componentes (cor, fundo, borda, padding, margem, espaçamento, largura, altura, transição, visibilidade) |
| `components/<name>/` | Módulos por componente (`base`, `hover`, `active`, `focus`, `disabled`, `readonly`, ...) |
| `reset/` | Reset com escopo para as duas raízes, além de um reset opcional de página habilitado por `data-hx-reset-styles` |

Como a biblioteca vive em `@layer hx`, qualquer regra de aplicação **fora de camadas** vence qualquer regra hx sem truques de especificidade ou `!important`. Se seu app também usa camadas, declare-as depois de `hx` para obter o mesmo resultado.

Nada fora de `div[data-hx-root]` e `div[data-hx-portal-root]` é estilizado pela biblioteca, e os portais são tematizados junto com a raiz.

---

## Tokens

Todas as decisões de design são tokens. Eles são propriedades personalizadas simples declaradas nas duas raízes, então são herdados em todo lugar e podem ser lidos ou substituídos a partir de qualquer ancestral.

| Grupo | Exemplos |
|-------|----------|
| Cores de tema ×6 (`primary` `success` `danger` `warn` `info` `waive`) | `--hx-color-primary`, `--hx-color-hover-danger`, `--hx-color-contrast-warn`, `--hx-border-color-focus-info` |
| Superfícies | `--hx-bg-color`, `-hover`, `-active`, `-disabled`, `-readonly`, `-empty-table-cell`, `-shade` |
| Texto | `--hx-text-color`, `-strong`, `-placeholder`, `-assistant`, `-disabled`, `-readonly`, `-weekend` |
| Bordas e raio | `--hx-border-color`, `-light`, `-fix`, `--hx-border-radius-*`, `--hx-border-width-*` |
| Espaçamento | `--hx-padding-x-*`, `--hx-padding-y-*`, `--hx-margin-*`, `--hx-gap-*` |
| Tamanho | `--hx-size-*`, `--hx-width-*`, `--hx-height-*` |
| Tipografia | `--hx-font-*`, `--hx-line-height-*`, `--hx-text-height-*` |
| Movimento | `--hx-transition-*`, `--hx-animation-*` |
| Overlay | `--hx-bg-color-backdrop`, `--hx-color-backdrop-contrast`, `--hx-color-box-shadow` |

Tokens derivados seguem suas entradas automaticamente: `--hx-border-color-hover` é definido como `var(--hx-border-color-hover-primary)`, e as cores de borda disabled/readonly são misturadas de `--hx-border-color` e `--hx-text-color-disabled` em runtime.

---

## Slots: `--hx-*-this` e `--hx-*-this-default`

Cada elemento que participa de um slot de estilização deriva o slot de três níveis, verificados nesta ordem:

```css
color: var(--hx-color-this, var(--hx-color-this-default, revert));
```

1. `--hx-color-this` — a **substituição do consumidor**. Defina-o no elemento (inline ou por uma classe) para substituir um elemento sem tocar no CSS do componente.
2. `--hx-color-this-default` — o **padrão do componente**. Definido pelas próprias regras do componente; é o que torna um botão `primary` azul.
3. O fallback — `revert` para cor (herdar), `transparent` para fundo, `0` para espaçamento, e assim por diante.

O mesmo padrão existe para fundo (`--hx-bg-color-this`), cor de borda (`--hx-border-color-this`), padding, margem, espaçamento, largura, altura, raio de borda, largura de borda, transição e display. Internos semelhantes a ícones usam slots de tamanho.

Duas consequências que vale lembrar:

- Uma variante de componente é apenas uma regra que atribui um `-this-default`; substituir `-this` no elemento vence independentemente da variante.
- O estado desabilitado usa seu próprio par, `--hx-color-disabled-this` / `-default`, então desabilitar um elemento nunca perde as cores habilitadas.

---

## Estados vêm de atributos de dados

As props são compiladas para atributos `data-hx-*` por um `HxDataPropToAttrValueComputer` por componente. O CSS nunca lê nomes de classe; ele se baseia em atributos:

| Atributo | Escrito por | Consumido como |
|-----------|------------|-------------|
| `data-hx-color`, `data-hx-variant` | props `color` / `variant` | Mapeia `--hx-color-polychrome-this` para os tokens de papel correspondentes |
| `data-hx-padding-x`, `-padding-y`, `-padding-t`, `-padding-b`, `-margin-*`, `-gap-*` | props de espaçamento | Atribui os valores de slot daquele elemento |
| `data-hx-disabled`, `data-hx-readonly` | `$disabled` / `$readonly` | Troca os valores de slot disabled/readonly |
| `data-hx-visible` | `$visible` | Oculta sem desmontar |
| `data-hx-focus` | gerenciamento de foco | Regras de anel de foco |
| `data-hx-theme` | contexto de tema | Seleciona o bloco de tokens do arquivo de tema |

O contrato de atributos é unidirecional: a biblioteca define-os, e o CSS da aplicação pode corresponder a eles. Não os renomeie no código do app.

Os estados interativos são orientados por atributo ou pseudoclasse: `:hover`, `:focus`, `:active`, `[data-hx-disabled]`, `[data-hx-readonly]`, `[data-hx-focus]`. Os módulos de estado por componente ficam ao lado de `base.css` (`hover.css`, `active.css`, `focus.css`, `disabled.css`, `readonly.css`).

---

## Substituição: três níveis

Escolha o nível mais estreito que resolve o problema.

**1. Nível de token (global ou subárvore).** Propriedades personalizadas são herdadas, então um invólucro recolore tudo dentro dele:

```tsx
<div style={{'--hx-color-primary': '#7c3aed'}}>
  <HxButton text="Solid" />
  <HxButton text="Outline" variant="outline" />
</div>
```

**2. Nível de slot (um elemento).** Substitua o slot `-this` diretamente quando apenas um elemento deve mudar:

```tsx
<HxButton text="Solid" style={{'--hx-color-primary': '#7c3aed'}} />
```

**3. Nível de regra (estrutura).** Para coisas que os tokens não cobrem, escreva CSS fora de camadas correspondendo aos atributos de dados:

```css
div[data-hx-root] div[data-hx-table] div[data-hx-table-header-cell] {
  font-size: 13px;
}
```

Prefira os dois primeiros: tokens e slots sobrevivem a mudanças internas de marcação, seletores de nível de regra podem não sobreviver.

---

## Padrões globais via `configHx*`

Os padrões de componente também são configuráveis sem CSS. Cada componente exporta uma função `configHx<Name>`; os padrões de layout/estilo são aplicados ao computador de atributos:

```ts
import {configHxButton, configHxBox} from '@hxbl/components';

configHxButton({variant: 'outline', uppercase: false});
configHxBox({border: true});
```

Use isto para convenções de todo o projeto, e tokens/slots para valores visuais.

---

## RTL e propriedades lógicas

Todas as regras de espaçamento e posicionamento usam propriedades lógicas (`margin-inline-start`, `padding-block-end`, `inset-inline-end`, ...). A mesma folha de estilos controla LTR e RTL; a direção de escrita vem do documento (`dir`) e o portal a herda. Os arquivos de tema e as regras de componente nunca fixam esquerda/direita.

---

## Gancho de tematização

Um tema é um bloco de substituições de tokens controlado por `data-hx-theme`. Como os slots leem tokens de forma preguiçosa, trocar o atributo recolore todos os componentes sem re-renderizar o React. Veja [Tematização](/components/theming) para os temas integrados, o esqueleto de tema personalizado e `HxThemeContext`.

---

## Armadilhas

- Não use `!important`; a camada de cascata já dá precedência às suas regras fora de camadas.
- Não dependa da estrutura DOM interna (classes, profundidade de aninhamento); vise atributos de dados em vez disso.
- Props de atalho `paddingY` / `marginY` são sobrepostas onde um componente declara seus próprios padrões superior/inferior — para `HxBox` use `paddingT` mais `paddingB`.
- Arquivos de token de tema substituem apenas valores; se um componente fixa um literal fora de `variables/`, o tema não o alcança. Relate tais vazamentos em vez de corrigi-los por tema.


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
