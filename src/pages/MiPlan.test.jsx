import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { renderizar } from "../pruebas/render";
import { usePlanStore } from "../store/usePlanStore";
import MiPlan from "./MiPlan";

const cardio = { id: 1, titulo: "Cardio quema grasa", categoria: "Cardio", duracion: 30 };
const fuerza = { id: 2, titulo: "Fuerza tren superior", categoria: "Fuerza", duracion: 45 };

// Prepara el estado global antes de renderizar.
function prepararPlan(...entrenamientos) {
    entrenamientos.forEach((e) => usePlanStore.getState().agregar(e));
}

describe("Página MiPlan", () => {
    it("debería invitar a explorar cuando el plan está vacío", () => {
        renderizar(<MiPlan />);

        expect(screen.getByTestId("mi-plan-vacio")).toHaveTextContent("Aún no agregas entrenamientos a tu plan.");
        expect(screen.getByRole("link", { name: "Explorar entrenamientos" })).toHaveAttribute("href", "/entrenamientos");
    });

    it("debería listar los entrenamientos con el progreso y los minutos totales", () => {
        prepararPlan(cardio, fuerza);
        renderizar(<MiPlan />);

        expect(screen.getAllByTestId("item-plan")).toHaveLength(2);
        expect(screen.getByTestId("progreso-plan")).toHaveTextContent("0%");
        expect(screen.getByTestId("progreso-plan")).toHaveTextContent("0 de 2 completados");
        expect(screen.getByTestId("progreso-plan")).toHaveTextContent("75 min en total");
    });

    it("debería actualizar el progreso al marcar y desmarcar un entrenamiento", async () => {
        const usuario = userEvent.setup();
        prepararPlan(cardio, fuerza);
        renderizar(<MiPlan />);

        const casilla = screen.getByRole("checkbox", { name: "Completado: Cardio quema grasa" });
        await usuario.click(casilla);

        expect(casilla).toBeChecked();
        expect(screen.getByTestId("progreso-plan")).toHaveTextContent("1 de 2 completados");
        expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "50");

        await usuario.click(casilla);

        expect(casilla).not.toBeChecked();
        expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "0");
    });

    it("debería quitar un entrenamiento del plan", async () => {
        const usuario = userEvent.setup();
        prepararPlan(cardio, fuerza);
        renderizar(<MiPlan />);

        await usuario.click(screen.getByTestId("quitar-1"));

        expect(screen.getAllByTestId("item-plan")).toHaveLength(1);
        expect(screen.queryByText("Cardio quema grasa")).not.toBeInTheDocument();
    });

    it("debería vaciar el plan completo", async () => {
        const usuario = userEvent.setup();
        prepararPlan(cardio, fuerza);
        renderizar(<MiPlan />);

        await usuario.click(screen.getByRole("button", { name: "Vaciar plan" }));

        expect(screen.getByTestId("mi-plan-vacio")).toBeInTheDocument();
    });
});