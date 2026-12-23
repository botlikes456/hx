# Table

## Uso básico

Tabela de dados com suporte a cabeçalho de várias linhas, mesclagem de células, linhas aninhadas, linhas de grupo e uma coluna opcional de índice de linha. Renderiza `<div>` com layout CSS grid.

```tsx
// Basic table: each cell binds to a field of the row model
const model = ERO.reactive({
    employees: [
        {id: 'A001', name: 'Alice', department: 'Engineering'},
        {id: 'A002', name: 'Bob', department: 'Marketing'}
    ]
});

<HxTable
    $model={model}
    $field="employees"
    headers={[
        {title: 'ID', width: 64},
        {title: 'Name'},
        {title: 'Department'}
    ]}
    columns={[
        {content: <HxLabel $field="id"/>},
        {content: <HxLabel $field="name"/>},
        {content: <HxLabel $field="department"/>}
    ]}/>
```

```tsx
// Multi-row header with merged cells
<HxTable
    $model={model}
    $field="employees"
    headers={[
        {title: 'ID', rows: 2, width: 64},
        {title: 'Person', cols: 3},
        {title: 'Score', rows: 2, width: 100},
        {title: 'Name', row: 2},
        {title: 'Age', row: 2},
        {title: 'Department', row: 2}
    ]}
    columns={[
        {content: <HxLabel $field="id"/>},
        {content: <HxLabel $field="name"/>},
        {content: <HxLabel $field="age"/>},
        {content: <HxLabel $field="department"/>},
        {content: <HxLabel $field="score"/>}
    ]}/>
```

```tsx
// With row index column
<HxTable $model={model} $field="employees" rowIndex rowIndexMinWidth={48}
         headers={headers} columns={columns}/>
```

## Props

