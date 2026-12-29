# FormatInput

## Uso básico

Entrada formateada para números, enteros, fechas, horas y fechas y horas. Creada mediante `HxInputBox(HxFormatInputDispatcher)`. Hereda todas las props del HOC `HxInputBox`, incluidos los arrays `prefix` / `suffix`.

`HxWithCheckFormatInput` añade validación (consulta [WithCheck](/components/with-check)).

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

| Prop | Tipo | Valor predeterminado | Descripción |
|------|------|---------|-------------|
| `pattern` | `HxFormatInputNumberPattern \| HxFormatInputIntegerPattern \| HxFormatInputDateTimePattern \| ParsedPattern` | — | Cadena de patrón u objeto de patrón analizado |
| `options` | `HxFormatInputDateTimeOptions` | — | Solo fecha y hora: `{valueFormat?, defaultValue?, charPlaceholderOnEmpty?}` |
| `selectAll` | `boolean` | `true` | Seleccionar todo el texto al enfocar |
| `emitChangeOnBlur` | `boolean` | `false` | El modelo se escribe silenciosamente en cada cambio; el evento de cambio se dispara al perder el foco o al pulsar Enter |
| `emitChangeDelay` | `number` | `150` | Retraso antes de emitir el evento de cambio cuando `emitChangeOnBlur` es `false`; `0` emite de forma síncrona |
| `toModel` | `(display, context) => model` | proporcionado por el kit | Convierte el texto de visualización a un valor de modelo; cada kit instala su propio conversor |
| `fromModel` | `(model, context) => display` | proporcionado por el kit | Convierte el valor del modelo al texto de visualización; cada kit instala su propio conversor |

Además, todas las props del HOC `HxInputBox`: `$model`, `$field`, `placeholder`, `prefix`, `suffix`, `$disabled`, `$readonly`, `$domInputBox`. El atributo nativo `type` está fijado a `"text"`.

`forceUseEnFormat` y `datetimeCharPlaceholderOnEmpty` son **claves de configuración globales**, no props de componente. El equivalente por patrón de forzar EN es el token `e`; el indicador de placeholder de fecha y hora por instancia vive en `options.charPlaceholderOnEmpty`.

Un patrón no reconocido se degrada silenciosamente a un `HxInput` simple y registra un error en consola.

## Sintaxis de patrón numérico

Orden fijo: `@n[u][g][d{N}][f{N}[x]][e]`. `@n` simple es válido.

| Token | Descripción |
|-------|-------------|
| `u` | Sin signo: sin signo menos inicial |
| `g` | Agrupación: separadores de miles |
| `d{N}` | Máximo de dígitos enteros (`d0` significa que la parte entera debe ser `0`) |
| `f{N}` | Máximo de dígitos fraccionarios |
| `x` | Visualización fija: rellena la **visualización del modelo** con al menos `N` dígitos fraccionarios. Los dígitos fraccionarios extra del modelo se conservan; la entrada tecleada sigue limitada a `N` |
| `e` | Fuerza la configuración regional `en` para separadores/agrupación |

Los separadores de agrupación y decimales siguen el idioma actual (`333` occidental o `223` indio); `e` fuerza `en`. El formato numérico trunca en lugar de redondear. Los límites `d` / `f` son protecciones de edición: un valor de modelo fuera de rango se muestra sin modificar.

Ejemplos:
- `@nugd7` → entero agrupado sin signo, máximo 7 dígitos
- `@nd5f2` → decimal con signo, 5 enteros + 2 fraccionarios
- `@nugd7f2x` → sin signo, agrupado, visualización rellenada a 2 dígitos fraccionarios

`toModel` devuelve un `number` cuando la conversión es sin pérdida; de lo contrario, la cadena canónica. El texto inválido pasa tal cual.

## Sintaxis de patrón de entero

Patrón: `@i[l{low}][u{upper}][z]`

