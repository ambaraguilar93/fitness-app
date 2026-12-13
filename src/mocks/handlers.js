import { delay, graphql, http, HttpResponse } from "msw";
import { GRAPHQL_ENDPOINT, REST_ENDPOINT } from "../config/rutasApi";
import { detalles, entrenamientos } from "./datos";

const apiGraphql = graphql.link(GRAPHQL_ENDPOINT);

export const handlers = [
    // (REST) listado de entrenamientos.
    // ?error=404 | 500 | red | vacio permite simular escenarios desde la interfaz.
    http.get(REST_ENDPOINT, async ({ request }) => {
        await delay();

        const error = new URL(request.url).searchParams.get("error");

        if (error === "404") {
            return HttpResponse.json({ mensaje: "Recurso no encontrado" }, { status: 404 });
        }
        if (error === "500") {
            return HttpResponse.json({ mensaje: "Error interno del servidor" }, { status: 500 });
        }
        if (error === "red") {
            return HttpResponse.error();
        }
        if (error === "vacio") {
            return HttpResponse.json([]);
        }

        return HttpResponse.json(entrenamientos);
    }),

    // (GraphQL) detalle de un entrenamiento con ejercicios y calorías.
    apiGraphql.query("ObtenerEntrenamiento", async ({ variables }) => {
        await delay();

        if (variables.simularError) {
            return HttpResponse.json({
                errors: [{ message: "No fue posible obtener el detalle del entrenamiento." }],
            });
        }

        const resumen = entrenamientos.find((item) => String(item.id) === String(variables.id));

        if (!resumen) {
            return HttpResponse.json({ data: { entrenamiento: null } });
        }

        const detalle = detalles[resumen.id];

        return HttpResponse.json({
            data: {
                entrenamiento: {
                    __typename: "Entrenamiento",
                    ...resumen,
                    caloriasQuemadas: detalle.caloriasQuemadas,
                    ejercicios: detalle.ejercicios.map((ejercicio) => ({
                        __typename: "Ejercicio",
                        ...ejercicio,
                    })),
                },
            },
        });
    }),
];