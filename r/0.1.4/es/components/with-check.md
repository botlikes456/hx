# WithCheck

## Uso básico

Validación HOC y componente de mensaje independiente. Valida los datos del modelo mediante funciones `handle` personalizadas activadas por la monitorización reactiva de campos.

---

## HxWithCheck (HOC)

Envuelve cualquier componente reactivo con validación. Internamente se suscribe a los cambios de campo mediante `ERO.on()`, llama a la función `handle` cuando cambian los campos monitorizados y muestra el resultado como un mensaje de error/advertencia debajo del componente envuelto.

Hay dos puntos de entrada:

- `HxWithCheckWithSupplyOn(C, options)` suministra la ruta de monitorización en el momento de la creación mediante el `options.$supplyOn` obligatorio.
- `HxWithCheck(C)` suministra `$supplyOn` por instancia mediante props.

Cuando ambos están presentes, el `options.$supplyOn` de creación tiene prioridad sobre la prop de instancia.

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

Con `HxWithCheck(C)`, pasa `$supplyOn` en cada instancia en su lugar:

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

| Prop | Tipo | Valor predeterminado | Descripción |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | Modelo reactivo |
| `$check` | `DynamicCheck` | — | Chequeo de validación (una sola regla); consulta DynamicCheck abajo |
| `$supplyOn` | `(props: P) => string \| string[]` | — | Devuelve la(s) ruta(s) de campo a monitorizar; se usa como `on` para los chequeos que omiten su propio `on`. Disponible en `HxWithCheck`; las opciones de creación tienen prioridad |
| `alwaysKeepMessageDOM` | `boolean` | `false` | Renderizar siempre el elemento DOM del mensaje para evitar desplazamientos de diseño |
| `$domCheckBox` | HTML attributes | — | Atributos adicionales en el `<div>` contenedor |
| `$domCheckMsg` | HTML attributes | — | Atributos adicionales en el `<span>` del mensaje |

También se aceptan todas las props del componente envuelto y se le pasan. El HOC resuelve él mismo `$visible`, `$disabled` y `$readonly` —las mismas formas booleano / función / monitor que cualquier otro componente (la forma de función se evalúa al montar / al volver a renderizar el padre y no sigue los cambios del modelo; usa la forma de monitor para cambios controlados por el modelo)— y pasa los booleanos resueltos hacia abajo, de modo que el componente envuelto y el `<div>` contenedor siempre coinciden en el estado. Las props de maquetación (`fGrow`, `fAlignSelf`, `gRow`, `gRows`, `gCol`, `gCols`, `gJustifySelf`, `gAlignSelf`) las consume el contenedor en lugar del componente envuelto, y los `data-hx-visible`, `data-hx-disabled`, `data-hx-readonly` resueltos se escriben en el `<div data-hx-with-check-box="">` de maquetación del contenedor junto con ellas, para que el contenedor se pueda estilizar desde fuera. El contenedor también lleva `data-hx-with-check=""`, pero solo cuando se declara una regla `$check`.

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

`$check` toma una sola regla. Ejecuta varios chequeos del mismo campo dentro de un `handle` y devuelve el primer fallo; cuando el chequeo depende de otros campos, ístalos todos en `on`.

