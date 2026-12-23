# Button

## Uso básico

Renderiza `<button type="button">`. O gatilho de ação principal em formulários e diálogos.

```tsx
// Basic click handler
<HxButton text="Submit" onClick={() => submit()} />

// Variants
<HxButton text="Delete" color="danger" variant="outline" onClick={remove} />
<HxButton text="Cancel" variant="ghost" onClick={close} />
<HxButton text="Learn More" variant="link" />

// i18n: static text only resolves with the ~ prefix
<HxButton text="~Common.Save" />

// Model value translated (valueUseI18N only applies when the text comes from $field)
<HxButton $model={form} $field="label" valueUseI18N />

// Reactive disabled
<HxButton text="Save"
          $disabled={{on: 'dirty', handle: (_ev, m) => !m.dirty, default: (m) => !m.dirty}} />

// Model-bound text
<HxButton $model={form} $field="submitLabel" onClick={submit} />
```

## Props

| Prop | Tipo | Padrão | Descrição |
|------|------|---------|-------------|
| `text` | `ReactNode` | — | Conteúdo do rótulo do botão |
| `color` | `HxColor` | `'primary'` | Esquema de cores |
| `variant` | `'solid' \| 'outline' \| 'ghost' \| 'link'` | `'solid'` | Estilo visual |
| `uppercase` | `boolean` | `true` | CSS `text-transform: uppercase`. Quando o texto vem de `$field`, é forçado como desativado, a menos que `valueUseI18N` esteja definido |
| `valueUseI18N` | `boolean` | `false` | Aplica tradução i18n ao valor do campo do modelo quando `$field` está definido. Não tem efeito quando `text` é usado |
| `$model` | `HxObject<T>` | — | Modelo reativo para vinculação de valor/disabled |
| `$field` | `ModelPath<T> \| HxDataPath` | — | Quando definido, o texto do botão é lido deste campo do modelo e `text` é ignorado; `uppercase` é forçado como desativado, a menos que `valueUseI18N` esteja definido |
| `$visible` | `VisiblePropValue<T>` | `true` | As mesmas três formas de `$disabled` |
| `$disabled` | `DisabledPropValue<T>` | — | Booleano, função avaliada na montagem / re-renderização do pai, ou monitor `{on, handle}` para estado controlado pelo modelo |
| `$change` | `ChangePropValue<T>` | — | Ouvinte(s) invocado(s) com `(event, model, context)` quando um caminho monitorado muda |

## Eventos DOM nativos

`onClick` é o evento principal do Button. Todos os outros eventos padrão de `<button>` são encaminhados, mas raramente necessários:

`onClick` é protegido pelo mecanismo de evento repetido (AEMT): enquanto um handler
ainda está em execução, um segundo `click` no mesmo botão é ignorado. Um handler
síncrono libera a proteção ao retornar; um handler que retorna uma promise a
mantém até que essa promise seja resolvida. Veja
[Utilitários](/components/utilities#repeated-event-guard) para as regras de proteção.

**Comumente usado**: `onClick`.

**Disponível, mas geralmente desnecessário** (o componente trata isso internamente): valor/disabled via `$model`/`$disabled`.

**Disponível se necessário**: `onFocus`, `onBlur`, `onKeyDown`, `onKeyUp`, `onMouseEnter`, `onMouseLeave`, `onMouseDown`, `onMouseUp`, `onMouseMove`, `onMouseOver`, `onMouseOut`, `onTouchStart`, `onTouchEnd`, `onTouchMove`, `onPointerDown`, `onPointerUp`, `onPointerEnter`, `onPointerLeave`.

**Atributos nativos excluídos**: `disabled` (use `$disabled`), `type` (fixado em `"button"`), `value`, `color`, `children`, `defaultValue`, `defaultChecked`, `radioGroup`, `prefix`.

Todos os outros atributos padrão de `<button>` (incluindo `autoFocus`, `form`, `name`) são encaminhados.

## Configuração global

```ts
import { configHxButton } from '@hxbl/components';
configHxButton({ color: 'primary', variant: 'solid', uppercase: true });
```

## Estado reativo

## Todos os estilos

Toda combinação de `color` × `variant`. Os botões são maiúsculos por padrão (prop `uppercase`); `link` ignora o preenchimento e se comporta como texto em linha.

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxButton, HxFlex} from '@hxbl/components';

const model = ERO.reactive({locked: true});

export default () => (
	<HxFlex direction="dir-x" gapX="sm">
		<HxButton $model={model} text="Save" $disabled={{on: 'locked', handle: (_event, m) => Boolean((m as {locked?: boolean}).locked), default: (m) => Boolean((m as {locked?: boolean}).locked)}}/>
		<HxButton text="Force save" variant="outline"/>
	</HxFlex>
);
```


#### Demo: basic

```tsx
import {HxButton} from '@hxbl/components';

export default () => (
	<div style={{display: 'flex', flexWrap: 'wrap', gap: 8}}>
		<HxButton text="Primary"/>
		<HxButton text="Danger" color="danger" variant="outline"/>
		<HxButton text="Ghost" variant="ghost"/>
		<HxButton text="Link" variant="link"/>
		<HxButton text="Disabled" $disabled/>
	</div>
);
```


#### Demo: styles

```tsx
import {Fragment} from 'react';
import {HxButton, HxLabel} from '@hxbl/components';

const colors = ['primary', 'success', 'danger', 'warn', 'info', 'waive'] as const;
const variants = ['solid', 'outline', 'ghost', 'link'] as const;

export default () => (
	<div style={{display: 'grid', gridTemplateColumns: '80px repeat(4, auto)', gap: 8, alignItems: 'center'}}>
		<span/>
		{variants.map(variant => <HxLabel key={variant} text={variant}/>)}
		{colors.map(color => { return <Fragment key={color}>
			<HxLabel text={color}/>
			{variants.map(variant => (
				<HxButton key={variant} text={color} color={color} variant={variant}/>
			))}
		</Fragment>; })}
	</div>
);
```
