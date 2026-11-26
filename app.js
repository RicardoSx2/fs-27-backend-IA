import {llamada} from "./funciones.js";

const [_, __, mensaje, proveedor] = process.argv
if (mensaje === undefined || !mensaje.includes("--mensaje=")) {
    console.log('Indica tu consulta');
}else{
    const [_, texto] = mensaje.split("--mensaje=");
    let respuesta = "";

if (proveedor && proveedor.includes("--proveedor=")) {
    const [_, proveedor_ia] = proveedor.split("--proveedor=");
    respuesta = await llamada(texto, proveedor_ia);
}else{
    console.log(texto);
    respuesta = await llamada(texto);
}
console.log("RESPUESTA DE LA IA: ", respuesta);
}