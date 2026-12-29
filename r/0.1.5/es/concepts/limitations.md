# Limitaciones

El enlace reactivo es deliberadamente pequeño: mueve valores, no reemplaza el estado de React ni un sistema de validación. Estas son las restricciones a tener en cuenta al diseñar.

## Restricciones del modelo

- **La raíz debe ser un objeto.** `reactive([])` lanza un error; envuelve los arrays en un objeto (`reactive({items: []})`).
- **`.` y `*` son caracteres de ruta reservados.** Una propiedad cuyo nombre contiene `.` se divide en segmentos, y una propiedad llamada `*` se trata como comodín, por lo que ninguna se puede direccionar literalmente.
- **Muta a través del proxy.** `ERO.revoke()` devuelve el objeto simple subyacente; los cambios hechos a ese objeto no emiten eventos. Lo mismo aplica a cualquier copia separada.
- **Las rutas largas son cadenas.** Las rutas no se comprueban contra el tipo del modelo en tiempo de ejecución. Leer una ruta mal escrita devuelve `undefined`; escribir una materializa la ruta dada, por lo que un error tipográfico puede crear estructura no deseada en lugar de fallar.

## Escrituras silenciosas

`ERO.setValueSilent()` toma `mute-all` por defecto: la escritura se aplica pero no se dispara ningún evento de cambio. Pasa `'loud'` o `'mute-leaf'` cuando algunas escuchas deban seguir ejecutándose. Los componentes de entrada usan la forma silenciosa para la escritura con debounce, por lo que la lógica de enlace no debe asumir que cada pulsación de tecla produce un evento.

## Integración con React

- **No reflejes el modelo en el estado de React.** Mantener una copia `useState` de los mismos datos recrea el problema de sincronización que el modelo existe para evitar. Usa el estado de React para asuntos solo de IU (`open`, `hovered`, borradores locales) y el modelo reactivo para los datos de negocio.
- **El modelo no es un motor de validación.** El enlace te da propagación de valores, no reglas. Usa [`HxWithCheck`](/components/with-check) y las API de contexto de formulario para la validación.
- **Las mutaciones no son solicitudes de renderizado.** Un componente se vuelve a renderizar cuando cambia una ruta a la que está suscrito. Escribir en una ruta que nada muestra es correcto y barato, pero no actualizará componentes React arbitrarios que leen el modelo durante el renderizado.

