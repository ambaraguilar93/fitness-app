import { REST_ENDPOINT } from "../config/rutasApi";

export const MENSAJES_ERROR = {
    404: "No se encontró el listado de entrenamientos.",
    500: "El servidor tuvo un problema. Intenta nuevamente.",
    red: "No hay conexión con el servidor. Revisa tu conexión e intenta nuevamente.",
    datos: "La respuesta del servidor no tiene un formato válido.",
    generico: "No fue posible obtener los entrenamientos.",
};

export async function obtenerEntrenamientos({ simularError = "", signal } = {}) {
    const url = simularError ? `${REST_ENDPOINT}?error=${simularError}` : REST_ENDPOINT;

    let respuesta;
    try {
        respuesta = await fetch(url, { signal });
    } catch (error) {
        if (error.name === "AbortError") throw error;
        throw new Error(MENSAJES_ERROR.red, { cause: error });
    }

    if (!respuesta.ok) {
        throw new Error(MENSAJES_ERROR[respuesta.status] ?? MENSAJES_ERROR.generico);
    }

    // Si la respuesta no es JSON (por ejemplo, HTML), se informa un error de datos.
    try {
        return await respuesta.json();
    } catch (error) {
        throw new Error(MENSAJES_ERROR.datos, { cause: error });
    }
}