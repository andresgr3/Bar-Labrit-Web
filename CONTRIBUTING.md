# Cómo contribuir

## Flujo de trabajo

1. Cada cambio empieza con un issue.
2. Se crea una rama desde `main` para ese issue.
3. Se abre una Pull Request que cierra el issue.
4. Nunca se sube nada directamente a `main`.

## Tipos

Se usan los mismos tipos en ramas y etiquetas:

| Tipo | Para qué |
| --- | --- |
| `feat` | Funcionalidad nueva |
| `fix` | Corrección de un error |
| `docs` | Documentación |
| `style` | Estilos y CSS |
| `refactor` | Reorganizar código sin cambiar lo que hace |
| `chore` | Configuración, dependencias y recursos |
| `ci` | Despliegue automático |

## Ramas

`tipo/nº-issue-descripcion-corta`

- `feat/9-pagina-inicio`
- `docs/30-organizar-repo`

## Commits

Una descripción en imperativo, en español, sin prefijo:

- `Crea la página de inicio`
- `Corrige el cierre de los domingos`

## Issues

- Título en imperativo: `Mostrar si el bar está abierto ahora`.
- Descripción con tres apartados: qué, por qué y criterios de aceptación en forma de checklist.

## Etiquetas

Cada issue lleva una de cada grupo:

- `tipo: …`
- `prioridad: alta`, `prioridad: media` o `prioridad: baja`
- `fase: 1-vision` … `fase: 9-readme`

## Pull Requests

- Título igual que el commit principal.
- Descripción con un resumen de los cambios y `Closes #nº`.
- Antes de abrirla, `npm test` y `npm run build` deben pasar.

## Código

- Sin comentarios: el código se explica con buenos nombres y, si hace falta, en `docs/`.
- El mínimo código posible.
