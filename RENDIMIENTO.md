# Informe de Rendimiento — Café Origen Analítica v0.2

## 1. Clasificación de complejidad del motor

| Función | Qué hace | Complejidad temporal | Complejidad espacial | Justificación | Medición con `n = 10.000` |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `primeraVenta` | Retorna el primer registro del arreglo | `O(1)` | `O(1)` | Acceso directo por índice `ventas[0]` sin ciclos | `1` operación |
| `valorVenta` | Calcula `cantidad * precio` de un registro | `O(1)` | `O(1)` | Una sola multiplicación sobre un objeto | `1` operación |
| `totalVendido` / `M` | Suma el valor de todas las ventas | `O(n)` | `O(1)` | Un solo recorrido; acumula en una variable numérica | `10.000` operaciones |
| `unidadesVendidas` / `M` | Suma las unidades de todas las ventas | `O(n)` | `O(1)` | Un solo recorrido; acumula en un entero | `10.000` operaciones |
| `ventaMayor` | Encuentra la venta de mayor valor | `O(n)` | `O(1)` | Un solo recorrido comparando contra el máximo actual | `10.000` operaciones |
| `ticketPromedio` | Promedia el valor de ventas con `cantidad > 0` | `O(n)` | `O(1)` | Un solo recorrido con dos acumuladores | `10.000` operaciones |
| `ventasPorCiudad` / `M` | Total vendido para una ciudad | `O(n)` | `O(1)` | Un recorrido; la versión `M` crea un arreglo filtrado (`O(n)` espacio) | `10.000` operaciones |
| `totalPorCiudad` | Agrupa el total vendido por ciudad | `O(n)` | `O(c)` ≈ `O(1)` | Un recorrido; el diccionario guarda solo `c` ciudades únicas | `10.000` operaciones |
| `unidadesPorProducto` | Suma unidades por producto | `O(n)` | `O(p)` | Un recorrido; el diccionario guarda `p` productos únicos | `10.000` operaciones |
| `topProductosPorValor` | Retorna los `k` productos de mayor valor | `O(n + p log p)` | `O(p)` | Agrupa en `O(n)` y ordena `p` productos únicos | `~10.000` operaciones |
| `ventasDelDia` | Filtra las ventas de una fecha | `O(n)` | `O(n)` | Un recorrido; crea un arreglo nuevo con las coincidencias | `10.000` operaciones |
| `totalCiudadCadena` | Cadena `map -> filter -> map -> reduce` | `O(n)` | `O(n)` | 4 recorridos (`O(4n)`) y 3 arreglos intermedios nuevos | `40.000` visitas |
| `totalCiudadUnaPasada` | Total por ciudad con un solo `for...of` | `O(n)` | `O(1)` | 1 recorrido sin crear arreglos intermedios | `10.000` operaciones |
| `clientesRecurrentes` | Encuentra clientes con más de una compra | `O(n²)` (peor caso `O(n³)` con `includes`) | `O(n)` | Dos ciclos anidados (`n(n-1)/2` pares) más búsqueda lineal en `recurrentes.includes` | `[tu tiempo en ms]` |

## 2. Proyección para 1.000.000 de ventas

Tomando como base una medición de referencia en `n = 10.000`:
- **Funciones lineales `O(n)`** (`totalVendido`, `ventaMayor`, `totalPorCiudad`, `totalCiudadUnaPasada`): al multiplicar `n` por 100 (de 10.000 a 1.000.000), el trabajo y el tiempo crecen aproximadamente **100 veces**. Si con 10.000 ventas tardan ~1–2 ms, con 1.000.000 tardarían típicamente **~0,1 a 0,2 segundos**.
- **Función cuadrática `O(n²)`** (`clientesRecurrentes`): al multiplicar `n` por 100, el número de comparaciones de pares crece aproximadamente **10.000 veces** (`100²`).
  - Fórmula de estimación: `T(1.000.000) ≈ T(10.000) × 10.000`.
  - *(Ejemplo: si `n = 10.000` tarda ~80 ms en tu máquina, `n = 100.000` tardaría ~8 segundos y `n = 1.000.000` tardaría ~800 segundos, unos 13 minutos).*

