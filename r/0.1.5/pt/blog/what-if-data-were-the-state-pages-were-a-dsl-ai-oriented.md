# E se os dados fossem o estado, as páginas fossem uma DSL e toda a pilha fosse orientada a IA?

*Sem cópias de useState. Sem sincronização com useEffect. Sem encanamento de useRef. Apenas modelos reativos, vinculação automática, uma DSL de páginas — e um vocabulário que agentes de IA conseguem ler.*

*Também publicado no [Medium](https://medium.com/@bradwoo8621/what-if-data-were-the-state-pages-were-a-dsl-and-the-whole-stack-was-ai-oriented-0b1f3763d6ad).*

Já existem muitas bibliotecas de componentes React. Algumas são lindamente projetadas, algumas têm centenas de componentes, algumas trazem toda primitiva de acessibilidade que você poderia pedir. Adicionar mais uma precisa de um motivo melhor que "as existentes não cabiam no nosso gosto."

O HX é nossa resposta a essa pergunta: **os dados são o estado, e uma página é uma DSL.** Ele existe por um motivo — **a maioria das bibliotecas de componentes React deixa a parte difícil para a aplicação.**

Elas dão a você um botão, uma entrada, uma tabela e um diálogo. Depois a aplicação tem que decidir onde os dados vivem, como um campo de formulário chega até eles, como uma mensagem de validação chega ao campo, como um botão desabilitado sabe que o formulário é inválido, como uma tabela e um formulário ficam em sincronia e como impedir que tudo isso vire um monte de hooks `useState`, `onChange` e `useEffect`. Esse código de cola é onde a maioria das aplicações React corporativas passa seu tempo — e onde vive a maior parte dos bugs delas.

O HX toma uma posição sobre essa questão em vez de deixá-la aberta. Não é apenas um conjunto de widgets; é uma pequena pilha de quatro ideias conectadas:

1. **Modelo reativo** — uma camada de dados agnóstica de framework com eventos de alteração endereçados por caminho.
2. **Vinculação automática** — os componentes leem e gravam o modelo por `$model` e `$field`.
3. **React sem estado** — o estado de negócio vive no modelo, não nos componentes.
4. **DSLilize** — uma página inteira pode ser descrita como uma árvore legível de dados.

As quatro ideias são o motivo de a biblioteca existir. Todo o resto decorre delas — incluindo a camada orientada a IA: porque uma página é uma árvore de dados com um vocabulário fornecido e testado, um humano ou um agente pode gerá-la e validá-la contra o mesmo contrato. Elas também mudam como as equipes corporativas dividem o trabalho: um designer ou analista de negócios pode descrever uma página na mesma árvore que um programador depois aprofunda no lugar, sem reescrevê-la.

## O problema do código de cola

Aqui está o formulário React típico — o padrão que todo desenvolvedor React já escreveu cem vezes:

```tsx
const [user, setUser] = useState({name: '', email: ''});

<Input
  value={user.name}
  onChange={event => setUser({...user, name: event.target.value})}
/>
<Input
  value={user.email}
  onChange={event => setUser({...user, email: event.target.value})}
/>
```

Começa pequeno. Depois você adiciona uma biblioteca de formulários para tratar validação, um store compartilhado para sincronizar dois painéis, um estado derivado ou `useEffect` para desabilitar um botão quando um campo está vazio, uma cópia dos dados das linhas para a tabela e uma ação de redefinir que precisa lembrar de cada campo. Cada cópia do estado é outro lugar onde o valor pode divergir.

Nada disso é uma crítica ao React. O modelo de componente controlado do React é simples e previsível. Mas significa que toda biblioteca de componentes construída sobre ele precisa devolver à aplicação o mesmo problema de fiação.

O HX resolve isso na camada de dados.

## 01 — Modelo reativo

`@hxbl/data` é um modelo reativo baseado em proxy com **eventos de alteração endereçados por caminho**. Você cria um objeto simples, o envolve com `reactive()` e o muta como JavaScript comum:

```ts
import {reactive, ERO} from '@hxbl/data';

const order = reactive({
  customer: {name: 'Ada Lovelace', email: 'ada@example.com'},
  amount: 1250.5
});

ERO.on(order, 'customer.name', event => {
  console.log(`${event.pathToRoot}: ${event.oldValue} -> ${event.newValue}`);
});

order.customer.name = 'Grace Hopper';
```

O evento carrega o caminho (`customer.name` ou `items.[0].quantity`), o valor antigo e o valor novo. Curingas também funcionam: `customer.*` observa toda a subárvore, `*` observa tudo. Arrays também são reativos, então `push`, `splice`, `sort` e companhia emitem alterações.

Não há estado React envolvido nesse nível. O modelo é um store mutável que pode ser lido de forma síncrona de qualquer lugar — um handler de eventos, uma função de validação, um serviço, um teste — sem pedir ao React o valor atual.

## 02 — Vinculação automática

Os componentes se vinculam diretamente a esse modelo:

```tsx
<HxInput $model={order} $field="customer.name" />
<HxLabel $model={order} $field="customer.name" />
```

Não há par `value` / `onChange` para escrever. Digitar na entrada grava pelo proxy, e todo componente inscrito naquele caminho atualiza — esteja ao lado da entrada, em outra aba, em uma célula de tabela ou em uma barra de ferramentas que depende dele. Nenhum contexto compartilhado, barramento de eventos ou re-renderização do pai é necessário; a sincronia entre componentes decorre do sistema de eventos do modelo.

`$model` também **é herdado pela árvore**. Defina-o uma vez em um contêiner e os descendentes só precisam de `$field`:

```tsx
<HxPanel $model={order} $field="customer">
  <HxInput $field="name" />
  <HxInput $field="email" />
</HxPanel>
```

Os estados reativos fazem parte da mesma história de vinculação. `$visible`, `$disabled` e `$readonly` aceitam um booleano, uma função ou um monitor `{on, handle}` que é reavaliado quando o caminho observado muda. Um botão pode depender de `customer.name` não estar vazio; um campo pode ficar somente leitura quando `order.locked` muda. A validação é declarada com `$check` e roda pelo mesmo modelo reativo.

O resultado é um modelo, um estilo de vinculação e nenhuma camada de fiação entre eles.

## 03 — React sem estado

Esta é a ideia que as pessoas costumam entender errado, então vale ser preciso: **os dados são o estado**.

"React sem estado" não significa que um app React não tenha estado algum. Significa que **o estado de negócio não vive dentro do estado do componente**. O modelo é dono dele. Os componentes são pequenos renderizadores que se inscrevem nos caminhos que exibem e gravam nos caminhos que editam. Um `useState` do React fica reservado para preocupações apenas de interface, como um popup aberto ou uma linha em hover.

Isso tem consequências práticas:

- Um formulário não mantém uma cópia do registro que está sendo editado.
- Uma tabela não mantém uma cópia das linhas que renderiza.
- Uma barra de ferramentas não precisa de props repassadas por quatro camadas só para saber se o formulário é válido.
- Redefinir é uma mutação do modelo, não um passeio pelo estado local de cada componente.

A biblioteca ainda usa o React normalmente: são componentes React 18/19 comuns, renderizados pelo React, com hooks e contextos onde a implementação precisa deles. A diferença é onde está a fonte de verdade. O modelo de renderização do React não muda; os componentes se inscrevem explicitamente em caminhos e atualizam apenas quando os caminhos que lhes importam mudam.

Isso também facilita testar o modelo. Você pode mutá-lo, chamar um validador e afirmar sobre o resultado sem montar uma árvore de componentes.

## 04 — DSLilize

Se os dados são o estado, a próxima pergunta é natural: por que a própria página deveria ser JSX fiado à mão?

O HX fornece um segundo pacote, `@hxbl/page`, que descreve uma página como uma **árvore legível de dados simples**. Uma página se parece com a página:

```ts
import {page, flex, grid, input, select, table, button, label, renderPage} from '@hxbl/page';

const tree = page.flex.vertical({gapY: 'md', $model: order}, [
  grid.c12({gapX: 'md'}, [
    input({$field: 'customer.name', $label: 'Customer', gridColumnSpan: 6}),
    select({$field: 'priority', $label: 'Priority', gridColumnSpan: 6, options: priorityOptions}),
    table({
      $field: 'items',
      gridColumnSpan: 12,
      headers: [{title: 'SKU'}, {title: 'Item'}, {title: 'Qty'}],
      columns: [
        {content: label({$field: 'sku'})},
        {content: label({$field: 'name'})},
        {content: label({$field: 'quantity'})}
      ]
    })
  ]),
  button('Submit', {color: 'primary', $events: {onClick: submit}})
]);

const element = renderPage(tree);
```

Os mesmos nomes que você já conhece da biblioteca de componentes — `$model`, `$field`, `$visible`, `$disabled`, `$check`, `$change` — funcionam no nível da árvore. Os construtores retornam objetos simples e nunca renderizam nada por conta própria. O runtime valida a árvore e a renderiza pelos mesmos componentes reais de `@hxbl/components`.

"DSLilize" é o verbo que usamos para isso: transformar uma página em uma descrição legível e serializável. Ainda é TypeScript, ainda verificado pelo compilador, ainda React por baixo — mas a camada de composição é dado.

Por que isso importa?

- **A página se lê como o resultado.** Layout, campos, tabelas e ações são visíveis em uma árvore recuada em vez de espalhados por arquivos de componente.
- **A página inteira compartilha um modelo.** Vinculação, validação, estados reativos e ações herdam da raiz.
- **Ela é inspecionável como dado.** Como a árvore é de objetos simples, ferramentas podem percorrê-la, validá-la ou gerá-la.
- **Ela é projetada para ser lida por ferramentas.** Como a árvore é dado simples, ela pode ser inspecionada, validada, serializada ou gerada — inclusive por um agente de IA. A próxima seção explica como isso funciona.

Não diríamos que toda aplicação precisa escrever páginas como árvores. `@hxbl/components` continua sendo uma biblioteca de componentes React normal, e a DSL tem um mecanismo de escape (`hxc` / `rc`) para qualquer componente React ou tag nativa. Mas para páginas corporativas com muitos formulários e tabelas, descrever a página como dado remove mais uma camada de cola.

## Do designer ou BA à produção, sem reescrita

Um dos repasses mais caros em uma equipe de software corporativa acontece entre as pessoas que entendem a página de negócio e as pessoas que a implementam.

Um analista de negócios ou designer sabe o que a tela de pedido deve conter: quais campos ficam juntos, quais são somente leitura após o envio, como a tabela fica sob o formulário, qual ação abre um diálogo de confirmação, qual mensagem de validação aparece quando o nome do cliente é curto demais. Eles expressam isso em um ticket, um quadro do Figma, uma planilha ou uma reunião. Um desenvolvedor então traduz para React: árvore de componentes, estado, handlers, validação, overlays. Os requisitos mudam, o quadro do Figma muda, o ticket é atualizado — e a implementação React é traduzida novamente. Cada passo de tradução perde detalhe, e as pessoas que se importam com as regras de negócio não conseguem ler o código onde essas regras vivem.

O HX muda o meio desse repasse.

Porque uma página é uma árvore simples de nós documentados, um designer ou BA pode descrevê-la diretamente — à mão, editando um artefato JSON de design ou com um assistente de IA lendo o vocabulário fornecido. Eles trabalham com os mesmos conceitos que a implementação usa: `flex.vertical`, `grid.c12`, `input` com `$label`, `table` com definições de coluna, um `button` cujo `$events` abre um diálogo. O resultado não é um mockup que precisa ser reescrito depois. É uma descrição legível de página que já expressa estrutura, rótulos, layout e intenção de interação.

Depois o programador pega a mesma árvore e a aprofunda no lugar:

- vincula um `$model` raiz e adiciona caminhos `$field`;
- adiciona validação `$check`, regras `$visible` / `$disabled` / `$readonly` e monitores `$change`;
- anexa handlers de eventos reais por `$events` e a API `context` (`overlay`, `checks`, `language`, `theme`);
- substitui opções de placeholder por fontes dinâmicas, conecta paginação, fia overlays e toasts;
- adiciona mecanismos de escape `hxc` / `rc` onde um componente React personalizado é necessário.

Nada é descartado entre os dois estágios. O diff entre "a descrição do BA" e "a página de produção" é a própria lógica de negócio — vinculações, validação, handlers, dados — não uma reescrita de um artefato visual para um modelo de programação diferente. Um designer ainda consegue ler a árvore depois que o programador termina. Um BA pode revisar se a regra que pediu está realmente onde ele pretendia que estivesse. Quando os requisitos mudam, a mudança acontece em um lugar legível, e `validatePage(tree)` reporta erros estruturais com caminhos de nó exatos antes que qualquer pessoa abra um navegador.

Essa divisão de trabalho não trata de substituir designers ou desenvolvedores. Designers continuam donos do design visual, das nuances de interação e dos sistemas de design; desenvolvedores continuam donos da arquitetura, do fluxo de dados, da performance e da qualidade de produção. O que desaparece é a camada de tradução com perdas entre "o que a página significa" e "o que a página é". A árvore de página é os dois. Essa é a parte que muitas equipes corporativas vinham sentindo falta: uma descrição compartilhada e executável da tela que sobrevive ao repasse da linguagem de negócio para o código de produção.


## Orientado a IA por design

Muitas bibliotecas estão agora adicionando "suporte a IA" como um invólucro fino: um prompt, uma página de documentação, talvez um servidor MCP. O HX trata agentes de IA como um consumidor de primeira classe da mesma arquitetura, porque as quatro ideias acima já produzem algo com que agentes são excepcionalmente bons em trabalhar: **um vocabulário finito e uma árvore de dados que pode ser validada antes de renderizar.**

A camada voltada para IA vem dentro de `@hxbl/page` como um único ativo JSON, exportado em `@hxbl/page/ai/vocabulary.json`. Não é prosa de documentação gerada depois do fato; é o contrato contra o qual os testes verificam. Ele contém:

- **`nodes`** — todo nó de página e suas fábricas exatas, campos, tipos, padrões, regras de validação e regras de conteúdo.
- **`guide`** — como ler a árvore: forma de nó, grupos DOM, propagação de `$model`, modelos de overlay e referências.
- **`patterns`** — receitas em formato de tarefa ("quando você precisa de X, combine nós assim"), incluindo o fluxo de trabalho ponta a ponta de um pedido de usuário a uma página verificada: calibrar o público, fazer perguntas de esclarecimento com padrões, escrever primeiro um JSON de design estruturado, derivar o modelo ERO e a árvore de página, cobrir estados de carregamento/vazio/erro e acessibilidade, e depois verificar visualmente o resultado renderizado em um navegador.
- **`reference`** — material de consulta exato: tokens, métricas de espaçamento, regras de grade, semântica de campos, regras de modelo de dados, i18n, tematização, comportamento de runtime e APIs nativas do hospedeiro.
- **`page_examples`** — exemplos completos que pareiam um JSON de design estruturado com a DSL de página validada para páginas de lista, detalhe/edição, formulário de criação e dashboard.
- **`skill_materialization`** — orientação para transformar padrões e entradas de referência em skills do projeto hospedeiro.

Ao lado dele, o pacote fornece uma checklist `AGENTS.md` que diz ao agente para ler o vocabulário primeiro, lista as armadilhas mais fáceis de errar (`gridColumnSpan` apenas em filhos diretos de grid, objetos de monitor para `$visible`/`$disabled` controlados pelo modelo, regras de `valueFormat` de data/hora, `hxc` vs `rc`, e assim por diante) e documenta como verificar uma página.

Por que isso funciona melhor do que dar a um agente uma grande biblioteca de componentes e torcer?

1. **A gramática é fechada e explícita.** Um agente não precisa adivinhar se uma prop é `paddingY` ou `paddingT`, se um valor é um token ou um número em pixels, ou quais atributos `data-hx-*` são gerenciados pela biblioteca. O vocabulário lista os campos aceitos e valores válidos para cada nó.
2. **As páginas são serializáveis.** Porque uma página é uma árvore de objetos simples, um agente pode produzir um JSON de design estruturado, depois transformá-lo em uma árvore de página, validá-la e explicar suas escolhas. A forma na tela permanece a forma nos dados.
3. **Os erros são estruturados, não exceções.** `validatePage(tree)` retorna um coletor cujo `.result()` produz `{valid, errors}`; `renderPage` / `renderRoot` renderizam uma lista numerada `Path=..., Message=...` quando uma árvore é inválida, em vez de deixar o agente com uma tela em branco ou uma stack trace. A validação está ativa por padrão fora de produção e pode ser alternada explicitamente.
4. **O runtime aponta os agentes de volta à fonte de verdade.** Cada validação ou renderização registra uma mensagem de orientação apenas de desenvolvimento apontando para o vocabulário e o guia do agente (configurável via `configHxPageAiGuidance`), então um agente pode descobrir o contrato a partir de uma página com falha em vez de pesquisar na internet.
5. **O vocabulário é testado, não aspiracional.** `test/ai-spec.test.ts` afirma que as tabelas de campos, os campos compartilhados e os grupos DOM permanecem em sincronia com os nós de runtime, e que todo padrão está bem formado. O padrão de aceitação é explícito: um agente deve ser capaz de usar corretamente todo nó, descobrir capacidades nativas, layoutar páginas sem tentativa e erro e seguir o fluxo de entrega apenas com `vocabulary.json`.

A vinculação funciona na mesma direção. `$model` e `$field` são strings que carregam caminhos em um objeto simples (`order.customer`, `items.[0].quantity`), então um agente pode ler e gravar o mesmo modelo com operações JSON comuns, e todo componente vinculado a um caminho se atualiza. O vocabulário compartilhado entre `@hxbl/components`, `@hxbl/data` e `@hxbl/page` significa que um agente aprende as regras uma vez e as aplica a entradas, tabelas, seletores, contêineres de layout e overlays igualmente.

Isso não significa que páginas HX sejam "geradas por IA" ou que um agente substitua o desenvolvedor. Significa que a biblioteca expõe um contrato legível por máquina, validação determinística e um pequeno conjunto de primitivas componíveis em vez de esconder comportamento atrás de convenções implícitas de componente. Isso também é útil para humanos lendo um código-fonte desconhecido — o mesmo vocabulário que permite a um agente construir uma página corretamente é o que torna a árvore de página legível para um novo colega de equipe.


## Estilização sem briga

O estado React não é o único lugar onde bibliotecas de componentes criam atrito. A estilização é o outro.

O HX não usa CSS-in-JS. Os componentes renderizam DOM simples e expõem sua superfície de estilização por atributos `data-hx-*`:

```html
<button
  data-hx-button
  data-hx-color="danger"
  data-hx-button-variant="solid"
  data-hx-disabled=""
>
  Delete
</button>
```

Estados como hover, foco, ativo, desabilitado e marcado também são atributos, então o CSS reage nativamente ao estado — a mesma regra cobre foco de mouse e foco de teclado.

Mais duas decisões tornam as substituições entediantes:

- **Propriedades personalizadas de slot.** Todo valor visual é uma propriedade personalizada `--hx-*`. Reestilizar geralmente significa redefinir um token ou um slot (`--hx-button-font-family`, `--hx-bg-color-this-default`) em vez de brigar com uma cadeia de especificidade.
- **Uma camada de cascata.** Toda folha de estilos HX vive em `@layer hx`. O CSS de aplicação fora de camadas sempre vence independentemente da especificidade — sem `!important`, sem truques com `:where()`, sem corrida armamentista de geração de código em tempo de compilação.

A biblioteca também só reseta o que é dela: `box-sizing` e `position: relative` são restritos a `[data-hx-root]` / `[data-hx-portal-root]`, e o reset de `html` / `body` é opcional. Inserir o HX em um app existente não pode mudar silenciosamente o modelo de caixa da página hospedeira.

Essas escolhas fazem parte da API. Se você prefere props `sx` e objetos de estilo em runtime, o HX parecerá opinativo e de baixo nível. Se você prefere CSS previsível que pode ler no devtools, parecerá um alívio.

## O que vem na caixa

A pilha atualmente fornece três pacotes:

- **`@hxbl/data`** — o modelo reativo com eventos de alteração endereçados por caminho e sem dependências de runtime.
- **`@hxbl/components`** — componentes React: entradas e entradas formatadas, checkboxes e radios, selects, um seletor de data e hora multicadeário, botões e barras de ação, primitivas de layout, painéis, abas, tabelas e paginação, overlays (diálogo, gaveta, alerta, toast, popup), upload, tooltips, hooks e utilitários. Cerca de 35 componentes, todos usando o mesmo vocabulário de props, atributos `data-hx-*` e camada de cascata.
- **`@hxbl/page`** — a DSL de páginas, validação de runtime, construtores de overlay e layout, além do vocabulário de IA.

Alguns recursos merecem menção especial:

- **Seletor de data e hora multicadeário.** Além do calendário Gregoriano, o seletor suporta provedores de calendário como era japonesa, budista, chinês, hebraico, etíope, islâmico e persa, com cabeçalhos, nomes de meses e tratamento de era por calendário. Cada provedor é habilitado explicitamente, e a navegação por teclado e ponteiro compartilha um único estado de destaque, então o mouse nunca tem um caminho de interação que o teclado não tem.
- **Tabelas que se vinculam ao modelo.** Arrays de linhas, definições de coluna e células se vinculam pelo mesmo mecanismo `$field` que as entradas. Editar um campo em um formulário e exibi-lo em outro painel ou tabela não precisa de código de sincronização.
- **Tokens de design tipados.** As props usam uniões de tokens (`paddingX="md"`, `color="primary"`, `borderRadius="md"`) que mapeiam 1:1 para propriedades personalizadas CSS. Valores ad-hoc em pixels passam por `style`, não pela API de tokens.
- **Canais de eventos com escopo de provedor.** Popups, selects, seletores, upload e actions se comunicam internamente por emissores de eventos com escopo em vez de elevar o estado a um provedor raiz.

## Os compromissos

O HX não é um substituto direto de uma biblioteca de componentes controlados, e não tenta ser. Adotá-lo significa adotar suas opiniões:

- **O modelo é opinativo.** O HX fornece sua própria camada de dados e estilo de vinculação. Se sua aplicação já tem um contêiner de estado que você adora, o HX não se pluga nele como uma biblioteca de formulários faria.
- **O modelo vive fora do ciclo de renderização do React.** Mutar o modelo não re-renderiza a árvore por si só; os componentes se inscrevem explicitamente em caminhos. É isso que torna as atualizações direcionadas e a lógica testável, mas é um modelo mental diferente de `useState`.
- **CSS faz parte da API.** Reestilizar significa escrever CSS contra atributos e propriedades personalizadas documentados. Não há uma prop de estilização JavaScript para recorrer.
- **O ecossistema é jovem.** O HX está na versão 0.1.x. A superfície de componentes é substancial, mas a comunidade e as integrações de terceiros ainda estão se formando.
- **É uma pilha completa, não um pacote de widgets.** As quatro ideias são mais úteis juntas do que separadas. Se você só precisa de um botão, um ecossistema maior pode ser a melhor escolha.

A licença também vale a pena ser lida antes de adotar: o uso não comercial é licenciado sob os termos da MIT, enquanto o uso comercial requer registro e certificação gratuitos por projeto. O registro comercial é gratuito; veja o `LICENSE` do repositório para os termos exatos.

## Para quem é?

O HX é construído para equipes que escrevem aplicações internas ricas em dados em React: gerenciamento de pedidos, formulários de back-office, tabelas configuráveis, fluxos de várias etapas e páginas que combinam um modelo, validação, ações e overlays. Também é um experimento sobre como é uma biblioteca de componentes quando a camada de dados, o contrato de vinculação e a descrição de página são projetados juntos em vez de parafusados em três bibliotecas separadas.

É também para equipes onde designers, analistas de negócios e desenvolvedores precisam trabalhar na mesma página corporativa: a árvore de página é legível pelos três, e o desenvolvedor pode aprofundar o que o BA ou designer descreveu em vez de começar do zero a partir de uma captura de tela.

Se você já copiou um registro para o estado React só para que um formulário pudesse editá-lo, escreveu um `useEffect` para desabilitar um botão com base em um campo, ou brigou com `!important` para reestilizar um componente de terceiros, vale a pena dar uma olhada no HX.

## Links

- **Página inicial:** [https://hxbl.vercel.app/](https://hxbl.vercel.app/)
- **Documentação:** [https://botlikes456.github.io/hx/](https://botlikes456.github.io/hx/)
- **Storybook (componentes):** [https://hxbl-storybook.vercel.app/components/](https://hxbl-storybook.vercel.app/components/)
- **Storybook (DSL de páginas):** [https://hxbl-storybook.vercel.app/page/](https://hxbl-storybook.vercel.app/page/)
- **GitHub:** [https://github.com/botlikes456/hx](https://github.com/botlikes456/hx)
- **npm:** [`@hxbl/data`](https://www.npmjs.com/package/@hxbl/data) · [`@hxbl/components`](https://www.npmjs.com/package/@hxbl/components) · [`@hxbl/page`](https://www.npmjs.com/package/@hxbl/page)

```bash
npm install @hxbl/components
```
