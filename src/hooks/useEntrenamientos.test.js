import { act, renderHook, waitFor } from "@testing-library/react";
import { MENSAJES_ERROR } from "../servicios/entrenamientos";
import { useEntrenamientos } from "./useEntrenamientos";

describe("hook useEntrenamientos", () => {
    it("debería cargar el listado al montarse", async () => {
        const { result } = renderHook(() => useEntrenamientos());

        expect(result.current.cargando).toBe(true);

        await waitFor(() => expect(result.current.cargando).toBe(false));
        expect(result.current.entrenamientos).toHaveLength(6);
        expect(result.current.error).toBe("");
    });

    it("debería exponer el mensaje de error al recargar con una falla", async () => {
        const { result } = renderHook(() => useEntrenamientos());
        await waitFor(() => expect(result.current.cargando).toBe(false));

        act(() => result.current.cargar("500"));

        await waitFor(() => expect(result.current.error).toBe(MENSAJES_ERROR[500]));
        expect(result.current.cargando).toBe(false);
    });

    it("debería cancelar la petición anterior cuando se recarga antes de terminar", async () => {
        const { result } = renderHook(() => useEntrenamientos());

        // La segunda llamada cancela la primera (que habría terminado en error 404).
        act(() => {
            result.current.cargar("404");
            result.current.cargar();
        });

        await waitFor(() => expect(result.current.cargando).toBe(false));
        expect(result.current.error).toBe("");
        expect(result.current.entrenamientos).toHaveLength(6);
    });

    it("debería abortar la petición inicial al desmontarse", async () => {
        const espiaFetch = jest.spyOn(globalThis, "fetch");
        const { unmount } = renderHook(() => useEntrenamientos());

        await waitFor(() => expect(espiaFetch).toHaveBeenCalled());
        const [, opciones] = espiaFetch.mock.calls[0];
        expect(opciones.signal.aborted).toBe(false);

        unmount();

        expect(opciones.signal.aborted).toBe(true);
    });
});