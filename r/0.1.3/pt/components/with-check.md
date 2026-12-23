# WithCheck

## Uso básico

HOC de validação e componente de mensagem independente. Valida dados do modelo por funções `handle` personalizadas, acionadas pelo monitoramento reativo de campos.

---

## HxWithCheck (HOC)

Envolve qualquer componente reativo com validação. Internamente se inscreve em alterações de campos via `ERO.on()`, chama a função `handle` quando os campos monitorados mudam e exibe o resultado como uma mensagem de erro/aviso abaixo do componente envolvido.

Há dois pontos de entrada:

- `HxWithCheckWithSupplyOn(C, options)` fornece o caminho de monitoramento no momento da criação por meio do `options.$supplyOn` obrigatório.
- `HxWithCheck(C)` fornece `$supplyOn` por instância via props.

Quando ambos estão presentes, o `options.$supplyOn` do momento da criação tem precedência sobre a prop da instância.

```tsx
import { HxWithCheckWithSupplyOn } from '@hxbl/components';

// Creation-time $supplyOn supplies the monitor path for rules that omit `on`
const ValidatedInput = HxWithCheckWithSupplyOn(HxInput, {
  $supplyOn: props => props.$field
});

<ValidatedInput
  $model={form}
  $field="email"
  $check={{
    handle: (event, model) => {
      const v = model.email;
      if (!v) return 'Email is required';
      if (!/^[^\s@]+@[^\s@]+$/.test(v)) return 'Invalid email format';
      return undefined;  // pass
    },
  }}
/>
```

Com `HxWithCheck(C)`, passe `$supplyOn` em cada instância em vez disso:

```tsx
import { HxWithCheck } from '@hxbl/components';

const ValidatedInput = HxWithCheck(HxInput);

<ValidatedInput
  $model={form}
  $field="email"
  $supplyOn={props => props.$field}
  $check={{ handle: validateEmail }}
/>
```

### Props

| Prop | Tipo | Padrão | Descrição |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | Modelo reativo |
| `$check` | `DynamicCheck` | — | Verificação de validação (uma única regra), veja DynamicCheck abaixo |
| `$supplyOn` | `(props: P) => string \| string[]` | — | Retorna o(s) caminho(s) de campo a monitorar; usado como `on` para verificações que omitem seu próprio `on`. Disponível em `HxWithCheck`; as opções do momento da criação têm precedência |
| `alwaysKeepMessageDOM` | `boolean` | `false` | Sempre renderiza o elemento DOM da mensagem para evitar deslocamento de layout |
| `$domCheckBox` | atributos HTML | — | Atributos extras no `<div>` invólucro |
| `$domCheckMsg` | atributos HTML | — | Atributos extras no `<span>` da mensagem |

Todas as props do componente envolvido também são aceitas e repassadas a ele. O HOC resolve `$visible`, `$disabled` e `$readonly` por conta própria — as mesmas formas booleano / função / monitor que qualquer outro componente (a forma de função é avaliada na montagem / re-renderização do pai e não acompanha mudanças do modelo; use a forma de monitor para mudanças controladas pelo modelo) — e repassa os booleanos resolvidos, então o componente envolvido e o `<div>` invólucro sempre concordam sobre o estado. As props de layout (`fGrow`, `fAlignSelf`, `gRow`, `gRows`, `gCol`, `gCols`, `gJustifySelf`, `gAlignSelf`) são consumidas pelo invólucro em vez do componente envolvido, e os valores resolvidos `data-hx-visible`, `data-hx-disabled`, `data-hx-readonly` são escritos no `<div data-hx-with-check-box="">` do invólucro de layout junto com elas, para que o invólucro possa ser estilizado de fora. O invólucro também carrega `data-hx-with-check=""`, mas apenas quando uma regra `$check` é declarada.

### DynamicCheck

```ts
interface DynamicCheck<T extends object> {
  on?: string | string[];          // field path(s) to monitor; $supplyOn applies when omitted
  handle: MonitorCheckFunc<T>;     // validation function
  scopes?: string | string[];      // scopes of the manual dispatches that run this rule
}

type MonitorCheckFunc<T> = (
  event: ValueChangedEvent,        // the change event that triggered validation, or the manual one
  model: HxObject<T>,              // the reactive model
  context: HxContext               // component context
) => HxCheckResult;

type HxCheckResult =
  | undefined                      // pass — no error
  | string                         // error message (shown in red)
  | { level: 'warn' | 'error'; message: ReactNode };  // message with level
```

`$check` recebe uma única regra. Execute várias verificações do mesmo campo dentro de um `handle` e retorne a primeira falha; quando a verificação depende de outros campos, liste todos em `on`.

