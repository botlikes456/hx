# Popup

## Uso básico

Overlay de popup ancorado e posicionado em relação a um elemento gatilho. O ponto de entrada público é `HxPopupProvider`: ele recebe o gatilho pela prop `trigger` e o corpo do popup como `children`. O `HxPopup` em si não é exportado pelo barrel do pacote, então não o renderize diretamente.

Detecta automaticamente os limites da viewport — prefere abaixo, recorre a acima. Passe `position` / `alignTo` para forçar o posicionamento. Em RTL o alinhamento em linha é espelhado.

```tsx
// The provider renders the trigger but does not wire it: the trigger opens the popup
// through usePopupVisibleRef (outside-click / scroll handling included).
const MenuTrigger = () => {
  const triggerRef = useRef<HTMLDivElement>(null);
  const {visibleRef} = usePopupVisibleRef({elementRef: triggerRef});
  return (
    <div ref={triggerRef} style={{display: 'inline-flex'}}>
      <HxButton text="Open Menu" onClick={() => visibleRef.current.show(false, {position: 'bottom'})} />
    </div>
  );
};

<HxPopupProvider
  zIndex={2000}
  gapToEdge={5}
  sameWidthAtMinimum
  trigger={<MenuTrigger />}
>
  <HxFlex direction="dir-y">
    <HxButton text="Edit" variant="ghost" onClick={edit} />
    <HxButton text="Delete" variant="ghost" color="danger" onClick={del} />
  </HxFlex>
</HxPopupProvider>

// Match trigger width (sameWidthAtMinimum is required on the provider)
<HxPopupProvider sameWidthAtMinimum trigger={<HxInput $model={form} $field="search" />}>
  {/* Popup width >= input width */}
</HxPopupProvider>
```

## Props (HxPopupProvider)

| Prop | Tipo | Padrão | Descrição |
|------|------|---------|-------------|
| `trigger` | `ReactNode` | — | **Obrigatório.** Elemento gatilho |
| `children` | `ReactNode` | — | **Obrigatório.** Conteúdo do popup |
| `sameWidthAtMinimum` | `boolean` | — | **Obrigatório.** A largura mínima do popup acompanha a largura do gatilho; quando `false`, a opção de renderização `minWidth` é ignorada |
| `zIndex` | `number` | `2000` | z-index CSS, limitado a no mínimo `20` |
| `gapToEdge` | `number` | `5` | Distância mínima entre o popup e a borda da **viewport** (px), limitada a no mínimo `2` |
| `steady` | `ReactNode` | — | Filhos em estado estável que persistem mesmo quando o popup está fechado (por exemplo, carregadores de dados) |

Atributos de dados (diferentes de `data-hx-popup` / `data-hx-popup-state`) são repassados para a raiz do popup.

## Opções de renderização (HxPopupRenderOptions)

Passadas para `show()` / `relayout()`. Estende `HxRectRange`.

| Opção | Tipo | Padrão | Descrição |
|--------|------|---------|-------------|
| `position` | `'top' \| 'bottom'` | automático | Força o popup acima / abaixo do gatilho |
| `alignTo` | `'left' \| 'right'` | automático | Força o alinhamento horizontal em relação ao gatilho. Lógico: `left` significa início em linha, então espelha em RTL |
| `minWidth` / `maxWidth` / `minHeight` / `maxHeight` | `number` | — | Restrições de tamanho. `minWidth` só se aplica quando `sameWidthAtMinimum` do provedor é `true` |

## Renderização adiada do portal

O portal do popup só é renderizado no DOM quando o popup é exibido. Quando oculto, não existem nós DOM de portal. Use `steady` para componentes que devem permanecer montados independentemente da visibilidade (por exemplo, `HxSelectOptionsHolder`).

## Máquina de estados do ciclo de vida

```
hidden → prepare → prepared → active → hide → hidden
```

A etapa `hide → hidden` é conduzida pela transição de fechamento. Um fallback baseado em tempo sempre conclui a etapa, então um popup cuja transição nunca dispara nunca fica preso em `hide`.

## Hook

`useHxPopup()` — acessível dentro do conteúdo do popup:

```ts
const {hide, show, relayout, isVisible, checkFocusElement, on, off, emit} = useHxPopup();
```

