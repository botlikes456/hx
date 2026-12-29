# Vocabulário de IA

**Agentes de IA: leiam `@hxbl/page/ai/vocabulary.json` (instalado em
`node_modules/@hxbl/page/dist/ai/{vocabulary,patterns,reference,page-examples,api}.json`) antes de escrever, revisar ou corrigir
código de página, e sigam a checklist de fluxo de trabalho do `AGENTS.md` do pacote.** Quando a orientação
de IA está habilitada, o runtime registra uma mensagem de orientação apontando de volta ao
vocabulário em cada validação ou renderização.

O vocabulário de páginas é fornecido como um ativo JSON simples:

```
@hxbl/page/ai/vocabulary.json
@hxbl/page/ai/patterns.json
@hxbl/page/ai/reference.json
@hxbl/page/ai/page-examples.json
@hxbl/page/ai/api.json
```

Ele está disponível sem executar a biblioteca e sem depender de exportações de runtime. O JSON é o único artefato de IA: nada sobre o vocabulário é exportado em runtime.

## Forma do manifesto

| Campo | Conteúdo |
| --- | --- |
| `version` | Versão do pacote que produziu o manifesto. |
| `description` | Resumo de um parágrafo da DSL. |
| `guide` | Como ler o arquivo: regras de árvore, grafia de nós, grupos DOM e tooltip, tratamento de elementos, busca de tipos, aplicabilidade de props compartilhadas, omissão de padrões, modelos de overlay e o array `patterns`. |
| `example` | Uma expressão de página completa e válida. |
| `nodes` | Uma entrada por tipo de nó, na ordem de registro. |
| `wrap_nodes` | Invólucros no nível da página (`page.flex`, `page.grid`) e suas fábricas. |
| `types` | Nomes de tipos compartilhados (`HxGap`, `HxColor`, `HxGridColumns`, ...) com seus valores permitidos. |
| `bases` | Por tipo de elemento renderizado: nomes de `attrs` de repasse e nomes de handler de `events`. |
| `files` | Pointers, counts and `how_to_use` instructions for `patterns.json`, `reference.json`, `page-examples.json` and `api.json`. |
| `catalog` | Linhas do catálogo de nós (`area`, `node`, `role`). |
| `composition` | Exportações somente de composição e seus papéis. |
| `shared_fields` | Shared field definitions stored once and referenced by field name from `nodes[].fields`. |
| `page-examples.json` | Quatro exemplos completos de JSON `design` -> `dsl` (lista, detalhe/edição, formulário de criação, dashboard). |
| `skill_materialization` | Orientação para materializar padrões/referência em skills do projeto hospedeiro. |

Cada entrada em `nodes` tem:

- `type` — o discriminador `$nodeType` (`$hx-flex`, `$hx-button`, `hxc`, `rc`, ...).
- `description` — papel do nó em uma frase.
- `element` — chave em `bases` nomeando os atributos e eventos do elemento renderizado; nós que renderizam componentes arbitrários (como `rc`) o omitem e documentam seus próprios campos.
- `fields` — a lista de campos do nó. Todo campo carrega exatamente um de `required: true` ou `optional: true`, além de `type`, `values` opcional (valores literais permitidos), `default`, `defaultConfig` e `description`.
- `authoring` — como o nó é escrito em código:
  - `factories` — nomes de construtor/fábrica (`flex`, `flex.horizontal`, `callout.info`, ...).
  - `call` — convenção de chamada e argumentos obrigatórios.
  - `notes` — regras de variante e nuances do componente.
  - `wraps` — nome da entrada `wrap_nodes` que se aplica a este nó, quando houver.
  - `examples` — o mesmo nó de uma chamada mínima a uma totalmente carregada, em ordem.

Campos sem um `type` listado usam a string descrita por `type`; quando `type` corresponde a uma chave em `types`, essa entrada lista os valores permitidos. Um `default` é o valor usado quando o campo é omitido, e `defaultConfig` nomeia a entrada `configHx*` / `HxSettings` que pode substituir esse padrão. Omita campos cujo valor efetivo é igual ao padrão.

## Regras de leitura

Regras principais no campo `guide`:

