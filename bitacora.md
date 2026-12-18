# Bitácora Técnica — Café Origen Analítica

## 1. Diccionario de datos

| Propiedad | Tipo de dato | Significado |
| :--- | :--- | :--- |
| `id` | `number` | Identificador único consecutivo de cada registro de venta. |
| `fecha` | `string` | Fecha en la que se realizó la venta (formato ISO `YYYY-MM-DD`). |
| `cliente` | `string` | Código identificador del cliente que realizó la compra (ej. `C01`). |
| `producto` | `string` | Nombre comercial del producto vendido. |
| `ciudad` | `string` | Ciudad donde se registró la venta. |
| `cantidad` | `number` | Número de unidades vendidas en esa transacción. |
| `precio` | `number` | Precio unitario del producto en pesos colombianos (COP). |

## 2. Casos borde detectados

1. **Inconsistencia en capitalización de ciudades (`id: 5`):**
   - **Problema:** La ciudad aparece escrita como `"medellín"` (en minúscula), mientras que en los demás registros aparece como `"Medellín"`.
   - **Decisión:** Conservar el dato original en `datos.js`, pero normalizar siempre con `.trim().toLowerCase()` al comparar o agrupar para evitar grupos duplicados.
2. **Registro con cantidad cero (`id: 8`):**
   - **Problema:** La venta `id: 8` tiene `cantidad: 0`. No genera ingresos ni salidas de inventario, pero infla el conteo si se usa `ventas.length` para calcular el ticket promedio.
   - **Decisión:** Mantenerla en `datos.js`, pero excluirla del denominador de `ticketPromedio` (solo contar ventas con `cantidad > 0`).
3. **Clientes recurrentes (`C01`, `C02`, `C03`):**
   - **Problema:** Un mismo cliente realiza varias compras en diferentes fechas (ej. `C01` tiene 3 registros).
   - **Decisión:** No confundir "cantidad de ventas" con "cantidad de clientes únicos"; el historial registra transacciones individuales, no un listado de clientes.

---

## 3. Pseudocódigo de indicadores (MiniReto 2)

* **`valorVenta(venta)`:**
  - Retornar `venta.cantidad * venta.precio`.
* **`totalVendido(ventas)`:**
  - Iniciar `total = 0`.
  - Recorrer cada `venta` en `ventas`: sumar `valorVenta(venta)` a `total`.
  - Retornar `total`. (Con arreglo vacío devuelve `0`).
* **`unidadesVendidas(ventas)`:**
  - Iniciar `unidades = 0`.
  - Recorrer cada `venta` en `ventas`: sumar `venta.cantidad` a `unidades`.
  - Retornar `unidades`. (Con arreglo vacío devuelve `0`).
* **`ventaMayor(ventas)`:**
  - Si `ventas.length === 0`, retornar `null`.
  - Iniciar `mayor = ventas[0]`.
  - Recorrer cada `venta` en `ventas`: si `valorVenta(venta) > valorVenta(mayor)`, actualizar `mayor = venta`.
  - Retornar `mayor`.
* **`ticketPromedio(ventas)`:**
  - Iniciar `total = 0` y `validas = 0`.
  - Recorrer cada `venta` en `ventas`: si `venta.cantidad > 0`, sumar `valorVenta(venta)` a `total` y sumar `1` a `validas`.
  - Si `validas === 0`, retornar `0`. En caso contrario, retornar `total / validas`.
* **`ventasPorCiudad(ventas, ciudad)`:**
  - Normalizar `ciudad` con `.trim().toLowerCase()`.
  - Iniciar `total = 0`.
  - Recorrer cada `venta` en `ventas`: si `venta.ciudad` normalizada coincide con la buscada, sumar `valorVenta(venta)` a `total`.
  - Retornar `total`.

## 4. Trazas manuales (MiniReto 2)

### Traza A: `totalVendido` (primeros 4 registros)

