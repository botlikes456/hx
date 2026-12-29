# Label

## Uso básico

Rótulo de texto estilizado com estados de hover/ativo e vinculação opcional ao modelo. Renderiza `<span>`.

```tsx
<HxLabel text="Username" />
<HxLabel text="~Common.Price" />

// Model-bound with value format converter
<HxLabel $model={form} $field="price" format="nf2" />

// Interactive states
<HxLabel text="Click me" clickable hoverable onClick={handleClick} />
<HxLabel text="Selected" active />
```

## Props

| Prop | Tipo | Padrão | Descrição |
|------|------|---------|-------------|
| `text` | `ReactNode` | — | Conteúdo do rótulo. Prefixe com `~` para chaves de i18n; escreva `\~` para exibir um `~` inicial literal. Ignorado quando `$model` e `$field` são especificados |
| `color` | `HxColor` | — | Cor do texto |
| `opaque` | `boolean` | — | Exibir fundo opaco atrás do texto |
| `clickable` | `boolean` | — | Estilo `cursor: pointer` |
| `hoverable` | `boolean` | — | Habilita o efeito visual de hover |
| `hovered` | `boolean` | — | Força o estado de hover (controlado) |
| `active` | `boolean` | — | Força o estado ativo/pressionado (controlado) |
| `borderRadius` | `HxBorderRadius` | — | Raio de borda |
| `valueUseI18N` | `boolean` | `false` | Aplica i18n ao valor lido de `$model` / `$field`. O `text` estático é resolvido pelo seu prefixo `~` |
| `format` | `HxFormats` | — | Conversor de formato aplicado a qualquer texto do rótulo, incluindo `text` estático. Um código predefinido (`ng` / `nf0`-`nf6` (agrupamento em inglês), `df` / `tf` / `dtf`) ou uma função `(value) => ReactNode`; qualquer outro código, incluindo variantes localizadas dos predefinidos, deve ser registrado antes via `HxFmt.install(code, func, languageCode?)` |
| `paddingX` | `HxLabelPaddingX` | — | Padding horizontal (`HxPadding` ou `'text-indent'`) |
| `paddingY` | `HxPadding` | — | Padding vertical |
| `indent` | `boolean` | — | Mantém o conteúdo recuado em linha em ambos os lados, o mesmo que `paddingX="text-indent"` |
| `singleLineEllipsis` *(atributo de dados)* | — | — | Não é uma prop; as entradas definem `data-hx-label-single-line-ellipsis` em rótulos apenas de texto para que renderizem em linha única com reticências ao transbordar (filhos de elemento mantêm o layout flex padrão) |
| `data-hx-label-input-embed` *(atributo de dados)* | — | — | Marcador definido pelo usuário para um rótulo incorporado dentro do prefixo/sufixo de uma caixa de entrada; vincula altura, padding e cores de estado à caixa de entrada ao redor (os componentes também o definem internamente para seus próprios rótulos incorporados) |
| `data-hx-label-input-prefix` / `data-hx-label-input-suffix` *(atributo de dados)* | — | — | Marcador definido pelo usuário para rótulos de texto incorporados no lado inicial/final de uma entrada; requer `data-hx-label-input-embed`, adiciona o padding horizontal padrão (reduzido para 4px no lado voltado para o ícone ao lado de um rótulo de ícone) e remove o padding esquerdo duplicado entre rótulos de texto subsequentes no mesmo lado. Não use em rótulos de ícone |
| `data-hx-label-svg-icon` *(atributo de dados)* | — | — | Marcador definido pelo usuário para um rótulo incorporado apenas com ícone; dimensiona o rótulo como um quadrado e centraliza o ícone. Requer `data-hx-label-input-embed` e não deve ser combinado com os marcadores de prefixo/sufixo |
| `$model` | `HxObject<T>` | — | Modelo reativo |
| `$field` | `ModelPath<T> \| HxDataPath` | — | Quando vinculado, exibe o valor do campo do modelo em vez de `text` |

## Eventos DOM nativos

Todos os eventos de `<span>` são encaminhados. Úteis quando `clickable` ou `hoverable` está habilitado: `onClick`, `onMouseEnter`, `onMouseLeave`. Caso contrário, o Label costuma ser apenas de exibição e não precisa de ouvintes de eventos.

## Configuração global

Define os padrões para todo `HxLabel`. Os padrões são lidos no momento da renderização, então a configuração se aplica globalmente e imediatamente; uma prop passada ao rótulo sempre prevalece.

```ts
import { configHxLabel } from '@hxbl/components';

configHxLabel({
  valueUseI18N: true,       // default: false
  paddingX: 'md',           // default: none, HxPadding only (the 'text-indent' mode is a component-prop value)
  paddingY: 'xs',           // default: none, HxPadding
});
```

## Estados interativos

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxFlex, HxLabel} from '@hxbl/components';

const model = ERO.reactive({price: 1234.5});

export default () => (
	<HxFlex direction="dir-y" gapY="xs" alignItems="start">
		<HxLabel $model={model} $field="price" format="nf2"/>
		<HxLabel text="Clickable" clickable/>
		<HxLabel text="Selected" active/>
	</HxFlex>
);
```


#### Demo: basic

```tsx
import {HxLabel} from '@hxbl/components';

export default () => (
	<div style={{display: 'flex', gap: 16, alignItems: 'center'}}>
		<HxLabel text="Username"/>
		<HxLabel text="Clickable" clickable/>
		<HxLabel text="Selected" active/>
	</div>
);
```
