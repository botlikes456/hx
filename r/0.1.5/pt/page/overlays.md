# Overlays

Nós de overlay descrevem modelos de `HxOverlay`, `HxDialog`, `HxDrawer`, `HxAlert` e `HxToast`. Eles não ficam visíveis até serem exibidos. Todo modelo é registrado por um id de string único; `validatePage` reporta ids duplicados.

## Modelos e handles nomeados

- Construtores diretos aceitam um `id` explícito: `dialog({id: 'edit', ...}, children)`.
- Atalhos de handle nomeado fixam o id no nome do método: `dialog.edit(options, children?)` registra o id `'edit'`, `drawer.filters(...)` registra `'filters'` e `overlay.detail(...)` registra `'detail'`.
- Handles base de alert e toast funcionam da mesma maneira: `alert.confirm(...)` e `toast.notice(...)` registram esses nomes de método.
- Handles de alert e toast predefinidos usam métodos aninhados: `alert.question.deleteConfirm(...)` registra o id `'deleteConfirm'`, `toast.info.infoToast(...)` registra o id `'infoToast'`. Criar um alias do preset preserva o comportamento: `const infoToast = toast.info; infoToast.customHandle(...)`.
- Chamadas diretas de preset (por exemplo `alert.question({...})` ou `toast.success({...})`) ainda exigem um `id` único explícito para que múltiplas instâncias nunca colidam.

Acione modelos a partir de handlers de eventos, cujo terceiro argumento é o `HxContext`:

```ts
button('Edit', {
	$events: {
		onClick: (_event, model, context) => context.overlay.show('edit', model)
	}
});

dialog.edit({width: 'md', hideOnEscape: true}, [
	input({$field: 'name', $label: 'Name'}),
	button('Save', {
		$events: {
			onClick: (_event, _model, context) => findClosestHxOverlayInstance(context)?.hide(() => (void 0))
		}
	})
]);
```

- `context.overlay.show(id, model)` renderiza o modelo e passa `model` ao seu conteúdo. O modelo é interposto no conteúdo, então nós de página dentro de um overlay podem omitir `$model` e vincular `$field` relativo ao modelo exibido.
- Oculte de fora com `context.overlay.hide(instanceHandle, callback?)` usando o handle nativo de instância passado ao callback de exibição.
- Para ações de fechamento renderizadas dentro do conteúdo do overlay, importe `findClosestHxOverlayInstance` de `@hxbl/components` e chame `findClosestHxOverlayInstance(context)?.hide(...)`. Ele percorre a hierarquia de contextos até a instância de overlay mais próxima, então só funciona dentro do conteúdo de overlay e retorna `undefined` fora de overlays; não o use como substituto geral do handle nativo de instância.

Nós de overlay aceitam grupos DOM e `$tooltip` onde seu conteúdo renderizado os suporta, e `$model` está disponível no nó modelo. Eles não herdam os tokens de tamanho/espaçamento de `HxCommonProps`.

## `overlay`

Construtor: `overlay({id, role, ...options}, children?)` ou `overlay.<handle>({role, ...options}, children?)`. `id` e `role` são obrigatórios na fábrica base; o atalho de handle fornece `id`.

Modelo de overlay base com um role explícito. Campos:

| Opção | Tipo | Descrição |
| --- | --- | --- |
| `id` | `string` | Id único obrigatório do modelo em chamadas diretas. |
| `role` | `HxOverlayRole` | Role obrigatório: `alert`, `dialog`, `drawer-top`/`drawer-left`/`drawer-right`/`drawer-bottom`, `toast-tl`/`toast-tr`/`toast-br`/`toast-bl`. |
| `width` | `HxSize` | Token de largura do overlay. |
| `maxHeight` | `HxSize` | Token de altura máxima do overlay. |
| `autoGrabFocus` | `boolean` | Captura o foco ao abrir. |
| `zIndex` | `number` | Ordem de empilhamento do portal. |
| `hideOnClickBackdrop` | `boolean` | Fecha ao clicar no backdrop. |
| `hideOnEscape` | `boolean` | Fecha com Escape. |
| `tabTrap` | `boolean` | Prende o foco do teclado dentro do overlay. |

