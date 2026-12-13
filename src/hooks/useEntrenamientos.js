import { useCallback, useEffect, useRef, useState } from "react";
import { obtenerEntrenamientos } from "../servicios/entrenamientos";

/**
 * Carga el listado de entrenamientos (REST) y expone `cargar` para
 * recargar o simular errores.
 */
export function useEntrenamientos() {
    const [entrenamientos, setEntrenamientos] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState("");
    const controladorRef = useRef(null);

    // Ejecuta la petición. Los estados solo se actualizan al recibir la respuesta.
    const ejecutar = useCallback((simularError, signal) => {
        return obtenerEntrenamientos({ simularError, signal })
            .then((datos) => setEntrenamientos(datos))
            .catch((err) => {
                if (err.name !== "AbortError") setError(err.message);
            })
            .finally(() => {
                if (!signal.aborted) setCargando(false);
            });
    }, []);

    // Carga inicial. Se cancela si el componente se desmonta.
    useEffect(() => {
        const controlador = new AbortController();
        controladorRef.current = controlador;
        ejecutar("", controlador.signal);
        return () => controlador.abort();
    }, [ejecutar]);

    // Recarga manual (botones Actualizar, Reintentar o de simulación).
    const cargar = useCallback(
        (simularError = "") => {
            controladorRef.current?.abort();
            const controlador = new AbortController();
            controladorRef.current = controlador;
            setCargando(true);
            setError("");
            ejecutar(simularError, controlador.signal);
        },
        [ejecutar]
    );

    return { entrenamientos, cargando, error, cargar };
}