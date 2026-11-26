import { llamada } from "./funciones.js";

function obtenerArgumento(nombre) {
    const argumento = process.argv.find((valor) =>
        valor.startsWith(`--${nombre}=`)
    );

    return argumento?.slice(nombre.length + 3);
}

const texto = obtenerArgumento("mensaje")?.trim();

if (!texto) {
    console.log("Indica tu consulta");
} else {
    const proveedor = obtenerArgumento("proveedor");

    if (!proveedor) {
        console.log(texto);
    }

    try {
        const respuesta = await llamada(texto, proveedor);
        console.log("RESPUESTA DE LA IA: ", respuesta);
    } catch (error) {
        console.error("Error al consultar la IA:", error.message);
        process.exitCode = 1;
    }
}