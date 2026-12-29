# FormatInput

## Uso básico

Entrada formatada para números, inteiros, datas, horas e datas-hora. Criada via `HxInputBox(HxFormatInputDispatcher)`. Herda todas as props do HOC `HxInputBox`, incluindo os arrays `prefix` / `suffix`.

`HxWithCheckFormatInput` adiciona validação (veja [WithCheck](/components/with-check)).

```tsx
// Unsigned grouped integer, max 7 digits
<HxFormatInput $model={form} $field="amount" pattern="@nugd7" />

// Signed decimal, 5 integer + 2 fraction digits
<HxFormatInput $model={form} $field="price" pattern="@nd5f2" />

// Unsigned, grouped, padded to 2 fixed fraction digits
<HxFormatInput $model={form} $field="total" pattern="@nugd7f2x" />

// Date: year/month/day order
<HxFormatInput $model={form} $field="birthDate" pattern="@d/ymd" />

// Date: month/day/year with dash separator
<HxFormatInput $model={form} $field="eventDate" pattern="@d-mdy" />

// DateTime with seconds
<HxFormatInput $model={form} $field="createdAt" pattern="@d/ymd :hns" />

// Time only
<HxFormatInput $model={form} $field="startTime" pattern="@d:hns" />

// Integer bounded by min/max, zero-padded to 2 digits
<HxFormatInput $model={form} $field="hour" pattern="@iu23z" />

// Integer in an all-negative domain
<HxFormatInput $model={form} $field="temp" pattern="@il-100u-10" />

// Show character placeholders on empty (datetime option, not a prop)
<HxFormatInput $model={form} $field="date" pattern="@d/ymd"
                options={{charPlaceholderOnEmpty: true}} />
```

## Props

| Prop | Tipo | Padrão | Descrição |
|------|------|---------|-------------|
| `pattern` | `HxFormatInputNumberPattern \| HxFormatInputIntegerPattern \| HxFormatInputDateTimePattern \| ParsedPattern` | — | String de padrão ou objeto de padrão analisado |
| `options` | `HxFormatInputDateTimeOptions` | — | Apenas datetime: `{valueFormat?, defaultValue?, charPlaceholderOnEmpty?}` |
| `selectAll` | `boolean` | `true` | Seleciona todo o texto ao receber foco |
| `emitChangeOnBlur` | `boolean` | `false` | O modelo é gravado silenciosamente a cada alteração; o evento de alteração é disparado ao perder o foco ou pressionar Enter |
| `emitChangeDelay` | `number` | `150` | Atraso antes de emitir o evento de alteração quando `emitChangeOnBlur` é `false`; `0` emite de forma síncrona |
| `toModel` | `(display, context) => model` | fornecido pelo kit | Converte o texto exibido em valor de modelo; cada kit instala seu próprio conversor |
| `fromModel` | `(model, context) => display` | fornecido pelo kit | Converte o valor do modelo no texto exibido; cada kit instala seu próprio conversor |

Além de todas as props do HOC `HxInputBox`: `$model`, `$field`, `placeholder`, `prefix`, `suffix`, `$disabled`, `$readonly`, `$domInputBox`. O atributo nativo `type` é fixado em `"text"`.

`forceUseEnFormat` e `datetimeCharPlaceholderOnEmpty` são **chaves de configuração global**, não props de componente. O equivalente por padrão de forçar EN é o token `e`; a flag de placeholder de datetime por instância fica em `options.charPlaceholderOnEmpty`.

Um padrão não reconhecido é rebaixado silenciosamente para um `HxInput` simples e registra um erro no console.

## Sintaxe de padrão numérico

Ordem fixa: `@n[u][g][d{N}][f{N}[x]][e]`. Um `@n` isolado é válido.