## 3. Riesgos (de mayor a menor)

1. **Alto — `clientesRecurrentes` (`O(n²)` / peor caso `O(n³)`):** Es el único cuello de botella crítico. Con el historial anual puede bloquear el proceso durante minutos.
2. **Medio — `totalCiudadCadena` (`O(n)` tiempo, `O(n)` espacio):** Aunque es lineal en tiempo, genera 3 arreglos intermedios innecesarios que presionan la memoria en servidores pequeños.
3. **Bajo — Resto del motor (`O(1)` y `O(n)`):** Escalan de forma predecible y manejable para millones de registros.

## 4. Plan de optimización (sin implementar aún)

- **Objetivo:** `clientesRecurrentes`.
- **Trabajo que se repite:** Para cada venta `i`, vuelve a recorrer todas las ventas posteriores `j` buscando si ese cliente ya apareció, y además `recurrentes.includes(...)` recorre repetidamente el arreglo de resultados.
- **Estrategia propuesta:** Guardar un conteo de apariciones por cliente en un objeto diccionario o un `Map` (`{ C01: 3, C02: 2, ... }`) —o usar dos `Set` (`vistos` y `recurrentes`)— en un solo recorrido. Así no hay que buscar hacia adelante ni llamar a `includes`, reduciendo la complejidad temporal de `O(n²)` a `O(n)`.
## 5. Nuevas funciones v1.0 (Día 3)

| Función | Qué hace | Complejidad temporal | Complejidad espacial | Justificación |
| :--- | :--- | :--- | :--- | :--- |
| `clientesRecurrentesSet` | Clientes con > 1 compra usando dos `Set` | `O(n)` | `O(n)` | Un recorrido con búsquedas `has`/`add` en `O(1)` promedio |
| `comprasPorCliente` / `clientesRecurrentesMap` | Cuenta compras con `Map` y filtra > 1 | `O(n)` | `O(n)` | Un recorrido para contar y otro sobre claves únicas |
| `comboRegaloBruta` | Par de productos que suman `valor` | `O(n²)` | `O(1)` | Dos ciclos anidados sobre el catálogo |
| `comboRegalo` | Par de productos que suman `valor` con `Map` | `O(n)` | `O(n)` | Un solo recorrido buscando `valor - precio` |
| `productoEstrellaPorCiudad` | Producto más frecuente por ciudad | `O(n)` | `O(n)` | `Map` de frecuencias por ciudad en una pasada |
| `primerClienteUnico` | Primer cliente con frecuencia 1 | `O(n)` | `O(n)` | Dos recorridos secuenciales y un `Map` |
| `mejorSemanaBruta` | Bloque de `k` días de mayor suma | `O(n · k)` | `O(1)` | Recalcula la suma de `k` días en cada posición |
| `mejorSemana` | Bloque de `k` días con ventana deslizante | `O(n)` | `O(1)` | Suma el día que entra y resta el que sale |
| `parMasCercano` | Par `<= presupuesto` con dos punteros | `O(n log n)` | `O(n)` | Ordenar el catálogo (`O(n log n)`) + dos punteros (`O(n)`) |

## 6. Comparación v0.1 vs. v1.0

| Escenario | v0.1 / con `clientesRecurrentes O(n²)` | v1.0 (todas `O(n)` / `O(n log n)`) | Mejora |
| :--- | :--- | :--- | :--- |
| `10.000` ventas | `[tu tiempo v0.1]` | `[tu tiempo v1.0]` | Órdenes de magnitud más rápido |
| `100.000` ventas | Varios minutos (bloqueo cuadrático) | `< 1–2 segundos` (cumple requisito `< 5s`) | Viable para producción |