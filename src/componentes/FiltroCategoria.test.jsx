import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import FiltroCategoria from "./FiltroCategoria";

describe("FiltroCategoria", () => {
    it("debería marcar la categoría seleccionada e informar la elección", async () => {
        const usuario = userEvent.setup();
        const onSeleccionar = jest.fn();
        render(<FiltroCategoria categorias={["Cardio", "Fuerza"]} seleccionada="Cardio" onSeleccionar={onSeleccionar} />);

        expect(screen.getByRole("button", { name: "Cardio" })).toHaveAttribute("aria-pressed", "true");
        expect(screen.getByRole("button", { name: "Todas" })).toHaveAttribute("aria-pressed", "false");

        await usuario.click(screen.getByRole("button", { name: "Fuerza" }));
        await usuario.click(screen.getByRole("button", { name: "Todas" }));

        expect(onSeleccionar.mock.calls).toEqual([["Fuerza"], [""]]);
    });
});