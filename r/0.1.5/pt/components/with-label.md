# WithLabel

## Uso básico

HOC de rótulo que coloca uma linha de rótulo acima de qualquer componente reativo. O rótulo é renderizado por meio de `HxLabel`, então strings que começam com `~` são traduzidas como chaves de i18n. Um tooltip opcional é anexado a um ícone ao lado do rótulo.

---

## HxWithLabel (HOC)

Envolve qualquer componente reativo com uma linha de rótulo: a primeira linha contém `$label` e o ícone de tooltip, a segunda linha contém o componente envolvido. O invólucro é um contêiner flex vertical; o componente envolvido ocupa largura total. O HOC resolve `$visible`, `$disabled` e `$readonly` e repassa os booleanos resolvidos ao componente envolvido, e consome as props de layout (`fGrow`, `fAlignSelf`, `gRow`, `gRows`, `gCol`, `gCols`, `gJustifySelf`, `gAlignSelf`) ele mesmo, escrevendo-as no `<div data-hx-with-label-box="">` do invólucro.

```tsx
import { HxWithLabel, HxInput } from '@hxbl/components';

const LabeledInput = HxWithLabel(HxInput);

<LabeledInput
  $model={form}
  $field="email"
  $label="Email"
  $labelTooltip={{ content: 'This field is required' }}
  placeholder="you@example.com"
/>
```

### Props

| Prop | Tipo | Padrão | Descrição |
|------|------|---------|-------------|
| `$label` | `ReactNode` | — | Conteúdo do rótulo renderizado via `HxLabel`. Prefixe com `~` para chaves de i18n |
| `$labelTooltip` | `HxWithLabelTooltipProps` | — | Tooltip exibido no ícone do rótulo; omita para ocultar o ícone |
| `$domLabelBox` | atributos HTML | — | Atributos extras no `<div>` invólucro |

### `$labelTooltip`

Estende as opções compartilhadas de tooltip (`content`, `position`, `zIndex`, `showDelay`, `hideDelay`) com um campo `icon`. O tooltip é anexado apenas ao ícone.

| `icon` | Ícone renderizado | Cor |
|--------|---------------|-------|
| `'required'` (padrão) | `Asterisk` | `danger` |
| `'info'` | `Info` | `info` |
| `'question'` | `Question` | `primary` |
| qualquer `ReactNode` | renderizado como está | — |

`info` e `question` recebem margem inicial em linha extra para que sua silhueta circular não fique muito próxima do texto do rótulo.

### Atributos de dados

| Atributo | Uso |
|-----------|-------|
| `data-hx-with-label-box` | `<div>` invólucro; recebe as props de layout e as props HTML do invólucro |
| `data-hx-with-label-row` | `<div>` da primeira linha que contém o rótulo e o ícone |
| `data-hx-with-label-text` | O span `HxLabel` do rótulo |
| `data-hx-with-label-icon` | O span `HxLabel` do ícone |
| `data-hx-with-label-icon-kind` | Tipo de ícone predefinido: `required` / `info` / `question`; ausente para um ícone personalizado |

---

## Criando um componente com rótulo

```tsx
import { HxWithLabel } from '@hxbl/components';

const LabeledSelect = HxWithLabel(HxSelect);
const LabeledTextarea = HxWithLabel(HxTextarea);
```

Mantenha um componente envolvido por módulo (ou por `const`) em vez de chamar `HxWithLabel` dentro de uma função de renderização, para que o React mantenha a identidade do componente estável.


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxInput, HxWithLabel} from '@hxbl/components';

const LabeledInput = HxWithLabel(HxInput);
const model = ERO.reactive({email: '', nickname: ''});

export default () => (
	<div style={{display: 'flex', flexDirection: 'column', gap: 16, width: 280}}>
		<LabeledInput
			$model={model}
			$field="email"
			$label="Email"
			$labelTooltip={{content: 'This field is required'}}
			placeholder="you@example.com"
		/>
		<LabeledInput
			$model={model}
			$field="nickname"
			$label="Nickname"
			$labelTooltip={{content: 'Shown to other users', icon: 'info'}}
			placeholder="Your nickname"
		/>
	</div>
);
```
