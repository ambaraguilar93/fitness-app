import { GRAPHQL_ENDPOINT, REST_ENDPOINT } from "./rutasApi";

describe("rutasApi", () => {
    it("debería construir los endpoints a partir de BASE_URL", () => {
        expect(REST_ENDPOINT).toBe("/api/entrenamientos");
        expect(GRAPHQL_ENDPOINT).toBe("/graphql");
    });

    it("debería usar '/' cuando BASE_URL no está definido", () => {
        const original = process.env.BASE_URL;
        delete process.env.BASE_URL;

        try {
            // Se vuelve a cargar el módulo sin la variable definida.
            jest.isolateModules(() => {
                const rutas = require("./rutasApi");
                expect(rutas.REST_ENDPOINT).toBe("/api/entrenamientos");
            });
        } finally {
            process.env.BASE_URL = original;
        }
    });
});