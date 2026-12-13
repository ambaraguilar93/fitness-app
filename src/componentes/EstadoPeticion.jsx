import Boton from "./Boton";

/**
 * Muestra el estado de una petición (cargando o error con reintento).
 * Lo comparten el listado (REST) y el detalle (GraphQL) para no repetir lógica.
 * Si no hay carga ni error, no dibuja nada.
 */
export default function EstadoPeticion({ cargando, error, mensajeCarga = "Cargando...", onReintentar }) {
    if (cargando) {
        return (
            <p role="status" data-testid="estado-cargando" className="animate-pulse py-6 font-medium text-neutral-500">
                {mensajeCarga}
            </p>
        );
    }

    if (error) {
        return (
            <div
                role="alert"
                data-testid="estado-error"
                className="my-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border-l-4 border-red-500 bg-white p-5 font-medium text-red-700 shadow-sm"
            >
                <p>{error}</p>
                {onReintentar && (
                    <Boton variante="peligro" onClick={onReintentar} data-testid="boton-reintentar">
                        Reintentar
                    </Boton>
                )}
            </div>
        );
    }

    return null;
}