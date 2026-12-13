import { useSearchParams } from "react-router";
import Boton from "../componentes/Boton";
import EstadoPeticion from "../componentes/EstadoPeticion";
import FiltroCategoria from "../componentes/FiltroCategoria";
import TarjetaEntrenamiento from "../componentes/TarjetaEntrenamiento";
import { useEntrenamientos } from "../hooks/useEntrenamientos";

// Escenarios que se pueden simular contra la API REST mock.
const SIMULACIONES = [
    { tipo: "404", etiqueta: "Simular error 404" },
    { tipo: "500", etiqueta: "Simular error 500" },
    { tipo: "red", etiqueta: "Simular error de red" },
    { tipo: "vacio", etiqueta: "Simular lista vacía" },
];

export default function Entrenamientos() {
    const { entrenamientos, cargando, error, cargar } = useEntrenamientos();

    const [searchParams, setSearchParams] = useSearchParams();
    const categoria = searchParams.get("categoria") ?? "";

    const categorias = [...new Set(entrenamientos.map((e) => e.categoria))];
    const visibles = categoria ? entrenamientos.filter((e) => e.categoria === categoria) : entrenamientos;

    const seleccionarCategoria = (valor) => setSearchParams(valor ? { categoria: valor } : {});

    return (
        <section>
            <h1 className="mb-1 font-titulo text-4xl font-extrabold uppercase">Entrenamientos</h1>
            <p className="mb-6 text-neutral-600">El listado se obtiene desde una API REST simulada con MSW.</p>

            <div className="mb-6 flex flex-wrap gap-2">
                <Boton onClick={() => cargar()} disabled={cargando} data-testid="boton-actualizar">
                    Actualizar
                </Boton>
                {SIMULACIONES.map(({ tipo, etiqueta }) => (
                    <Boton
                        key={tipo}
                        variante="secundario"
                        onClick={() => cargar(tipo)}
                        disabled={cargando}
                        data-testid={`simular-${tipo}`}
                    >
                        {etiqueta}
                    </Boton>
                ))}
            </div>

            <EstadoPeticion
                cargando={cargando}
                error={error}
                mensajeCarga="Cargando entrenamientos..."
                onReintentar={() => cargar()}
            />

            {!cargando && !error && entrenamientos.length === 0 && (
                <p data-testid="lista-vacia" className="py-6 text-slate-500">
                    No hay entrenamientos disponibles por el momento.
                </p>
            )}

            {!cargando && entrenamientos.length > 0 && (
                <>
                    {error && (
                        <p className="mb-4 text-sm text-slate-500">Mientras tanto, puedes revisar los últimos entrenamientos cargados.</p>
                    )}

                    <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                        <FiltroCategoria categorias={categorias} seleccionada={categoria} onSeleccionar={seleccionarCategoria} />
                        <p data-testid="resumen-filtro" className="text-sm text-slate-500">
                            Mostrando {visibles.length} de {entrenamientos.length}
                        </p>
                    </div>

                    <div data-testid="lista-entrenamientos" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                        {visibles.map((entrenamiento) => (
                            <TarjetaEntrenamiento key={entrenamiento.id} entrenamiento={entrenamiento} />
                        ))}
                    </div>
                </>
            )}
        </section>
    );
}