| Paso | `id` | `cantidad` | `precio` | `valorVenta` | `total` acumulado |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Inicio | - | - | - | - | `0` |
| 1 | 1 | 2 | 42000 | 84000 | `84000` |
| 2 | 2 | 1 | 26000 | 26000 | `110000` |
| 3 | 3 | 1 | 95000 | 95000 | `205000` |
| 4 | 4 | 1 | 42000 | 42000 | `247000` |

### Traza B: `ventasPorCiudad(ventas, "Medellín")`

| Paso | `id` | `ciudad` original | Normalizada | ¿Coincide? | `valorVenta` | `total` acumulado |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| Inicio | - | - | - | - | - | `0` |
| 1 | 1 | `"Medellín"` | `"medellín"` | Sí | 84000 | `84000` |
| 4 | 4 | `"Medellín"` | `"medellín"` | Sí | 42000 | `126000` |
| 5 | 5 | `"medellín"` | `"medellín"` | Sí | 135000 | `261000` |
| 11 | 11 | `"Medellín"` | `"medellín"` | Sí | 95000 | `356000` |

---

## 5. Las 5 preguntas sobre colecciones (MiniReto 3)

| Función | ¿Qué recorro? | ¿Qué filtro? | ¿Qué transformo? | ¿Qué acumulo? | ¿Cómo agrupo? |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `totalVendidoM` | `ventas` | Ninguno | Cada venta a `valorVenta` | Suma de valores en un número | No agrupa |
| `unidadesVendidasM` | `ventas` | Ninguno | Cada venta a `cantidad` | Suma de cantidades | No agrupa |
| `ventasPorCiudadM` | `ventas` | Ventas cuya ciudad normalizada coincide | Cada venta a `valorVenta` | Suma de valores filtrados | No agrupa |
| `totalPorCiudad` | `ventas` | Ninguno | Ciudad a formato título | Suma de `valorVenta` por ciudad | Diccionario `{ ciudad: total }` |
| `unidadesPorProducto` | `ventas` | Ninguno | No transforma el nombre | Suma de `cantidad` por producto | Diccionario `{ producto: unidades }` |
| `topProductosPorValor` | `ventas` y `Object.entries` | Recorta a los primeros `k` con `slice` | Entradas a `{ producto, total }` | Suma de `valorVenta` por producto | Diccionario y luego arreglo ordenado |

---

## 6. Registro de depuración (MiniReto 4)

### Error 1: Ciudad duplicada ("Bogotá" aparecía dos veces)
- **Síntoma:** Al agrupar ventas por ciudad, aparecen claves separadas para la misma ciudad (ej. `"Bogotá"` y `"Bogotá "` o `"Medellín"` y `"medellín"`).
- **Entrada que lo produce:** Registros con diferencias de mayúsculas/minúsculas o espacios sobrantes (como `id: 5` con `"medellín"`).
- **Hipótesis:** La agrupación usa `venta.ciudad` sin limpiar antes de asignarla como clave del objeto.
- **Prueba realizada:** `Object.keys(totalPorCiudad(ventas))` ejecutado desde `src/verificar.js`.
- **Causa:** Comparación literal sensible a mayúsculas y espacios.
- **Corrección:** En `analitica.js`, todas las claves de ciudad pasan por `trim().toLowerCase()` (y `formatearCiudad` para visualización), devolviendo exactamente 4 grupos únicos: `Medellín`, `Bogotá`, `Cali` y `Pereira`.

### Error 2: Ticket promedio devuelve `NaN` en un día sin ventas
- **Síntoma:** Al consultar `ticketPromedio` con un arreglo vacío (resultado de filtrar un día sin ventas), se obtiene `NaN`.
- **Entrada que lo produce:** `ventasDelDia(ventas, "2026-09-10")` -> `[]`.
- **Hipótesis:** Se realiza la división `0 / 0` cuando `validas` es `0`.
- **Prueba realizada:** `ticketPromedio([])` en `src/verificar.js` y `imprimirResumenDia("2026-09-10")` en `src/reporte.js`.
- **Causa:** Falta de guarda antes de dividir entre la cantidad de ventas válidas.
- **Corrección:** Se agregó `if (validas === 0) return 0;` en `ticketPromedio`.