| Token | Descrição |
|-------|-------------|
| `u` | Sem sinal — sem menos inicial |
| `g` | Agrupamento — separadores de milhar |
| `d{N}` | Máximo de dígitos inteiros (`d0` significa que a parte inteira deve ser `0`) |
| `f{N}` | Máximo de dígitos da fração |
| `x` | Exibição fixa: preenche a **exibição do modelo** com pelo menos `N` dígitos de fração. Dígitos extras de fração do modelo são preservados; a entrada digitada ainda é limitada a `N` |
| `e` | Força o locale `en` para separadores/agrupamento |

Os separadores de agrupamento e decimal seguem o idioma atual (`333` ocidental ou `223` indiano); `e` força `en`. A formatação numérica trunca em vez de arredondar. Os limites `d` / `f` são proteções de edição — um valor de modelo fora do intervalo é exibido sem modificação.

Exemplos:
- `@nugd7` → inteiro agrupado sem sinal, máximo 7 dígitos
- `@nd5f2` → decimal com sinal, 5 inteiros + 2 fração
- `@nugd7f2x` → sem sinal, agrupado, exibição preenchida com 2 dígitos de fração

`toModel` retorna um `number` quando a conversão é sem perda, caso contrário a string canônica. Texto inválido é repassado.

## Sintaxe de padrão inteiro

Padrão: `@i[l{low}][u{upper}][z]`

Um padrão leve para inteiros simples — sem regras de sinal, sem agrupamento, sem decimais. Pelo menos um limite (`l` / `u`) é obrigatório; um `@i` isolado é rebaixado.

| Token | Descrição |
|-------|-------------|
| `l{low}` | Menor valor permitido, pode ser negativo. Omitido = `0`, ou `-Infinity` quando `u` é negativo |
| `u{upper}` | Maior valor permitido, pode ser negativo; omitido = sem limite |
| `z` | Preenche a exibição com zeros até a largura em dígitos de `upper`; ignorado quando `min < 0` ou `max` não tem limite |

Notas de comportamento:
- A entrada negativa é habilitada pelo domínio: quando `min < 0` (por exemplo `@il-5u59`) um menos inicial se torna digitável.
- Um `max` negativo isolado (`@iu-10`) significa sem limite inferior: o domínio é `(-∞, -10]`.
- Os limites são comparados como strings, então valores de qualquer magnitude são exatos; valores além de `Number.MAX_SAFE_INTEGER` permanecem como strings no modelo.

Exemplos:
- `@iu23z` → entrada de hora 0-23, preenchida com 2 dígitos
- `@il-100u-10` → domínio totalmente negativo
- `@iu-10` → qualquer valor abaixo de -10

## Sintaxe de padrão de data e hora

Padrão: `@d[/-ymd ][:hns]`. Os caracteres após `@d` definem a ordem de exibição e os separadores.

- `y` ano, `m` mês, `d` dia
- `h` hora, `n` minuto, `s` segundo
- `/`, `-`, `:` separadores; um espaço separa data e hora

Formas válidas incluem `@d/ymd`, `@d-mdy`, `@d/ymd :hns`, `@d:hns` e formas compactas como `@dymd`, `@dhns`, `@d:h`, `@d:hn`, `@d:ns`. Durante a edição, `.` é aceito no lugar de `/`, `-`, `:` e `T` no lugar do espaço.

Regras de gramática (violações registram um erro e rebaixam):

- As partes de data devem ser contíguas: `yd` é inválido.
- As partes de hora devem ser contíguas e na ordem `h < n < s`; `s` requer `n`.
- Um separador requer pelo menos duas partes em seu grupo.
- `h` com qualquer parte de data requer `d`.
- Minuto/segundo sem hora proíbe partes de data por completo.
- O separador de espaço requer tanto um grupo de data quanto um grupo de hora.

### Opções de datetime e valor de modelo

```ts
interface HxFormatInputDateTimeOptions {
  valueFormat?: string;                 // dayjs-like, default 'y/m/dTh:n:s'
  defaultValue?: string | object;       // fills parts missing from the pattern
  charPlaceholderOnEmpty?: boolean;     // show '_' per character when empty
}
```

