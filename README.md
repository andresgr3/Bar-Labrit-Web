# Bar Cafetería Labrit

Web oficial del Bar Cafetería Labrit, en Sangüesa (Navarra): horario, cómo llegar, carta con alérgenos y la historia del bar.

Pensada primero para el móvil, rápida y sin cookies.

## Funcionalidades

- **Inicio:** indicador «Abierto ahora», botones para llamar y para llegar con Google Maps, especialidades, horario y mapa.
- **Carta:** platos por categoría con precio, alérgenos y trazas.
- **El bar:** historia, trato y galería de fotos.

## Tecnologías

- [Astro](https://astro.build): web estática, sin servidor.
- CSS propio, sin frameworks.
- Fuentes Bodoni Moda y Figtree alojadas en la propia web.
- Tests con el test runner de Node (`node --test`).

## Cómo arrancarlo

Requiere Node 22 o superior.

```bash
npm install
npm run dev
```

La web queda en http://localhost:4321.

| Comando | Qué hace |
| --- | --- |
| `npm run dev` | Servidor de desarrollo |
| `npm test` | Ejecuta los tests |
| `npm run build` | Genera la web en `dist/` |
| `npm run preview` | Sirve la versión generada |

## Estructura

```
docs/             Documentación del proyecto
public/img/       Fotos y mapa optimizados
src/data/         Contacto, horario, carta y alérgenos
src/layouts/      Plantilla común (menú y pie)
src/lib/          Lógica (abierto o cerrado) y sus tests
src/pages/        Inicio, Carta y El bar
src/styles/       Estilos globales
```

## Editar el contenido

El horario, la carta y los datos de contacto están en `src/data/`, separados del diseño. Cómo editarlos: [docs/datos.md](docs/datos.md).

## Documentación

- [Visión](docs/vision.md): objetivos, público y cómo se mide el éxito.
- [Alcance](docs/alcance.md): qué incluye la v1 y qué no.
- [Cómo contribuir](CONTRIBUTING.md): ramas, commits, issues y PRs.

## Licencia

El código está bajo licencia [MIT](LICENSE). Las fotos, los textos y el nombre y la marca «Labrit» no están incluidos: todos los derechos reservados.
