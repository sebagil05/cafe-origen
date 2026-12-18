const { ventas } = require("./datos");
const { generarVentas } = require("./generador");
const {
  primeraVenta,
  totalVendidoCont,
  ventaMayorCont,
  totalPorCiudadCont,
  clientesRecurrentes,
  totalCiudadCadena,
  totalCiudadUnaPasada,
} = require("./analitica");

console.log("=== MINI RETO 5: OPERACIONES POR TAMAÑO ===\n");
const tamanos = [100, 1000, 10000, 100000];
const tablaOps = [];

for (const n of tamanos) {
  const muestra = generarVentas(n);
  const c1 = { ops: 0 };
  const c2 = { ops: 0 };
  const c3 = { ops: 0 };
  const c4 = { ops: 0 };

  primeraVenta(muestra, c1);
  totalVendidoCont(muestra, c2);
  ventaMayorCont(muestra, c3);
  totalPorCiudadCont(muestra, c4);

  tablaOps.push({
    n,
    "primeraVenta O(1)": c1.ops,
    "totalVendido O(n)": c2.ops,
    "ventaMayor O(n)": c3.ops,
    "totalPorCiudad O(n)": c4.ops,
  });
}
console.table(tablaOps);

console.log("\n=== MINI RETO 6: CLIENTES RECURRENTES ===\n");
console.log("Prueba Día 1 (esperado: C01, C02, C03):", clientesRecurrentes(ventas));

const tamanosTiempo = [1000, 2000, 4000, 8000, 16000];
for (const n of tamanosTiempo) {
  const muestra = generarVentas(n);
  console.time(`clientesRecurrentes n=${n}`);
  clientesRecurrentes(muestra);
  console.timeEnd(`clientesRecurrentes n=${n}`);
}

console.log("\n=== MINI RETO 7: CADENA VS UNA PASADA (n=10.000) ===\n");
const muestra10k = generarVentas(10000);
const resCadena = totalCiudadCadena(muestra10k, "Medellín");
const resPasada = totalCiudadUnaPasada(muestra10k, "Medellín");
console.log("totalCiudadCadena    :", resCadena);
console.log("totalCiudadUnaPasada :", resPasada);
console.log("¿Mismo resultado?    :", resCadena === resPasada ? "OK" : "DIFERENTE");