`toModel` sempre emite a string `valueFormat` completa; partes ausentes do padrão digitado vêm de `options.defaultValue`, caso contrário `0`. Então um padrão apenas de hora como `@d:hns` escreve `0000/00/00T14:30:00`, a menos que você defina `valueFormat` (por exemplo `'h:n:s'`).

**Não há validação de intervalo**: `2024/13/40` é aceito e repassado com preenchimento. Também não há controles de passo com setas em nenhum kit.

## Outro comportamento

- Copiar primeiro confirma qualquer valor de exibição pendente (quando `emitChangeOnBlur` está ativado), depois escreve o valor do **modelo** (não o texto exibido) na área de transferência e chama `preventDefault`.
- Soltar é bloqueado, a menos que você passe uma prop `onDrop`.
- Ao perder o foco, a exibição é rederivada do modelo e reescrita quando difere.
- Enquanto uma composição IME está ativa, o texto passa sem correção do kit; o valor corrigido é confirmado no fim da composição.
- Excluir um separador de agrupamento ou de data é um no-op que move o cursor para além dele; Backspace e Delete pousam em lados diferentes de um separador.
- Constantes exportadas: `HxFormatDefaultDatePattern`, `HxFormatDefaultTimePattern`, `HxFormatDefaultDateTimePattern`, além das classes de kit e parser de número/inteiro/datetime.

## Eventos DOM nativos

A mesma orientação prática de [HxInput](/components/input): `onChange` / `onInput` estão disponíveis, mas geralmente são redundantes — alterações de valor são tratadas por `$model` / `$field`. `onFocus` / `onBlur` / `onKeyDown` são os mais comumente úteis.

## Corrida de emissão atrasada (limitação conhecida)

Com `emitChangeOnBlur: false` e um `emitChangeDelay` positivo (padrão 150 ms), o modelo é atualizado silenciosamente a cada tecla enquanto o evento de alteração é emitido após o atraso. Se o valor do modelo for alterado **externamente** dentro dessa janela, o evento atrasado pode carregar valores `old` / `new` desatualizados.

- A **exibição** nunca é afetada: ela é derivada do valor do modelo durante a renderização.
- Apenas o payload do evento pode ficar desatualizado; os consumidores devem tratar o modelo como fonte de verdade.
- `emitChangeOnBlur: true` não tem essa corrida — os eventos são emitidos uma vez ao perder o foco.

## Configuração global

```ts
import { configHxFormatInput } from '@hxbl/components';
configHxFormatInput({
  forceUseEnFormat: false,
  datetimeValueFormat: 'y/m/dTh:n:s',
  datetimeCharPlaceholderOnEmpty: false
});
```

`datetimeValueFormat` é reatribuído incondicionalmente, então uma chamada de configuração que o omita o redefine para o valor passado (use o objeto completo).

## Kits de padrão

Kits integrados: `HxFormatInputNumberPatternKit`, `HxFormatInputIntegerPatternKit`, `HxFormatInputDateTimePatternKit`, registrados em `HxFormatInputPatternKitsInner`. A classe base abstrata não é exportada pelo barrel do pacote, então kits personalizados não podem atualmente ser criados estendendo-a; `HxFormatInputPatternKitsInner.register(builder)` aceita um builder que retorna `[kit, remainingProps]` ou `false`.

## Fração fixa

## Com validação

A validação é executada na alteração. Digite `0` ou limpe o campo.

## Padrões de data

Os padrões de data usam o prefixo `@d` e controlam a ordem dos campos e os separadores. Durante a edição, `.` é aceito no lugar de `/`, `-`, `:` e `T` substitui o espaço.

Os valores do modelo permanecem em `options.valueFormat` (padrão `y/m/dTh:n:s`), independentemente do padrão de exibição — o campo `@d-mdy` acima ainda lê `2026/12/09` do modelo e o exibe como `12-09-2026`.

## Kit de inteiros

Os padrões de inteiro usam o prefixo `@i` e são deliberadamente mais leves que o kit numérico (`@n`): sem agrupamento, sem decimais, sem tokens de sinal — apenas um limite inferior/superior opcional e preenchimento com zeros. Pelo menos um limite (`l` ou `u`) é obrigatório; um `@i` isolado é rebaixado. Os limites são comparados como strings, de modo que valores além de `Number.MAX_SAFE_INTEGER` permanecem exatos.

