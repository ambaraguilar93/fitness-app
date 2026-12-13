import { usePlanStore } from "./usePlanStore";

const cardio = { id: 1, titulo: "Cardio quema grasa", categoria: "Cardio", duracion: 30 };
const fuerza = { id: 2, titulo: "Fuerza tren superior", categoria: "Fuerza", duracion: 45 };

// Acceso directo a las acciones del store, fuera de un componente.
const store = () => usePlanStore.getState();

describe("usePlanStore (Mi plan)", () => {
    beforeEach(() => {
        usePlanStore.setState({ entrenamientos: [] });
    });

    it("debería agregar un entrenamiento como pendiente", () => {
        store().agregar(cardio);

        expect(store().entrenamientos).toEqual([
            { id: "1", titulo: "Cardio quema grasa", categoria: "Cardio", duracion: 30, completado: false },
        ]);
        expect(store().estaEnPlan(1)).toBe(true);
        expect(store().estaEnPlan("1")).toBe(true);
    });

    it("no debería duplicar un entrenamiento que ya está en el plan", () => {
        store().agregar(cardio);
        store().agregar(cardio);

        expect(store().entrenamientos).toHaveLength(1);
    });

    it("debería marcar y desmarcar un entrenamiento como completado", () => {
        store().agregar(cardio);
        store().agregar(fuerza);

        store().alternarCompletado(1);
        expect(store().entrenamientos[0].completado).toBe(true);
        expect(store().entrenamientos[1].completado).toBe(false);

        store().alternarCompletado("1");
        expect(store().entrenamientos[0].completado).toBe(false);
    });

    it("debería quitar un entrenamiento y vaciar el plan", () => {
        store().agregar(cardio);
        store().agregar(fuerza);

        store().quitar(1);
        expect(store().entrenamientos.map((item) => item.titulo)).toEqual(["Fuerza tren superior"]);

        store().vaciar();
        expect(store().entrenamientos).toEqual([]);
    });

    it("debería persistir el plan en localStorage", () => {
        store().agregar(cardio);

        const guardado = JSON.parse(localStorage.getItem("fitness-mi-plan"));
        expect(guardado.state.entrenamientos[0].titulo).toBe("Cardio quema grasa");
    });
});