| Prop | Tipo | Padrão | Descrição |
|------|------|---------|-------------|
| `headers` | `HxTableHeaderCells` | — | Células do cabeçalho; devem formar uma matriz completa (veja abaixo) |
| `columns` | `HxTableColumnCells \| HxTableColumnCellsFunc` | — | Células das colunas, ou uma função que as retorna por linha de dados |
| `fixedStartColumns` | `number` | — | Número de colunas iniciais fixas (sticky) na borda inicial em linha ao rolar horizontalmente; `0` é tratado como desativado |
| `fixedEndColumns` | `number` | — | Número de colunas finais fixas (sticky) na borda final em linha ao rolar horizontalmente; `0` é tratado como desativado |
| `rowIndex` | `boolean` | `false` | Exibe uma coluna de índice de linha |
| `rowIndexMinWidth` | `number` | `40` | Largura mínima em px da coluna de índice de linha |
| `rowIndexMaxWidth` | `number` | `48` | Largura máxima em px da coluna de índice de linha; ignorada quando menor que `rowIndexMinWidth` |
| `border` | `boolean` | `true` | Exibir borda |
| `borderRadius` | `HxBorderRadius` | `'md'` | Raio de borda |
| `columnGridLines` | `boolean` | `false` | Exibir linhas de grade entre colunas |
| `rowGridLines` | `boolean` | `false` | Exibir linhas de grade entre linhas de dados (veja [Linhas de grade](#grid-lines)) |
| `stripeRow` | `boolean` | `true` | Exibir fundo alternado nas linhas |
| `scrollHeight` | `number` | — | Altura máxima do cabeçalho e do corpo em px; uma barra de rolagem vertical aparece quando o conteúdo a excede, e o cabeçalho permanece sticky no topo durante a rolagem |
| `renderAsForm` | `boolean` | `false` | Aceita um objeto como uma única linha para simular a renderização de formulário; frequentemente usado com `ignoreHeaders`. Um objeto é renderizado como uma linha, um array é renderizado como linhas padrão com hover de linha desativado, e null/undefined é tratado como um array (a linha de sem dados é exibida quando vazio) |
| `nestedRow` | `boolean` | `false` | Se a tabela pode conter células aninhadas; deve ser definido como `true` quando uma função `columns` retorna células contendo uma célula aninhada (arrays `columns` estáticos são detectados automaticamente) |
| `nestedRowOperatorWidth` | `number` | `32` | Largura em px da coluna do operador expandir/recolher quando ela não compartilha a coluna de índice de linha |
| `nestedRowHover` | `boolean` | `false` | Se a linha aninhada recebe seu próprio destaque de hover. Quando `true` (com `nestedRowIndependentHover`): passar o mouse sobre a célula aninhada a destaca junto com a célula do operador; quando `true` (sem independência): a célula aninhada se junta ao destaque padrão da linha; quando `false`: passar o mouse sobre a célula aninhada destaca as células padrão em vez disso |
| `nestedRowIndependentHover` | `boolean` | `true` | Se o hover da linha aninhada funciona independentemente das células padrão (ambas as direções); células de grupo sempre reagem ao hover de forma independente |
| `ignoreHeaders` | `boolean` | `false` | Pula a renderização do cabeçalho (a primeira linha da grade é uma linha de corpo) |
| `noDataKey` | `ReactNode` | `'~HxCommon.TableNoData'` | Texto ou chave de i18n para a linha de sem dados |
| `pagination` | `HxTablePaginationProps<PT>` | — | Renderiza uma barra de paginação no rodapé ([veja abaixo](#pagination-sort-and-filter)) |
| `buttons` | `HxTableButtonsProps` | — | Botões de ação do rodapé e conteúdo personalizado ([veja abaixo](#footer-bar)) |
| `footerLayout` | `HxTableFooterLayout` | `'page-end'` | Layout do rodapé: `'page-end'` coloca a paginação no final e os botões no início, `'page-start'` os inverte |
| `acrossPagesRemoveQueue` | `boolean` | `true` | Se a fila de remoção mantém linhas selecionadas em outras páginas; `false` mantém apenas as linhas da página atual na fila |
| `sortColumns` | `HxTableSortColumns` | — | Colunas ordenáveis e suas direções iniciais ([veja abaixo](#pagination-sort-and-filter)) |
| `filterColumns` | `HxTableFilterColumns` | — | Colunas de filtro e seus valores iniciais ([veja abaixo](#pagination-sort-and-filter)) |
| `fuzzyFilter` | `HxTableFuzzyFilterMode` | `'none'` | Modo de disparo do filtro fuzzy: `'none'` / `'enter'` / `'enter+blur'` / `'change'` ([veja abaixo](#pagination-sort-and-filter)) |
| `fuzzyPlaceholderKey` | `ReactNode` | `'~HxCommon.TableFuzzyPlaceholder'` | Texto ou chave de i18n para o placeholder da entrada fuzzy ([veja abaixo](#pagination-sort-and-filter)) |
| `sortPopupZIndex` | `number` | — | z-index do popup de ordenação |
| `sortPopupGapToEdge` | `number` | — | Distância mínima entre o popup de ordenação e a borda da viewport |
| `filterPopupZIndex` | `number` | — | z-index do popup de filtro |
| `filterPopupGapToEdge` | `number` | — | Distância mínima entre o popup de filtro e a borda da viewport |
| `onCriteriaChanged` | `HxTableOnCriteriaChanged<T>` | — | Handler de alteração para critérios de paginação/ordenação/filtro — o gancho de busca, opcional — resolver aceita a alteração, rejeitar a reverte ([veja abaixo](#pagination-sort-and-filter)) |
| `renderPrepare` | `HxTableDataRenderPreparer<T>` | — | Deriva as linhas a renderizar a partir do modelo e dos critérios atuais ([veja abaixo](#pagination-sort-and-filter)) |
| `$model` | `HxObject<T>` | — | **Obrigatório.** Modelo reativo (propagado automaticamente aos filhos) |
| `$field` | `ModelPath<T> \| HxDataPath` | — | **Obrigatório.** Caminho do campo do modelo |

## HxTableHeaderCell

| Campo | Tipo | Descrição |
|-------|------|-------------|
| `title` | `ReactNode` | Título do cabeçalho |
| `width` | `string \| number` | Largura da trilha da coluna. Um número produz `minmax(<n>px, auto)` (um mínimo, então a coluna pode crescer); uma string contendo uma chamada de função CSS (`minmax()`, `fit-content()`, `calc()`, …), terminando com `fr`, ou contendo `auto` é usada como trilha como está; outras strings se tornam o mínimo de uma trilha `minmax(<width>, auto)` |
| `indent` | `HxPadding` | Padding em linha da célula |
| `row` | `number` | Número da linha (base 1); obrigatório para células que não estão na primeira linha |
| `col` | `number` | Número da coluna (base 1); padrão igual à ordem de declaração |
| `rows` | `number` | Número de linhas que a célula abrange; obrigatório apenas quando >= 2 |
| `cols` | `number` | Número de colunas que a célula abrange; obrigatório apenas quando >= 2 |

Não há campos `tipTitle` / `tipContent`; incorpore um tooltip no nó `title` se necessário. `minWidth` e `maxWidth` são declarados no tipo, mas **não são aplicados** pelo layout — apenas `width` controla o dimensionamento.

O cabeçalho deve formar uma matriz. Lacunas são preenchidas automaticamente com células auxiliares vazias; células sobrepostas são ignoradas com um erro registrado no console.

## HxTableColumnCell

Cada item de `columns` (ou retornado pela função `columns`) descreve uma célula de corpo por linha de dados: `content` (renderizado com o modelo da linha interposto), `indent` para padding em linha e os mesmos campos de mesclagem da célula de cabeçalho: `row`, `col`, `rows`, `cols`. A contagem de colunas deve corresponder a `headerColumnCount`; células mescladas devem permanecer dentro da matriz do cabeçalho.

## Linhas aninhadas e linhas de grupo

Quando `columns` é uma função, as células retornadas podem acrescentar linhas extras abaixo de uma linha de dados específica. Isso é invisível para um array `columns` estático — células de grupo normalmente se aplicam apenas a algumas linhas, não a todas.

### Célula aninhada

Acrescentar um elemento com `nested: true` (tipo `HxTableNestedCell`) no final do array retornado adiciona uma linha aninhada expansível sob cada linha de dados. A célula aninhada abrange todas as colunas, exceto a primeira (a célula do operador expandir/recolher):

```tsx
const columns: HxTableColumnCells = [
    {content: <HxLabel $field="id"/>},
    {content: <HxLabel $field="name"/>},
    {content: <HxLabel $field="department"/>},
    {
        nested: true,
        content: <HxLabel $field="detail"/>
    }
];
```

- O operador expandir/recolher (+/−) compartilha a coluna de índice de linha quando `rowIndex` está ativado; caso contrário, uma coluna de operador com `nestedRowOperatorWidth` px é inserida como a primeira coluna.
- Quando o operador compartilha a coluna de índice de linha, passar o mouse sobre ele troca o número da linha pelo ícone do operador; o número da linha é exibido caso contrário.
- A linha aninhada se recolhe até altura zero; expandi-la cresce a linha. Quando uma tabela com células aninhadas não tem coluna `rowIndex`, `nestedRow` deve ser definido como `true` (com `rowIndex` ativado ou com um array `columns` estático, é detectado automaticamente).

### Células de grupo

Acrescentar mais um array no final das células retornadas adiciona uma linha de grupo abaixo da linha padrão. O array contém células de grupo padrão (`HxTableColumnCell` simples, seguindo a grade de colunas da tabela, incluindo a coluna de índice de linha / operador) e, opcionalmente, células de grupo de linha inteira:

- **Célula de grupo padrão** — um `HxTableColumnCell` simples; colocada na grade de colunas como uma linha comum, suporta mesclagem `cols` / `rows` e `content`.
- **Célula de grupo de linha inteira** — declarada com `fullLine: true` (tipo `HxTableGroupFullLineCell`); ocupa todas as colunas automaticamente, ignora `col` / `cols` e é sempre sticky na borda inicial em linha (sua largura é definida como a largura total da tabela para permanecer intacta ao rolar horizontalmente).
- Quando uma célula de grupo abrange várias linhas (`rows >= 2` ou várias células de linha inteira empilhadas), células que começam em uma linha diferente da primeira devem definir `row` (base 1, **reiniciando em 1 dentro das células de grupo**, independentemente de quantas linhas as células padrão ocupam).
- Células padrão e células de linha inteira podem ser misturadas: células padrão moldam a primeira linha do grupo, cada célula de linha inteira então ocupa toda uma linha seguinte.
- Células de grupo são acrescentadas após a célula aninhada (quando ambas existem), e uma linha de grupo se aplica apenas à linha de dados que a produziu.

```tsx
// "columns" function appending group rows under low/high-score rows
const columns: HxTableColumnCellsFunc = ($model, array, row, rowIndex) => {
    const score = row.score as number;
    const stdCells: HxTableColumnCells = [
        {content: <HxLabel $field="id"/>},
        {content: <HxLabel $field="name"/>},
        {content: <HxLabel $field="score"/>}
    ];
    if (score < 80) {
        // standard group cells following the column grid
        return [...stdCells, [
            {content: 'Remark', cols: 2},
            {content: `Low score (${score}), attention required`, cols: 4}
        ]];
    }
    if (score >= 90) {
        // full-line group cell grabbing all columns
        return [...stdCells, [
            {fullLine: true, content: `Excellent score (${score})`}
        ]];
    }
    return stdCells;
};
```

## Rolagem vertical

Definir `scrollHeight` limita a altura do conteúdo da tabela (cabeçalho e corpo) em px; quando o conteúdo a excede, uma barra de rolagem vertical aparece. O cabeçalho permanece visível durante a rolagem: as células do cabeçalho ficam sticky no topo do contêiner de rolagem (as células de cada linha de cabeçalho mantêm seu próprio deslocamento sticky, suportando cabeçalhos de várias linhas). As colunas também podem transbordar horizontalmente quando sua largura total excede a largura da tabela; o cabeçalho rola junto horizontalmente. Quando `rowIndex` está ativado, a coluna de índice de linha fica sticky na borda inicial em linha ao rolar horizontalmente (sua célula de cabeçalho se sobrepõe às outras células de cabeçalho sticky no topo, que empilham acima das células de corpo normais). `fixedStartColumns` / `fixedEndColumns` mantêm as primeiras/últimas N colunas fixas nas bordas inicial/final em linha da mesma forma (medidas por coluna da grade, então funcionam com cabeçalhos de várias linhas e células mescladas); a fronteira da última coluna fixa é desenhada com a cor de borda mais forte `--hx-border-color-fix` para se destacar das linhas de grade normais. A linha de sem dados abrange todas as colunas e também fica sticky na borda inicial em linha, mantendo sua área de hover intacta durante a rolagem.

### Colunas fixas

`fixedStartColumns` e `fixedEndColumns` contam colunas da grade, incluindo a coluna de índice de linha. O exemplo fixa a coluna de índice de linha e a coluna ID no início e Score no final; role a tabela lateralmente para vê-las permanecerem no lugar.

## Linhas de grade

`columnGridLines` e `rowGridLines` desenham bordas finas nas arestas internas da grade:

- **Linhas de grade de coluna** correm entre colunas; a borda externa da última coluna não mantém linha.
- **Linhas de grade de linha** (`rowGridLines`) correm entre linhas de dados. Nenhuma linha é desenhada na borda inferior da última linha de dados — essa fronteira já é a própria borda inferior da tabela, e uma linha de grade ali a duplicaria.
- Uma célula que não alcança o fim de bloco de seu template de linha (uma célula mesclada verticalmente abrange mais linhas da grade que suas vizinhas) sempre renderiza sua própria borda inferior. Esta é a fronteira da própria célula, não uma linha de grade, então nenhuma configuração a alterna; ela permanece visível mesmo dentro da última linha de dados porque sua parte inferior é o interior de um span vertical, não a borda inferior da tabela.

## Paginação, ordenação e filtro

Paginação, ordenação e filtro formam um único **pipeline de critérios**: as props os declaram e duas funções os conduzem.

- `pagination` / `sortColumns` / `filterColumns` — declaram a barra de rodapé, as colunas ordenáveis e as colunas de filtro, junto com seus critérios iniciais (valores de paginação lidos do modelo de paginação, direções de ordenação do `defaultMethod` de cada coluna, valores de filtro do `defaultValue` de cada coluna).
- `fuzzyFilter` — modo de disparo do filtro fuzzy: `'none'` não renderiza entrada fuzzy; `'enter'` confirma apenas com Enter; `'enter+blur'` também confirma ao perder o foco quando o texto mudou (então o texto visível sempre corresponde aos critérios aplicados após sair do campo); `'change'` confirma com debounce enquanto digita (amigável no lado do cliente, custoso no lado do servidor). Pressionamentos de Enter são seguros para IME (o Enter que confirma uma composição não confirma a busca) e têm debounce, então pressionamentos rápidos se recolhem em uma única alteração. Os debounces de `'change'` e de Enter rodam em 200 ms; a confirmação por blur de `'enter+blur'` dispara imediatamente, e apenas quando o texto difere do último valor confirmado.
- `fuzzyPlaceholderKey` — texto ou chave de i18n exibido na entrada fuzzy; também definível via `configHxTable`. O padrão (`~HxCommon.TableFuzzyPlaceholder`) termina com "enter to search" — quando o modo `fuzzyFilter` não confirma com Enter (`'change'`), ajuste o texto via `configHxTable` ou esta prop; manter um texto global é preferível a substituições por tabela.
- `onCriteriaChanged` — o handler de alteração, disparado para cada mudança de critérios. Opcional: a barra de paginação renderiza a partir da declaração `pagination` e a barra de ferramentas das declarações `sortColumns` / `filterColumns` / `fuzzyFilter`, independentemente deste handler. Sem ele nada é buscado — as mudanças de critérios permanecem locais (divisão do lado do cliente e `renderPrepare`); forneça-o para tabelas do lado do servidor.
- `renderPrepare` — deriva as linhas a renderizar a partir do modelo e dos critérios atuais.

`pagination` / `sortColumns` / `filterColumns` / `fuzzyFilter` semeiam o pipeline na primeira renderização; alterá-los em uma renderização posterior é suportado. A tabela reconcilia os critérios aplicados: entradas cujas definições permanecem são mantidas, entradas cujas definições desapareceram (ou cujo tipo de filtro mudou) são removidas, fuzzy/paginação são descartados quando suas declarações desaparecem, e a paginação é semeada quando aparece. Quando os critérios aplicados realmente mudaram, uma mudança de critérios `'props-change'` é disparada por `onCriteriaChanged` e a barra de ferramentas e o corpo se repintam. Ainda assim, mantenha as declarações estáticas quando possível — cada mudança custa uma busca de dados quando um handler é fornecido, e objetos recriados inline disparam a reconciliação (barata) em cada re-renderização do hospedeiro.

### O pipeline de critérios

Cada mudança (tamanho de página, número de página, ordenação, filtro, fuzzy ou uma mudança de props de declaração) produz um snapshot de critérios `HxTableDataCriteria` — a parte alterada mais tudo o que foi acumulado até então:

```tsx
interface HxTableDataCriteria {
    type: 'props-change' | 'page-size-change' | 'page-number-change' | 'sort-change' | 'filter-change' | 'clear-sort-and-filter' | 'fuzzy-change';
    pagination?: HxPaginationData;   // { pageNumber, pageSize, totalPages, totalItems }
    sort?: HxTableSortCriteria;      // [{ key, method: 'asc' | 'desc' }]
    filter?: HxTableFilterCriteria;  // [{ key, method?, value? }]
    fuzzy?: HxTableFuzzyCriteria;    // parsed words: and/or arrays, see below
}
```

O snapshot é passado para `onCriteriaChanged($model, data, context)`:

- **O snapshot é mutável** — ajustes feitos no handler (por exemplo, recalcular `totalPages` após uma busca) são mantidos nos critérios aplicados.
- **Resolver** para aceitar: os critérios são atualizados e o corpo da tabela re-renderiza com eles.
- **Rejeitar** para abortar: a interação é revertida e os critérios anteriores permanecem.

Ao renderizar, o corpo executa `renderPrepare($model, data, context)` com os critérios atuais e então divide as linhas retornadas pelos valores do modelo de paginação — um número de página fora do intervalo recorre à última página (25 itens, página 5, tamanho 10 → os últimos 5 itens).

Alterar a página — por número de página ou tamanho de página — também restaura a posição de rolagem do conteúdo para o topo e o início em linha. Mudanças de filtro, ordenação e fuzzy mantêm a posição atual: seus conjuntos de resultados geralmente mudam no lugar, e o navegador só limita a posição quando o novo conteúdo não se estende mais.

### onCriteriaChanged

O handler de alteração, disparado para **cada** mudança de critérios — tamanho de página, número de página, ordenação, filtro, fuzzy e mudanças de props de declaração (`type: 'props-change'`). Resolver aceita a mudança; rejeitar aborta e a reverte (uma busca falha mantém a página anterior). O snapshot é mutável, e após a próxima renderização do corpo a tabela compara a paginação dos critérios com o modelo de paginação e grava silenciosamente as diferenças de volta — então correções que você fizer em `data.pagination` (totais, número de página corrigido) acabam na barra de rodapé sem trabalho extra.

Como você o escreve depende de onde os dados vivem:

- **Lado do servidor** (o modelo contém uma página): busque as novas linhas no modelo e então corrija os totais no snapshot — e o número da página quando a página solicitada os excede.

```tsx
const onCriteriaChanged: HxTableOnCriteriaChanged<Model> = async (_, data) => {
    const {pageNumber = 1, pageSize = 10} = data.pagination!;
    const {rows, total} = await fetchApi('/api/employees', {pageNumber, pageSize});
    model.employees = rows;
    data.pagination!.totalItems = total;
    data.pagination!.totalPages = Math.ceil(total / pageSize);
    if (pageNumber > data.pagination!.totalPages) {
        data.pagination!.pageNumber = 1;
    }
};
// renderPrepare omitted — resolving the promise is the whole contract
```

- **Lado do cliente** (o modelo contém tudo): geralmente apenas resolva — mudanças de ordenação, filtro, fuzzy e número de página nunca alteram o conjunto de dados, e mudanças de tamanho de página são corrigidas automaticamente enquanto `totalItems` ainda for igual ao comprimento de todo o conjunto de dados (veja a ressalva em `renderPrepare`). O trabalho real vive em `renderPrepare` (abaixo).
- **Híbrido** (linhas buscadas do servidor, fuzzy/filtro/ordenação aplicados localmente à página atual): resolva e deixe `renderPrepare` fazer o trabalho local.

Notas: como o modelo contém apenas uma página, a divisão do lado do servidor limita `pageNumber` a `1`, então a coluna de índice de linha reinicia em `1` em cada página — apenas o modo do lado do cliente a continua entre páginas. Um handler que nunca corrige os totais deixa a barra de paginação nos valores anteriores.

### Concorrência

Apenas uma requisição de mudança de critérios fica em andamento por vez. O snapshot de critérios é lido dos critérios aplicados quando a mudança começa e gravado de volta depois que `onCriteriaChanged` resolve, e respostas remotas podem chegar em ordem diferente da que foram enviadas. Uma segunda mudança que chega enquanto a primeira ainda está rodando é, portanto, **rejeitada imediatamente**: seu callback recebe `false` com um erro, os critérios aplicados não são tocados e o corpo não é repintado.

Rejeitar em vez de enfileirar: uma fila ainda terminaria em "a primeira requisição sucede, a segunda falha", e não há estado final defensável para o qual recuar — o alvo da segunda requisição nunca foi aplicado, enquanto o controle que a iniciou já o exibe.

O que cada origem faz quando é rejeitada:

- **Paginação** — o `HxPagination` reverte o número de página / tamanho de página para o valor que tinha antes da interação, então o valor exibido sempre corresponde aos critérios aplicados. Enquanto sua própria mudança está em andamento, ele também cobre a barra com um overlay de carregamento (`pointer-events: auto`) e define `data-hx-temporary-paralysis` nos selects de número de página e tamanho de página, então uma segunda mudança não pode ser iniciada pela interface de qualquer forma.
- **Ordenação / filtro** — o popup permanece aberto e nada é aplicado; o estado local de edição permanece, então o usuário pode confirmar novamente depois. Limpar ordenação/filtro se comporta da mesma forma.
- **Fuzzy** — veja [a divergência do fuzzy](#the-fuzzy-divergence).

Uma mudança de props de declaração (`type: 'props-change'`) deliberadamente não é bloqueada por essa proteção: é uma mudança importante, e bloqueá-la deixaria a tabela em critérios desatualizados. Ela pode se sobrepor a uma requisição do usuário iniciada na mesma janela; isso é aceito.

### O overlay de rejeição

Toda mudança rejeitada exibe o overlay `HxTableCriteriaChangeRequestRejected`, exportado por `@hxbl/components`. Exibir um overlay cujo id não tem modelo é um no-op silencioso, então isso não custa nada até que a aplicação opte por participa:

```tsx
<HxRoot>
	{/* anywhere under the root */}
	<HxToast id={HxTableCriteriaChangeRequestRejected} type="warn"
	         message="Please wait for the current change to finish"
	         dismissDelay={3000}/>
	<App/>
</HxRoot>
```

- Um overlay é exibido por operação rejeitada — um clique no confirmar de um popup, ou um commit fuzzy com debounce a cada janela de 200 ms.
- O `$model` do overlay carrega `{type}` (`'page-number-change'`, `'sort-change'`, `'fuzzy-change'`, …), então o modelo pode variar sua mensagem por origem.
- Defina um atraso de dispensa: sem ele, operações rejeitadas acumulam toasts que o usuário tem de dispensar manualmente.

### A divergência do fuzzy

O fuzzy é a única origem cuja intenção não pode ser revertida, porque a intenção vive no campo de entrada e pertence à digitação do usuário. O campo mantém dois valores: o texto e `lastCommittedValue`, o texto cuja confirmação foi tentada. A confirmação avança `lastCommittedValue` **antes** de chamar `fuzzyChange`, então ele avança mesmo quando a mudança não é aplicada.

Isso deixa duas formas de chegar ao mesmo estado na tela — o campo mostra o texto X enquanto os critérios fuzzy aplicados ainda mantêm um valor mais antigo:

- **Rejeitado pela proteção** — a requisição nunca chega a `onCriteriaChanged`.
- **Enviado e falhou** — a requisição saiu e falhou; o corpo mantém os dados do texto fuzzy anterior.

Ambos se autocorrigem na próxima confirmação fuzzy bem-sucedida: editar o texto (o modo `'change'` confirma no próximo debounce) ou pressionar Enter novamente. Observe que `'enter+blur'` **não** tenta novamente no blur após uma confirmação rejeitada ou falha: o handler de blur pula quando o texto é igual a `lastCommittedValue`, que já avançou. É necessário editar o texto ou pressionar Enter.

A divergência é independente da concorrência — qualquer requisição fuzzy falha deixa o mesmo estado — então é uma propriedade do gatilho fuzzy, não da proteção de concorrência.

### renderPrepare

Deriva as linhas que o corpo renderiza aplicando filtro, ordenação e paginação. Ele roda em **cada renderização do corpo** e recebe o objeto de critérios **vivo** — não uma cópia — que é o que faz o contrato de paginação abaixo funcionar. Critérios de palavras e fuzzy chegam **analisados** — arrays `and` / `or` de termos, não o texto digitado — então `renderPrepare` implementa a semântica de correspondência em si (o popup de filtro os reserializa para texto apenas para exibição). A tabela adicionalmente divide as linhas retornadas pelos valores do modelo de paginação; um número de página fora do intervalo recorre à última página (25 itens, página 5, tamanho 10 → os últimos 5 itens).

- **Lado do servidor**: geralmente não definido — o modelo já contém as linhas a exibir; defina-o apenas para processamento extra por renderização sobre as linhas buscadas.
- **Lado do cliente**: aplique filtro e ordenação sobre todo o conjunto de dados em memória, retorne as linhas correspondentes e corrija a paginação filtrada (o contrato abaixo).

```tsx
const model = ERO.reactive({
    employees: [...],
    pagination: {pageNumber: 1, pageSize: 5, totalPages: 2, totalItems: 8}
});

<HxTable
    $model={model}
    $field="employees"
    headers={headers}
    columns={columns}
    rowIndex
    pagination={{ $model: model, $field: 'pagination', allowedPageSizes: [5, 10] }}
    onCriteriaChanged={async () => {
        // resolving is enough — the filtered totals are fixed in renderPrepare
    }}
    renderPrepare={(_, criteria) => {
        let rows = applyFilterAndSort(model.employees, criteria);
        if (criteria.pagination != null) {
            // fix the filtered pagination by MUTATING criteria.pagination in place
            criteria.pagination.totalItems = rows.length;
            criteria.pagination.totalPages = Math.max(1, Math.ceil(rows.length / (criteria.pagination.pageSize ?? 5)));
            criteria.pagination.pageNumber = Math.min(criteria.pagination.pageNumber ?? 1, criteria.pagination.totalPages);
        }
        return rows;
    }}/>
```

- **Híbrido**: fuzzy/filtro/ordenação se aplicam apenas à página atual; retorne as linhas processadas e deixe `criteria.pagination` intocado.

O contrato de correção de paginação: escreva os totais filtrados e um número de página válido no intervalo **mutando `criteria.pagination` no local** — nunca substitua o objeto. Depois que `renderPrepare` retorna, a tabela compara a paginação dos critérios com o modelo de paginação e grava silenciosamente de volta qualquer diferença, então repinta a barra de rodapé — o `pageSize` dos critérios é alinhado primeiro ao valor atual do modelo de paginação, então a gravação de volta nunca o altera; depois que um filtro substitui o conjunto de linhas, a barra exibe a página e os totais corrigidos sem trabalho extra. Mantenha a correção idempotente (`renderPrepare` roda em cada renderização): limite, nunca redefina — um `pageNumber = 1` incondicional engoliria a navegação de páginas. E uma vez que os totais filtrados vivem no modelo de paginação, a correção automática de tamanho de página não corresponde mais (`totalItems` não é mais igual ao comprimento de todo o conjunto de dados) — o limite acima já cobre esse caminho.

### Declarações de ordenação e filtro

- `sortColumns`: `HxTableSortColumns` (`HxTableSortColumn[]`) — `{ key, text, defaultMethod?: 'asc' | 'desc' }`. `key` identifica a coluna nos critérios de ordenação; `defaultMethod` semeia a direção inicial.
- `filterColumns`: `HxTableFilterColumns` (`HxTableFilterColumn[]`) — `{ key, text, type: 'words' | 'select' | 'm-select' | 'range', options?, defaultMethod?, defaultValue? }`. `type` seleciona o editor do popup e a forma do valor: `words` — texto livre onde espaços separam alternativas e vírgulas as combinam com and, padrões são aparados e convertidos para minúsculas com branco significando nenhum valor; `select` / `m-select` — escolha em `options` (uma `options` ausente rebaixa a coluna para `words`), valores de opção simples ou múltiplos; `range` — dois valores definindo um intervalo (`between` = dentro, `not-between` = fora); limites são aparados com branco significando nenhum valor, e uma linha de intervalo com ambos os limites em branco é descartada quando o popup de filtro confirma. `defaultMethod` tem padrão `match` (`between` para `range`); `defaultValue` semeia os critérios iniciais.
- `fuzzyFilter`: `HxTableFuzzyFilterMode`, padrão `'none'` — modo de disparo do filtro fuzzy (`'none'` / `'enter'` / `'enter+blur'` / `'change'`, veja a linha de props acima para a semântica). Também pode ser definido globalmente via `configHxTable`. Qualquer que seja o modo, o texto confirmado é analisado com a sintaxe de palavras (espaços = alternativas, vírgulas = and) em `HxTableFuzzyCriteria` e conduz o pipeline de critérios como qualquer outra interação.

### Barra de ferramentas

A barra de ferramentas renderiza acima do conteúdo quando ao menos um de `sortColumns` / `filterColumns` (arrays não vazios) ou `fuzzyFilter !== 'none'` é declarado; caso contrário nenhuma barra de ferramentas é renderizada. Ela tem duas linhas:

- **Linha de critérios** — a entrada fuzzy (quando habilitada), o botão de ordenação e o botão de filtro.
- **Linha de critérios aplicados** — renderiza quando critérios de ordenação ou filtro estão ativos: um badge por coluna de ordenação aplicada (com um ícone asc/desc) e por filtro aplicado (rótulo do método + valor), mais um botão de limpar critérios. Limpar remove os critérios de ordenação e filtro mas mantém o texto fuzzy; o tipo de critério emitido depende do que estava presente (`'clear-sort-and-filter'`, `'sort-change'` ou `'filter-change'`).

O popup de ordenação edita uma lista ordenada de colunas: alternância asc/desc por coluna, mover para cima/baixo e limpar por linha, um select de adicionar coluna e botões confirmar / cancelar / limpar. Confirmar aplica um `'sort-change'` e fecha o popup apenas quando o handler resolve — um `onCriteriaChanged` rejeitado deixa o popup aberto com as edições preparadas. O popup de filtro espelha isso: um select de adicionar coluna, um dropdown de método restrito pelo tipo da coluna (`match` / `not-match` versus `between` / `not-between`), um editor de valor por tipo (entrada de texto, `HxSelect` / `HxMSelect` ou duas entradas de limite de intervalo), linhas de intervalo totalmente em branco descartadas na confirmação, e confirmar / cancelar / limpar com o mesmo comportamento de fechar ao resolver.

### Chaves de i18n da barra de ferramentas e dos popups

| Prop | Padrão | Propósito |
|------|---------|---------|
| `noSortColumnKey` | `'~HxCommon.TableNoSortColumn'` | Select de adicionar coluna do popup de ordenação, sem colunas restantes |
| `addToSortKey` | `'~HxCommon.TableAddToSort'` | Rótulo de adicionar coluna do popup de ordenação |
| `noMoreSortColumnKey` | `'~HxCommon.TableNoMoreSortColumn'` | Select do popup de ordenação, opções vazias |
| `sortPopupConfirmKey` / `sortPopupCancelKey` / `sortPopupClearKey` | chaves `Apply` / `Discard` / `Clear` | Botões do rodapé do popup de ordenação |
| `filterMatchKey` / `filterNotMatchKey` | `'~HxCommon.TableFilterMatch'` / `TableFilterNotMatch` | Rótulos de método de words/select/m-select |
| `filterBetweenKey` / `filterNotBetweenKey` | `'~HxCommon.TableFilterBetween'` / `TableFilterNotBetween` | Rótulos de método de intervalo |
| `noFilterColumnKey` | `'~HxCommon.TableNoFilterColumn'` | Select de adicionar coluna do popup de filtro, sem colunas restantes |
| `filterMatchPlaceholderKey` | `'~HxCommon.TableFilterMatchPlaceholder'` | Placeholder da entrada de valor de palavras |
| `addToFilterKey` | `'~HxCommon.TableAddToFilter'` | Rótulo de adicionar coluna do popup de filtro |
| `noMoreFilterColumnKey` | `'~HxCommon.TableNoMoreFilterColumn'` | Select do popup de filtro, opções vazias |
| `filterPopupConfirmKey` / `filterPopupCancelKey` / `filterPopupClearKey` | chaves `Apply` / `Discard` / `Clear` | Botões do rodapé do popup de filtro |
| `clearCriteriaKey` | `'~HxCommon.TableClearCriteria'` | Botão de limpar da linha de critérios aplicados |

### Barra de rodapé

`footerLayout` coloca a barra de paginação e os botões de ação em lados opostos do rodapé: `'page-end'` (padrão) coloca a paginação no final e os botões no início, `'page-start'` os inverte. O rodapé renderiza apenas depois que o layout da tabela é inicializado, junto com o cabeçalho e o corpo; quando não há paginação nem qualquer botão de rodapé, o rodapé fica oculto.

As props de paginação são encaminhadas para `HxPagination` ([veja HxPagination](/components/pagination)), exceto `onPageNumberChange` / `onPageSizeChange` / `onPageChanged` — eles não são aceitos aqui e são roteados por `onCriteriaChanged` em vez disso. `keepPageNumberWhenSizeChange` (padrão `true`) controla o ajuste automático do número de página em uma mudança de tamanho de página do lado do cliente — `true` mantém a página atual (limitada à última página quando sai do intervalo), `false` sempre volta à página 1; o ajuste se aplica enquanto `totalItems` ainda é igual ao comprimento de todo o conjunto de dados (veja a ressalva em `renderPrepare`). No modo do lado do cliente a coluna de índice de linha continua entre páginas; no modo do lado do servidor ela reinicia em `1` por página. No modo do lado do cliente, `totalPages` / `totalItems` devem estar presentes no modelo de paginação antes de renderizar.

`buttons` habilita as ações integradas; cada uma renderiza apenas quando habilitada (e quaisquer duas ou mais são agrupadas em uma barra de botões):

| Campo | Tipo | Descrição |
|-------|------|-------------|
| `addInlineRow` | `boolean \| () => object` | Adiciona uma linha ao modelo — um objeto vazio, ou o objeto retornado pela fábrica — e a renderiza no lugar |
| `removeSelectedRows` | `boolean` | Remove as linhas na fila de remoção |
| `removeRenderedRows` | `boolean` | Remove as linhas atualmente renderizadas (a página atual) |
| `removeAllRows` | `boolean` | Limpa o modelo |
| `custom` | `ReactNode` | Conteúdo extra renderizado ao lado dos botões integrados |
| `addInlineRowKey` / `removeSelectedRowsKey` / `removeRenderedRowsKey` / `removeAllRowsKey` | `ReactNode` | Chave de i18n ou nó para o rótulo de cada botão; os padrões globais vivem em `HxTableDefaults` e `configHxTable` |

As linhas selecionadas para remoção vivem em uma fila de remoção no nível da tabela exposta por `HxTableContext`: `selectToRemoveQueue(rows, selected)`, `askSelectedOfRemoveQueue(callback)`, `askIfRowIsSelectedOfRemoveQueue(row, callback)` e `askRenderedRows(callback)`. `HxTableBodyRowContext` expõe `selectToRemoveQueue(selected)`, `isSelectedOfRemoveQueue(callback)`, `rowData()` e `remove()` para conteúdo renderizado dentro de uma linha. A fila é podada para o conjunto de dados atual sempre que consultada; `acrossPagesRemoveQueue` decide adicionalmente se linhas selecionadas em outras páginas permanecem nela ou apenas as linhas da página atual.

Os controles de seleção de linha e cabeçalho são fornecidos como componentes predefinidos, destinados a uso direto em `columns` / `headers`:

- `HxTableRowSelectToRemoveQueue` — uma checkbox para uma célula de linha que alterna a participação daquela linha na fila de remoção; `HxTableRowSelectToCategory({name})` faz o mesmo para uma categoria nomeada.
- `HxTableHeaderSelectToRemoveQueue` — uma checkbox de selecionar tudo para o cabeçalho da coluna de seleção, cobrindo as linhas da página atual; ela rederiva seu estado quando linhas são selecionadas, adicionadas, removidas ou a página muda. `HxTableHeaderSelectToCategory({name})` a espelha para uma categoria.

A seleção pode ser conduzida de duas perspectivas, e cada uma escuta o evento da outra:

- **Perspectiva das linhas** — `selectToRemoveQueue(rows, selected)` / `selectToCategory(rows, name, selected)` alteram linhas concretas, geralmente uma linha. Um controle que age assim (a checkbox da linha) escuta os eventos renderizados, `onSelectRenderedToRemoveQueue` / `onSelectRenderedToCategory`.
- **Perspectiva das linhas renderizadas** — `selectRenderedToRemoveQueue(selected)` / `selectRenderedToCategory(name, selected)` alteram cada linha atualmente renderizada. Um controle que age assim (a checkbox de selecionar tudo do cabeçalho) escuta os eventos de linha, `onSelectToRemoveQueue` / `onSelectToCategory`.

Uma mudança, portanto, nunca retorna ao lado que a iniciou: a seleção em massa não emite os eventos de linha, e a seleção de linha única não emite os eventos renderizados.

Categorias nomeadas são expostas por `HxTableContext` como `selectToCategory(rows, name, selected)`, `askIfRowIsSelectedOfCategory(row, name, callback)`, `askSelectedRowsOfCategory(name, callback)` e `clearRowsOfCategory(name?)`; `HxTableBodyRowContext` expõe o mesmo conjunto com escopo na linha atual.

## Hover de linha

Passar o mouse sobre qualquer célula do corpo destaca toda a linha de dados a que pertence (uma linha mantém seu fundo de hover mesmo através de células mescladas verticalmente). A linha sob o ponteiro também permanece destacada ao mover entre suas próprias células.

Quando existem células aninhadas ou de grupo, a linha se divide em três zonas de hover, cada uma destacável por conta própria:

- **Células padrão** (incluindo a célula de índice de linha / operador) sempre se destacam juntas como uma linha.
- **Células de grupo** sempre reagem ao hover de forma independente: passar o mouse sobre uma célula de grupo destaca apenas as células de grupo daquela linha, nunca as células padrão acima ou a célula aninhada abaixo.
- **Célula aninhada**: controlada pelas duas props de hover.

  | `nestedRowIndependentHover` | `nestedRowHover` | Hover na linha padrão | Hover na célula aninhada |
  |---|---|---|---|
  | `true` (padrão) | `true` | Apenas células padrão | Célula aninhada + célula do operador |
  | `true` (padrão) | `false` | Apenas células padrão | Células padrão (o mesmo que passar o mouse na linha padrão) |
  | `false` | `true` | Células padrão + célula aninhada | Células padrão + célula aninhada (uma zona inteira) |
  | `false` | `false` | Apenas células padrão | Células padrão (o mesmo que passar o mouse na linha padrão) |

## Contextos da tabela

A tabela participa da cadeia de contextos de hierarquia (veja [Hooks](/components/hooks)): `HxTableProvider`, `HxTableBodyProvider` e, por linha / por célula, `HxTableBodyRowProvider` / `HxTableBodyCellProvider` registram `HxTableContext`, `HxTableBodyContext`, `HxTableBodyRowContext` e `HxTableBodyCellContext`. A raiz da tabela, o marcador de início do corpo e cada célula do corpo vinculam seus elementos DOM, então buscas pelo lado do DOM a partir de dentro de uma célula resolvem os contextos de célula e tabela; os níveis de linha e corpo são alcançáveis apenas pela cadeia React (nem a linha nem o corpo têm um nó DOM próprio).

`HxTableBodyContext` é dono do estado de expansão de linhas aninhadas, indexado pelo objeto de linha bruto `ERO.revoke`d — dados de linha proxy e brutos da mesma linha compartilham uma entrada. `useHxTableBody` expõe `isNestedRowExpanded` / `setNestedRowExpansionState` / `clearNestedRowExpansionState`; os contextos de linha e célula expõem `hasNestedRow` / `isNestedRowExpanded` / `collapseNestedRow` / `expandNestedRow` para que o conteúdo renderizado dentro de uma célula consulte e alterne sua linha — os operadores expandir/recolher na coluna de índice de linha delegam aos mesmos métodos. `findClosestHxTableBodyRow` / `findClosestHxTableBodyCell` resolvem os contextos a partir de um `HxContext`.

## Comportamento adicional

- `fixedStartColumns` conta a coluna de índice de linha como coluna 1 da grade.
- `renderAsForm` desabilita o hover de linha.
- `pagination` encaminha todas as `HxPaginationProps`, exceto os três callbacks de alteração: `$model` (padrão igual ao modelo da tabela), `$field`, `read`, `write`, `allowedPageSizes` (padrão `[20]`), `showPageSize`, `loading` e as chaves de i18n.
- `configHxTable` também aceita `headerCellIndent` / `bodyCellIndent` (padrão `'sm'`).
- O barrel exporta `HxTable`, `HxTableType`, `configHxTable`, `HxTableSettings`, todos os tipos em `table/types.ts` e a cadeia de contextos — `HxTableProvider` / `useHxTable`, `HxTableBodyProvider` / `useHxTableBody`, `HxTableBodyRowProvider` / `useHxTableBodyRow`, `HxTableBodyCellProvider` / `useHxTableBodyCell`, além dos tipos de contexto e critérios que definem. `HxTableBody`, `HxTableToolbar`, `HxTableFooter` e os outros componentes internos não são exportados.

## Eventos DOM nativos

Todos os eventos padrão de `<div>` são encaminhados via `HxHtmlElementProps`.

## Configuração global

```ts
import { configHxTable } from '@hxbl/components';
configHxTable({ rowIndex: true, rowIndexMinWidth: 48, nestedRowOperatorWidth: 32, borderRadius: 'sm', footerLayout: 'page-end' });
```

## Larguras de coluna

Cada coluna declara uma `width` e a tabela não declara nenhuma: a tabela tem exatamente a soma das larguras das colunas (48 + 90 + 140 + 160 + 80 = 518) e não se estica até o contêiner.

## Largura fixa da tabela

As mesmas colunas, mas a própria tabela declara `width: 700px`. As larguras declaradas tornam-se mínimos: os 180px restantes são divididos igualmente entre as quatro colunas de dados (cada uma +45), enquanto a coluna de índice de linha permanece limitada a 48.

## Cabeçalhos com várias linhas

Os cabeçalhos se mesclam em `rows` / `cols`; as células nas linhas de cabeçalho posteriores declaram sua `row` inicial. O grid as mescla em títulos de coluna agrupados.

## Linhas aninhadas

Acrescentar uma célula `{nested: true}` transforma cada linha de dados em uma linha expansível. Com `rowIndex` ativado, o operador +/− compartilha a coluna de índice de linha.

## Linhas de grupo

Uma função `columns` pode acrescentar células de grupo sob linhas específicas: células padrão seguem a grade de colunas, células `fullLine` ocupam toda a largura.

## Paginação

`pagination` conecta um paginador de rodapé à tabela. A divisão em páginas ocorre no corpo da tabela; `renderPrepare` retorna as linhas completas (filtradas) e fixa os totais no objeto de critérios no local.

## Botões de rodapé integrados

`buttons` habilita as ações de rodapé predefinidas — elas são renderizadas como uma barra de botões e atuam diretamente no modelo vinculado: `addInlineRow` (acrescenta uma linha, opcionalmente de uma fábrica), `removeSelectedRows` (a fila de remoção preenchida pelas checkboxes das linhas), `removeRenderedRows` (a página atual) e `removeAllRows`. `custom` insere conteúdo extra ao lado delas.

## Rolagem horizontal

Com colunas iniciais fixas, o grid rola horizontalmente enquanto as primeiras colunas permanecem fixas. Uma célula de grupo de linha inteira ocupa a largura da área de rolagem e permanece fixa na borda inicial em linha, de modo que o rótulo permanece visível enquanto o conteúdo rola por baixo dele.

#### Demo: add-remove

```tsx
import {ERO} from '@hxbl/data';
import {
	HxButton,
	HxLabel,
	HxTable,
	HxTableHeaderSelectToRemoveQueue,
	HxTableRowSelectToRemoveQueue
} from '@hxbl/components';

let sequence = 3;

const model = ERO.reactive({
	employees: [
		{id: 'A001', name: 'Alice', department: 'Engineering'},
		{id: 'A002', name: 'Bob', department: 'Marketing'}
	]
});

export default () => (
	<HxTable
		$model={model}
		$field="employees"
		rowIndex
		headers={[
			{title: <HxTableHeaderSelectToRemoveQueue/>, width: 40},
			{title: 'ID', width: 80},
			{title: 'Name'},
			{title: 'Department'}
		]}
		columns={[
			{content: <HxTableRowSelectToRemoveQueue/>},
			{content: <HxLabel $field="id"/>},
			{content: <HxLabel $field="name"/>},
			{content: <HxLabel $field="department"/>}
		]}
		buttons={{
			addInlineRow: () => {
				const current = sequence++;
				return {id: `A${String(current).padStart(3, '0')}`, name: `Employee ${current}`, department: 'Engineering'};
			},
			removeSelectedRows: true,
			removeRenderedRows: true,
			removeAllRows: true,
			custom: <HxButton text="Export" variant="ghost"/>
		}}
	/>
);
```


#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxLabel, HxTable} from '@hxbl/components';

const model = ERO.reactive({
	employees: [
		{id: 'A001', name: 'Alice', department: 'Engineering', score: 92},
		{id: 'A002', name: 'Bob', department: 'Marketing', score: 78},
		{id: 'A003', name: 'Carol', department: 'Finance', score: 85}
	]
});

export default () => (
	<HxTable
		$model={model}
		$field="employees"
		rowIndex
		headers={[
			{title: 'ID', width: 90},
			{title: 'Name', width: 140},
			{title: 'Department', width: 160},
			{title: 'Score', width: 80}
		]}
		columns={[
			{content: <HxLabel $field="id"/>},
			{content: <HxLabel $field="name"/>},
			{content: <HxLabel $field="department"/>},
			{content: <HxLabel $field="score"/>}
		]}
	/>
);
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxLabel, HxTable} from '@hxbl/components';

const model = ERO.reactive({
	employees: [
		{id: 'A001', name: 'Alice', department: 'Engineering'},
		{id: 'A002', name: 'Bob', department: 'Marketing'}
	]
});

export default () => (
	<HxTable
		$model={model}
		$field="employees"
		headers={[
			{title: 'ID', width: 64},
			{title: 'Name'},
			{title: 'Department'}
		]}
		columns={[
			{content: <HxLabel $field="id"/>},
			{content: <HxLabel $field="name"/>},
			{content: <HxLabel $field="department"/>}
		]}
	/>
);
```


#### Demo: fixed-columns

```tsx
import {ERO} from '@hxbl/data';
import {HxLabel, HxTable} from '@hxbl/components';

const model = ERO.reactive({
	employees: [
		{id: 'A001', name: 'Alice', department: 'Engineering', location: 'Shanghai', score: 92},
		{id: 'A002', name: 'Bob', department: 'Marketing', location: 'Beijing', score: 78},
		{id: 'A003', name: 'Carol', department: 'Finance', location: 'Shenzhen', score: 85}
	]
});

export default () => (
	<div style={{width: 520}}>
		<HxTable
			$model={model}
			$field="employees"
			rowIndex
			fixedStartColumns={2}
			fixedEndColumns={1}
			headers={[
				{title: 'ID', width: 120},
				{title: 'Name', width: 160},
				{title: 'Department', width: 200},
				{title: 'Location', width: 180},
				{title: 'Score', width: 90}
			]}
			columns={[
				{content: <HxLabel $field="id"/>},
				{content: <HxLabel $field="name"/>},
				{content: <HxLabel $field="department"/>},
				{content: <HxLabel $field="location"/>},
				{content: <HxLabel $field="score"/>}
			]}
		/>
	</div>
);
```


#### Demo: fixed-table-width

```tsx
import {ERO} from '@hxbl/data';
import {HxLabel, HxTable} from '@hxbl/components';

const model = ERO.reactive({
	employees: [
		{id: 'A001', name: 'Alice', department: 'Engineering', score: 92},
		{id: 'A002', name: 'Bob', department: 'Marketing', score: 78},
		{id: 'A003', name: 'Carol', department: 'Finance', score: 85}
	]
});

export default () => (
	<HxTable
		$model={model}
		$field="employees"
		rowIndex
		style={{width: 700}}
		headers={[
			{title: 'ID', width: 90},
			{title: 'Name', width: 140},
			{title: 'Department', width: 160},
			{title: 'Score', width: 80}
		]}
		columns={[
			{content: <HxLabel $field="id"/>},
			{content: <HxLabel $field="name"/>},
			{content: <HxLabel $field="department"/>},
			{content: <HxLabel $field="score"/>}
		]}
	/>
);
```


#### Demo: grid-lines

```tsx
import {ERO} from '@hxbl/data';
import {HxLabel, HxTable} from '@hxbl/components';

const model = ERO.reactive({
	employees: [
		{id: 'A001', name: 'Alice', department: 'Engineering', score: 92},
		{id: 'A002', name: 'Bob', department: 'Marketing', score: 78},
		{id: 'A003', name: 'Carol', department: 'Finance', score: 85},
		{id: 'A004', name: 'David', department: 'Engineering', score: 64}
	]
});

export default () => (
	<HxTable
		$model={model}
		$field="employees"
		style={{width: 640}}
		columnGridLines
		rowGridLines
		stripeRow={false}
		headers={[
			{title: 'ID', width: 80},
			{title: 'Name'},
			{title: 'Department'},
			{title: 'Score', width: 90}
		]}
		columns={[
			{content: <HxLabel $field="id"/>},
			{content: <HxLabel $field="name"/>},
			{content: <HxLabel $field="department"/>},
			{content: <HxLabel $field="score"/>}
		]}
	/>
);
```


#### Demo: groups

```tsx
import {ERO} from '@hxbl/data';
import {HxLabel, HxTable} from '@hxbl/components';
import type {HxTableRtColumnCells} from '@hxbl/components';

const model = ERO.reactive({
	employees: [
		{id: 'A001', name: 'Alice', score: 95, detail: 'Lead · On-site'},
		{id: 'A002', name: 'Bob', score: 76, detail: 'Contractor · Remote'},
		{id: 'A003', name: 'Carol', score: 85, detail: 'Full-time · Hybrid'}
	]
});

export default () => (
	<HxTable
		$model={model}
		$field="employees"
		rowIndex
		headers={[
			{title: 'ID', width: 80},
			{title: 'Name'},
			{title: 'Score', width: 100}
		]}
		columns={(_model, _rows, row) => {
			const std = [
				{content: <HxLabel $field="id"/>},
				{content: <HxLabel $field="name"/>},
				{content: <HxLabel $field="score"/>},
				{nested: true, content: <HxLabel $field="detail"/>}
			];
			const score = (row as {score?: number}).score ?? 0;
			if (score < 80) {
				return [...std, [{fullLine: true, content: `Low score (${score}) — attention required`}]] as unknown as HxTableRtColumnCells;
			}
			if (score >= 90) {
				return [...std, [{fullLine: true, content: `Excellent score (${score})`}]] as unknown as HxTableRtColumnCells;
			}
			return std as unknown as HxTableRtColumnCells;
		}}
	/>
);
```


#### Demo: horizontal-scroll

```tsx
import {ERO} from '@hxbl/data';
import {HxLabel, HxTable} from '@hxbl/components';
import type {HxTableRtColumnCells} from '@hxbl/components';

const model = ERO.reactive({
	employees: [
		{id: 'A001', name: 'Alice', department: 'Engineering', score: 95, detail: 'Lead · On-site'},
		{id: 'A002', name: 'Bob', department: 'Marketing', score: 76, detail: 'Contractor · Remote'},
		{id: 'A003', name: 'Carol', department: 'Finance', score: 85, detail: 'Full-time · Hybrid'}
	]
});

export default () => (
	<div style={{width: 520}}>
		<HxTable
			$model={model}
			$field="employees"
			rowIndex
			fixedStartColumns={2}
			headers={[
				{title: 'ID', width: 180},
				{title: 'Name', width: 260},
				{title: 'Department', width: 260},
				{title: 'Score', width: 140}
			]}
			columns={(_model, _rows, row) => {
				const std = [
					{content: <HxLabel $field="id"/>},
					{content: <HxLabel $field="name"/>},
					{content: <HxLabel $field="department"/>},
					{content: <HxLabel $field="score"/>},
					{nested: true, content: <HxLabel $field="detail"/>}
				];
				const score = (row as {score?: number}).score ?? 0;
				if (score < 80) {
					return [...std, [{fullLine: true, content: `Low score (${score}) — attention required`}]] as unknown as HxTableRtColumnCells;
				}
				return std as unknown as HxTableRtColumnCells;
			}}
		/>
	</div>
);
```


#### Demo: multiheader

```tsx
import {ERO} from '@hxbl/data';
import {HxLabel, HxTable} from '@hxbl/components';

const model = ERO.reactive({
	employees: [
		{id: 'A001', name: 'Alice', age: 32, department: 'Engineering', score: 92},
		{id: 'A002', name: 'Bob', age: 41, department: 'Marketing', score: 78}
	]
});

export default () => (
	<HxTable
		$model={model}
		$field="employees"
		headers={[
			{title: 'ID', rows: 2, width: 64},
			{title: 'Person', cols: 3},
			{title: 'Score', rows: 2, width: 100},
			{title: 'Name', row: 2},
			{title: 'Age', row: 2},
			{title: 'Department', row: 2}
		]}
		columns={[
			{content: <HxLabel $field="id"/>},
			{content: <HxLabel $field="name"/>},
			{content: <HxLabel $field="age"/>},
			{content: <HxLabel $field="department"/>},
			{content: <HxLabel $field="score"/>}
		]}
	/>
);
```


#### Demo: nested

```tsx
import {ERO} from '@hxbl/data';
import {HxLabel, HxTable} from '@hxbl/components';

const model = ERO.reactive({
	employees: [
		{id: 'A001', name: 'Alice', department: 'Engineering', detail: 'Joined 2019 · Team lead · On-site'},
		{id: 'A002', name: 'Bob', department: 'Marketing', detail: 'Joined 2021 · Remote · Part-time'}
	]
});

export default () => (
	<HxTable
		$model={model}
		$field="employees"
		rowIndex
		headers={[
			{title: 'ID', width: 64},
			{title: 'Name'},
			{title: 'Department'}
		]}
		columns={[
			{content: <HxLabel $field="id"/>},
			{content: <HxLabel $field="name"/>},
			{content: <HxLabel $field="department"/>},
			{nested: true, content: <HxLabel $field="detail"/>}
		]}
	/>
);
```


#### Demo: pagination

```tsx
import {ERO} from '@hxbl/data';
import {HxLabel, HxTable} from '@hxbl/components';

const employees = Array.from({length: 23}, (_, index) => ({
	id: `A${String(index + 1).padStart(3, '0')}`,
	name: `Employee ${index + 1}`,
	department: index % 2 === 0 ? 'Engineering' : 'Marketing'
}));

const model = ERO.reactive({
	employees,
	pagination: {pageNumber: 1, pageSize: 5, totalPages: 5, totalItems: employees.length}
});

export default () => (
	<HxTable
		$model={model}
		$field="employees"
		headers={[
			{title: 'ID', width: 80},
			{title: 'Name'},
			{title: 'Department'}
		]}
		columns={[
			{content: <HxLabel $field="id"/>},
			{content: <HxLabel $field="name"/>},
			{content: <HxLabel $field="department"/>}
		]}
		rowIndex
		pagination={{$model: model, $field: 'pagination', allowedPageSizes: [5, 10]}}
		onCriteriaChanged={async () => void 0}
	/>
);
```


#### Demo: select-category

```tsx
import {ERO} from '@hxbl/data';
import {HxLabel, HxTable, HxTableHeaderSelectToCategory, HxTableRowSelectToCategory} from '@hxbl/components';

const model = ERO.reactive({
	employees: [
		{id: 'A001', name: 'Alice', department: 'Engineering'},
		{id: 'A002', name: 'Bob', department: 'Marketing'},
		{id: 'A003', name: 'Carol', department: 'Finance'}
	]
});

export default () => (
	<HxTable
		$model={model}
		$field="employees"
		rowIndex
		headers={[
			{title: <HxTableHeaderSelectToCategory name="approve"/>, width: 40},
			{title: <HxTableHeaderSelectToCategory name="archive"/>, width: 40},
			{title: 'ID', width: 80},
			{title: 'Name'},
			{title: 'Department'}
		]}
		columns={[
			{content: <HxTableRowSelectToCategory name="approve"/>},
			{content: <HxTableRowSelectToCategory name="archive"/>},
			{content: <HxLabel $field="id"/>},
			{content: <HxLabel $field="name"/>},
			{content: <HxLabel $field="department"/>}
		]}
	/>
);
```


#### Demo: select-remove

```tsx
import {ERO} from '@hxbl/data';
import {HxLabel, HxTable, HxTableHeaderSelectToRemoveQueue, HxTableRowSelectToRemoveQueue} from '@hxbl/components';

const model = ERO.reactive({
	employees: [
		{id: 'A001', name: 'Alice', department: 'Engineering'},
		{id: 'A002', name: 'Bob', department: 'Marketing'},
		{id: 'A003', name: 'Carol', department: 'Finance'}
	]
});

export default () => (
	<HxTable
		$model={model}
		$field="employees"
		rowIndex
		headers={[
			{title: <HxTableHeaderSelectToRemoveQueue/>, width: 40},
			{title: 'ID', width: 80},
			{title: 'Name'},
			{title: 'Department'}
		]}
		columns={[
			{content: <HxTableRowSelectToRemoveQueue/>},
			{content: <HxLabel $field="id"/>},
			{content: <HxLabel $field="name"/>},
			{content: <HxLabel $field="department"/>}
		]}
	/>
);
```


#### Demo: sort-filter

```tsx
import {ERO} from '@hxbl/data';
import {HxLabel, HxTable} from '@hxbl/components';

interface Person {
	id: string;
	name: string;
	department: string;
	score: number;
}

const model = ERO.reactive({
	employees: [
		{id: 'A001', name: 'Alice', department: 'Engineering', score: 92},
		{id: 'A002', name: 'Bob', department: 'Marketing', score: 78},
		{id: 'A003', name: 'Carol', department: 'Engineering', score: 85},
		{id: 'A004', name: 'David', department: 'Finance', score: 64},
		{id: 'A005', name: 'Eve', department: 'Marketing', score: 96}
	]
});

const cellText = (row: Person, key: string) => String((row as unknown as Record<string, unknown>)[key] ?? '').toLowerCase();
const matchesFuzzy = (row: Person, fuzzy: unknown) => {
	const contains = (term: unknown) => cellText(row, 'name').includes(String(term).toLowerCase())
		|| cellText(row, 'department').includes(String(term).toLowerCase())
		|| cellText(row, 'id').includes(String(term).toLowerCase());
	const groups = Array.isArray(fuzzy) ? fuzzy : [fuzzy];
	return groups.some(group => Array.isArray(group) ? group.every(contains) : contains(group));
};
const matchesFilter = (row: Person, filter: {key: string; method?: string; value?: unknown}) => {
	const method = filter.method ?? 'match';
	const value = filter.value;
	if (method === 'between' || method === 'not-between') {
		const [low, high] = (Array.isArray(value) ? value : []) as Array<string | undefined>;
		const number = Number((row as unknown as Record<string, unknown>)[filter.key]);
		const inRange = (low == null || low === '' || number >= Number(low)) && (high == null || high === '' || number <= Number(high));
		return method === 'between' ? inRange : !inRange;
	}
	const terms = (Array.isArray(value) ? value.flat() : [value]).filter(term => term != null && String(term).trim() !== '');
	if (terms.length === 0) {
		return true;
	}
	const hit = terms.some(term => cellText(row, filter.key).includes(String(term).toLowerCase()));
	return method === 'match' ? hit : !hit;
};

export default () => (
	<HxTable
		$model={model}
		$field="employees"
		rowIndex
		headers={[
			{title: 'ID', width: 80},
			{title: 'Name'},
			{title: 'Department'},
			{title: 'Score', width: 90}
		]}
		columns={[
			{content: <HxLabel $field="id"/>},
			{content: <HxLabel $field="name"/>},
			{content: <HxLabel $field="department"/>},
			{content: <HxLabel $field="score"/>}
		]}
		sortColumns={[
			{key: 'name', text: 'Name'},
			{key: 'score', text: 'Score', defaultMethod: 'desc'}
		]}
		filterColumns={[
			{
				key: 'department', text: 'Department', type: 'select',
				options: [
					{value: 'Engineering', label: 'Engineering'},
					{value: 'Marketing', label: 'Marketing'},
					{value: 'Finance', label: 'Finance'}
				]
			},
			{key: 'score', text: 'Score', type: 'range'}
		]}
		fuzzyFilter="enter+blur"
		onCriteriaChanged={async () => void 0}
		renderPrepare={(tableModel, criteria) => {
			let rows = [...tableModel.employees] as unknown as Array<Person>;
			const sort = criteria.sort?.[0];
			if (sort != null) {
				const direction = sort.method === 'desc' ? -1 : 1;
				rows.sort((left, right) => {
					const a = (left as unknown as Record<string, unknown>)[sort.key];
					const b = (right as unknown as Record<string, unknown>)[sort.key];
					if (typeof a === 'number' && typeof b === 'number') {
						return (a - b) * direction;
					}
					return String(a).localeCompare(String(b)) * direction;
				});
			}
			if (criteria.fuzzy != null) {
				rows = rows.filter(row => matchesFuzzy(row, criteria.fuzzy));
			}
			for (const filter of criteria.filter ?? []) {
				rows = rows.filter(row => matchesFilter(row, filter));
			}
			// the preparer's row type is generic; the demo rows are structurally compatible
			return rows as never[];
		}}
	/>
);
```
