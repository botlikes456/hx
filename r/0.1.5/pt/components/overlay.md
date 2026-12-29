# Overlay

## Uso básico

Componente de overlay base — sistema de modal/drawer/toast baseado em portal. O conteúdo é renderizado em `document.body` por meio de uma raiz de portal. Normalmente consumido pelos componentes de nível superior (`HxAlert`, `HxToast`, `HxDialog`, `HxDrawer`).

Overlays exigem o `HxOverlayProvider` na árvore; o `HxRoot` já o inclui. Todo overlay é um **modelo**: `id` é obrigatório, o componente não renderiza nada até `useHxOverlay().show(id, $model)` ser chamado, e o mesmo id pode ser exibido repetidamente para produzir instâncias simultâneas. O posicionamento e as animações de deslizamento usam propriedades lógicas, então em direção RTL drawers e toasts espelham para a borda oposta.

```tsx
const overlay = useHxOverlay();

// Register the template
<HxDialog id="profile-dialog" width="md" hideOnClickBackdrop hideOnEscape>
  <h2>Dialog Title</h2>
  <p>Content here</p>
</HxDialog>

// Open it
overlay.show('profile-dialog', form);

// Thin wrappers
<HxDrawer id="side-drawer" position="right" width="xs">...</HxDrawer>
<HxToast id="saved-toast" message="Saved" />
```

## Props

| Prop | Tipo | Padrão | Descrição |
|------|------|---------|-------------|
| `id` | `string` | — | **Obrigatório.** Id do modelo usado por `show()` |
| `role` | `HxOverlayRole` | — | Tipo de overlay (veja abaixo) |
| `width` | `HxSize` (`'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'`) | — | Largura do conteúdo |
| `maxHeight` | `HxSize` (`'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'`) | — | Altura máxima do conteúdo |
| `zIndex` | `number` | `1000` | z-index CSS. O padrão (e o valor definido via `configHxOverlay`) é limitado a no mínimo `10`; uma prop `zIndex` por instância é usada como está |
| `hideOnClickBackdrop` | `boolean` | config (`false`) | Fecha o overlay ao clicar no backdrop |
| `hideOnEscape` | `boolean` | config (`false`) | Fecha o overlay com a tecla Escape |
| `autoGrabFocus` | `boolean` | `true` | Ao abrir, foca `[data-hx-first-element]` (ou o primeiro elemento focável); recorre ao contêiner de conteúdo quando nada é focável |
| `tabTrap` | `boolean` | `true` | Mantém o ciclo `Tab` / `Shift+Tab` dentro do overlay |

## Exibição e ocultação programáticas

```tsx
const overlay = useHxOverlay();
overlay.show('confirm', model, handle => {
  // Called once after the instance is mounted; capture the handle here
});
```

- O callback de exibição é executado **uma vez**, depois que a instância é montada e seu portal existe no DOM, mas antes que a animação de abertura termine.
- `hide(handle, callback)` é aceito quando o overlay está na tela. O callback recebe `accepted: boolean` — `true` apenas para a ocultação que realmente inicia a saída; uma ocultação emitida durante o quadro de montagem (por exemplo, de dentro do callback de exibição) é rejeitada com um aviso no console e `accepted` é `false`. Valide os dados **antes** de chamar `show()` em vez de abrir e fechar imediatamente.
- Dentro do conteúdo do overlay, `useHxOverlayInstance().hide(callback)` segue a mesma regra; a partir de qualquer contexto hx ele também é alcançável como `findClosestHxOverlayInstance(useHxContext())?.hide(callback)`. Passe `AnyUtils.noop` (exportado pelo pacote) quando o resultado não for necessário.

## Foco e teclado

Um overlay aberto controla o teclado:

- O contêiner de conteúdo e o backdrop são focáveis programaticamente (`tabindex="-1"`), então clicar em uma área vazia mantém o foco dentro do overlay.
- `Escape` fecha o overlay (quando `hideOnEscape` está ativado), esteja o foco no conteúdo, no backdrop ou em qualquer controle interno.
- A **raiz do portal** implementa a contenção de `Tab` / `Shift+Tab` (não o contêiner de conteúdo). A partir do backdrop, eles entram em `[data-hx-first-element]` (ou no primeiro elemento focável) para frente, e no último elemento focável para trás.
- Ao fechar, o foco retorna ao elemento que estava focado quando o overlay abriu, desde que ainda esteja no documento. O `HxToast` não realiza essa restauração.
- O `HxToast` desativa ambos (`autoGrabFocus={false} tabTrap={false}`).

## Valores de role