Os filhos aceitam conteúdo de página e recebem o modelo exibido. Grupos DOM e `$tooltip` se aplicam ao contêiner de conteúdo do overlay.

```ts
overlay.detail({role: 'dialog', width: 'md', hideOnEscape: true}, [
	flex.vertical({gapY: 'sm'}, [label({$field: 'name'}), button('Close', {$events: {onClick: close}})])
]);
```

## `dialog`

Construtor: `dialog({id, ...options}, children?)` ou `dialog.<handle>({...options}, children?)`. `id` é obrigatório em chamadas diretas.

Modelo de diálogo modal com role `"dialog"`. Renderiza `HxDialog` e aceita `width`, `maxHeight`, `autoGrabFocus`, `zIndex`, `hideOnClickBackdrop`, `hideOnEscape` e `tabTrap`. Os filhos recebem o modelo exibido; grupos DOM e `$tooltip` se aplicam ao contêiner de conteúdo do diálogo.

```ts
dialog.edit({width: 'md', hideOnClickBackdrop: true}, [
	flex.vertical({gapY: 'sm'}, [
		input({$field: 'name', $label: 'Name'}),
		button('Save', {$events: {onClick: save}})
	])
]);
```

## `drawer`

Construtor: `drawer({id, position?, ...options}, children?)` ou `drawer.<handle>({position?, ...options}, children?)`. `id` é obrigatório em chamadas diretas.

Modelo de gaveta de borda renderizado com `HxDrawer`. Aceita os mesmos campos de exibição de `dialog` mais `position`:

| Opção | Tipo | Padrão | Descrição |
| --- | --- | --- | --- |
| `position` | `'top' \| 'right' \| 'bottom' \| 'left'` | `'right'` | Borda da gaveta. |

```ts
drawer.filters({position: 'bottom', width: 'lg', hideOnClickBackdrop: true}, [
	flex.horizontal({gapX: 'md'}, [label('Filters'), button('Apply', {color: 'primary'})])
]);
```

## `alert`

Construtores: `alert({id, kind, message, ...options})`, `alert.<handle>({kind, message, ...options})`, preset `alert.<preset>({id, message, ...options})` e handle de preset `alert.<preset>.<handle>({message, ...options})`.

Modelo de overlay de alerta: `HxAlert` base ou as variantes predefinidas `HxInfoAlert`, `HxSuccessAlert`, `HxWarnAlert`, `HxErrorAlert` e `HxQuestionAlert`. Os presets são `info`, `success`, `warn`, `error` e `question`. Chamadas diretas exigem `id`; métodos de handle base e de preset nomeado usam o nome do método como id.

| Opção | Tipo | Descrição |
| --- | --- | --- |
| `id` | `string` | Id único obrigatório em chamadas diretas. |
| `kind` | `HxCalloutKind \| conteúdo de página` | Tipo predefinido ou ícone personalizado; obrigatório na fábrica base. |
| `message` | conteúdo de página | Mensagem principal obrigatória. |
| `leadingFooter`, `tailingFooter` | conteúdo de página | Botões de rodapé personalizados; apenas fábrica base. |
| `confirm` | função | Callback OK nos presets `info`, `success`, `warn` e `error`. |
| `yes` | função | Callback de confirmação obrigatório em `alert.question`. |
| `no` | função | Callback de cancelamento opcional em `alert.question`. |
| `width`, `autoGrabFocus`, `zIndex`, `tabTrap` | campos de exibição de overlay | Opções de tamanho, foco e empilhamento. |

A dispensa do alerta usa a semântica do componente: alerta não fecha em clique no backdrop ou Escape. As variantes predefinidas substituem rodapés construídos à mão. Use `alert.question` para confirmações.

```ts
alert.question.deleteConfirm({
	width: 'sm',
	message: 'Delete this order?',
	yes: (_event, model) => remove(model),
	no: () => (void 0)
});
```

## `toast`

Construtores: `toast({id, type, message, ...options})`, `toast.<handle>({type, message, ...options})`, preset `toast.<preset>({id, message, ...options})` e handle de preset `toast.<preset>.<handle>({message, ...options})`.

