# Design de componentes

Esta página trata de como o `@hxbl/components` é **projetado como código** — os padrões recorrentes por trás de cada componente — e as vantagens que esses padrões proporcionam. Não trata de design visual (veja [Conceitos comuns](/components/common) para tokens de estilização e a referência [Data-Attributes](/components/data-attributes)). Quando você entende as nove ideias abaixo, os ~35 componentes parecem um único sistema em vez de um monte de widgets.

---

## 1. Tipos de prop componíveis — uma API, em todos os lugares

Os componentes nunca redefinem o mesmo conceito duas vezes. Um pequeno conjunto de interfaces compartilhadas é composto em `src/types/`:

- `HxStdProps` = `$visible` + props de alteração; `HxEditProps` adiciona `$disabled`; `HxEditSingleFieldProps` adiciona `$model`/`$field`.
- Componentes que apenas *podem* carregar um modelo usam `HxComponentMightHaveDataProps` (`$model` opcional) ou `HxComponentMightHaveDataSingleFieldProps` (`$model` + `$field` opcionais) em vez de declarar as props inline; contêineres de layout (box/flex/grid/panel/tabs), label, button, separator, actions e as props de repasse de tooltip/toast compõem todos eles.
- `HxCommonProps<ExDAT, T>` agrupa as props de largura/altura, padding/margem, borda, célula flex e célula grid **mais** uma assinatura de índice de repasse `data-hx-*` tipada. Cada componente declara quais atributos `data-hx-*` são seus em uma união `Excluded…DataAttrNames` e a passa como `ExDAT`, então os atributos que ele mesmo escreve não fazem parte de suas props públicas.
- O dimensionamento usa uniões estritas de tokens (`HxColor`, `HxSize`, `HxPadding`, `HxBorderRadius`, …) que mapeiam 1:1 para tokens de design. Comprimentos CSS brutos passam por `style`, não por essas props.

**Vantagem — aprenda uma vez, use em todo lugar.** `color`, `variant`, `paddingX`, `border`, `$visible`, `$disabled` significam a mesma coisa em todos os componentes. As equipes param de reler tabelas de props e começam a prever APIs. Substituições e adições entram na assinatura de índice tipada `data-hx-*`, então os componentes permanecem abertos à extensão sem ampliar sua própria superfície de props.

## 2. Estilização por atributos de dados — sem CSS-in-JS

Os componentes renderizam DOM simples e escrevem atributos `data-hx-*` como sua superfície de estilização/estado:

```html
<button data-hx-button data-hx-color="danger" data-hx-button-variant="solid" data-hx-disabled="">Delete</button>
```

- O **marcador de tipo** do componente (`data-hx-button`, `data-hx-label`, …) está sempre no elemento raiz — um seletor estável no qual o CSS baseia cada regra.
- O estado (hover, ativo, foco, disabled, checked, …) também é um atributo, então **o CSS reage nativamente ao estado** — sem malabarismo de classes JavaScript ou comparação de estilos inline.
- O mapeamento de props para atributos é centralizado em um `HxDataPropToAttrValueComputer` por componente (veja [Utilitários](/components/utilities)); `DOMUtils.exposePropsToDOM()` executa o computador, **remove as props que consumiu** (`trimOffKeys`) para que nunca vazem para o DOM, e então espalha o restante. Valores de atributo podem ser funções de `($model, context)` e são normalizados (`true` → `''`, `false`/`null` → atributo ausente).

**Vantagem — estilização sem JS.** Não há runtime de CSS-in-JS no bundle, nem comparação de tags de estilo a cada mudança de estado, nem adivinhação de especificidade no código de aplicação: os consumidores visam diretamente `[data-hx-button][data-hx-color="danger"]`. Como o estado vive no atributo, a mesma regra CSS cobre tanto foco de mouse quanto de teclado.

## 3. Variáveis de slot + camada de cascata — substitua sem brigar

Cada elemento nas árvores hx deriva sua estilização de **propriedades personalizadas de slot** (`--hx-*-this` / `--hx-*-this-default`):

- Regras compartilhadas em `src/styles/common/` consomem os slots; módulos por componente em `src/styles/components/<name>/` fornecem os padrões dos slots.
- Para substituir um aspecto de um componente, você define **um slot** (`--hx-button-font-family`, `--hx-bg-color-this-default`, …) em vez de reestilizar os internos.

