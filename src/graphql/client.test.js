import { apolloClient, crearClienteApollo } from "./client";
import { OBTENER_ENTRENAMIENTO } from "./operaciones";

describe("cliente Apollo", () => {
    it("debería consultar el detalle de un entrenamiento vía GraphQL (MSW)", async () => {
        const { data } = await apolloClient.query({
            query: OBTENER_ENTRENAMIENTO,
            variables: { id: "1" },
            fetchPolicy: "no-cache",
        });

        expect(data.entrenamiento).toMatchObject({ titulo: "Cardio quema grasa", caloriasQuemadas: 280 });
        expect(data.entrenamiento.ejercicios).toHaveLength(3);
    });

    it("debería crear un cliente nuevo e independiente en cada llamada", () => {
        expect(crearClienteApollo()).not.toBe(apolloClient);
    });
});

describe("operación OBTENER_ENTRENAMIENTO", () => {
    it("debería declarar la consulta con sus variables", () => {
        const definicion = OBTENER_ENTRENAMIENTO.definitions[0];

        expect(definicion.name.value).toBe("ObtenerEntrenamiento");
        expect(definicion.variableDefinitions.map((v) => v.variable.name.value)).toEqual(["id", "simularError"]);
    });
});