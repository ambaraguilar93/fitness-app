/**
 * Botones para filtrar el listado por categoría.
 * La opción con valor "" representa "Todas".
 */
export default function FiltroCategoria({ categorias, seleccionada, onSeleccionar }) {
    const opciones = [{ valor: "", etiqueta: "Todas" }, ...categorias.map((c) => ({ valor: c, etiqueta: c }))];

    return (
        <div role="group" aria-label="Filtrar por categoría" className="flex flex-wrap gap-2">
            {opciones.map(({ valor, etiqueta }) => {
                const activa = valor === seleccionada;
                return (
                    <button
                        key={etiqueta}
                        type="button"
                        aria-pressed={activa}
                        data-testid={`filtro-${valor || "todas"}`}
                        onClick={() => onSeleccionar(valor)}
                        className={`rounded-full border-2 px-4 py-1.5 text-sm font-bold uppercase tracking-wide transition ${activa
                                ? "border-tinta bg-tinta text-marca"
                                : "border-neutral-300 bg-white text-tinta hover:border-tinta"
                            }`}
                    >
                        {etiqueta}
                    </button>
                );
            })}
        </div>
    );
}