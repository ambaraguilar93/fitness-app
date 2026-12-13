import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import ErrorBoundary from "./ErrorBoundary";

// Componente de apoyo que falla al renderizar mientras `debeFallar` sea true.
let debeFallar = true;
function ComponenteInestable() {
    if (debeFallar) throw new Error("Falla de render simulada");
    return <p>Contenido recuperado</p>;
}

describe("ErrorBoundary", () => {
    beforeEach(() => {
        jest.spyOn(console, "error").mockImplementation(() => { });
    });

    it("debería renderizar los hijos cuando no hay errores", () => {
        debeFallar = false;
        render(
            <ErrorBoundary>
                <ComponenteInestable />
            </ErrorBoundary>
        );

        expect(screen.getByText("Contenido recuperado")).toBeInTheDocument();
    });

    it("debería mostrar un mensaje de error y recuperarse al reintentar", async () => {
        const usuario = userEvent.setup();
        debeFallar = true;
        render(
            <ErrorBoundary>
                <ComponenteInestable />
            </ErrorBoundary>
        );

        expect(screen.getByTestId("error-global")).toHaveTextContent("Algo salió mal");
        expect(console.error).toHaveBeenCalled();

        debeFallar = false;
        await usuario.click(screen.getByRole("button", { name: "Reintentar" }));

        expect(screen.getByText("Contenido recuperado")).toBeInTheDocument();
    });
});