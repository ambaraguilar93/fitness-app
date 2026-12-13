import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import EstadoPeticion from "./EstadoPeticion";

describe("EstadoPeticion", () => {
    it("no debería renderizar nada si no hay carga ni error", () => {
        const { container } = render(<EstadoPeticion cargando={false} error="" />);
        expect(container).toBeEmptyDOMElement();
    });

    it("debería mostrar el mensaje de carga por defecto", () => {
        render(<EstadoPeticion cargando error="" />);
        expect(screen.getByRole("status")).toHaveTextContent("Cargando...");
    });

    it("debería mostrar el error y ejecutar el reintento", async () => {
        const usuario = userEvent.setup();
        const onReintentar = jest.fn();
        render(<EstadoPeticion cargando={false} error="Algo falló" onReintentar={onReintentar} />);

        expect(screen.getByRole("alert")).toHaveTextContent("Algo falló");
        await usuario.click(screen.getByRole("button", { name: "Reintentar" }));

        expect(onReintentar).toHaveBeenCalledTimes(1);
    });

    it("no debería ofrecer reintento si no se entrega onReintentar", () => {
        render(<EstadoPeticion cargando={false} error="Error intencional" />);
        expect(screen.queryByRole("button")).not.toBeInTheDocument();
    });
});