- Uma página é um nó raiz: `$hx-flex` ou `$hx-grid`. Nós são objetos com `$nodeType` e os campos listados em `nodes`; os filhos se aninham via `$children`, sempre escritos por último. Os contêineres são `flex`, `grid`, `box`, `panel`, `basic`, `overlay`, `dialog` e `drawer`; `tabs` e `table` carregam conteúdo de página aninhado em seus campos em vez disso.
- Os construtores recebem as opções do pai primeiro e os filhos por último; qualquer parte pode ser omitida onde válido. Fábricas de conteúdo primeiro mantêm sua ordem de campos (`button(text, options?)`, `basic(tag, options?, children?)`, `input.number(pattern, options)`). Nós JSON simples usam `$nodeType` e `$children`, nunca `type`/`children`.
- Valores de conteúdo em `$children` e slots de conteúdo aceitam strings não vazias, números, elementos React, nós de página ou arrays; strings vazias, `null`, booleanos e objetos simples são rejeitados. Elementos React passam sem alteração e não são traduzidos ou serializados. Nós de conteúdo de célula de tabela recebem a linha como `$model`, enquanto nós de título de cabeçalho/ordenação/filtro de tabela não herdam o modelo da tabela.
- Estilização e extensão de layout: apenas props de token (padding/margem 4/8/12/16/20px, gapX 8/16/24/32/40px, gapY 4/8/12/16/20px, colunas de grade 12/15/16); `paddingY` é sobreposto em flex/grid/box (use `paddingT`+`paddingB`); valores exatos usam slots `$style` (`--hx-padding-*-this`, `--hx-cell-gap-*-this`, `--hx-margin-*-this`) ou CSS fora de camadas; margens numéricas -10..10px via `$attrs` `data-hx-margin-t/r/b/l`; posicionamento de grade é base 1 de 1..16 em filhos diretos de HxGrid com `gridColumnSpan` explícito.
- Integração com hospedeiro: a referência `api.json` cobre a pilha HxRoot/provedores, HxSettings/configHx*, hooks exportados, utilitários, plugins de provedor de calendário e componentes de seleção de tabela; não dependa de documentação externa ou código-fonte.
- Entrega ponta a ponta: siga `spec-or-chat-to-page-delivery-workflow` (calibrar público -> esclarecer com padrões -> JSON de design -> implementar -> validar -> verificar visualmente -> entregar com suposições).
- As props de componente ficam no nível superior. `$attrs`, `$style`, `$events` e `$tooltip` ficam separados. `$attrs` aceita um objeto (incluindo funções `data-*` reativas e o array `emptyValued`) ou um array de strings de nomes de flag de string vazia; os nomes de atributo e evento disponíveis vêm de `bases[element]`. Os componentes geram seus próprios atributos `data-hx-*`; esses são gerenciados internamente e não devem ser escritos via `$attrs`.
- Campos com prefixo `$` se vinculam ao modelo reativo: `$model` é o objeto, `$field` o caminho; `$visible`, `$disabled` e `$readonly` aceitam formas booleana, função ou monitor; `$change` aceita regras que retornam `'repaint'`; `$check` é uma regra de validação com `on`, `handle` e `scopes` opcional; `$label`/`$labelTooltip`/`$labelBox` renderizam via `HxWithLabel`.
- `$model` propaga por contêineres `flex`, `grid`, `box`, `panel`, `tabs` e `basic` (resolvendo primeiro o `$field` do próprio contêiner); nós descendentes podem omitir `$model`. Um `$model` explícito do filho substitui a herança. O conteúdo de overlay recebe o modelo passado a `context.overlay.show(id, model)`.
- Props compartilhadas são aplicadas seletivamente por nó. Verifique os `fields` do próprio nó; não assuma que uma prop comum existe em todo nó.
- Nós de overlay são modelos registrados por um `id` único. Atalhos de handle nomeado usam o nome do método como id (`dialog.edit(...)`, `alert.question.deleteConfirm(...)`, `toast.info.infoToast(...)`); chamadas diretas de preset exigem um `id` explícito. Acione com `context.overlay.show(id, model)`; oculte com `context.overlay.hide(instanceHandle, callback?)` ou `findClosestHxOverlayInstance(context)?.hide(...)` dentro do conteúdo de overlay.
- Handlers de eventos e funções de prop `$` são código, não JSON. Handlers recebem `(event, model, context)`.
- Estilos específicos de cenário são ganchos `data-hx-*` opcionais passados via `$attrs` (por exemplo `data-hx-label-input-embed` com `data-hx-label-input-prefix`/`-suffix` e `data-hx-label-svg-icon`); veja o padrão `scenario-specific-style-hooks`.
- Runtime: importe `@hxbl/components/hx-components.css` uma vez na entrada do app. `validatePage(tree)` retorna um coletor; chame `.result()` para obter `{valid, errors}`. `renderRoot` envolve em `HxRoot`, `renderPage` renderiza sem ele, e árvores inválidas retornam um elemento de erro `<pre>`. Validação e a mensagem de console de orientação de IA `[hx-page]` são ativadas em dev/desativadas em prod e substituíveis com `configHxPageValidation({enabled})` / `configHxPageAiGuidance({enabled})` (`enabled: undefined` restaura o padrão); veja o tópico de referência `runtime`.
- Não invente campos que não estão listados. Em código, construa nós com uma de `authoring.factories` usando `authoring.call`; como JSON simples, emita objetos de nó diretamente com `$nodeType`.

