const { ventas: ventasReales } = require("./datos");
const { catalogo, ventasDiarias } = require("./catalogo");
const { generarVentas } = require("./generador");
const {
  valorVenta,
  totalVendido,
  unidadesVendidas,
  ventaMayor,
  ticketPromedio,
  totalPorCiudad,
  unidadesPorProducto,
  topProductosPorValor,
  ventasDelDia,
  clientesRecurrentesSet,
  productoEstrellaPorCiudad,
  primerClienteUnico,
  comboRegalo,
  mejorSemana,
  parMasCercano,
} = require("./analitica");

function formatoCOP(valor) {
  return `$${Math.round(valor).toLocaleString("es-CO")}`;
}

function imprimirResumenDia(ventas, fecha) {
  const registros = ventasDelDia(ventas, fecha);
  console.log(`\n--- Día: ${fecha} ---`);
  if (registros.length === 0) {
    console.log("Sin ventas registradas para esta fecha (Total: $0 | Unidades: 0 | Ticket promedio: $0).");
    return;
  }
  console.log(`Registros encontrados    : ${registros.length}`);
  console.log(`Total del día            : ${formatoCOP(totalVendido(registros))}`);
  console.log(`Unidades vendidas        : ${unidadesVendidas(registros).toLocaleString("es-CO")}`);
  console.log(`Ticket promedio          : ${formatoCOP(ticketPromedio(registros))}`);
}

const argN = parseInt(process.argv[2], 10);
const usandoGenerador = !Number.isNaN(argN) && argN > 0;
const ventas = usandoGenerador ? generarVentas(argN) : ventasReales;

console.time("Tiempo total reporte v1.0");

console.log("=========================================================");
console.log("        REPORTE DE ANALÍTICA — CAFÉ ORIGEN v1.0          ");
console.log(
  `        Origen: ${
    usandoGenerador
      ? `${argN.toLocaleString("es-CO")} ventas simuladas`
      : "12 ventas reales (Día 1)"
  }`
);
console.log("=========================================================");

// 1. Resumen general
console.log("\n1. RESUMEN GENERAL");
console.log("---------------------------------------------------------");
const mayor = ventaMayor(ventas);
console.log(`Total vendido            : ${formatoCOP(totalVendido(ventas))}`);
console.log(`Unidades vendidas        : ${unidadesVendidas(ventas).toLocaleString("es-CO")}`);
console.log(`Ticket promedio          : ${formatoCOP(ticketPromedio(ventas))}`);
if (mayor) {
  console.log(
    `Venta mayor              : ID ${mayor.id} — ${mayor.producto} (${formatoCOP(valorVenta(mayor))})`
  );
}

// 2. Ventas por ciudad
console.log("\n2. VENTAS POR CIUDAD");
console.log("---------------------------------------------------------");
console.table(
  Object.entries(totalPorCiudad(ventas)).map(([ciudad, total]) => ({
    Ciudad: ciudad,
    Total: formatoCOP(total),
  }))
);

// 3. Unidades por producto
console.log("3. UNIDADES POR PRODUCTO");
console.log("---------------------------------------------------------");
console.table(
  Object.entries(unidadesPorProducto(ventas)).map(([producto, unidades]) => ({
    Producto: producto,
    Unidades: unidades,
  }))
);

// 4. Top 3 productos por valor generado
console.log("4. TOP 3 PRODUCTOS POR VALOR GENERADO");
console.log("---------------------------------------------------------");
console.table(
  topProductosPorValor(ventas, 3).map((item, idx) => ({
    Posición: idx + 1,
    Producto: item.producto,
    "Valor generado": formatoCOP(item.total),
  }))
);

// 5. Clientes recurrentes (O(n) con Set) y cupón de regreso
console.log("5. CLIENTES (OPTIMIZADO O(n))");
console.log("---------------------------------------------------------");
const recurrentes = clientesRecurrentesSet(ventas);
console.log(
  `Clientes recurrentes     : ${recurrentes.length} ${
    usandoGenerador ? "" : `(${recurrentes.join(", ")})`
  }`
);
console.log(`1er cliente único (cupón): ${primerClienteUnico(ventas) || "Ninguno"}`);

// 6. Producto estrella por ciudad
console.log("\n6. PRODUCTO ESTRELLA POR CIUDAD");
console.log("---------------------------------------------------------");
console.table(
  Object.entries(productoEstrellaPorCiudad(ventas)).map(([ciudad, info]) => ({
    Ciudad: ciudad,
    Producto: info.producto,
    Apariciones: info.apariciones,
  }))
);

// 7. Combos y presupuesto (Catálogo)
console.log("7. ANÁLISIS COMERCIAL (CATÁLOGO)");
console.log("---------------------------------------------------------");
const combo87 = comboRegalo(catalogo, 87000);
console.log(
  `Combo regalo $87.000     : ${
    combo87 ? `${combo87[0].producto} + ${combo87[1].producto}` : "Sin combinación"
  }`
);
const par100 = parMasCercano(catalogo, 100000);
console.log(
  `Mejor par <= $100.000    : ${
    par100
      ? `${par100.productos[0].producto} + ${par100.productos[1].producto} (${formatoCOP(par100.total)})`
      : "Sin combinación"
  }`
);

// 8. Mejor semana de septiembre (Ventana deslizante)
const sem = mejorSemana(ventasDiarias, 7);
console.log("\n8. MEJOR SEMANA DE SEPTIEMBRE (VENTANA DESLIZANTE)");
console.log("---------------------------------------------------------");
if (sem) {
  console.log(
    `Inicia en el día ${sem.diaInicio} | Total acumulado: ${formatoCOP(sem.total * 1000)}`
  );
}

// 9. Consulta por fecha (un día con ventas y uno sin ventas)
console.log("\n9. CONSULTA POR FECHA");
console.log("---------------------------------------------------------");
imprimirResumenDia(ventas, "2026-09-03");
imprimirResumenDia(ventas, "2026-09-30");

console.log("\n=========================================================");
console.timeEnd("Tiempo total reporte v1.0");