# Alcance de la v1

Qué incluye la primera versión de la web y qué se deja fuera. Los objetivos y el público están en [vision.md](vision.md).

## Páginas

### Inicio

Pensada para resolver lo práctico en segundos.

- Indicador «Abierto ahora» o «Cerrado» calculado a partir del horario.
- Botón «Llamar» (948 871 129) y botón «Cómo llegar», que abre Google Maps.
- Especialidades: frito de gambón y pincho Labrit.
- Horario completo.
- Mapa sin cookies (OpenStreetMap o imagen fija).

### Carta

- Platos agrupados por categoría, con precio.
- Alérgenos por plato. Mientras falte la tabla del bar se muestra «Alérgenos: PENDIENTE. Consulta al personal» (issue #4).

### El bar

- Historia del bar, el trato y las raciones generosas.
- Galería de fotos.

## Elementos comunes

- Menú de navegación con las tres páginas.
- Pie con dirección, teléfono, enlace a Facebook y enlaces al aviso legal y la política de privacidad.
- Diseño pensado primero para el móvil.
- Solo en español.

## Decisiones técnicas

- **Astro:** genera una web estática, rápida y sin servidor.
- **Datos separados del diseño:** carta y horario en `src/data/`, para actualizarlos sin tocar el código de las páginas.
- **Cloudflare Pages:** alojamiento gratuito con despliegue automático en cada cambio de `main`.
- **Cloudflare Web Analytics:** estadísticas de visitas sin cookies.
- **Sin cookies de terceros:** por eso no hay mapa de Google incrustado ni banner de cookies.

## Fuera de la v1

| Funcionalidad | Estado |
| --- | --- |
| Pedidos para llevar | Descartado por ahora |
| Reservas | v2 |
| Eventos | v2 |
| Otros idiomas | v2 |
| Panel para editar la carta | v2 o descartado |
| Formulario de contacto | Descartado: basta con el teléfono |
| Mapa de Google incrustado | Descartado: instala cookies |

## Datos pendientes

Se recopilan en la fase 3. Hasta tenerlos, la web muestra «PENDIENTE» en su lugar.

- Dirección.
- Horario.
- Carta completa con precios.
- Alérgenos de cada plato (issue #4).
- Ingredientes del pincho Labrit.
- Texto actual del rótulo de la fachada.
