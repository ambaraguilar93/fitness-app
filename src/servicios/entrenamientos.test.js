import { http, HttpResponse } from "msw";
import { REST_ENDPOINT } from "../config/rutasApi";
import { server } from "../mocks/server";
import { MENSAJES_ERROR, obtenerEntrenamientos } from "./entrenamientos";

describe("servicio obtenerEntrenamientos (REST)", () => {
    it("debería devolver el listado con título, duración y categoría", async () => {
        const datos = await obtenerEntrenamientos();

        expect(datos).toHaveLength(6);
        expect(datos[0]).toMatchObject({
            titulo: "Cardio quema grasa",
            duracion: 30,
            categoria: "Cardio",
        });
    });

    it("debería devolver una lista vacía cuando no hay entrenamientos", async () => {
        await expect(obtenerEntrenamientos({ simularError: "vacio" })).resolves.toEqual([]);
    });

    it.each([
        ["404", MENSAJES_ERROR[404]],
        ["500", MENSAJES_ERROR[500]],
        ["red", MENSAJES_ERROR.red],
    ])("debería traducir el error simulado %s a un mensaje claro", async (tipo, mensaje) => {
        await expect(obtenerEntrenamientos({ simularError: tipo })).rejects.toThrow(mensaje);
    });

    it("debería usar el mensaje genérico para un estado HTTP no contemplado", async () => {
        // Se reemplaza el handler solo para esta prueba.
        server.use(http.get(REST_ENDPOINT, () => new HttpResponse(null, { status: 503 })));

        await expect(obtenerEntrenamientos()).rejects.toThrow(MENSAJES_ERROR.generico);
    });

    it("debería propagar la cancelación sin convertirla en error de red", async () => {
        const controlador = new AbortController();
        controlador.abort();

        await expect(
            obtenerEntrenamientos({ signal: controlador.signal })
        ).rejects.toMatchObject({ name: "AbortError" });
    });

    it("debería informar un error de datos si la respuesta no es JSON válido", async () => {
        // Simula lo que ocurre si la petición no la atiende MSW y responde Vite con HTML.
        server.use(
            http.get(REST_ENDPOINT, () =>
                new HttpResponse("<!doctype html><html></html>", {
                    status: 200,
                    headers: { "Content-Type": "text/html" },
                })
            )
        );

        await expect(obtenerEntrenamientos()).rejects.toThrow(MENSAJES_ERROR.datos);
    });
});