| Role | Comportamento |
|------|----------|
| `'alert'` | Modal centralizado com backdrop |
| `'dialog'` | Modal centralizado com backdrop |
| `'drawer-left'` | Desliza a partir da esquerda |
| `'drawer-right'` | Desliza a partir da direita |
| `'drawer-top'` | Desliza a partir do topo |
| `'drawer-bottom'` | Desliza a partir da parte inferior |
| `'toast-tl'` | Fixo, canto superior esquerdo |
| `'toast-tr'` | Fixo, canto superior direito |
| `'toast-bl'` | Fixo, canto inferior esquerdo |
| `'toast-br'` | Fixo, canto inferior direito |

## Componentes invólucro

| Componente | Role escrito | Prop extra |
|-----------|--------------|------------|
| `HxDialog` | `role="dialog"` | — |
| `HxDrawer` | mapeado de `position` | `position: 'top' \| 'right' \| 'bottom' \| 'left'` (padrão `'right'`, ou `drawerPosition` da config) |

As props de `HxDialog` / `HxDrawer` omitem `role`.

## Subcomponentes

| Componente | Papel |
|-----------|------|
| `HxOverlayBackdrop` | Backdrop com a transição animada; controla o bloqueio de rolagem do body (ignorado para roles de toast) |
| `HxOverlayContent` | Contêiner de conteúdo; realiza foco automático e restauração de foco |
| `HxOverlayPortal` | Renderiza uma instância de overlay em `document.body` |
| `HxOverlayPortalRoot` | Destino do portal por instância; também controla a contenção de Tab |
| `HxOverlayInternalContextProvider` | Contexto no nível da instância: `hide`, `hideComplete`, `onHide` / `offHide` |

O estado observável do ciclo de vida é escrito em `data-hx-overlay-state` no backdrop: `hidden → prepare → active → hide`. Não existe exportação `HxOverlayInternalProvider` nem máquina de estados `entering → entered → exiting → exited`.

## Eventos DOM nativos

Os componentes de backdrop e conteúdo aceitam apenas props de atributos de dados, não handlers de eventos padrão. O comportamento do overlay é controlado por props; o `HxToast` aceita adicionalmente `onDismissed`.

## Configuração global

```ts
import { configHxOverlay } from '@hxbl/components';
configHxOverlay({
  zIndex: 1000,               // min 10
  hideOnClickBackdrop: false,
  hideOnEscape: false,
  toastDismissDelay: 5000,    // min 2000
  toastPosition: 'top-right',
  drawerPosition: 'right'
});
```

## Conteúdo personalizado

#### Demo: advanced

```tsx
import {useRef} from 'react';
import {ERO} from '@hxbl/data';
import {HxButton, HxDialog, HxFlex, HxInput, HxLabel, HxPanel, useHxOverlay} from '@hxbl/components';

const model = ERO.reactive({name: ''});

export default () => {
	const overlay = useHxOverlay();
	const handle = useRef<Parameters<ReturnType<typeof useHxOverlay>['hide']>[0] | null>(null);
	const close = () => handle.current && overlay.hide(handle.current, () => void 0);
	return <>
		<HxButton text="Open form dialog" onClick={() => {
			overlay.show('demo-dialog-form', model, instance => {
				handle.current = instance;
			});
		}}/>
		<HxDialog id="demo-dialog-form" width="sm">
			<HxPanel title="Rename" bodyGapY="sm">
				<HxLabel text="New name" gCols={12}/>
				<HxInput $model={model} $field="name" gCols={12}/>
				<HxFlex justifyContent="end" gapX="sm" gCols={12}>
					<HxButton text="Cancel" variant="outline" onClick={close}/>
					<HxButton text="Save" onClick={close}/>
				</HxFlex>
			</HxPanel>
		</HxDialog>
	</>;
};
```


#### Demo: basic

```tsx
import {useRef} from 'react';
import {ERO} from '@hxbl/data';
import {HxButton, HxDialog, HxLabel, useHxOverlay} from '@hxbl/components';

const model = ERO.reactive({});

export default () => {
	const overlay = useHxOverlay();
	const handle = useRef<Parameters<ReturnType<typeof useHxOverlay>['hide']>[0] | null>(null);
	return <>
		<HxButton text="Open dialog" onClick={() => {
			overlay.show('demo-dialog', model, instance => {
				handle.current = instance;
			});
		}}/>
		<HxDialog id="demo-dialog" width="sm" hideOnClickBackdrop hideOnEscape>
			<div style={{display: 'flex', flexDirection: 'column', gap: 12, padding: 20}}>
				<HxLabel text="Dialog content"/>
				<HxButton text="Close" onClick={() => {
					handle.current && overlay.hide(handle.current, () => void 0);
				}}/>
			</div>
		</HxDialog>
	</>;
};
```
