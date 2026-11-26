import ollama from 'ollama'
import { env, loadEnvFile } from "node:process";
import { writeFile, readFile } from "node:fs/promises";
import { GoogleGenAI } from '@google/genai';
loadEnvFile()

const { MODELO_IA_LOCAL, MODELO_IA_CLOUD, API_CLOUD } = env
const contextoUrl = new URL("./contexto.json", import.meta.url);

export async function guardarContexto(preguntar, respuesta) {
    await writeFile(contextoUrl, JSON.stringify(
        {
            "PREGUNTA:": preguntar,
            "RESPUESTA:": respuesta
        }, null, 2));
}

export async function recuperarContexto() {
    try {
        return await readFile(contextoUrl, { encoding: "utf8" });
    } catch (error) {
        if (error.code === "ENOENT") {
            return "{}";
        }
        throw error;
    }
}

export async function llamada(texto, proveedor = "LOCAL") {
    const proveedorNormalizado = String(proveedor ?? "LOCAL").trim().toUpperCase();

    if (!texto?.trim()) {
        return "Indica tu consulta";
    }
    if (proveedorNormalizado === "CLOUD") {
        if (!API_CLOUD) {
            throw new Error("Falta configurar API_CLOUD en el archivo .env");
        }
        if (!MODELO_IA_CLOUD?.trim()) {
            throw new Error("Falta configurar MODELO_IA_CLOUD en el archivo .env");
        }

        const ai = new GoogleGenAI({ apiKey: API_CLOUD });
        const contexto = await recuperarContexto();
        const respuesta = await ai.models.generateContent({
            model: MODELO_IA_CLOUD?.trim(),
            contents: `CONTEXTO: ANTERIOR: ${contexto}| 
            nuevo prompt: ${texto} `,
        });
        const resultado = respuesta.text?.trim();

        if (!resultado) {
            throw new Error("El proveedor cloud no devolvió una respuesta");
        }

        await guardarContexto(texto, resultado);
        return resultado;
    } else {
        if (!MODELO_IA_LOCAL) {
            throw new Error("Falta configurar MODELO_IA_LOCAL en el archivo .env");
        }

        const contexto = await recuperarContexto();
        const respuesta = await ollama.chat({
            model: MODELO_IA_LOCAL.trim(),
            messages: [{
                role: 'assistant',
                content: contexto
            },{
                role: 'user',
                content: texto
            }],
        })
        const resultado = respuesta.message?.content?.trim();

        if (!resultado) {
            throw new Error("El proveedor local no devolvió una respuesta");
        }

        await guardarContexto(texto, resultado);
        return resultado;
    }
}




