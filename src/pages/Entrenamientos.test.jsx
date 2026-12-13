import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { http, HttpResponse } from "msw";
import { REST_ENDPOINT } from "../config/rutasApi";
import { server } from "../mocks/server";
import { renderizar } from "../pruebas/render";
import { MENSAJES_ERROR } from "../servicios/entrenamientos";
import Entrenamientos from "./Entrenamientos";

const renderizarListado = (ruta = "/entrenamientos") =>
    renderizar(<Entrenamientos />, { initialEntries: [ruta] });

describe("Página Entrenamientos (listado REST)", () => {
    it("debería mostrar la carga y luego los entrenamientos con título, duración y categoría", async () => {
        renderizarListado();

        expect(screen.getByRole("status")).toHaveTextContent("Cargando entrenamientos...");

        expect(await screen.findAllByTestId("tarjeta-entrenamiento")).toHaveLength(6);
        expect(screen.getByRole("heading", { name: "Cardio quema grasa" })).toBeInTheDocument();
        expect(screen.getByText("30 min · Principiante")).toBeInTheDocument();
        expect(screen.queryByRole("status")).not.toBeInTheDocument();
    });

    it("debería filtrar por categoría y volver a mostrar todas", async () => {
        const usuario = userEvent.setup();
        renderizarListado();
        await screen.findAllByTestId("tarjeta-entrenamiento");

        await usuario.click(screen.getByRole("button", { name: "Fuerza" }));

        expect(screen.getAllByTestId("tarjeta-entrenamiento")).toHaveLength(2);
        expect(screen.getByRole("button", { name: "Fuerza" })).toHaveAttribute("aria-pressed", "true");
        expect(screen.getByTestId("resumen-filtro")).toHaveTextContent("Mostrando 2 de 6");

        await usuario.click(screen.getByRole("button", { name: "Todas" }));

        expect(screen.getAllByTestId("tarjeta-entrenamiento")).toHaveLength(6);
    });

    it("debería aplicar la categoría que viene en la URL", async () => {
        renderizarListado("/entrenamientos?categoria=HIIT");

        expect(await screen.findAllByTestId("tarjeta-entrenamiento")).toHaveLength(1);
        expect(screen.getByRole("heading", { name: "HIIT express" })).toBeInTheDocument();
        expect(screen.getByRole("button", { name: "HIIT" })).toHaveAttribute("aria-pressed", "true");
    });

    it.each([
        ["Simular error 404", MENSAJES_ERROR[404]],
        ["Simular error 500", MENSAJES_ERROR[500]],
        ["Simular error de red", MENSAJES_ERROR.red],
    ])("al presionar '%s' debería mostrar el error y recuperarse con Reintentar", async (boton, mensaje) => {
        const usuario = userEvent.setup();
        renderizarListado();
        await screen.findAllByTestId("tarjeta-entrenamiento");

        await usuario.click(screen.getByRole("button", { name: boton }));
        expect(await screen.findByRole("alert")).toHaveTextContent(mensaje);

        await usuario.click(screen.getByRole("button", { name: "Reintentar" }));

        expect(await screen.findAllByTestId("tarjeta-entrenamiento")).toHaveLength(6);
        expect(screen.queryByRole("alert")).not.toBeInTheDocument();
    });

    it("debería mostrar un mensaje cuando no hay entrenamientos", async () => {
        const usuario = userEvent.setup();
        renderizarListado();
        await screen.findAllByTestId("tarjeta-entrenamiento");

        await usuario.click(screen.getByRole("button", { name: "Simular lista vacía" }));

        expect(await screen.findByTestId("lista-vacia")).toHaveTextContent(
            "No hay entrenamientos disponibles por el momento."
        );
    });

    it("debería conservar los últimos datos cuando falla una actualización", async () => {
        const usuario = userEvent.setup();
        renderizarListado();
        await screen.findAllByTestId("tarjeta-entrenamiento");

        // Desde ahora la API responde 500.
        server.use(http.get(REST_ENDPOINT, () => new HttpResponse(null, { status: 500 })));

        await usuario.click(screen.getByRole("button", { name: "Actualizar" }));

        expect(await screen.findByRole("alert")).toHaveTextContent(MENSAJES_ERROR[500]);
        expect(screen.getAllByTestId("tarjeta-entrenamiento")).toHaveLength(6);
        expect(
            screen.getByText("Mientras tanto, puedes revisar los últimos entrenamientos cargados.")
        ).toBeInTheDocument();
    });
});