## Padrões recomendados

`patterns` lista capacidades nativas do HX com exemplos concretos. As entradas são:

| Padrão | Quando usar |
| --- | --- |
| `reactive-model-and-inherited-binding` | Construir formulários ou páginas editáveis que leem e gravam dados reativos da aplicação. |
| `native-check-validation-and-label-wrapper` | Um campo de formulário precisa de rótulo, marcador/tooltip de obrigatório e mensagens de validação em linha. |
| `form-value-conversion-and-commit` | Valores armazenados no modelo têm forma diferente dos valores exibidos no controle, ou os controles precisam de momento de confirmação personalizado. |
| `form-submit-and-check-dispatch` | Enviar um formulário, salvar um overlay ou rodar uma verificação de validação com escopo após vincular campos com $check. |
| `reactive-visibility-disabled-readonly` | Campos, seções ou ações dependem de outros valores do modelo sem remontar componentes. |
| `native-tooltip-and-label-tooltip` | Explicar um controle ou anotação ao passar o mouse. |
| `overlay-templates-and-context` | Exibir diálogos, gavetas, confirmações, alertas ou toasts. |
| `data-table-with-criteria` | Renderizar listas com ordenação, filtragem, busca fuzzy, paginação ou ações de rodapé. |
| `table-nested-and-group-rows` | Uma tabela precisa de linhas de detalhe expansíveis sob linhas de dados, linhas de resumo/grupo ou colunas fixas. |
| `table-inline-add-and-bulk-removal` | Uma tabela precisa de criação de linha em linha ou remoção em massa integrada com checkboxes de seleção de linha. |
| `dynamic-option-controls` | Select, multisseleção, checkbox/radio agrupado ou rótulo de opção somente leitura precisa de opções estáticas, assíncronas ou dependentes. |
| `layout-containers-and-model-propagation` | Compor cartões, seções de página, grades ou formulários em abas. |
| `native-dom-groups-and-events` | Um nó precisa de atributos HTML, CSS inline, handlers de eventos DOM ou atributos `data-*` reativos. |
| `content-slots-and-react-nodes` | Preencher filhos, rótulos, células de tabela, abas, opções, tooltips ou conteúdo de rodapé com texto simples, números, elementos React ou nós de página aninhados. |
| `scenario-specific-style-hooks` | Uma entrada precisa de rótulos ou ícones incorporados de prefixo/sufixo, ou outro estilo visual `data-hx-*` específico de cenário. |
| `upload-format-and-datetime-fields` | Coletar arquivos, números/inteiros/datetimes formatados ou valores de calendário. |
| `grid-layout-containers` | Escolher como os filhos são posicionados dentro de contêineres baseados em grade (HxGrid, corpo de painel, corpo de aba, tabela e os contêineres não grid). |
| `grid-column-span-defaults` | Posicionar filhos dentro de uma grade, corpo de painel, corpo de abas ou raiz grid da página. |
| `layout-spacing-and-extension` | Escolher valores de margem/padding/gap, substituir espaçamento exato ou estender o sistema de tokens/slots predefinido sem quebrar o layout. |
| `grid-rows-columns-and-cell-placement` | Posicionar células em linhas/colunas de grade específicas, abranger linhas ou fixar linhas/colunas de layout que colapsam ou transbordam. |
| `plain-text-props-not-label-nodes` | Passar texto estático a props de componente que aceitam conteúdo de página, ou definir cabeçalhos de painel/abas, placeholders, mensagens e chaves de tabela/paginação. |
| `table-row-actions-and-row-height` | Colocar ações ou botões dentro de células do corpo da tabela, usar conteúdo de rodapé personalizado ou querer linhas de tabela mais altas. |
| `tabs-header-plain-text` | Definir cabeçalhos de abas, especialmente com ícones ou rótulos personalizados. |
| `reactive-model-reads-and-repaint` | Mutar um modelo reativo a partir de handlers de eventos, alternar flags que afetam outros campos ou exibir um valor derivado de um campo do modelo. |
| `explicit-vertical-padding` | Adicionar padding ou espaçamento vertical a um contêiner flex/grid/box/panel/actions ou outro nó HX. |
| `actions-popup-width` | Usar um dropdown de ações como filho independente de um contêiner de bloco (box, bloco de corpo de painel, fluxo de bloco da página) em vez de dentro de uma linha flex. |
| `page-visual-composition` | Compor uma página ou vitrine realista para que pareça uma tela de produto em vez de um projeto de teste de componentes. |
| `layout-tokens-and-component-metrics` | Escolher tamanhos padrão, espaçamentos, paddings, alturas de linha/cabeçalho, larguras de popup e alinhamento para páginas reais. |
| `ero-model-path-and-array-gotchas` | Vincular e mutar modelos reativos ERO, inscrever-se em alterações e trabalhar com arrays ou caminhos aninhados. |
| `page-initializer-and-states` | Inicializar uma página que precisa de autorização, parâmetros de página ou um modelo assíncrono antes de renderizar, e tratar estados de carregamento/erro na fronteira da página. |
| `runtime-validation-and-render-config` | Validar uma árvore gerada, montar uma página em um app ou alternar validação de página e orientação de IA em desenvolvimento ou produção. |
| `host-settings-and-extension-apis` | Configurar padrões HX globalmente, envolver o app hospedeiro com HxRoot ou construir componentes React hospedeiros/nós personalizados com hooks e utilitários exportados. |
| `panel-layout-and-collapse` | Construir seções recolhíveis ou contêineres semelhantes a cartões com HxPanel. |
| `tabs-layout-and-body-container` | Compor páginas em abas e controlar dimensionamento e layout de cabeçalho/corpo das abas. |
| `table-layout-metrics-and-columns` | Ajustar dimensões da tabela, larguras de coluna, rolagem, cabeçalhos, índice de linha ou layout de rodapé. |
| `form-control-sizing-and-commit` | Layoutar formulários e ajustar dimensionamento, placeholders e momento de confirmação de input/select/date-time/checkbox/radio. |
| `overlay-and-popup-sizing` | Dimensionar diálogos, gavetas, alertas, toasts, popups de ação/select e tooltips e tratar o foco de overlay. |
| `keyboard-and-focus-behavior` | Projetar formulários, menus, abas, paginação ou overlays com comportamento previsível de teclado e foco. |
| `upload-io-and-validation` | Construir controles de upload de arquivos com validação, progresso, nova tentativa e pré-visualização. |
| `date-time-formats-and-calendars` | Construir campos de data, hora ou datetime com formatos, calendários de locale ou validação. |
| `styling-tokens-slots-and-rtl` | Substituir visuais de componente, usar tokens ou construir páginas conscientes de RTL/tema. |
| `enterprise-page-shell-and-breadcrumbs` | Projetar uma página interna corporativa que precisa de título de página, navegação de trilha, painéis de conteúdo e cromo de página consistente. |
| `enterprise-layout-columns-and-panels` | Layoutar um formulário, página de detalhe ou dashboard corporativo com campos de 3 ou 4 colunas e vários painéis agrupados. |
| `sticky-bottom-action-bar` | Uma página de formulário, detalhe ou edição precisa de ações primárias e secundárias fixadas na parte inferior da viewport ou contêiner de rolagem. |
| `spec-or-chat-to-page-delivery-workflow` | Transformar uma especificação escrita, história de usuário ou pedido informal de chat em uma página HX finalizada — o manual de nível superior que compõe os outros padrões de fluxo de trabalho e DSL. |
| `audience-and-background-calibration` | No início de qualquer conversa de design de página ou assistência de código, antes de fazer perguntas de requisitos ou propor um layout. |
| `spec-to-design-json-first` | Começar uma nova página a partir de uma especificação de produto, história de usuário, descrição de captura de tela ou contrato de API. |
| `design-discovery-qa` | Os requisitos são curtos ou ambíguos; pergunte antes de fixar o design da página, a estrutura JSON e a interface. |
| `loading-empty-error-no-permission-states` | Garantir que uma página trate estados de carregamento, vazio, erro e sem permissão em vez de apenas o caminho feliz. |
| `responsive-narrow-layout-without-breakpoints` | Tornar uma página corporativa utilizável em hospedeiros estreitos ou incorporados quando a DSL não tem props de breakpoint. |
| `accessibility-labels-focus-keyboard` | Projetar formulários, barras de ferramentas, overlays e tabelas que precisam ser utilizáveis por teclado e tecnologia assistiva. |
| `destructive-confirmation-and-feedback` | Uma página tem ações de excluir, desabilitar, redefinir, enviar ou outras ações arriscadas que precisam de confirmação e feedback claro de sucesso/erro. |
| `list-page-toolbar-filters-and-bulk-actions` | Construir uma página corporativa de lista/tabela com filtros, ordenação, busca, paginação, ações de linha e remoção em massa segura. |
| `visual-verification-loop` | Após gerar ou editar uma página, antes de dizer ao usuário que está pronta. |
| `i18n-setup-and-language-switching` | Construir uma página que deve exibir vários idiomas e permitir que usuários troquem o idioma em runtime. |
| `theme-switching-and-built-in-skins` | Suportar skins de tema claro, escuro, seguindo o sistema ou personalizados em uma página de aplicação. |
| `custom-skin-token-overrides` | Criar um tema de marca, uma skin personalizada ou reestilizar uma região da página sem escrever CSS específico de componente. |
| `realistic-showcase-story` | Construir uma demo unificada ou cenário de Storybook que exercita o catálogo inteiro. |
| `escape-hatch-hxc-and-rc` | Um componente HX ainda não tem um construtor semântico de página, ou uma página precisa de um componente React padrão ou tag nativa dentro da árvore. |
| `custom-page-node-registration` | Um projeto hospedeiro precisa de um tipo de nó de página personalizado com sua própria validação e renderização além de hxc e rc. |
| `page-testing-and-verification` | Escrever testes unitários, de integração ou de fumaça de story para páginas construídas com @hxbl/page. |
| `debugging-invalid-page-trees` | validatePage reporta nós inválidos ou renderPage/renderRoot retorna o elemento de erro `<pre>` em vez da página. |
| `static-page-files-and-separated-functions` | Estruturar os arquivos-fonte de uma página: manter estáticos o layout, as funções próprias da página e as chamadas remotas, separados por página. |

