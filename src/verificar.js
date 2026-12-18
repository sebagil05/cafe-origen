const { ventas } = require("./datos");
const {
  totalVendido,
  totalVendidoM,
  unidadesVendidas,
  unidadesVendidasM,
  ventasPorCiudad,
  ventasPorCiudadM,
  ticketPromedio,
  ventaMayor,
  totalPorCiudad,
  topProductosPorValor,
} = require("./analitica");

function comprobar(nombre, ciclo, metodo) {
  const estado = ciclo === metodo ? "OK" : "DIFERENTE";
  console.log(`[${estado}] ${nombre} | Ciclo: ${ciclo} | Método: ${metodo}`);
}

console.log("=== VERIFICACIÓN CICLOS VS MÉTODOS ===\n");
comprobar("totalVendido (completo)", totalVendido(ventas), totalVendidoM(ventas));
comprobar("totalVendido (vacío)", totalVendido([]), totalVendidoM([]));
comprobar("unidadesVendidas (completo)", unidadesVendidas(ventas), unidadesVendidasM(ventas));
comprobar("ventasPorCiudad Medellín", ventasPorCiudad(ventas, "Medellín"), ventasPorCiudadM(ventas, "Medellín"));
comprobar("ventasPorCiudad '  medellín  '", ventasPorCiudad(ventas, "  medellín  "), ventasPorCiudadM(ventas, "  medellín  "));
comprobar("ventasPorCiudad Bogotá", ventasPorCiudad(ventas, "Bogotá"), ventasPorCiudadM(ventas, "Bogotá"));

console.log("\n=== PRUEBAS DE CASOS BORDE (ARREGLO VACÍO) ===");
console.log("ticketPromedio([]):", ticketPromedio([]));
console.log("ventaMayor([]):", ventaMayor([]));

console.log("\n=== AGRUPACIÓN Y RANKING ===");
console.log("Ciudades en totalPorCiudad:", Object.keys(totalPorCiudad(ventas)));
console.log("Top 3 productos:", topProductosPorValor(ventas, 3));
console.log("¿Se conservó el orden original? Primer ID:", ventas[0].id, "| Último ID:", ventas[ventas.length - 1].id);