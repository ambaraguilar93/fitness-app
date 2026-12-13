import { screen } from "@testing-library/react";
import { renderizar } from "../pruebas/render";
import TarjetaEntrenamiento from "./TarjetaEntrenamiento";

describe("TarjetaEntrenamiento", () => {
    it("debería mostrar el resumen y enlazar al detalle", () => {
        renderizar(
            <TarjetaEntrenamiento
                entrenamiento={{ id: 2, titulo: "Fuerza tren superior", duracion: 45, categoria: "Fuerza", nivel: "Intermedio" }}
            />
        );

        expect(screen.getByRole("heading", { name: "Fuerza tren superior" })).toBeInTheDocument();
        expect(screen.getByText("Fuerza")).toBeInTheDocument();
        expect(screen.getByText("45 min · Intermedio")).toBeInTheDocument();
        expect(screen.getByRole("link", { name: "Ver detalle" })).toHaveAttribute("href", "/entrenamientos/2");
    });
});