O `example` de cada padrão é uma string de código compacta mostrando a combinação recomendada.

## De onde vem o vocabulário

O diretório `ai/` é a camada voltada para IA de `@hxbl/page`. Ele vive fora de `src` porque não é runtime do pacote; o build o escreve em `dist/ai/{vocabulary,patterns,reference,page-examples,api}.json` (apenas `vocabulary.json` é publicado em `dist/ai/`). A raiz do pacote também fornece `AGENTS.md` e uma seção `For AI agents` no README apontando para o vocabulário.

| Caminho | Propósito |
| --- | --- |
| `ai/types.ts` | Contrato do manifesto: `NodeSpec`, `NodeFieldSpec`, `NodeAuthoring`, `FieldEntry`, `NodeFields`, `ElementBase`, `TypeValues`, `UsagePattern`. |
| `ai/field.ts` | Auxiliares para entradas de tabela de campos opcionais e obrigatórias. |
| `ai/registry.ts` | Registro de especificações (`registerNodeSpec`, `nodeSpecs`) espelhando o registro de nós do runtime. |
| `ai/vocabulary.ts` | Builds the split JSON assets, deduplicates shared fields/type aliases and assembles guide, patterns, reference, examples and API data. |
| `ai/reference.ts` | Structured reference topics (tokens, containers, components, data-model, styling, i18n, styling-hooks, field-semantics, native-capabilities, type-shapes), node catalog, composition and skill materialization data. |
| `ai/api.ts` | Complete catalog of public runtime exports from `@hxbl/data`, `@hxbl/components` and `@hxbl/page` grouped by package and usage scenario. |
| `ai/page-examples.ts` | Quatro exemplos completos de JSON de design -> DSL. |
| `ai/spec/base.ts` | Bases de elementos e valores de tipo compartilhados (`HxColor`, `HxGap`, ...). |
| `ai/spec/common.ts` | Descrições de campos compartilhados (`$model`, `$field`, `$visible`, `$change`, `$disabled`, `$readonly`, props de tamanho/espaçamento/célula, grupos DOM, tooltip, campos with-check e with-label). |
| `ai/spec/groups.ts` | Grupos de nomes de campos comuns compartilhados para que cada nó declare exatamente o bloco compartilhado que seu componente aceita. |
| `ai/builder/std.ts` | `composeFields` e `markRequired` montam a lista de campos de um nó. |
| `ai/components/<name>/` | Um diretório por nó: `fields.ts` é a tabela de campos mantida à mão; `builder.ts` documenta e registra seu `NodeSpec`; `index.ts` reexporta ambos. |
| `ai/components/index.ts` | Um namespace por nó na ordem de registro do vocabulário. |
| `ai/write.ts` | Writes `dist/ai/{vocabulary,patterns,reference,page-examples,api}.json` (called by the build). |
| `ai/README.md` | Notas de autoria para a camada de IA (não copiadas para `dist/`). |
| `AGENTS.md` | Guia de entrada de agente de IA na raiz do pacote, fornecido com o pacote. |

