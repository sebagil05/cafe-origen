const { ventas } = require("./datos");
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
  primeraVenta,
  totalVendidoCont,
  ventaMayorCont,
  totalPorCiudadCont,
  clientesRecurrentes,
  totalCiudadCadena,
  totalCiudadUnaPasada,
} = require("./analitica");

function formatoCOP(valor) {
  return `$${Math.round(valor).toLocaleString("es-CO")}`;
}

function imprimirResumenDia(fecha) {
  const registros = ventasDelDia(ventas, fecha);
  console.log(`\n--- Día: ${fecha} ---`);
  if (registros.length === 0) {
    console.log("Sin ventas registradas para esta fecha (Total: $0 | Unidades: 0 | Ticket promedio: $0).");
    return;
  }
  console.log(`Registros encontrados : ${registros.length}`);
  console.log(`Total del día         : ${formatoCOP(totalVendido(registros))}`);
  console.log(`Unidades vendidas     : ${unidadesVendidas(registros)}`);
  console.log(`Ticket promedio       : ${formatoCOP(ticketPromedio(registros))}`);
}

console.log("=====================================================");
console.log("       REPORTE DE ANALÍTICA — CAFÉ ORIGEN v0.1       ");
console.log("=====================================================");

// 1. Resumen general
console.log("\n1. RESUMEN GENERAL");
console.log("-----------------------------------------------------");
const mayor = ventaMayor(ventas);
console.log(`Total vendido         : ${formatoCOP(totalVendido(ventas))}`);
console.log(`Unidades vendidas     : ${unidadesVendidas(ventas)}`);
console.log(`Ticket promedio       : ${formatoCOP(ticketPromedio(ventas))}`);
if (mayor) {
  console.log(
    `Venta mayor           : ID ${mayor.id} — ${mayor.producto} (${formatoCOP(valorVenta(mayor))})`
  );
}

// 2. Ventas por ciudad
console.log("\n2. VENTAS POR CIUDAD");
console.log("-----------------------------------------------------");
const tablaCiudades = Object.entries(totalPorCiudad(ventas)).map(([ciudad, total]) => ({
  Ciudad: ciudad,
  Total: formatoCOP(total),
}));
console.table(tablaCiudades);

// 3. Unidades por producto
console.log("3. UNIDADES POR PRODUCTO");
console.log("-----------------------------------------------------");
const tablaProductos = Object.entries(unidadesPorProducto(ventas)).map(([producto, unidades]) => ({
  Producto: producto,
  Unidades: unidades,
}));
console.table(tablaProductos);

// 4. Top 3 productos por valor
console.log("4. TOP 3 PRODUCTOS POR VALOR GENERADO");
console.log("-----------------------------------------------------");
const top3 = topProductosPorValor(ventas, 3).map((item, idx) => ({
  Posición: idx + 1,
  Producto: item.producto,
  "Valor generado": formatoCOP(item.total),
}));
console.table(top3);

// 5. Resumen por día (un día con ventas y uno sin ventas)
console.log("5. CONSULTA POR FECHA");
console.log("-----------------------------------------------------");
imprimirResumenDia("2026-09-03");
imprimirResumenDia("2026-09-10");
console.log("\n=====================================================");