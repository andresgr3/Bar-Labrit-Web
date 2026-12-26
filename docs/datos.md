# Cómo editar los datos

Los datos del bar están en `src/data/`. Al subir un cambio a `main`, la web se actualiza sola.

Un valor `null` significa **pendiente**: la web muestra «PENDIENTE» en su lugar.

## contacto.json

| Campo | Ejemplo |
| --- | --- |
| `nombre` | `"Bar Cafetería Labrit"` |
| `localidad` | `"Sangüesa (Navarra)"` |
| `municipio`, `provincia`, `codigoPostal` | `"Sangüesa"`, `"Navarra"`, `"31400"` (para buscadores) |
| `coordenadas` | `[42.5723836, -1.2827733]` (latitud y longitud, para buscadores) |
| `direccion` | `"Calle Ejemplo 1"` |
| `telefono` | `"948871129"` (sin espacios ni prefijo) |
| `facebook` | URL completa de la página |

## horario.json

Cada día tiene uno de estos valores:

| Valor | Significado |
| --- | --- |
| `null` | Horario pendiente |
| `[]` | Cerrado todo el día |
| `[["07:00", "14:00"]]` | Abierto de 7:00 a 14:00 |
| `[["07:00", "14:00"], ["17:00", "22:00"]]` | Horario partido |

- Horas en formato 24 h, siempre con dos cifras (`"07:00"`, no `"7:00"`).
- Si se cierra después de medianoche, la hora de cierre es menor que la de apertura: `[["18:00", "01:00"]]`.
- Los días van sin tilde: `miercoles`, `sabado`.

## carta.json

- `categorias`: lista de categorías, en el orden en que se muestran.

Cada categoría tiene `nombre`, `nota` (por ejemplo `"Viernes y sábados"`, o `null`) y `platos`.

| Campo del plato | Ejemplo |
| --- | --- |
| `nombre` | `"Croquetas"` |
| `descripcion` | `"Ternera, lechuga y tomate"` o `null` |
| `formato` | `"Unidad"`, `"Ración"` o `null` |
| `precio` | `1.5` (con punto; la web lo muestra como 1,50 €) o `null` |
| `alergenos` | `["gluten", "huevos"]`, `[]` si no tiene ninguno, o `null` si está pendiente |
| `trazas` | `["crustaceos"]` si puede contener trazas, `[]` si no, o `null` si está pendiente |
| `especialidad` | `true` para mostrarlo en el inicio |

Los alérgenos se escriben con las claves de `alergenos.json`: `gluten`, `crustaceos`, `huevos`, `pescado`, `cacahuetes`, `soja`, `lacteos`, `frutos-cascara`, `apio`, `mostaza`, `sesamo`, `sulfitos`, `altramuces` y `moluscos`.
