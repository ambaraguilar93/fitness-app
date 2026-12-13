import "@testing-library/jest-dom";
import { server } from "../mocks/server";
import { usePlanStore } from "../store/usePlanStore";

// MSW intercepta todas las peticiones. Si una no tiene handler, la prueba falla.
beforeAll(() => server.listen({ onUnhandledRequest: "error" }));

afterEach(() => {
    server.resetHandlers();
    usePlanStore.setState({ entrenamientos: [] });
    localStorage.clear();
});

afterAll(() => server.close());