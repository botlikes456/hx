# Runtime e validação

Os construtores apenas constroem dados simples. O runtime valida a árvore e a renderiza em elementos React HX. Os pontos de entrada públicos são exportados pela raiz do pacote junto com os tipos de nó e a classe `HxPageRuntime`.

## Renderização

### `renderRoot(node, initializer?)`

Valida a árvore, renderiza-a e envolve o resultado em `HxRoot`, então o elemento retornado pode ser montado diretamente sem configuração adicional de provedores. O nó raiz deve ser um nó `$hx-flex` ou `$hx-grid` (use `page.flex` ou `page.grid` para marcá-lo como raiz da página).

```tsx
import {page, button, renderRoot} from '@hxbl/page';
import {createRoot} from 'react-dom/client';

const element = renderRoot(page.flex.vertical({gapY: 'md'}, [button('Save')]));
createRoot(document.getElementById('root')!).render(element);
```

### `renderPage(node, initializer?)`

Valida a árvore e a renderiza sem envolvê-la em `HxRoot`. Use-o quando a aplicação já fornece um `HxRoot` (por exemplo dentro de um shell de app ou das demos da documentação). Tanto `renderRoot` quanto `renderPage` aceitam [`PageInitOptions`](#page-initialization) opcional. Quando a árvore é inválida eles retornam um elemento `<pre>` em vez de lançar exceção; o texto do elemento lista todo problema de validação como linhas numeradas `Path=..., Message=...`:

```text
1. Path=$hx-flex[0] > $hx-button, Message=Property[text] must be a non-empty string, a page node or a React element.
```

A renderização percorre a árvore recursivamente: nós de página despacham para o renderizador registrado de seu `$nodeType`, arrays e slots de conteúdo são renderizados recursivamente, e nós React passam sem alteração.

### Inicialização de página

`renderRoot(node, initializer?)` e `renderPage(node, initializer?)` aceitam um objeto `PageInitOptions` para configuração assíncrona no nível da página:

| Opção | Tipo | Comportamento |
| --- | --- | --- |
| `authorize` | `() => Promise<PageAuthorization>` | Opcional. Resolve a autorização atual, passada para a busca do modelo. |
| `params` | `() => PageParameters` | Opcional. Lê parâmetros de página de forma síncrona, passados para a busca do modelo. |
| `model` | `(params?, auth?) => Promise<M extends object>` | Opcional. Busca o modelo da página; o resultado é anexado como `$model` da raiz antes da renderização. |
| `ReadyPage` | `FC<ReadyPageProps>` | Opcional. Renderiza `{page}` enquanto a inicialização está pendente. |
| `ErrorPage` | `FC<ErrorPageProps>` | Opcional. Renderiza `{page, error, reload}` quando `authorize`, `params` ou `model` lança exceção; chamar `reload()` redefine e tenta novamente a inicialização. |
| `Page` | `FC<PageProps>` | Invólucro avançado opcional que substitui o `PageWithHxRoot` padrão (para `renderRoot`) ou `PageWithoutHxRoot` (para `renderPage`); recebe `{page, options}`. |

```tsx
import {ERO} from '@hxbl/data';
import {page, input, label, renderPage} from '@hxbl/page';

const tree = page.flex.vertical({gapY: 'md', $model: ERO.reactive({name: ''})}, [
	label({$field: 'name'}),
	input({$field: 'name'})
]);

const element = renderPage(tree, {
	authorize: () => authService.current(),
	params: () => ({orderId: 'SO-1001'}),
	model: async (params, auth) => {
		await Promise.resolve();
		return api.loadOrder(params.orderId, auth);
	},
	ReadyPage: () => label('Loading...'),
	ErrorPage: ({error, reload}) => button('Retry', {
		$events: {onClick: reload}
	})
});
```

A inicialização roda quando a página é montada e é redefinida/reexecutada sempre que a prop `page` muda. `authorize`, `params` e `model` rodam nessa ordem; uma falha define o estado de erro e renderiza `ErrorPage` em vez da página. A validação roda antes da inicialização, então uma página cujos descendentes vinculam `$field` deve carregar um `$model` raiz de placeholder (como acima) ou desabilitar a validação.

## Validação

### `validatePage(tree)`

Valida qualquer árvore produzida por construtores ou escrita como dados simples e coleta todo problema em vez de lançar exceção. O coletor retornado tem `result()`:

```ts
import {validatePage} from '@hxbl/page';

const {valid, errors} = validatePage({
	$nodeType: '$hx-flex',
	direction: 'dir-y',
	$children: [{$nodeType: '$hx-button'}]
}).result();

// valid === false
// errors === [{
//   path: '$hx-flex[0] > $hx-button',
//   message: 'Property[text] must be a non-empty string, a page node or a React element.'
// }]
```

Um nó sem `$nodeType` reporta o próprio caminho do nó:

```ts
validatePage({
	$nodeType: '$hx-flex',
	direction: 'dir-y',
	$children: [{type: '$hx-button'}]
}).result();
// errors[0] === {path: '$hx-flex[0]', message: 'Node.$nodeType must be a non-empty string.'}
```

A forma do resultado é:

```ts
interface PageContentNodeValidationResult {
	readonly valid: boolean;
	readonly errors: readonly {readonly path: string; readonly message: string;}[];
}
```

Os caminhos identificam o nó e o campo que falharam: o caminho raiz é o `$nodeType` da raiz; os filhos são endereçados como `parent[index] > $hx-child`; campos aninhados usam `parent.field` ou `parent > $tooltip > $hx-child`.

Verificações de validação:

- Forma do nó e presença/registro de `$nodeType`; tipos de nó desconhecidos reportam `Unknown node type "..."`.
- Campos obrigatórios, tipos de campo, valores de enum, valores literais e valores de conteúdo (strings não vazias, nós de página, nós React, arrays).
- Estado reativo, regras de alteração, regras de validação, chaves/posições/atrasos de tooltip, grupos DOM (`$attrs`/`$style`/`$events`) e campos with-label/with-check.
- Vinculação de modelo: `$model` é obrigatório a menos que um contêiner ancestral o forneça por propagação de modelo; `$field` é obrigatório em nós de formulário de campo único.
- Ids de modelo de overlay: os ids devem ser únicos em toda a árvore de página (a menos que o mesmo objeto de nó seja referenciado duas vezes, o que ainda é rejeitado como duplicado), ignorando dados de modelo e elementos React durante a caminhada.

### Chaves de configuração

A validação e a mensagem de console de orientação de IA `[hx-page]` estão habilitadas por padrão fora de produção e desabilitadas em produção (`NODE_ENV=production` ou `import.meta.env.PROD` / `MODE=production`). Em produção, `validatePage(tree).result()` retorna `{valid: true, errors: []}` sem percorrer a árvore, e `renderPage` / `renderRoot` renderizam diretamente.

```ts
import {configHxPageAiGuidance, configHxPageValidation} from '@hxbl/page';

configHxPageValidation({enabled: true});   // force validation in production
configHxPageAiGuidance({enabled: false});  // silence console guidance
configHxPageValidation({enabled: undefined}); // restore the environment default
```

A mensagem de orientação é registrada em cada validação ou renderização, independentemente de a validação ter sucesso ou falhar, de forma independente da chave de validação.

## Exportações e tipos

A raiz do pacote (`@hxbl/page`) exporta:

- Construtores: `page`, `flex`, `grid`, `box`, `separator`, `badge`, `callout`, `basic`, `icon`, `button`, `label`, `input`, `textarea`, `checkbox`, `radio`, `mCheckbox`, `mRadio`, `select`, `mSelect`, `optionsLabel`, `datetime`, `date`, `time`, `upload`, `actions`, `buttonBar`, `pagination`, `panel`, `tabs`, `table`, `overlay`, `dialog`, `drawer`, `alert`, `toast`, `rc`, `hxc`.
- Constantes: `ICON_NAMES`.
- Runtime: `renderRoot`, `renderPage`, `validatePage`, `configHxPageValidation`, `configHxPageAiGuidance`, `HxPageRuntime`.
- Tipos: tipos de nó e opção como `PageContentNode`, `PageContentOrReactNode`, `PageContentNodeValidationResult`, `PageContentNodeValidationError`, `PageInitOptions`, `PageProps`, `ReadyPageProps`, `ErrorPageProps`, `PageAuthorization`, `PageParameters`, `FlexNode`, `GridNode`, `InputNode`, `TableNode` e os tipos de nó/opções específicos de componente.

`HxPageRuntime` é a classe por trás dos auxiliares de runtime exportados. Ela contém o registro de nós (`register(type, render, validate)`), os métodos `validatePage` / `renderPage` / `renderRoot` / `renderContent` / `renderNode`, auxiliares de fábrica de nós (`buildContentNode`, `isContentNode`, `isReactNode`, `isChildrenNodes`, `isNodeOptions`) e auxiliares compartilhados (`resolveAttrs`, `resolveDomAttrs`, `buildDomGroup`, `buildReactProps`, `renderTooltip`, `renderWithLabelTooltip`, `buildWithLabelProps`, `validateDomGroup`, `validateTooltip`, `validateContentValue`, `validateChildren`, ...). Páginas padrão não precisam chamá-la diretamente; ela é pública para integrações avançadas e trabalho com nós personalizados.

#### Demo: validation

```tsx
import {callout, flex, label, page, renderPage, validatePage} from '@hxbl/page';

const invalidResult = validatePage({
	$nodeType: '$hx-flex',
	direction: 'dir-y',
	$children: [{$nodeType: '$hx-button', text: ''}]
}).result();

const validResult = validatePage(
	page.flex.vertical([label('Valid page')])
).result();

export default () => renderPage(
	page.flex.vertical({gapY: 'sm', paddingX: 'md', paddingY: 'md'}, [
		label(`Valid tree: ${String(validResult.valid)}`),
		label(`Invalid tree: ${String(invalidResult.valid)}`),
		label(`Errors found: ${String(invalidResult.errors.length)}`),
		flex.vertical({gapY: 'xs'}, invalidResult.errors.map(error => callout.error({
			message: label(`${error.path} — ${error.message}`)
		})))
	])
);
```