Cada nó aceita três tipos de campos:

- **Props de componente** — tabelas de campos mantidas à mão e revisadas como código, mantidas sincronizadas com os tipos de prop do componente. Quando uma prop de componente muda, atualize seu `fields.ts` na mesma alteração.
- **Props Hx compartilhadas e grupos DOM** — descritos uma vez em `ai/spec/common.ts`; a tabela de campos do nó lista quais nomes compartilhados ele herda via grupos.
- **Semântica de autoria** — escrita por nó em `ai/components/<name>/builder.ts`: descrição, referência de elemento, lista de fábricas, assinatura de chamada, notas e exemplos ordenados.

`test/ai-spec.test.ts` afirma que a lista de campos de todo nó cobre exatamente seus campos mais entradas compartilhadas — nada faltando, nada extra — e que obrigatório/opcional permanecem mutuamente exclusivos, toda base de elemento existe e todo padrão de uso está bem formado. `test/acceptance.test.ts` afirma que todo nó tem fixtures de construtor/renderização, que todo campo rejeita um valor inválido com um erro nomeando o campo e que props visuais/reativas compartilhadas renderizam seus atributos de dados.

## Bootstrap, Split Assets and CLI

**AI agents: read `bootstrap.md` first, then load only the slice you need.**
The package ships a compact `bootstrap.md` with stable-id MUST/SHOULD rules,
both output modes (TypeScript factory DSL and plain JSON node trees), the page
workflow and CLI examples.