`hide()` fecha o popup; `relayout(triggerEl, options)` recalcula sua posição; `show(triggerEl, options)` requer o elemento gatilho. `isVisible(callback)` responde de forma síncrona a partir do estado de ciclo de vida do portal.

## O comportamento do gatilho fica em `usePopupVisibleRef`

O popup **não** instala detecção de clique externo/foco nem relayout em rolagem/redimensionamento de ancestrais por conta própria. Um gatilho personalizado deve usar `usePopupVisibleRef` para isso; caso contrário, o popup permanece aberto.

Popups aninhados contam como internos: um `HxPopupProvider` renderizado no conteúdo deste popup registra seu elemento de popup no ancestral mais próximo, então clicar em uma opção de um `HxSelect` (ou qualquer outro controle com popup) dentro do conteúdo não fecha o popup externo. Popups irmãos permanecem independentes e ainda fecham uns aos outros.

```ts
const {context, visibleRef} = usePopupVisibleRef({elementRef: triggerRef});
visibleRef.current.show(disabled, {position: 'bottom'});
visibleRef.current.hide();
```

Veja [Hooks](/components/hooks#usepopupvisibleref).

## Eventos DOM nativos

`HxPopup` aceita apenas props de atributos de dados (além das props de dimensionamento listadas acima), não handlers de eventos DOM padrão. Anexe handlers ao gatilho ou a elementos dentro do conteúdo do popup.

## Configuração global

| Configuração | Tipo | Padrão | Descrição |
|---------|------|---------|-------------|
| `zIndex` | `number` | `2000` | z-index base das camadas de popup, mínimo `20` |
| `gapToEdge` | `number` | `5` | Distância mínima entre o popup e a borda da viewport (px), mínimo `2` |
| `showAnimationTime` | `number` | `200` | Espera de fallback em ms ao exibir. Usada apenas quando nenhuma transição ou animação é declarada |
| `closeAnimationTime` | `number` | `50` | Espera de fallback em ms ao fechar |

```ts
import { configHxWithPopup } from '@hxbl/components';
configHxWithPopup({zIndex: 2000, gapToEdge: 5, showAnimationTime: 200, closeAnimationTime: 50});
```

## Gatilho personalizado

#### Demo: advanced

```tsx
import {useRef} from 'react';
import {HxButton, HxFlex, HxPopupProvider, usePopupVisibleRef} from '@hxbl/components';

const ActionTrigger = () => {
	const triggerRef = useRef<HTMLDivElement>(null);
	const {visibleRef} = usePopupVisibleRef({elementRef: triggerRef});
	return (
		<div ref={triggerRef} style={{display: 'inline-flex'}}>
			<HxButton text="Select action" color="primary" onClick={() => visibleRef.current.show(false, {position: 'bottom'})}/>
		</div>
	);
};

export default () => (
	<HxPopupProvider sameWidthAtMinimum trigger={<ActionTrigger/>}>
		<HxFlex direction="dir-y" gapY="xs">
			<HxButton text="Open" variant="ghost"/>
			<HxButton text="Rename" variant="ghost"/>
			<HxButton text="Delete" variant="ghost" color="danger"/>
		</HxFlex>
	</HxPopupProvider>
);
```


#### Demo: basic

```tsx
import {useRef} from 'react';
import {HxButton, HxFlex, HxPopupProvider, usePopupVisibleRef} from '@hxbl/components';

const MenuTrigger = () => {
	const triggerRef = useRef<HTMLDivElement>(null);
	const {visibleRef} = usePopupVisibleRef({elementRef: triggerRef});
	return (
		<div ref={triggerRef} style={{display: 'inline-flex'}}>
			<HxButton text="Open menu" onClick={() => visibleRef.current.show(false, {position: 'bottom'})}/>
		</div>
	);
};

export default () => (
	<HxPopupProvider sameWidthAtMinimum trigger={<MenuTrigger/>}>
		<HxFlex direction="dir-y" gapY="xs">
			<HxButton text="Edit" variant="ghost"/>
			<HxButton text="Delete" variant="ghost" color="danger"/>
		</HxFlex>
	</HxPopupProvider>
);
```