Todas as folhas de estilos hx são importadas para a camada de cascata `hx` (`@layer hx`). O CSS de aplicação fora de camadas, portanto, **sempre vence as regras hx independentemente da especificidade** — sem `!important`, sem malabarismos com `:where()` (veja [Common](/components/common#cascade-layer)).

**Vantagem — os consumidores vencem por padrão.** Uma regra fora de camadas de uma linha altera a aparência de um componente inteiro. Também evita que a biblioteca brigue com o hospedeiro: sua marcação, seu tema, sua palavra final.

## 4. Tokens de design como a única escala

Todo espaçamento, dimensionamento, cor e tipografia vem de módulos de token por categoria em `src/styles/variables/` (veja [Common](/components/common#styling-convention)). Como as uniões de props mapeiam diretamente para tokens, `paddingX="md"` e `--hx-padding-x-…` são a mesma linguagem.

**Vantagem — um ritmo consistente e uma troca de tema.** Trocar o visual é uma troca de tokens, não uma cruzada componente por componente, e os componentes nunca podem cair em valores ad-hoc em pixels.

## 5. Vinculação reativa — `$model` / `$field`

Componentes capazes de formulário vinculam leitura/escrita pelo sistema reativo `ERO`, e `$model` **propaga automaticamente aos filhos** (`DOMUtils.interposeToChildren()`), então você o define uma vez no contêiner de nível superior. `$visible` / `$disabled` / `$readonly` aceitam um booleano, uma função avaliada na montagem / re-renderização do pai, ou um monitor `{on, handle}` que é reexecutado quando o caminho observado muda; handlers de eventos encaminhados recebem `(event, model, context)`.

Se o `$field` de um contêiner resolve para `null`/`undefined`, `resolveChildModel` escreve `{}` nesse slot durante a renderização para que os filhos recebam um modelo gravável. A escrita é silenciosa (`mute-all`) porque acontece durante a renderização.

```ts
const form = reactive<{profile: {name?: string} | null}>({profile: null});
```

```tsx
<HxPanel $model={form} $field="profile">
    <HxInput $field="name"/>
</HxPanel>
```

A primeira renderização transforma `form.profile` em `{}`; digitar escreve `form.profile.name`. Nenhum evento de alteração é emitido para a materialização. Limpar o slot (`ERO.setValue(form, 'profile', null)`) o rematerializa na próxima renderização.

Apenas objetos são materializados — uma chave numérica é uma string em runtime, então `[]` não pode ser inferido. `resolveChildModel` é, portanto, apenas para objetos: os componentes Hx atuais propagam apenas `$model` de objeto, enquanto componentes folha como `HxMCheckbox` vinculam **valores** de array diretamente. Contêineres e componentes de terceiros não devem usá-lo para um slot de array; ele criaria `{}`. `HxObject` também rejeita arrays como `$model` no nível de tipo.

**Vantagem — sem prop drilling, sem encanamento de estado derivado.** Um formulário grande declara seu `$model` uma vez; subcampos fazem seu próprio `$field`. Visibilidade/desativação que depende de dados é expressa como um monitor `{on, handle}`, não como sincronização ad-hoc de estado com `useEffect`.

## 6. Configuração global lida no momento da renderização

Cada grupo de componentes expõe uma função `configHx*()`. Os padrões vivem no nível do módulo e são **lidos no momento da renderização** (não capturados em closures), então a configuração se aplica globalmente e imediatamente; uma prop explícita sempre prevalece.

**Vantagem — padrões no nível da biblioteca, substituições no nível do app, zero dor de migração.** Você pode distribuir os mesmos padrões de componente para todos os consumidores, e um consumidor ainda pode ajustar uma única instância sem tocar na configuração.

## 7. Barramento de eventos com escopo de provedor

Popups, select, datetime-picker, actions e upload se comunicam em sua árvore interna por instâncias `EventEmitter` com escopo em um provedor (os nomes de canal `EvtHx*`), em vez de elevar o estado a uma raiz compartilhada ou forçar callbacks de prop por todas as camadas.

**Vantagem — internos desacoplados, re-renderização seletiva.** Um popup aberto pode enviar eventos de foco/hover/seleção ao seu filho sem re-renderizar a árvore de páginas inteira; o pai fica quieto porque nada global mudou.

## 8. Resets seguros para incorporação

A biblioteca só reseta o que é dela: `box-sizing` e `position: relative` se aplicam apenas dentro das subárvores `[data-hx-root]` / `[data-hx-portal-root]`, e o reset de `html`/`body` é opcional via `data-hx-reset-styles` (veja [Common](/components/common#global-reset)).

**Vantagem — integração sem quebrar a página hospedeira.** Incorporar componentes hx em um app existente não pode atropelar o modelo de caixa do hospedeiro, e a camada de cascata impede que os estilos hx se sobreponham aos do próprio app.

## 9. Teclado e ponteiro compartilham um estado

Popups focáveis conduzem a grade com um único destaque: o foco real vive no contêiner, as células são marcas visuais, e o hover do mouse alimenta o mesmo destaque (hover-follow). Veja [DateTimePicker](/components/date-time-picker#keyboard-navigation).

**Vantagem — paridade de acessibilidade quase de graça.** O caminho do teclado e o caminho do mouse não podem divergir, porque são o mesmo estado.

---

## Compromissos

- **CSS faz parte da API.** Tematizar e substituir exige escrever CSS contra seletores de atributo; não há uma prop `sx` amigável a JS para recorrer.
- **Atributos no DOM.** A superfície `data-hx-*` é visível no devtools e adiciona alguns bytes por elemento — o custo de manter a estilização em CSS puro.
- **Disciplina para manter os seletores com escopo.** Só funciona porque os componentes concordam em escrever seu marcador de tipo na raiz e registrar seus atributos próprios na lista de exclusão; um componente que quebra esse contrato vaza silenciosamente peculiaridades de estilização.

Juntas, essas são as propriedades que se acumulam ao longo da vida de uma biblioteca: **consistência por construção, tematização por tokens, substituição por CSS simples, vinculação por um único modelo e internos que re-renderizam apenas o que mudou.**
