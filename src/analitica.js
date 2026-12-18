// Función auxiliar interna para normalizar texto de ciudades
function normalizarCiudad(ciudad) {
    return ciudad.trim().toLowerCase();
}

// Función auxiliar interna para mostrar el nombre de la ciudad en formato título
function formatearCiudad(ciudad) {
    const limpia = ciudad.trim().toLowerCase();
    if (!limpia) return "";
    return limpia.charAt(0).toUpperCase() + limpia.slice(1);
}

// ================= MINI RETO 2: CICLOS MANUALES =================

function valorVenta(venta) {
    return venta.cantidad * venta.precio;
}

function totalVendido(ventas) {
    let total = 0;
    for (const venta of ventas) {
        total += valorVenta(venta);
    }
    return total;
}

function unidadesVendidas(ventas) {
    let unidades = 0;
    for (const venta of ventas) {
        unidades += venta.cantidad;
    }
    return unidades;
}

function ventaMayor(ventas) {
    if (ventas.length === 0) return null;

    let mayor = ventas[0];
    for (const venta of ventas) {
        if (valorVenta(venta) > valorVenta(mayor)) {
            mayor = venta;
        }
    }
    return mayor;
}

function ticketPromedio(ventas) {
    let total = 0;
    let validas = 0;

    for (const venta of ventas) {
        if (venta.cantidad > 0) {
            total += valorVenta(venta);
            validas += 1;
        }
    }

    if (validas === 0) return 0;
    return total / validas;
}

function ventasPorCiudad(ventas, ciudad) {
    const ciudadBuscada = normalizarCiudad(ciudad);
    let total = 0;

    for (const venta of ventas) {
        if (normalizarCiudad(venta.ciudad) === ciudadBuscada) {
            total += valorVenta(venta);
        }
    }
    return total;
}

// ================= MINI RETO 3: MÉTODOS DE ARREGLO =================

function totalVendidoM(ventas) {
    return ventas.reduce((acc, venta) => acc + valorVenta(venta), 0);
}

function unidadesVendidasM(ventas) {
    return ventas.reduce((acc, venta) => acc + venta.cantidad, 0);
}

function ventasPorCiudadM(ventas, ciudad) {
    const ciudadBuscada = normalizarCiudad(ciudad);
    return ventas
        .filter((venta) => normalizarCiudad(venta.ciudad) === ciudadBuscada)
        .reduce((acc, venta) => acc + valorVenta(venta), 0);
}

function totalPorCiudad(ventas) {
    return ventas.reduce((acc, venta) => {
        const clave = formatearCiudad(venta.ciudad);
        acc[clave] = (acc[clave] || 0) + valorVenta(venta);
        return acc;
    }, {});
}

function unidadesPorProducto(ventas) {
    return ventas.reduce((acc, venta) => {
        const clave = venta.producto;
        acc[clave] = (acc[clave] || 0) + venta.cantidad;
        return acc;
    }, {});
}

function topProductosPorValor(ventas, k) {
    const valorPorProducto = ventas.reduce((acc, venta) => {
        const clave = venta.producto;
        acc[clave] = (acc[clave] || 0) + valorVenta(venta);
        return acc;
    }, {});

    // Usamos spread (...) sobre Object.entries para no mutar nada externo
    return [...Object.entries(valorPorProducto)]
        .map(([producto, total]) => ({ producto, total }))
        .sort((a, b) => b.total - a.total)
        .slice(0, k);
}

// ================= MINI RETO 4: FILTRO POR FECHA =================

function ventasDelDia(ventas, fecha) {
    return ventas.filter((venta) => venta.fecha === fecha);
}
// ================= MINI RETO 5: CONSTANTE E INSTRUMENTADAS =================

function primeraVenta(ventas, contador) {
    if (contador) contador.ops += 1;
    return ventas.length > 0 ? ventas[0] : null;
}

function totalVendidoCont(ventas, contador) {
    let total = 0;
    for (const venta of ventas) {
        contador.ops += 1; // visita al elemento
        total += valorVenta(venta);
    }
    return total;
}

function ventaMayorCont(ventas, contador) {
    if (ventas.length === 0) return null;
    let mayor = ventas[0];
    for (const venta of ventas) {
        contador.ops += 1; // visita y comparación
        if (valorVenta(venta) > valorVenta(mayor)) {
            mayor = venta;
        }
    }
    return mayor;
}

function totalPorCiudadCont(ventas, contador) {
    const resultado = {};
    for (const venta of ventas) {
        contador.ops += 1; // visita al elemento
        const clave = formatearCiudad(venta.ciudad);
        resultado[clave] = (resultado[clave] || 0) + valorVenta(venta);
    }
    return resultado;
}

// ================= MINI RETO 6: CLIENTES RECURRENTES O(n²) =================

function clientesRecurrentes(ventas) {
    const recurrentes = [];
    for (let i = 0; i < ventas.length; i++) {
        for (let j = i + 1; j < ventas.length; j++) {
            if (
                ventas[i].cliente === ventas[j].cliente &&
                !recurrentes.includes(ventas[i].cliente)
            ) {
                recurrentes.push(ventas[i].cliente);
            }
        }
    }
    return recurrentes;
}

// ================= MINI RETO 7: CADENA VS UNA PASADA =================

function totalCiudadCadena(ventas, ciudad) {
    const ciudadBuscada = normalizarCiudad(ciudad);
    return ventas
    .map((v) => ({ ...v, ciudadNorm: normalizarCiudad(v.ciudad) }))
    .filter((v) => v.ciudadNorm === ciudadBuscada)
    .map((v) => v.cantidad * v.precio)
    .reduce((acc, val) => acc + val, 0);
}

function totalCiudadUnaPasada(ventas, ciudad) {
    const ciudadBuscada = normalizarCiudad(ciudad);
    let total = 0;
    for (const v of ventas) {
        if (normalizarCiudad(v.ciudad) === ciudadBuscada) {
            total += v.cantidad * v.precio;
        }
    }
    return total;
}

module.exports = {
    valorVenta,
    totalVendido,
    unidadesVendidas,
    ventaMayor,
    ticketPromedio,
    ventasPorCiudad,
    totalVendidoM,
    unidadesVendidasM,
    ventasPorCiudadM,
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
};