Modelo de notificação de toast: `HxToast` base ou as variantes predefinidas `HxInfoToast`, `HxSuccessToast`, `HxQuestionToast`, `HxWarnToast` e `HxErrorToast`. Os presets são `info`, `success`, `question`, `warn` e `error`. Chamadas diretas exigem `id`; métodos de handle usam o nome do método como id.

| Opção | Tipo | Padrão | Descrição |
| --- | --- | --- | --- |
| `id` | `string` | obrigatório em chamadas diretas | Id único. |
| `type` | `HxCalloutKind \| conteúdo de página` | — | Tipo predefinido ou ícone personalizado na fábrica base. |
| `message` | conteúdo de página | — | Mensagem obrigatória. |
| `position` | `'top-left' \| 'top-right' \| 'bottom-left' \| 'bottom-right'` | `'top-right'` | Canto do toast. |
| `dismissDelay` | `boolean \| number` | — | Alternância ou atraso de dispensa automática. |
| `onDismissed` | função | — | Callback de dispensa. |
| `leadingFooter`, `tailingFooter` | conteúdo de página | — | Rodapés personalizados; apenas fábrica base. |
| `zIndex` | `number` | — | Ordem de empilhamento do portal. |

Toasts predefinidos renderizam um botão Dispensar. `info`, `success`, `question` e `warn` fazem dispensa automática por padrão; `error` permanece aberto. Toast não suporta as props comuns de layout.

```ts
toast.success.saved({message: 'Order saved'});
toast.error.saveFailed({message: 'Could not save the order'});
```

Toast não tem os campos `width`/`maxHeight`/`hideOnClickBackdrop`/`hideOnEscape`/`tabTrap`/`autoGrabFocus`. Veja [Overlay](/components/overlay), [Alert](/components/alert) e [Toast](/components/toast).

#### Demo: overlays

```tsx
import {ERO} from '@hxbl/data';
import {findClosestHxOverlayInstance, type HxContext} from '@hxbl/components';
import {alert, button, dialog, flex, input, label, page, renderPage, toast} from '@hxbl/page';

const model = ERO.reactive({
	customer: {name: 'Ada Lovelace', email: 'ada@example.com'},
	lastAction: 'None'
});

const show = (id: string) => (_event: unknown, boundModel: unknown, context: HxContext) => {
	context.overlay.show(id, (boundModel ?? model) as never);
};

const record = (name: string) => (_event: unknown, boundModel: unknown) => {
	if (boundModel != null) {
		const target = boundModel as {lastAction?: string};
		target.lastAction = name;
	}
};

export default () => renderPage(
	page.flex.vertical({gapY: 'md', paddingX: 'md', paddingY: 'md', $model: model}, [
		flex.horizontal({gapX: 'sm', wrap: true, alignItems: 'center'}, [
			button('Edit customer', {$events: {onClick: show('edit')}}),
			button('Delete', {color: 'danger', $events: {onClick: show('deleteConfirm')}}),
			button('Show toast', {variant: 'outline', $events: {onClick: show('savedToast')}})
		]),
		flex.horizontal({gapX: 'sm', alignItems: 'center'}, [
			label('Last action:'),
			label({$field: 'lastAction', color: 'success', opaque: true, paddingX: 'sm', borderRadius: 'sm'})
		]),
		dialog.edit({width: 'md', hideOnClickBackdrop: true, hideOnEscape: true}, [
			flex.vertical({gapY: 'sm'}, [
				input({$field: 'customer.name', $label: 'Name'}),
				input({$field: 'customer.email', $label: 'Email'}),
				flex.horizontal({gapX: 'sm', justifyContent: 'end'}, [
					button('Cancel', {
						variant: 'ghost',
						$events: {onClick: (_event, _model, context) => findClosestHxOverlayInstance(context)?.hide(() => (void 0))}
					}),
					button('Save', {
						color: 'primary',
						$events: {onClick: (_event, _model, context) => findClosestHxOverlayInstance(context)?.hide(() => (void 0))}
					})
				])
			])
		]),
		alert.question.deleteConfirm({
			width: 'sm',
			message: label('Delete this customer?'),
			yes: record('deleted'),
			no: record('kept')
		}),
		toast.success.savedToast({message: label('Customer saved'), onDismissed: record('toast dismissed')})
	])
);
```