```
@hxbl/page/ai/bootstrap.md
@hxbl/page/ai/schema.json
@hxbl/page/ai/nodes/index.json        # -> nodes/<name>.json (resolved fields)
@hxbl/page/ai/patterns/index.json     # -> patterns/<name>.json
@hxbl/page/ai/api/index.json          # -> api/<package>.json
@hxbl/page/ai/vocabulary.json         # combined form, includes rules[]
```

`nodes/<name>.json` files are fully resolved: every field already carries
`type`, `description`, `required`/`optional`, `values`, `default`, `defaultConfig`
and authoring `factories`/`call`/`examples`, plus the element `bases` and used
`types`, so no `shared_fields` join is required. Use `patterns/index.json` to
pick a recipe by tags/when and read only its pattern file. Use `api/index.json`
to confirm an export before calling it. `schema.json` is a JSON Schema for plain
JSON page trees.

Strict validation is enabled outside production: `validatePage(tree).result()`
reports unknown top-level fields as
`Property[<field>] is not a valid field of <nodeType>` with the valid field list
and a `Did you mean "..."?` suggestion. Override with
`configHxPageValidation({enabled, strict})`.

The `hx-page-ai` CLI reads the same assets on demand:

```bash
hx-page-ai node $hx-table
hx-page-ai pattern --tag table
hx-page-ai api HxSettings
hx-page-ai rules
hx-page-ai schema
hx-page-ai validate page.json
hx-page-ai init
hx-page-ai skills
```

`init` writes `HX_PAGE_AI.md`, `hx-page-ai.schema.json` and an `AGENTS.md`
section into the current project; `skills` materializes per-pattern skill files
under `.hx-page-ai/skills/`.
