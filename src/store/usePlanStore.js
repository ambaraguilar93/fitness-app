import { create } from "zustand";
import { persist } from "zustand/middleware";


//Estado global de Mi plan.
export const usePlanStore = create(
    persist(
        (set, get) => ({
            entrenamientos: [],

            estaEnPlan: (id) => get().entrenamientos.some((item) => item.id === String(id)),

            agregar: (entrenamiento) => {
                if (get().estaEnPlan(entrenamiento.id)) return;
                set((estado) => ({
                    entrenamientos: [
                        ...estado.entrenamientos,
                        {
                            id: String(entrenamiento.id),
                            titulo: entrenamiento.titulo,
                            categoria: entrenamiento.categoria,
                            duracion: entrenamiento.duracion,
                            completado: false,
                        },
                    ],
                }));
            },

            alternarCompletado: (id) =>
                set((estado) => ({
                    entrenamientos: estado.entrenamientos.map((item) =>
                        item.id === String(id) ? { ...item, completado: !item.completado } : item
                    ),
                })),

            quitar: (id) =>
                set((estado) => ({
                    entrenamientos: estado.entrenamientos.filter((item) => item.id !== String(id)),
                })),

            vaciar: () => set({ entrenamientos: [] }),
        }),
        { name: "fitness-mi-plan" }
    )
);