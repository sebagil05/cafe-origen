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
---

## 7. Predicciones y análisis de crecimiento (MiniReto 5)

- **Predicción previa:** Si `n` se multiplica por 10:
  - `primeraVenta` debería mantenerse igual (1 operación).
  - `totalVendido`, `ventaMayor` y `totalPorCiudad` deberían multiplicar sus operaciones por **10**.
- **Comparación con resultados:** Los resultados de `src/medir.js` confirmaron que `primeraVenta` se mantiene constante en `1` (`O(1)`), mientras que las tres funciones con ciclo pasan de `100` → `1.000` → `10.000` → `100.000` operaciones (`O(n)`).

## 8. Traza y diagnóstico de `clientesRecurrentes` (MiniReto 6)

### Traza con 5 ventas (`[i, j]`)
- `i = 0`: compara con `j = 1, 2, 3, 4` (**4** comparaciones).
- `i = 1`: compara con `j = 2, 3, 4` (**3** comparaciones).
- `i = 2`: compara con `j = 3, 4` (**2** comparaciones).
- `i = 3`: compara con `j = 4` (**1** comparación).
- Total: `4 + 3 + 2 + 1 = 10` comparaciones.
- **Generalización:** Para `n` ventas, hace $n(n - 1) / 2$ comparaciones de pares (`O(n²)`).

### Costo oculto de `recurrentes.includes`
`includes` recorre linealmente el arreglo `recurrentes`. En el peor caso (cuando hay muchos clientes recurrentes, proporcionales a `n`), esa búsqueda añade otro factor lineal dentro de los dos ciclos, elevando el peor caso teórico a **`O(n³)`**.

### Conclusión para la gerente (sin tecnicismos)
El reporte se vuelve lento porque, para saber si un cliente compró más de una vez, el programa actual compara **cada factura contra todas las demás** una y otra vez. Si el historial crece al doble, el trabajo se multiplica por cuatro; con el volumen de todo un año, el tiempo se dispara de segundos a varios minutos.

## 9. Tiempo, memoria y cadenas de métodos (MiniReto 7)

- **`totalCiudadCadena`:** hace **4 recorridos** (`map`, `filter`, `map`, `reduce`) y crea **3 arreglos intermedios**. Complejidad: `O(n)` en tiempo (`O(4n)` se simplifica eliminando la constante `4`) y `O(n)` en espacio.
- **`totalCiudadUnaPasada`:** hace **1 recorrido** (`for...of`) y crea **0 arreglos intermedios**. Complejidad: `O(n)` en tiempo y `O(1)` en espacio.
- **Por qué `O(4n)` es `O(n)`:** En notación Big O importa la *tasa de crecimiento* cuando `n` es grande, no el factor constante. Multiplicar por 4 no cambia la forma lineal de la curva.
- **Decisión final:** Se deja **`totalCiudadUnaPasada`** en el motor porque ahorra memoria en un servidor limitado y evita pasadas innecesarias, manteniendo el código claro y fácil de leer.

## 10. Revisión de compañero (MiniReto 8)
- **Observación:** Confirmar que `totalPorCiudad` tiene espacio `O(c)` (número de ciudades distintas), que en la práctica es constante si la lista de ciudades es fija, a diferencia de `ventasDelDia` que puede crecer hasta `O(n)`.
- **Respuesta:** Se ajustó la tabla en `RENDIMIENTO.md` para reflejar explícitamente la diferencia entre espacio proporcional a los registros (`O(n)`) y proporcional a los grupos únicos (`O(c)` / `O(p)`).
---

## 11. Método de resolución — `clientesRecurrentes` (MiniReto 9)
1. **Entender:** Entrada: arreglo de `ventas`. Salida: lista única de clientes con más de una compra. Restricción: `< 1s` con `100.000` ventas.
2. **Ejemplos:** Arreglo vacío `[]` -> `[]`; un cliente que compra 1 vez -> `[]`; datos del Día 1 -> `["C01", "C02", "C03"]`.
3. **Fuerza bruta:** Dos ciclos anidados + `includes` -> `O(n²)` (peor caso `O(n³)`).
4. **Optimización:** Usar `Set` (`vistos`, `recurrentes`) o `Map` (frecuencias) con búsqueda `O(1)` promedio.
5. **Implementación y prueba:** Ver `clientesRecurrentesSet` y `clientesRecurrentesMap` en `src/analitica.js` y `src/probar_dia3.js`.
6. **Intercambio tiempo vs. memoria:** Pasamos de tiempo cuadrático a lineal `O(n)` a cambio de memoria adicional `O(n)` para almacenar los clientes vistos.

## 12. Trazas de los MiniRetos 10 y 11

### Traza `comboRegalo(catalogo, 87000)`
1. `Origen Nariño 250 g (26.000)`: busca `61.000` -> no está. Guarda `26000`.
2. `Origen Huila 500 g (42.000)`: busca `45.000` -> no está. Guarda `42000`.
3. `Origen Sierra 500 g (45.000)`: busca `42.000` -> **SÍ está**. Retorna `[Origen Huila 500 g, Origen Sierra 500 g]`.

### Ventana deslizante `mejorSemana(ventasDiarias, 7)` (primeras 3 posiciones)
- **Ventana 1 (días 1–7):** `320+410+280+390+510+620+700 = 3230`
- **Ventana 2 (días 2–8):** `3230 - 320 + 300 = 3210`
- **Ventana 3 (días 3–9):** `3210 - 410 + 290 = 3090`

### Dos punteros `parMasCercano(catalogo, 100000)`
Catálogo ordenado: `[18k, 26k, 35k, 42k, 45k, 79k, 95k, 120k]`.
- `izq=0 (18k), der=7 (120k)`: suma `138k > 100k` -> mueve `der` a la izquierda.
- `izq=0 (18k), der=6 (95k)`: suma `113k > 100k` -> mueve `der` a la izquierda.
- `izq=0 (18k), der=5 (79k)`: suma `97k <= 100k` -> guarda mejor par (`97k`), mueve `izq` a la derecha.
- Continúa hasta cruzar punteros (`izq >= der`). El mejor par sin superar `100.000` es `Filtros de papel x100 (18.000) + Origen Huila 1 kg (79.000) = $97.000`.

## 13. Cierre de la semana (12 MiniRetos)
- **Día 1 (1–4):** Base funcional (`datos.js`, ciclos, métodos, reporte v0.1 y depuración).
- **Día 2 (5–8):** Evidencia de rendimiento (`generador.js`, `medir.js`, diagnóstico `O(n²)`, análisis espacial y `RENDIMIENTO.md`).
- **Día 3 (9–12):** Optimización y lanzamiento (`Set`/`Map`, complementos y frecuencias, ventana deslizante, dos punteros y `reporte.js` v1.0).