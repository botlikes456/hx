# @hxbl/components

HX es una biblioteca de componentes React ligera y orientada a sistemas de diseño para aplicaciones empresariales, junto con la capa de datos reactiva sobre la que está construida. Esta sección documenta `@hxbl/components`; la capa de datos vive en [`@hxbl/data`](/data/overview).

## Paquetes

| Paquete | Descripción |
|---|---|
| [`@hxbl/data`](/data/overview) | Modelo de datos reactivo basado en Proxy con eventos de cambio direccionados por ruta y sin dependencias en tiempo de ejecución |
| [`@hxbl/components`](/components/overview) | Biblioteca de componentes React: controles de formulario, maquetación, superposiciones, tabla, pestañas, upload y un selector de fecha y hora multicalendario |
| [`@hxbl/page`](/page/overview) | DSL de páginas legible y en forma de árbol para construir páginas HX a partir de datos simples |

## Inicio rápido

```bash
pnpm add @hxbl/components
```

```tsx
// Import the stylesheet first, so application styles can override it.
import '@hxbl/components/hx-components.css';
import { HxButton, HxInput, HxFlex } from '@hxbl/components';
import { reactive } from '@hxbl/data';

const form = reactive({ username: '', password: '' });

<HxFlex direction="dir-y" gapY="md" paddingX="lg">
  <HxInput $model={form} $field="username" placeholder="Username" />
  <HxInput $model={form} $field="password" type="password" />
  <HxButton text="Login" onClick={() => login(form)} />
</HxFlex>
```

Las etiquetas integradas (botones de diálogo, mensajes de upload, placeholders) son claves i18n. La biblioteca no instala ningún paquete de idioma predeterminado: instala uno antes de renderizar, p. ej. `StdHxLanguages.install('en', HxI18NDefaults)`. Consulta [I18n](/components/i18n).

## Índice de componentes

| Componente | Página | Descripción |
|-----------|------|-------------|
| **Formulario** | | |
| Button | [→](/components/button) | Disparador de acción con sistema de color/variante |
| Input | [→](/components/input) | Entrada de texto/contraseña con prefijo/sufijo |
| FormatInput | [→](/components/format-input) | Entrada formateada de número/fecha/hora |
| Textarea | [→](/components/textarea) | Texto multilínea con crecimiento automático |
| Checkbox | [→](/components/checkbox) | Casilla de verificación única con par de valores |
| Radio | [→](/components/radio) | Botón de opción único con soporte de desmarcado |
| MCheckbox | [→](/components/mcheckbox) | Grupo de casillas de verificación múltiples |
| MRadio | [→](/components/mradio) | Grupo de botones de opción |
| Select | [→](/components/select) | Desplegable con filtro/ordenación/borrado |
| MSelect | [→](/components/mselect) | Desplegable de selección múltiple con insignias extraíbles |
| DateTimePicker | [→](/components/date-time-picker) | Selector de fecha/hora con popup de calendario y soporte multicalendario |
| Upload | [→](/components/upload) | Subida de archivos con seguimiento del progreso |
| Table | [→](/components/table) | Cuadrícula de datos con ordenación, filtrado, selección |
| WithLabel | [→](/components/with-label) | HOC de fila de etiqueta para cualquier componente |
| **Maquetación** | | |
| Box | [→](/components/box) | Contenedor con borde/relleno |
| Flex | [→](/components/flex) | Flexbox con dirección/alineación/separación |
| Grid | [→](/components/grid) | Cuadrícula CSS con 12/15/16 columnas |
| Separator | [→](/components/separator) | Divisor horizontal/vertical |
| PenetrableBasic | [→](/components/penetrable-basic) | Contenedores HTML semánticos (HxDiv, HxH1, ...) |
| **Visualización** | | |
| Badge | [→](/components/badge) | Píldora/etiqueta de estado |
| Label | [→](/components/label) | Texto con estilos y estados hover/active |
| Options Label | [→](/components/options-label) | Resolver valores enlazados en etiquetas de opción |
| Callout | [→](/components/callout) | Mensaje de alerta en línea |
| Icons | [→](/components/icons) | 62 componentes de icono SVG |
| **Superposición** | | |
| Overlay | [→](/components/overlay) | Sistema modal/drawer/toast basado en portal |
| Alert | [→](/components/alert) | Diálogo de alerta modal |
| Toast | [→](/components/toast) | Notificación no bloqueante |
| Popup | [→](/components/popup) | Superposición popup anclada |
| Actions | [→](/components/actions) | Menú de acciones desplegable |
| **Estructura** | | |
| Tabs | [→](/components/tabs) | Contenido con pestañas y navegación en encabezado |
| Panel | [→](/components/panel) | Panel plegable con encabezado |
| Pagination | [→](/components/pagination) | Navegación de páginas con selector de tamaño |
| ButtonBar | [→](/components/button-bar) | Agrupación horizontal de botones |
| **Validación** | | |
| WithCheck | [→](/components/with-check) | HOC de validación + variantes predefinidas |
| **Compartido** | | |
| Common | [→](/components/common) | Configuración global, convención de estilos, reenvío de eventos |
| Design | [→](/components/design) | Filosofía de diseño de código de componentes y sus ventajas |
| Styling | [→](/components/styling) | Tokens, ranuras y CSS dirigido por atributos de datos |
| Theming | [→](/components/theming) | Cambio de tema y paletas personalizadas |
| I18n | [→](/components/i18n) | Sistema de internacionalización y claves integradas |
| Data Attributes | [→](/components/data-attributes) | Todos los atributos `data-hx-*` por componente |
| Hooks | [→](/components/hooks) | useHxPopup, usePopupVisibleRef, hooks internos compartidos |
| Utilities | [→](/components/utilities) | readPaginationData, parseFileName, localización de fechas, ... |
| Tooltip | [→](/components/tooltip) | La prop compartida `tooltip` y el contexto de tooltip |

## Arquitectura

- **Enlace reactivo** — patrón `$model` + `$field` mediante `ERO.getValue()`/`ERO.setValue()`. `$model` se propaga automáticamente a los hijos.
- **Tokens de diseño** — Estilización mediante atributos `data-*` (`data-hx-button`, `data-hx-color`). Sin CSS-in-JS.
- **Configuración global** — Cada grupo de componentes expone `configHx*()` para los valores predeterminados, leídos en tiempo de renderizado.
- **Basado en eventos** — Popups, superposiciones, pestañas y subidas usan `EventEmitter` interno para la comunicación entre componentes.

## Licencia

El uso no comercial está licenciado bajo términos MIT. El uso comercial requiere registro gratuito y certificación. Cada proyecto comercial debe registrarse por separado. Consulta [LICENSE](https://github.com/botlikes456/hx/blob/main/LICENSE).

Para registrarse, cualquiera de estas opciones:

- **WeChat (más rápido)**: busca la cuenta `bradwoo8621` y escribe «request for HXBL» en la solicitud de amistad.
- **GitHub issue**: abre un issue en [https://github.com/botlikes456/hx/issues](https://github.com/botlikes456/hx/issues). Los issues se revisan de vez en cuando, así que la vía de WeChat suele ser más rápida.

Contacto de licencia comercial: [bradwoo8621](https://github.com/bradwoo8621).

