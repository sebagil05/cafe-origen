const { ventas } = require("./datos");
const { catalogo, ventasDiarias } = require("./catalogo");
const { generarVentas } = require("./generador");
const {
  clientesRecurrentes,
  clientesRecurrentesSet,
  clientesRecurrentesMap,
  comboRegaloBruta,
  comboRegalo,
  productoEstrellaPorCiudad,
  primerClienteUnico,
  mejorSemanaBruta,
  mejorSemana,
  parMasCercano,
} = require("./analitica");

function mismoConjunto(a, b) {
  const sa = [...a].sort().join(",");
  const sb = [...b].sort().join(",");
  return sa === sb;
}

console.log("=== MINI RETO 9: VERIFICACIÓN Y TIEMPOS ===\n");
const rOrig = clientesRecurrentes(ventas);
const rSet = clientesRecurrentesSet(ventas);
const rMap = clientesRecurrentesMap(ventas);
console.log("Día 1 coinciden:", mismoConjunto(rOrig, rSet) && mismoConjunto(rSet, rMap) ? "OK" : "DIFERENTE", rSet);

const m5k = generarVentas(5000);
console.log(
  "5.000 ventas coinciden:",
  mismoConjunto(clientesRecurrentes(m5k), clientesRecurrentesSet(m5k)) &&
    mismoConjunto(clientesRecurrentesSet(m5k), clientesRecurrentesMap(m5k))
    ? "OK"
    : "DIFERENTE"
);

for (const n of [1000, 10000, 100000]) {
  const muestra = generarVentas(n);
  console.log(`\n--- n = ${n} ---`);
  if (n <= 10000) {
    console.time("Original O(n^2)");
    clientesRecurrentes(muestra);
    console.timeEnd("Original O(n^2)");
  }
  console.time("Set O(n)");
  clientesRecurrentesSet(muestra);
  console.timeEnd("Set O(n)");

  console.time("Map O(n)");
  clientesRecurrentesMap(muestra);
  console.timeEnd("Map O(n)");
}

console.log("\n=== MINI RETO 10: COMBOS Y FRECUENCIAS ===\n");
console.log("Combo 87.000 (bruta):", comboRegaloBruta(catalogo, 87000));
console.log("Combo 87.000 (Map)  :", comboRegalo(catalogo, 87000));
console.log("Combo 61.000 (Map)  :", comboRegalo(catalogo, 61000));
console.log("Combo 50.000 (Map)  :", comboRegalo(catalogo, 50000));
console.log("Producto estrella por ciudad:", productoEstrellaPorCiudad(ventas));
console.log("Primer cliente único (Día 1):", primerClienteUnico(ventas));

console.log("\n=== MINI RETO 11: VENTANA DESLIZANTE Y DOS PUNTEROS ===\n");
console.log("Mejor semana sept (bruta)   :", mejorSemanaBruta(ventasDiarias, 7));
console.log("Mejor semana sept (ventana) :", mejorSemana(ventasDiarias, 7));

const dias100k = Array.from({ length: 100000 }, () => Math.floor(Math.random() * 500) + 100);
console.time("mejorSemanaBruta 100k (k=7)");
const b100k = mejorSemanaBruta(dias100k, 7);
console.timeEnd("mejorSemanaBruta 100k (k=7)");
console.time("mejorSemana ventana 100k (k=7)");
const v100k = mejorSemana(dias100k, 7);
console.timeEnd("mejorSemana ventana 100k (k=7)");
console.log("¿Coinciden en 100k?:", b100k.total === v100k.total && b100k.diaInicio === v100k.diaInicio ? "OK" : "DIFERENTE");

console.log("\nparMasCercano 100.000:", parMasCercano(catalogo, 100000));
console.log("parMasCercano 140.000:", parMasCercano(catalogo, 140000));
console.log("parMasCercano 40.000 :", parMasCercano(catalogo, 40000));