Un patrón ligero para enteros simples: sin reglas de signo, sin agrupación, sin decimales. Se requiere al menos un límite (`l` / `u`); un `@i` simple se degrada.

| Token | Descripción |
|-------|-------------|
| `l{low}` | Valor mínimo permitido, puede ser negativo. Omitido = `0`, o `-Infinity` cuando `u` es negativo |
| `u{upper}` | Valor máximo permitido, puede ser negativo; omitido = sin límite |
| `z` | Rellena con ceros la visualización hasta el ancho de dígitos de `upper`; se ignora cuando `min < 0` o `max` no tiene límite |

Notas de comportamiento:
- La entrada negativa se habilita por el dominio: cuando `min < 0` (p. ej. `@il-5u59`), un signo menos inicial se vuelve tecleable.
- Un `max` negativo por sí solo (`@iu-10`) significa sin límite por debajo: el dominio es `(-∞, -10]`.
- Los límites se comparan como cadenas, por lo que los valores de cualquier magnitud son exactos; los valores más allá de `Number.MAX_SAFE_INTEGER` permanecen como cadenas en el modelo.

Ejemplos:
- `@iu23z` → entrada de hora 0-23, rellenada a 2 dígitos
- `@il-100u-10` → dominio totalmente negativo
- `@iu-10` → cualquier cosa por debajo de -10

## Sintaxis de patrón de fecha y hora

Patrón: `@d[/-ymd ][:hns]`. Los caracteres después de `@d` definen el orden de visualización y los separadores.

- `y` año, `m` mes, `d` día
- `h` hora, `n` minuto, `s` segundo
- separadores `/`, `-`, `:`; un espacio separa la fecha y la hora

Las formas válidas incluyen `@d/ymd`, `@d-mdy`, `@d/ymd :hns`, `@d:hns`, y formas compactas como `@dymd`, `@dhns`, `@d:h`, `@d:hn`, `@d:ns`. Mientras se edita, se acepta `.` en lugar de `/`, `-`, `:` y `T` en lugar del espacio.

Reglas de gramática (las infracciones registran un error y degradan):

- Las partes de fecha deben ser contiguas: `yd` no es válido.
- Las partes de hora deben ser contiguas y en orden `h < n < s`; `s` requiere `n`.
- Un separador requiere al menos dos partes en su grupo.
- `h` con cualquier parte de fecha requiere `d`.
- Minuto/segundo sin hora prohíbe por completo las partes de fecha.
- El separador de espacio requiere tanto un grupo de fecha como un grupo de hora.

### Opciones de fecha/hora y valor del modelo

```ts
interface HxFormatInputDateTimeOptions {
  valueFormat?: string;                 // dayjs-like, default 'y/m/dTh:n:s'
  defaultValue?: string | object;       // fills parts missing from the pattern
  charPlaceholderOnEmpty?: boolean;     // show '_' per character when empty
}
```

`toModel` siempre emite la cadena completa `valueFormat`; las partes ausentes del patrón tecleado provienen de `options.defaultValue`, de lo contrario `0`. Así, un patrón solo de hora como `@d:hns` escribe `0000/00/00T14:30:00` a menos que establezcas `valueFormat` (por ejemplo, `'h:n:s'`).

**No hay validación de rango**: `2024/13/40` se acepta y se pasa con relleno. Tampoco hay controles de paso con teclas de flecha en ningún kit.

## Otro comportamiento

- Copiar primero confirma cualquier valor de visualización pendiente (cuando `emitChangeOnBlur` está activado), luego escribe el valor del **modelo** (no el texto de visualización) en el portapapeles y llama a `preventDefault`.
- Soltar está bloqueado a menos que pases una prop `onDrop`.
- Al perder el foco, la visualización se vuelve a derivar del modelo y se reescribe cuando es diferente.
- Mientras hay una composición IME activa, el texto pasa sin corrección del kit; el valor corregido se confirma al finalizar la composición.
- Eliminar un separador de agrupación o de fecha es una operación nula que mueve el cursor más allá; Backspace y Delete caen en lados distintos de un separador.
- Constantes exportadas: `HxFormatDefaultDatePattern`, `HxFormatDefaultTimePattern`, `HxFormatDefaultDateTimePattern`, más las clases de kit y analizador de números/enteros/fecha y hora.

