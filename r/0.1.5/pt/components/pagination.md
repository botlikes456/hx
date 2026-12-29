# Pagination

## Uso básico

Controle de navegação de páginas com seletor opcional de tamanho de página.

```tsx
// With page size selector
<HxPagination
  $model={form}
  $field="pagination"
  allowedPageSizes={[10, 20, 50]}
  showPageSize
  onPageNumberChange={async () => await fetchData()}
  onPageSizeChange={async (_, data) => { data.pageNumber = 1; await fetchData(); }}
/>

// Minimal — just page navigation
<HxPagination
  $model={form}
  $field="pagination"
  onPageNumberChange={async () => await loadPage()}
/>
```

## Props

| Prop | Tipo | Padrão | Descrição |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | **Obrigatório.** Modelo reativo; uma cópia interna normalizada controla a renderização e as alterações são gravadas de volta nele (ou via `write`) |
| `$field` | `ModelPath<T> \| HxDataPath` | — | Caminho do campo do modelo para `HxPaginationData` |
| `allowedPageSizes` | `[number, ...Array<number>]` | `[20]` | Opções de tamanho de página disponíveis. O `pageSize` atual é mesclado e a lista é ordenada |
| `showPageSize` | `boolean` | `false` | Só importa com um único tamanho: renderiza o tamanho como texto somente leitura. Com mais de um tamanho o seletor sempre é renderizado |
| `gapX` | `HxGap` | `'xs'` | Espaçamento horizontal entre os controles |
| `read` | `($model, value, context) => Partial<HxPaginationData>` | — | Mapeia um formato de modelo não padrão para dados de paginação |
| `write` | `($model, data, context) => void` | — | Gravação de volta personalizada (substitui a gravação padrão no modelo) |
| `ofTotalPagesKey` | `ReactNode` | `'~HxCommon.OfTotalPages'` | Texto ou chave de i18n após o número da página, por exemplo o `/` em `1 / 5` |
| `perPageKey` | `ReactNode` | `'~HxCommon.PerPage'` | Texto ou chave de i18n após o número do tamanho da página, por exemplo `/ Página` |
| `totalItemsKey1` | `ReactNode` | `'~HxCommon.TotalItems1'` | Texto ou chave de i18n antes da contagem total de itens, por exemplo `Total` |
| `totalItemsKey2` | `ReactNode` | `'~HxCommon.TotalItems2'` | Texto ou chave de i18n após a contagem total de itens, por exemplo `Itens` |
| `totalCommaKey` | `ReactNode` | `'~HxCommon.TotalComma'` | Texto ou chave de i18n entre a contagem total e o tamanho da página, por exemplo `,` |
| `loading` | `'none' \| 'start' \| 'end'` | `'none'` | Exibe um indicador giratório sobre o controle enquanto um callback de alteração está em andamento (posição `start` / `end`) |
| `onPageNumberChange` | `($model, data, context) => Promise<void>` | — | Callback assíncrono na alteração de página; a alteração é revertida se ele rejeitar |
| `onPageSizeChange` | `($model, data, context) => Promise<void>` | — | Callback assíncrono na alteração do tamanho de página; a alteração é revertida se ele rejeitar |
| `onPageChanged` | `($model, data, context) => Promise<void>` | — | Disparado uma vez após uma alteração de número de página/tamanho ter sido aplicada e gravada de volta; erros são registrados em log e nunca revertem a alteração |

## Notas de renderização

O botão de página anterior fica desabilitado na página 1; o botão de próxima página não é renderizado na última página. O total de itens é renderizado com o formato de separador de milhar `nf0`.

## Callbacks de alteração

`onPageNumberChange` / `onPageSizeChange` recebem um **snapshot simples** dos dados internos de paginação como `data`. Mutar `totalPages` / `totalItems` no snapshot dentro do callback é a forma suportada de refletir resultados do servidor — campos alterados são gravados automaticamente de volta em `$model` e o controle se repinta. Um callback de tamanho de página também pode redefinir `pageNumber` (por exemplo, voltar à página 1 após alterar o tamanho); mutar o próprio campo que disparou a alteração não tem efeito. Quando a promise retornada rejeita, o campo disparador é revertido para seu valor anterior tanto no modelo interno quanto em `$model`.

Enquanto um callback está em andamento, o controle bloqueia novas interações com um overlay de tamanho total (incluindo cliques do mouse). A prop `loading` só controla se o indicador giratório fica visível durante essa janela — o bloqueio de interação se aplica em todos os modos. A entrada de teclado em um popup já aberto não é coberta pelo overlay.

`onPageChanged` é disparado após `onPageNumberChange` / `onPageSizeChange` ter sido resolvido e o snapshot (possivelmente mutado) ter sido gravado de volta em `$model`, uma vez por interação bem-sucedida. Diferentemente dos outros dois callbacks, sua rejeição não reverte nada — a alteração permanece aplicada e o erro é registrado no console. Use-o para trabalho de acompanhamento que não deve vetar a alteração, como atualizar o corpo de uma tabela vinculado ao mesmo modelo de paginação (o `HxTable` conecta a atualização do seu corpo por meio desse callback).

## Renderização condicional

- Os botões anterior/próximo e o menu suspenso de número de página são renderizados apenas quando `totalPages > 1`.
- O seletor de tamanho de página é renderizado quando a lista mesclada de tamanhos tem mais de uma entrada. Com exatamente uma entrada, `showPageSize` exibe o tamanho como texto somente leitura.
- O rótulo de vírgula total é renderizado apenas quando existe um elemento de tamanho de página.

## Modelo interno (`HxPaginationData`)

| Campo | Tipo | Descrição |
|-------|------|-------------|
| `pageSize` | `number` | Itens por página |
| `pageNumber` | `number` | Página atual (base 1) |
| `totalPages` | `number` | Contagem total de páginas |
| `totalItems` | `number` | Contagem total de itens |

> **Não anexe ouvintes `ERO.on` aos campos de dados de paginação.** O componente sincroniza seu estado interno de página e o modelo em várias etapas a cada alteração, então ouvintes de campo receberiam vários eventos por interação e observariam valores intermediários. Reaja às alterações de paginação por meio de `onPageNumberChange` / `onPageSizeChange` em vez disso — eles disparam uma vez por interação, após o modelo ter sido gravado, e sua rejeição provoca uma reversão para o valor anterior.

## Utilitário

```ts
import { readPaginationData } from '@hxbl/components';

// Reads $model.$field (with the optional `read` mapper) and normalizes it
readPaginationData({ $model, $field: 'pagination', allowedPageSizes: [20] }, context);
// => { pageSize: 20, pageNumber: 1, totalPages: 1, totalItems: ... }
```

## Configuração global

```ts
import { configHxPagination } from '@hxbl/components';
configHxPagination({ allowedPageSizes: [20], showPageSize: false, gapX: 'xs' });
```

## Seletor de tamanho de página

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxPagination} from '@hxbl/components';

const model = ERO.reactive({pageNumber: 1, pageSize: 10, totalPages: 20, totalItems: 200});

export default () => (
	<HxPagination
		$model={model}
		allowedPageSizes={[10, 20, 50]}
		showPageSize
		onPageNumberChange={async () => void 0}
	/>
);
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxPagination} from '@hxbl/components';

const model = ERO.reactive({pageNumber: 1, pageSize: 10, totalPages: 8, totalItems: 80});

export default () => (
	<HxPagination $model={model} onPageNumberChange={async () => void 0}/>
);
```
