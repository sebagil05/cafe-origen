# Café Origen — Analítica v0.1

Motor de analítica en Node.js para explorar, validar y reportar el historial de ventas de **Café Origen**.

## ¿Qué preguntas responde?
- ¿Cuál fue el total vendido, las unidades despachadas, el ticket promedio y la venta más alta?
- ¿Cuánto vendió cada ciudad (normalizando mayúsculas y espacios)?
- ¿Cuántas unidades se vendieron por producto y cuál es el Top 3 por valor generado?
- ¿Cómo se comportó un día específico (incluyendo días sin ventas)?

## Cómo ejecutarlo
Asegúrate de tener Node.js (LTS) instalado y ejecuta desde la raíz del proyecto:

```bash
# 1. Explorar los datos crudos
node src/explorar.js

# 2. Verificar equivalencia entre ciclos y métodos
node src/verificar.js

# 3. Generar el reporte completo de negocio (v0.1)
node src/reporte.js