| Padrão | Significado |
|---------|---------|
| `@iu23z` | 0–23, exibido com zero à esquerda (`09`) |
| `@il-100u-10` | domínio totalmente negativo, o sinal se torna digitável |
| `@iu-10` | sem limite inferior, até -10 |

Compare com o kit numérico abaixo: `@nugd7` agrupa dígitos e não tem sinal; `@nd5f2` permite um sinal e dois decimais.

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxFormatInput} from '@hxbl/components';

const model = ERO.reactive({total: 98.5, price: 123.456});

export default () => (
	<div style={{display: 'flex', flexDirection: 'column', gap: 10, width: 240}}>
		<HxFormatInput $model={model} $field="total" pattern="@nugd7f2x"/>
		<HxFormatInput $model={model} $field="price" pattern="@nd5f2"/>
	</div>
);
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxFormatInput} from '@hxbl/components';

const model = ERO.reactive({amount: 1234567, price: 123.45, total: 98.5});

export default () => (
	<div style={{display: 'flex', flexDirection: 'column', gap: 10, width: 260}}>
		<HxFormatInput $model={model} $field="amount" pattern="@nugd7"/>
		<HxFormatInput $model={model} $field="price" pattern="@nd5f2"/>
		<HxFormatInput $model={model} $field="total" pattern="@nugd7f2x"/>
	</div>
);
```


#### Demo: date-patterns

```tsx
import {ERO} from '@hxbl/data';
import {HxFormatInput, HxFlex, HxLabel} from '@hxbl/components';

const model = ERO.reactive({
	ymd: '2026/12/09',
	mdy: '2026/12/09',
	datetime: '2026/12/09T10:30:45'
});

export default () => (
	<HxFlex direction="dir-y" gapY="sm" alignItems="start" style={{width: 280}}>
		<HxLabel text="@d/ymd"/>
		<HxFormatInput $model={model} $field="ymd" pattern="@d/ymd"/>
		<HxLabel text="@d-mdy"/>
		<HxFormatInput $model={model} $field="mdy" pattern="@d-mdy"/>
		<HxLabel text="@d/ymd :hns"/>
		<HxFormatInput $model={model} $field="datetime" pattern="@d/ymd :hns"/>
	</HxFlex>
);
```


#### Demo: integer-kit

```tsx
import {ERO} from '@hxbl/data';
import {HxFlex, HxFormatInput, HxLabel} from '@hxbl/components';

const model = ERO.reactive({hour: 9, offset: -20, amount: 1234567, price: 123.45});

export default () => (
	<HxFlex direction="dir-y" gapY="sm" alignItems="start" style={{width: 300}}>
		<HxLabel text="@iu23z — integer, 0-23, zero padded"/>
		<HxFormatInput $model={model} $field="hour" pattern="@iu23z"/>
		<HxLabel text="@il-100u-10 — integer, negative domain"/>
		<HxFormatInput $model={model} $field="offset" pattern="@il-100u-10"/>
		<HxLabel text="@nugd7 — number, grouped digits"/>
		<HxFormatInput $model={model} $field="amount" pattern="@nugd7"/>
		<HxLabel text="@nd5f2 — number, sign + decimals"/>
		<HxFormatInput $model={model} $field="price" pattern="@nd5f2"/>
	</HxFlex>
);
```


#### Demo: with-check

```tsx
import {ERO} from '@hxbl/data';
import {HxWithCheckFormatInput} from '@hxbl/components';

const model = ERO.reactive({amount: 10});

export default () => (
	<div style={{width: 280}}>
		<HxWithCheckFormatInput
			$model={model}
			$field="amount"
			pattern="@nugd7"
			$check={{handle: (_event, m) => ((m as {amount?: number}).amount ?? 0) > 0 ? void 0 : 'Amount must be greater than zero'}}
		/>
	</div>
);
```