## Eventos DOM nativos

Misma orientación práctica que [HxInput](/components/input): `onChange` / `onInput` están disponibles pero suelen ser redundantes: los cambios de valor los gestionan `$model` / `$field`. `onFocus` / `onBlur` / `onKeyDown` son los más útiles habitualmente.

## Condición de carrera en la emisión diferida (limitación conocida)

Con `emitChangeOnBlur: false` y un `emitChangeDelay` positivo (150 ms por defecto), el modelo se actualiza silenciosamente en cada pulsación de tecla mientras que el evento de cambio se emite después del retraso. Si el valor del modelo cambia **externamente** dentro de esa ventana, el evento diferido puede llevar valores `old` / `new` obsoletos.

- La **visualización** nunca se ve afectada: se deriva del valor del modelo durante el renderizado.
- Solo la carga útil del evento puede estar obsoleta; los consumidores deben tratar el modelo como la fuente de verdad.
- `emitChangeOnBlur: true` no tiene esa condición de carrera: los eventos se emiten una vez al perder el foco.

## Configuración global

```ts
import { configHxFormatInput } from '@hxbl/components';
configHxFormatInput({
  forceUseEnFormat: false,
  datetimeValueFormat: 'y/m/dTh:n:s',
  datetimeCharPlaceholderOnEmpty: false
});
```

`datetimeValueFormat` se reasigna incondicionalmente, por lo que una llamada de configuración que lo omita lo restablece al valor pasado (usa el objeto completo).

## Kits de patrones

Kits integrados: `HxFormatInputNumberPatternKit`, `HxFormatInputIntegerPatternKit`, `HxFormatInputDateTimePatternKit`, registrados en `HxFormatInputPatternKitsInner`. La clase base abstracta no se exporta desde el barrel del paquete, por lo que actualmente no se pueden crear kits personalizados ampliándola; `HxFormatInputPatternKitsInner.register(builder)` acepta un constructor que devuelve `[kit, remainingProps]` o `false`.


## Fracción fija

## Con validación

La validación se ejecuta al cambiar. Escribe `0` o vacía el campo.

## Patrones de fecha

Los patrones de fecha usan el prefijo `@d` y controlan el orden de los campos y los separadores. Mientras se edita, se acepta `.` en lugar de `/`, `-`, `:` y `T` en lugar del espacio.

Los valores del modelo permanecen en `options.valueFormat` (`y/m/dTh:n:s` por defecto), independientemente del patrón de visualización: el campo `@d-mdy` anterior sigue leyendo `2026/12/09` del modelo y lo renderiza como `12-09-2026`.

## Kit de enteros

Los patrones de entero usan el prefijo `@i` y son deliberadamente más ligeros que el kit numérico (`@n`): sin agrupación, sin decimales, sin tokens de signo, solo un límite inferior/superior opcional y relleno con ceros. Se requiere al menos un límite (`l` o `u`); un `@i` simple se degrada. Los límites se comparan como cadenas, por lo que los valores más allá de `Number.MAX_SAFE_INTEGER` son exactos.

| Patrón | Significado |
|---------|---------|
| `@iu23z` | 0–23, mostrado con cero inicial (`09`) |
| `@il-100u-10` | dominio totalmente negativo, el signo se vuelve tecleable |
| `@iu-10` | sin límite por debajo, hasta -10 |

Compáralo con el kit numérico de abajo: `@nugd7` agrupa dígitos y no tiene signo; `@nd5f2` permite signo y dos decimales.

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
