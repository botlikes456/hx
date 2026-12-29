# Alert

## Uso básico

Diálogo modal de alerta com ícone específico por tipo, mensagem e rodapé. Baseado em `HxOverlay`.

Um alerta é um **modelo**: dê a ele um `id`, renderize-o uma vez e depois abra-o com `useHxOverlay().show(id, $model)`. Nada é renderizado até `show` ser chamado.

```tsx
const overlay = useHxOverlay();

// Template (render anywhere once)
<HxAlert
  id="save-alert"
  kind="info"
  message="Record saved successfully."
  tailingFooter={<HxButton text="OK" onClick={close} />}
/>

// Open it
overlay.show('save-alert', form);
```

`kind` seleciona o ícone e a cor; um `HxAlert` simples renderiza **nenhum botão**, a menos que você passe `leadingFooter` / `tailingFooter`.

## Alerta de pergunta

```tsx
<HxAlert
  id="delete-alert"
  kind="question"
  message="Delete this item?"
  leadingFooter={<HxButton text="No" variant="outline" onClick={close} />}
  tailingFooter={<HxButton text="Yes" color="danger" onClick={handleDelete} />}
/>
```

## Variantes predefinidas

```tsx
// Single OK button
<HxInfoAlert id="info" message="Information message" confirm={close} />
<HxSuccessAlert id="success" message="Done!" confirm={close} />
<HxWarnAlert id="warn" message="Warning!" confirm={close} />
<HxErrorAlert id="error" message="Failed!" confirm={close} />

// Yes / No buttons
<HxQuestionAlert id="question" message="Are you sure?" yes={handleYes} no={handleNo} />
```

Todos os callbacks recebem `(event, $model, context)` e o alerta se fecha após o callback ser executado. `yes` é obrigatório; `no` é opcional.

## Props

| Prop | Tipo | Padrão | Descrição |
|------|------|---------|-------------|
| `id` | `string` | — | **Obrigatório.** Id do modelo usado por `show()` |
| `kind` | `'info' \| 'success' \| 'question' \| 'warn' \| 'error' \| ReactNode` | — | Tipo do alerta, ou um elemento de ícone personalizado |
| `message` | `ReactNode` | — | Mensagem do corpo do alerta |
| `leadingFooter` | `ReactNode` | — | Conteúdo do rodapé à esquerda |
| `tailingFooter` | `ReactNode` | — | Conteúdo do rodapé à direita |

As variantes predefinidas adicionam:

| Variante | Prop | Tipo |
|---------|------|------|
| `HxInfoAlert` / `HxSuccessAlert` / `HxWarnAlert` / `HxErrorAlert` | `confirm` | `(ev, $model, context) => void` |
| `HxQuestionAlert` | `yes` (obrigatório), `no` | `(ev, $model, context) => void` |

`HxAlertProps` omite `role`, `maxHeight`, `hideOnClickBackdrop`, `hideOnEscape` e `children` das props de overlay. `width` é aceito pelo tipo, mas sempre forçado para `"sm"`. Clique no backdrop e Escape não fecham um alerta.

## Mapeamentos de tipo

| `kind` | Ícone | Cor | Botões |
|--------|------|--------|---------|
| `'info'` | `Info` | `info` (azul) | nenhum em `HxAlert` simples; OK em `HxInfoAlert` |
| `'success'` | `Success` | `success` (verde) | OK em `HxSuccessAlert` |
| `'warn'` | `Exclamation` | `warn` (laranja) | OK em `HxWarnAlert` |
| `'error'` | `Error` | `danger` (vermelho) | OK em `HxErrorAlert` |
| `'question'` | `Question` | `info` (azul) | Sim / Não em `HxQuestionAlert` |

## Confirmação

#### Demo: advanced

```tsx
import {useRef} from 'react';
import {ERO} from '@hxbl/data';
import {HxAlert, HxButton, useHxOverlay} from '@hxbl/components';

const model = ERO.reactive({});

export default () => {
	const overlay = useHxOverlay();
	const handle = useRef<Parameters<ReturnType<typeof useHxOverlay>['hide']>[0] | null>(null);
	const close = () => handle.current && overlay.hide(handle.current, () => void 0);
	return <>
		<HxButton text="Delete record" color="danger" onClick={() => {
			overlay.show('demo-alert-confirm', model, instance => {
				handle.current = instance;
			});
		}}/>
		<HxAlert id="demo-alert-confirm" kind="question" message="Delete this record? This cannot be undone."
			tailingFooter={<>
				<HxButton text="Cancel" variant="outline" onClick={close}/>
				<HxButton text="Delete" color="danger" onClick={close}/>
			</>}/>
	</>;
};
```


#### Demo: basic

```tsx
import {useRef} from 'react';
import {ERO} from '@hxbl/data';
import {HxAlert, HxButton, useHxOverlay} from '@hxbl/components';

const model = ERO.reactive({});

export default () => {
	const overlay = useHxOverlay();
	const handle = useRef<Parameters<ReturnType<typeof useHxOverlay>['hide']>[0] | null>(null);
	return <>
		<HxButton text="Show alert" onClick={() => {
			overlay.show('demo-alert', model, instance => {
				handle.current = instance;
			});
		}}/>
		<HxAlert
			id="demo-alert"
			kind="info"
			message="Record saved successfully."
			tailingFooter={<HxButton text="OK" onClick={() => {
				handle.current && overlay.hide(handle.current, () => void 0);
			}}/>}
		/>
	</>;
};
```
