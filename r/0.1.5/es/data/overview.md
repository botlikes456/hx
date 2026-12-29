# @hxbl/data

Gestión de datos reactiva basada en proxy para TypeScript. Cero dependencias, tree-shakeable, seguridad de tipos completa.

## Características principales

- **Reactividad anidada** — los objetos y arrays se envuelven automáticamente en proxies
- **Seguimiento de cambios basado en rutas** — suscríbete a cambios en cualquier profundidad con rutas de notación de punto
- **Escucha con comodines** — coincide con todos los cambios (`*`), un subárbol de rama (`user.*`) o cualquier segmento único (`items.*.name`)
- **Navegación jerárquica** — recorre hacia arriba/abajo el árbol reactivo: padre, raíz, resolución de rutas
- **Revocación** — desenvuelve objetos reactivos de vuelta a JavaScript simple
- **Utilidades de ruta tipadas** — `get`/`set` profundos seguros con inferencia de tipos completa

## Instalación

```bash
pnpm add @hxbl/data
```

## Ejemplo rápido

```ts
import { reactive, ERO } from '@hxbl/data';

// Create a reactive root
const state = reactive({
  user: {
    name: 'John',
    address: { city: 'New York' }
  },
  count: 0
});

// Watch changes
ERO.on(state, 'user.name', (event) => {
  console.log(`Name: ${event.oldValue} → ${event.newValue}`);
});

ERO.on(state, '*', (event) => {
  console.log(`[${event.pathToRoot}] changed`);
});

// Modifications trigger listeners automatically
state.user.name = 'Jane';
state.count = 1;
state.user.address.city = 'Boston';
```

## Mapa de API

| Categoría | API | Descripción |
|----------|-----|-------------|
| Creación | `reactive()` | Crear un objeto raíz reactivo (los arrays deben ir anidados, no como raíces) |
| Escucha | `ERO.on()` | Suscribirse a cambios |
| | `ERO.off()` | Cancelar suscripción |
| | `ERO.emit()` | Disparar manualmente un evento de cambio |
| | `ERO.changeEventOf()` | Construir un evento de cambio sin dispararlo |
| Inspección | `ERO.isReactiveRoot()` | Comprobar si el objeto es una raíz reactiva |
| | `ERO.isReactiveObject()` | Comprobar si el objeto es reactivo |
| Navegación | `ERO.rootOf()` | Obtener la raíz desde cualquier objeto anidado |
| | `ERO.parentOf()` | Obtener el padre |
| | `ERO.pathOf()` | Resolver rutas hacia/desde cualquier nodo |
| | `ERO.pathToRoot()` | Obtener la ruta absoluta desde la raíz |
| | `ERO.pathToParent()` | Obtener el segmento de ruta desde el padre |
| | `ERO.loosePathOf()` | Como `pathOf`, pero devuelve `undefined` para entrada nula |
| Acceso a valores | `ERO.getValue()` | Obtener el valor en una ruta (simple o reactivo) |
| | `ERO.setValue()` | Establecer el valor en una ruta (dispara eventos) |
| | `ERO.setValueSilent()` | Establecer el valor sin eventos |
| Revocación | `ERO.revoke()` | Desenvolver reactivo → objeto simple |
| Utilidades | `ERO.fake()` | Crear un objeto reactivo stub |
| | `get()` / `set()` | Recorrido de ruta de bajo nivel |
| | `parsePath()` | Analizar `"a.b.[0].c"` en segmentos |
| | `EventEmitter` | Pub/sub independiente |

