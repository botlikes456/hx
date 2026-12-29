# Toast

## Uso básico

Notificação não bloqueante com dispensa automática opcional. Baseada em `HxOverlay` com posicionamento de role toast.

Um toast é um **modelo**: dê a ele um `id`, renderize-o uma vez e depois abra-o com `useHxOverlay().show(id, $model)`.

```tsx
const overlay = useHxOverlay();

// Plain toast: no auto-dismiss by default (dismissDelay is undefined → -1)
<HxToast id="processing-toast" type="info" message="Processing..." />

// Auto-dismiss after the global default (5000 ms)
<HxToast id="saved-toast" type="success" message="Saved!" dismissDelay />

// Custom dismiss delay (ms, minimum 2000)
<HxToast id="expiry-toast" type="warn" message="Session expires soon" dismissDelay={10000} />

// Screen position (default 'top-right', or toastPosition from config)
<HxToast id="low-disk" type="warn" message="Low disk space" position="bottom-right" />

// Dismiss callback
<HxToast id="refresh-toast" type="success" message="Saved!" onDismissed={refresh} />

overlay.show('saved-toast', form);
```

## Variantes predefinidas

```tsx
<HxInfoToast id="info" message="Changes auto-saved" />
<HxSuccessToast id="success" message="Done!" />
<HxWarnToast id="warn" message="Low disk space" />
<HxErrorToast id="error" message="Upload failed" />
```

## Props

| Prop | Tipo | Padrão | Descrição |
|------|------|---------|-------------|
| `id` | `string` | — | **Obrigatório.** Id do modelo usado por `show()` |
| `type` | `'info' \| 'success' \| 'question' \| 'warn' \| 'error' \| ReactNode` | — | Tipo do toast ou ícone personalizado |
| `position` | `'top-left' \| 'top-right' \| 'bottom-left' \| 'bottom-right'` | `'top-right'` | Canto da tela em que o toast aparece |
| `message` | `ReactNode` | — | Conteúdo da mensagem do toast |
| `dismissDelay` | `boolean \| number` | — | `true` = padrão global (5000 ms); `number` = esse atraso, com mínimo de 2000 ms; `false` ou omitido = sem dispensa automática |
| `leadingFooter` | `ReactNode` | — | Conteúdo do rodapé à esquerda |
| `tailingFooter` | `ReactNode` | — | Conteúdo do rodapé à direita |
| `onDismissed` | `($model, context) => void` | — | Disparado quando o toast é dispensado — pelo botão Dispensar ou pelo atraso de dispensa (sem objeto de evento, portanto sem parâmetro `ev`). Conectado pela verificação de aceitação de ocultação, então dispara no máximo uma vez por instância de toast |

`HxToastProps` omite `role`, `width`, `maxHeight`, `hideOnClickBackdrop`, `hideOnEscape`, `tabTrap`, `autoGrabFocus` e `children`. A largura é fixada em `"md"`, e clique no backdrop / Escape nunca fecham um toast.

## Comportamentos predefinidos

| Componente | Dispensa automática | Botão padrão |
|-----------|-------------|----------------|
| `HxInfoToast` | Sim (5000 ms) | Dispensar |
| `HxSuccessToast` | Sim (5000 ms) | Dispensar |
| `HxWarnToast` | Sim (5000 ms) | Dispensar |
| `HxErrorToast` | Não | Dispensar |

As variantes predefinidas omitem `type`, `leadingFooter` e `tailingFooter`: o botão Dispensar delas não pode ser substituído.

## Atraso de dispensa

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxButton, HxToast, useHxOverlay} from '@hxbl/components';

const model = ERO.reactive({});

export default () => {
	const overlay = useHxOverlay();
	return <>
		<HxButton text="Show 10s warning" color="warn" onClick={() => overlay.show('demo-toast-warn', model)}/>
		<HxToast id="demo-toast-warn" type="warn" message="Session expires soon" dismissDelay={10000}/>
	</>;
};
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxButton, HxFlex, HxToast, useHxOverlay} from '@hxbl/components';

const model = ERO.reactive({});

export default () => {
	const overlay = useHxOverlay();
	return <>
		<HxFlex direction="dir-x" gapX="sm">
			<HxButton text="Info toast" onClick={() => overlay.show('demo-toast-info', model)}/>
			<HxButton text="Success toast" color="success" onClick={() => overlay.show('demo-toast-success', model)}/>
		</HxFlex>
		<HxToast id="demo-toast-info" type="info" message="Processing..." dismissDelay/>
		<HxToast id="demo-toast-success" type="success" message="Saved!" dismissDelay/>
	</>;
};
```
