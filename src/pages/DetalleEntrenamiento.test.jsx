import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { graphql, HttpResponse } from "msw";
import { Route, Routes } from "react-router";
import { GRAPHQL_ENDPOINT } from "../config/rutasApi";
import { server } from "../mocks/server";
import { renderizar } from "../pruebas/render";
import { usePlanStore } from "../store/usePlanStore";
import DetalleEntrenamiento from "./DetalleEntrenamiento";

const apiGraphql = graphql.link(GRAPHQL_ENDPOINT);

const renderizarDetalle = (id) =>
    renderizar(
        <Routes>
            <Route path="/entrenamientos/:id" element={<DetalleEntrenamiento />} />
        </Routes>,
        { conApollo: true, initialEntries: [`/entrenamientos/${id}`] }
    );

describe("Página DetalleEntrenamiento (GraphQL)", () => {
    it("debería mostrar los ejercicios, repeticiones y calorías del entrenamiento", async () => {
        renderizarDetalle(2);

        expect(screen.getByRole("status")).toHaveTextContent("Cargando detalle del entrenamiento...");

        expect(await screen.findByTestId("detalle-titulo")).toHaveTextContent("Fuerza tren superior");
        expect(screen.getByTestId("detalle-calorias")).toHaveTextContent("320 kcal");
        expect(screen.getAllByTestId("ejercicio")).toHaveLength(4);
        expect(screen.getByRole("cell", { name: "Press banca" })).toBeInTheDocument();
    });

    it("debería indicar cuando el entrenamiento no existe", async () => {
        renderizarDetalle(999);

        expect(await screen.findByTestId("detalle-no-encontrado")).toHaveTextContent(
            "No se encontró un entrenamiento con el identificador 999."
        );
    });

    it("debería simular un error GraphQL sin reintento y desactivarlo", async () => {
        const usuario = userEvent.setup();
        renderizarDetalle(1);
        await screen.findByTestId("detalle-titulo");

        await usuario.click(screen.getByRole("button", { name: "Simular error GraphQL" }));

        expect(await screen.findByRole("alert")).toHaveTextContent(
            "No fue posible obtener el detalle del entrenamiento."
        );

        expect(screen.queryByRole("button", { name: "Reintentar" })).not.toBeInTheDocument();

        await usuario.click(screen.getByRole("button", { name: "Desactivar error simulado" }));

        expect(await screen.findByTestId("detalle-titulo")).toHaveTextContent("Cardio quema grasa");
    });

    it("debería recuperarse con Reintentar después de una falla temporal", async () => {
        const usuario = userEvent.setup();
        server.use(
            apiGraphql.query(
                "ObtenerEntrenamiento",
                () => HttpResponse.json({ errors: [{ message: "Servicio no disponible" }] }),
                { once: true }
            )
        );
        renderizarDetalle(3);

        expect(await screen.findByRole("alert")).toHaveTextContent("Servicio no disponible");

        await usuario.click(screen.getByRole("button", { name: "Reintentar" }));

        expect(await screen.findByTestId("detalle-titulo")).toHaveTextContent("Piernas y glúteos");
    });

    it("debería mantener el error visible si el reintento vuelve a fallar", async () => {
        const usuario = userEvent.setup();
        server.use(
            apiGraphql.query("ObtenerEntrenamiento", () =>
                HttpResponse.json({ errors: [{ message: "Servicio no disponible" }] })
            )
        );
        renderizarDetalle(3);

        await screen.findByRole("alert");
        await usuario.click(screen.getByRole("button", { name: "Reintentar" }));

        expect(await screen.findByRole("alert")).toHaveTextContent("Servicio no disponible");
        expect(screen.queryByTestId("detalle-entrenamiento")).not.toBeInTheDocument();
    });

    it("debería agregar el entrenamiento a Mi plan", async () => {
        const usuario = userEvent.setup();
        renderizarDetalle(4);
        await screen.findByTestId("detalle-titulo");

        await usuario.click(screen.getByRole("button", { name: "Agregar a mi plan" }));

        expect(screen.getByTestId("en-plan")).toHaveTextContent("Este entrenamiento ya está en tu plan.");
        expect(screen.queryByRole("button", { name: "Agregar a mi plan" })).not.toBeInTheDocument();
        expect(usePlanStore.getState().estaEnPlan(4)).toBe(true);
    });

    it("debería indicar que ya está en el plan si se agregó antes", async () => {
        usePlanStore.getState().agregar({ id: 5, titulo: "Yoga y movilidad", categoria: "Flexibilidad", duracion: 35 });
        renderizarDetalle(5);

        expect(await screen.findByTestId("en-plan")).toBeInTheDocument();
        expect(screen.getByRole("link", { name: "Ver mi plan" })).toHaveAttribute("href", "/mi-plan");
    });
});