- **`on`**: Qué ruta(s) de campo del modelo monitorizar. Cuando se omite, el HOC usa `$supplyOn`: la opción de creación en `HxWithCheckWithSupplyOn` o la prop `$supplyOn` en `HxWithCheck` (normalmente el `$field` del componente envuelto). Sin ninguna de las dos, la regla no se ejecuta ante cambios de valor: se registra una advertencia y la regla solo se ejecuta cuando se [despacha manualmente](#manual-check). Solo los componentes predefinidos (creados con `HxWithCheckWithSupplyOn(HxInput, HxWithCheckWithSingleFieldOptions)`) suministran `$field` automáticamente.
- **`handle`**: Se llama cuando cambia un campo monitorizado y cuando la regla se despacha manualmente. Devuelve `undefined` para pasar, una `string` para un mensaje de error, o `{ level, message }` para mensajes de nivel warn/error (warn=amarillo, error=rojo).
- **`scopes`**: Limita la regla a despachos manuales que nombren uno de estos ámbitos; los cambios de valor lo ignoran. Consulta [Chequeo manual](#manual-check).

### Patrones comunes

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

Cuando es `true`, el elemento DOM del mensaje siempre existe (con texto vacío cuando no hay error). Esto evita el desplazamiento de diseño cuando los mensajes de validación aparecen/desaparecen.

Solo se aplica cuando se declara una regla `$check`: sin un `handle` no nulo, el indicador no tiene efecto y no se renderiza ningún DOM de mensaje.

```tsx
<ValidatedInput
  $model={form} $field="email"
  $check={{ handle: validateEmail }}
  alwaysKeepMessageDOM
/>
```

### Chequeo manual

Cada componente validado registra su regla con el proveedor, por lo que una llamada las ejecuta todas, por ejemplo al enviar. `useHxContext().checks.check(callback, options?)` ejecuta las reglas registradas y actualiza sus mensajes. La devolución de llamada recibe un objeto y se invoca de forma asíncrona: cuando una regla devolvió un mensaje, llama a `callback({ hasError: true, errors })` después de que se ejecutaron todas las reglas y se renderizaron los mensajes; cuando ninguna regla devolvió un mensaje, llama a `callback({ hasError: false })` una vez ejecutadas las reglas. `options` acepta `scopes` (mismas formas que `$check.scopes`), además de `autofocus` e `ignoreWarn`, cuyos valores predeterminados provienen de `configHxWithCheckContext`.

- `hasError` es `true` cuando al menos una regla devolvió un mensaje. Un nivel `warn` cuenta.
- `errors` lista los resultados en el orden en que se ejecutaron las reglas, cada uno `{ error, context, el }`: el `HxCheckResultWithLevel`, el contexto del componente que lo levantó y el elemento de su mensaje.
- `el` solo ayuda a desplazarse hasta el mensaje o enfocarlo. Es el elemento del mensaje una vez que ese elemento se renderiza, y no está presente cuando la regla no renderiza ningún mensaje.
- `scopes` selecciona las reglas que se ejecutarán. Una regla con `scopes` solo se ejecuta para un despacho que nombre uno de ellos. Una regla con `HxAnyCheckScope` en sus `scopes`, o sin `scopes`, se ejecuta en cada despacho. Un despacho sin `scopes`, o con `HxAnyCheckScope` en su array, ejecuta todas las reglas.

Cada regla tiene un presupuesto de invocación de `invokeTimeout` (100 ms por defecto, mínimo 100). Una regla que lanza de forma síncrona, o no informa de vuelta dentro del presupuesto, hace fallar el despacho de forma cerrada: la devolución de llamada recibe `{ hasError: true, errors: [] }`. `errors` está intencionadamente vacío en lugar de ser una lista parcial, así que trata `hasError: true` sin errores como «no se pudo evaluar una regla».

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

La regla recibe un evento de cambio cuyo `pathToParent` es `HxManualCheckField`, porque no cambió ningún valor.

---

## HxCheckMessage

Mensaje de validación independiente: útil cuando el mensaje debe aparecer por separado de la entrada, o para una validación entre campos no ligada a una sola entrada.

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

| Prop | Tipo | Valor predeterminado | Descripción |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | Modelo reactivo |
| `$check` | `DynamicCheck` | — | Chequeo de validación (una sola regla) |
| `$checkProps` | `P` | — | Props reenviadas a `$supplyOn` |
| `$supplyOn` | `(props: P) => string \| string[]` | — | Devuelve la(s) ruta(s) de campo a monitorizar; se usa como `on` para los chequeos que no especifican su propio `on` |
| `alwaysKeepMessageDOM` | `boolean` | `false` | Renderizar siempre el DOM del mensaje |

Mientras se muestra un mensaje, el elemento lleva `data-hx-checked="warn"` o `data-hx-checked="error"`.

---

## Componentes validados predefinidos

Cada uno creado mediante `HxWithCheckWithSupplyOn(BaseComponent, HxWithCheckWithSingleFieldOptions)` (las variantes de textarea y upload son contenedores escritos a mano). Aceptan todas las props del componente base más `$check`, `alwaysKeepMessageDOM`, `$domCheckBox`, `$domCheckMsg`:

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

## Crear un componente validado personalizado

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

Cuando se proporciona `$supplyOn` — ya sea como opción de creación en `HxWithCheckWithSupplyOn` o como prop de instancia en `HxWithCheck` — cualquier `DynamicCheck` que omita `on` lo usará como su ruta de monitorización. Si se proporcionan ambos, gana la opción de creación. Así es como funciona `HxWithCheckInput`: `on` se infiere de `$field`.

## Configuración global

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
