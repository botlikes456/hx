# Textarea

## Uso básico

Campo de entrada de texto multilinha. Renderiza `<textarea>`.

`HxWithCheckTextarea` adiciona validação (veja [WithCheck](/components/with-check)).

```tsx
// Fixed rows
<HxTextarea $model={form} $field="desc" rows={8} placeholder="Enter description" />

// Auto-growing height, capped at 10 rows
<HxTextarea $model={form} $field="notes" autoRows={10} />

// With character counter
<HxTextarea $model={form} $field="bio" charLimit={500} />

// Resizable (dir-x is horizontal, dir-y is vertical)
<HxTextarea $model={form} $field="content" resize="dir-y" />

// Deferred update
<HxTextarea $model={form} $field="summary" emitChangeOnBlur />
```

## Props

| Prop | Tipo | Padrão | Descrição |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | Modelo reativo |
| `$field` | `ModelPath<T> \| HxDataPath` | — | Caminho do campo do modelo |
| `selectAll` | `boolean` | `true` | Seleciona todo o texto ao receber foco |
| `autoRows` | `boolean \| number` | — | Cresce automaticamente para caber o conteúdo. `true` cresce sem limite; um número limita a altura a esse número de linhas e só tem efeito quando é maior que `rows` (caso contrário, o crescimento automático fica desativado). Um `max-height` CSS ainda se aplica no modo `true` |
| `rows` | `number` | `5` | Número inicial de linhas visíveis. Não é limitado por instância; o padrão global é limitado a no mínimo `1` |
| `resize` | `'none' \| 'dir-x' \| 'dir-y' \| 'both'` | `'none'` | Comportamento de redimensionamento pelo usuário; `dir-x` é horizontal, `dir-y` é vertical |
| `placeholder` | `ReactNode` | — | Sobreposição de placeholder renderizada dentro da caixa, não o atributo nativo `placeholder`. Também exibida nos estados desabilitado e somente leitura enquanto o valor está vazio |
| `charLimit` | `number` | — | Exibe um contador `<count> / <limit>` ao lado do textarea. Apenas exibição, a entrada não é truncada. Ocultado quando desabilitado ou somente leitura |
| `$domBox` | atributos HTML | — | Atributos extras no `<div>` invólucro |
| `emitChangeOnBlur` | `boolean` | `false` | O modelo é gravado silenciosamente a cada alteração; o evento de alteração é disparado ao perder o foco ou pressionar Enter |
| `emitChangeDelay` | `number` | `150` | Quando `emitChangeOnBlur` é `false`, atraso antes de emitir o evento de alteração. Valores negativos são limitados a 0 |

`name` tem padrão igual ao caminho do modelo quando omitido.

## Eventos DOM nativos

**Comumente usados**: `onFocus`, `onBlur`, `onKeyDown` (por exemplo, Ctrl+Enter para enviar).

**Disponíveis, mas geralmente desnecessários**: `onChange`, `onInput` — alterações de valor tratadas pela vinculação reativa `$model`/`$field`.

**Disponíveis se necessário**: `onBeforeInput`, `onKeyUp`, `onKeyPress`, `onClick`, `onMouseDown`, `onMouseUp`, `onMouseEnter`, `onMouseLeave`, `onCompositionStart`, `onCompositionEnd`, `onCompositionUpdate` (eventos IME tratados internamente), `onTouchStart`, `onTouchEnd`, `onPointerDown`, `onPointerUp`.

**Atributos nativos excluídos**: `disabled` (use `$disabled`), `value`, `placeholder` (use a prop `placeholder` do componente), `readOnly` (use `$readonly`), `rows` (use a prop `rows` do componente), `cols`, `wrap`, `children`, `minLength`, `maxLength`, `required`, `color`.

Todos os outros atributos padrão de `<textarea>` (incluindo `autoFocus`, `spellCheck`) são encaminhados.

## Configuração global

```ts
import { configHxTextarea } from '@hxbl/components';
configHxTextarea({ rows: 5, resize: 'none', selectAll: true });
```

## Crescimento automático

## Com validação

A validação é executada na alteração. Apague texto suficiente para ficar abaixo de 10 caracteres.

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxTextarea} from '@hxbl/components';

const model = ERO.reactive({notes: ''});

export default () => (
	<div style={{width: 300}}>
		<HxTextarea $model={model} $field="notes" autoRows={10} charLimit={500} placeholder="Type more…"/>
	</div>
);
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxTextarea} from '@hxbl/components';

const model = ERO.reactive({desc: '', bio: ''});

export default () => (
	<div style={{display: 'flex', flexDirection: 'column', gap: 10, width: 300}}>
		<HxTextarea $model={model} $field="desc" rows={4} placeholder="Enter description"/>
		<HxTextarea $model={model} $field="bio" charLimit={200} autoRows={6}/>
	</div>
);
```


#### Demo: with-check

```tsx
import {ERO} from '@hxbl/data';
import {HxWithCheckTextarea} from '@hxbl/components';

const model = ERO.reactive({bio: 'Hello there'});

export default () => (
	<div style={{width: 280}}>
		<HxWithCheckTextarea
			$model={model}
			$field="bio"
			rows={3} placeholder="Tell us about yourself"
			$check={{handle: (_event, m) => ((m as {bio?: string}).bio?.length ?? 0) >= 10 ? void 0 : 'Write at least 10 characters'}}
		/>
	</div>
);
```