- **`on`**: Qual(is) caminho(s) de campo do modelo monitorar. Quando omitido, o HOC usa `$supplyOn` — a opção de criação em `HxWithCheckWithSupplyOn` ou a prop `$supplyOn` em `HxWithCheck` (normalmente o `$field` do componente envolvido). Sem nenhum dos dois, a regra não é executada em alterações de valor: um aviso é registrado em log e a regra só é executada quando é [despachada manualmente](#manual-check). Apenas os componentes predefinidos (criados com `HxWithCheckWithSupplyOn(HxInput, HxWithCheckWithSingleFieldOptions)`) fornecem `$field` automaticamente.
- **`handle`**: Chamado quando um campo monitorado muda e quando a regra é despachada manualmente. Retorne `undefined` para passar, uma `string` para uma mensagem de erro, ou `{ level, message }` para mensagens de nível warn/error (warn=amarelo, error=vermelho).
- **`scopes`**: Limita a regra a despachos manuais que nomeiem um destes escopos; alterações de valor o ignoram. Veja [Verificação manual](#manual-check).

### Padrões comuns

```tsx
// Single-field validation (omitting `on` — only works when $supplyOn is provided)
<ValidatedInput
  $model={form}
  $field="email"
  $check={{
    handle: (event, model) => {
      if (!model.email) return 'Required';
      return undefined;
    },
  }}
/>

// Multi-field validation (explicit `on`)
<ValidatedInput
  $model={form}
  $field="confirmPassword"
  $check={{
    on: ['password', 'confirmPassword'],
    handle: (event, model) => {
      if (model.password !== model.confirmPassword) return 'Passwords do not match';
      return undefined;
    },
  }}
/>

// Several checks on one field: one handle returns the first failure
<ValidatedInput
  $model={form}
  $field="username"
  $check={{
    handle: (event, model) => {
      if (!model.username) return 'Username is required';
      if (model.username.length < 3) return 'At least 3 characters';
      return undefined;
    },
  }}
/>

// Warning-level message (yellow, non-blocking)
$check={{
  handle: (event, model) => {
    if (model.stock < 10) return { level: 'warn', message: 'Low stock' };
    return undefined;
  },
}}
```

### alwaysKeepMessageDOM

Quando `true`, o elemento DOM da mensagem sempre existe (com texto vazio quando não há erro). Isso evita deslocamento de layout quando mensagens de validação aparecem/desaparecem.

Só se aplica quando uma regra `$check` é declarada: sem um `handle` não nulo a flag não tem efeito, e nenhum DOM de mensagem é renderizado.

```tsx
<ValidatedInput
  $model={form} $field="email"
  $check={{ handle: validateEmail }}
  alwaysKeepMessageDOM
/>
```

### Verificação manual

Todo componente validado registra sua regra no provedor, então uma chamada executa todas elas, por exemplo no envio. `useHxContext().checks.check(callback, options?)` executa as regras registradas e atualiza suas mensagens. O callback recebe um objeto e é invocado de forma assíncrona: quando uma regra retornou uma mensagem, ele chama `callback({ hasError: true, errors })` após todas as regras executarem e as mensagens serem renderizadas; quando nenhuma regra retornou uma mensagem, ele chama `callback({ hasError: false })` assim que as regras executam. `options` aceita `scopes` (as mesmas formas de `$check.scopes`), além de `autofocus` e `ignoreWarn`, cujos padrões vêm de `configHxWithCheckContext`.

- `hasError` é `true` quando ao menos uma regra retornou uma mensagem. Um nível `warn` conta.
- `errors` lista os resultados na ordem em que as regras executaram, cada um `{ error, context, el }`: o `HxCheckResultWithLevel`, o contexto do componente que o levantou e o elemento de sua mensagem.
- `el` só ajuda a rolar até a mensagem ou focá-la. É o elemento da mensagem quando esse elemento é renderizado, e está ausente quando a regra não renderiza mensagem.
- `scopes` seleciona as regras a executar. Uma regra com `scopes` executa apenas para um despacho que nomeie um deles. Uma regra com `HxAnyCheckScope` em seu `scopes`, ou sem `scopes`, executa em todo despacho. Um despacho sem `scopes`, ou com `HxAnyCheckScope` em seu array, executa todas as regras.

Cada regra tem um orçamento de invocação de `invokeTimeout` (padrão 100 ms, mínimo 100). Uma regra que lança exceção de forma síncrona, ou não reporta de volta dentro do orçamento, falha o despacho de forma fechada: o callback recebe `{ hasError: true, errors: [] }`. `errors` é intencionalmente vazio em vez de uma lista parcial, então trate `hasError: true` sem erros como "uma regra não pôde ser avaliada".

```tsx
const context = useHxContext();

// run every rule, save when none of them returned a message
const onSave = () => {
  context.checks.check(({ hasError }) => {
    if (!hasError) save();
  });
};

// run the rules of the "save" scope, and every rule that runs on every dispatch
context.checks.check(onChecked, { scopes: 'save' });
```

```tsx
// a rule that only the "save" dispatch runs
$check={{ scopes: ['save'], handle: (event, model) => model.agreed ? undefined : 'Confirm the terms' }}
```

A regra recebe um evento de alteração cujo `pathToParent` é `HxManualCheckField`, porque nenhum valor mudou.

---

## HxCheckMessage

Mensagem de validação independente — útil quando a mensagem deve aparecer separada da entrada, ou para validação entre campos não vinculada a uma única entrada.

```tsx
<HxCheckMessage
  $model={form}
  $check={{
    on: ['password', 'confirmPassword'],
    handle: (event, model) => {
      if (model.password !== model.confirmPassword) return 'Passwords do not match';
      return undefined;
    },
  }}
  $checkProps={{}}
  $supplyOn={() => ['password', 'confirmPassword']}
/>
```

### Props

| Prop | Tipo | Padrão | Descrição |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | Modelo reativo |
| `$check` | `DynamicCheck` | — | Verificação de validação (uma única regra) |
| `$checkProps` | `P` | — | Props repassadas para `$supplyOn` |
| `$supplyOn` | `(props: P) => string \| string[]` | — | Retorna o(s) caminho(s) de campo a monitorar; usado como `on` para verificações que não especificam seu próprio `on` |
| `alwaysKeepMessageDOM` | `boolean` | `false` | Sempre renderiza o DOM da mensagem |

Enquanto uma mensagem é exibida, o elemento carrega `data-hx-checked="warn"` ou `data-hx-checked="error"`.

---

## Componentes validados predefinidos

Cada um criado via `HxWithCheckWithSupplyOn(BaseComponent, HxWithCheckWithSingleFieldOptions)` (as variantes de textarea e upload são invólucros escritos à mão). Eles aceitam todas as props do componente base, além de `$check`, `alwaysKeepMessageDOM`, `$domCheckBox`, `$domCheckMsg`:

| Componente | Base |
|-----------|------|
| `HxWithCheckInput` | `HxInput` |
| `HxWithCheckFormatInput` | `HxFormatInput` |
| `HxWithCheckTextarea` | `HxTextarea` |
| `HxWithCheckSelect` | `HxSelect` |
| `HxWithCheckCheckbox` | `HxCheckbox` |
| `HxWithCheckRadio` | `HxRadio` |
| `HxWithCheckMCheckbox` | `HxMCheckbox` |
| `HxWithCheckMRadio` | `HxMRadio` |
| `HxWithCheckMSelect` | `HxMSelect` |
| `HxWithCheckDateTimePicker` | `HxDateTimePicker` |
| `HxWithCheckTable` | `HxTable` |
| `HxWithCheckUpload` | `HxUpload` |

---

## Criando um componente validado personalizado

```tsx
import { HxWithCheck, HxWithCheckWithSupplyOn } from '@hxbl/components';

// Creation-time $supplyOn (takes precedence over the instance prop)
const ValidatedCustom = HxWithCheckWithSupplyOn(MyComponent, {
  $supplyOn: (props) => props.$field,  // monitors the component's own $field by default
});

// Per-instance $supplyOn through props
const ValidatedCustomPerInstance = HxWithCheck(MyComponent);
<ValidatedCustomPerInstance $supplyOn={(props) => props.$field} />
```

Quando `$supplyOn` é fornecido — seja como opção de criação em `HxWithCheckWithSupplyOn` ou como prop de instância em `HxWithCheck` — qualquer `DynamicCheck` que omita `on` o usará como caminho de monitoramento. Se ambos forem fornecidos, a opção de criação vence. É assim que `HxWithCheckInput` funciona — `on` é inferido de `$field`.

## Configuração global

```ts
import { configHxWithCheck, configHxWithCheckContext } from '@hxbl/components';
configHxWithCheck({ alwaysKeepMessageDOM: false });
// defaults used by the manual dispatch
configHxWithCheckContext({ autoFocusFirst: true, ignoreWarn: false, invokeTimeout: 100 });
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxInput, HxWithCheckWithSupplyOn} from '@hxbl/components';

const ValidatedInput = HxWithCheckWithSupplyOn(HxInput, {
	$supplyOn: props => props.$field
});
const model = ERO.reactive({email: ''});

export default () => (
	<div style={{width: 240}}>
		<ValidatedInput
			$model={model}
			$field="email"
			placeholder="you@example.com"
			$check={{
				handle: (_event, m) => (m as {email?: string}).email ? void 0 : 'Email is required'
			}}
		/>
	</div>
);
```
