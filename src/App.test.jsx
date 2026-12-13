import { screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "./App";
import { renderizar } from "./pruebas/render";

// Pruebas de integración. Se renderiza la aplicación completa (router, Apollo y MSW)
// y se recorre como lo haría un usuario.
describe("App (flujos completos)", () => {
    it("debería navegar desde Inicio al listado de entrenamientos", async () => {
        const usuario = userEvent.setup();
        renderizar(<App />, { conApollo: true });

        expect(screen.getByRole("heading", { level: 1, name: "Sigue tus entrenamientos" })).toBeInTheDocument();

        await usuario.click(screen.getByRole("link", { name: "Ver entrenamientos" }));

        expect(screen.getByRole("heading", { level: 1, name: "Entrenamientos" })).toBeInTheDocument();
        expect(await screen.findAllByTestId("tarjeta-entrenamiento")).toHaveLength(6);
    });

    it("debería marcar como activo el enlace de la sección actual", async () => {
        renderizar(<App />, { conApollo: true, initialEntries: ["/entrenamientos"] });

        await screen.findAllByTestId("tarjeta-entrenamiento");

        expect(screen.getByTestId("nav-entrenamientos")).toHaveAttribute("aria-current", "page");
        expect(screen.getByTestId("nav-inicio")).not.toHaveAttribute("aria-current");
    });

    it("debería abrir un detalle, agregarlo al plan y marcarlo como completado", async () => {
        const usuario = userEvent.setup();
        renderizar(<App />, { conApollo: true, initialEntries: ["/entrenamientos"] });

        // Listado (REST) → detalle (GraphQL)
        await usuario.click(await screen.findByTestId("ver-detalle-2"));
        expect(await screen.findByTestId("detalle-titulo")).toHaveTextContent("Fuerza tren superior");

        // Agregar al plan actualiza el contador del menú (estado global con Zustand)
        await usuario.click(screen.getByRole("button", { name: "Agregar a mi plan" }));
        expect(screen.getByTestId("contador-plan")).toHaveTextContent("(1)");
        expect(screen.getByTestId("en-plan")).toBeInTheDocument();

        // Mi plan muestra el entrenamiento y permite completarlo
        await usuario.click(screen.getByRole("link", { name: "Ver mi plan" }));
        const item = screen.getByTestId("item-plan");
        expect(within(item).getByText("Fuerza tren superior")).toBeInTheDocument();

        await usuario.click(screen.getByRole("checkbox", { name: "Completado: Fuerza tren superior" }));
        expect(screen.getByTestId("progreso-plan")).toHaveTextContent("100%");
    });

    it("debería mostrar la página 404 para una ruta desconocida y volver al inicio", async () => {
        const usuario = userEvent.setup();
        renderizar(<App />, { conApollo: true, initialEntries: ["/ruta-inexistente"] });

        expect(screen.getByRole("heading", { name: "Página no encontrada" })).toBeInTheDocument();

        await usuario.click(screen.getByRole("link", { name: "Volver al inicio" }));

        expect(screen.getByRole("heading", { level: 1, name: "Sigue tus entrenamientos" })).toBeInTheDocument();
    });
});