import { useQuery } from "@apollo/client/react";
import { Link, useParams, useSearchParams } from "react-router";
import { useShallow } from "zustand/react/shallow";
import Boton from "../componentes/Boton";
import EstadoPeticion from "../componentes/EstadoPeticion";
import { OBTENER_ENTRENAMIENTO } from "../graphql/operaciones";
import { usePlanStore } from "../store/usePlanStore";

// Evita una promesa rechazada sin manejar cuando falla el reintento.
function ignorarRechazo() { }

export default function DetalleEntrenamiento() {
    const { id } = useParams();
    const [searchParams, setSearchParams] = useSearchParams();
    const simularError = searchParams.get("error") === "graphql";
    const { data, loading, error, refetch } = useQuery(OBTENER_ENTRENAMIENTO, {
        variables: { id, simularError },
    });

    const { enPlan, agregar } = usePlanStore(
        useShallow((estado) => ({
            enPlan: estado.entrenamientos.some((item) => item.id === String(id)),
            agregar: estado.agregar,
        }))
    );

    const entrenamiento = data?.entrenamiento;

    return (
        <section>
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                <Link to="/entrenamientos" className="font-bold uppercase tracking-wide text-tinta hover:text-marca-oscuro">
                    ← Volver a entrenamientos
                </Link>
                {simularError ? (
                    <Boton variante="secundario" onClick={() => setSearchParams({})} data-testid="desactivar-error-graphql">
                        Desactivar error simulado
                    </Boton>
                ) : (
                    <Boton
                        variante="secundario"
                        onClick={() => setSearchParams({ error: "graphql" })}
                        data-testid="simular-error-graphql"
                    >
                        Simular error GraphQL
                    </Boton>
                )}
            </div>

            <EstadoPeticion
                cargando={loading}
                error={error?.message}
                mensajeCarga="Cargando detalle del entrenamiento..."
                onReintentar={simularError ? undefined : () => refetch().catch(ignorarRechazo)}
            />

            {!loading && !error && !entrenamiento && (
                <div
                    role="alert"
                    data-testid="detalle-no-encontrado"
                    className="rounded-2xl border-l-4 border-marca bg-white p-5 font-medium shadow-sm"
                >
                    <p className="mb-2">No se encontró un entrenamiento con el identificador {id}.</p>
                    <Link to="/entrenamientos" className="font-bold uppercase underline decoration-marca decoration-2">
                        Volver a entrenamientos
                    </Link>
                </div>
            )}

            {!loading && !error && entrenamiento && (
                <article data-testid="detalle-entrenamiento" className="overflow-hidden rounded-3xl bg-white shadow-sm">
                    <div className="bg-tinta p-8 text-white">
                        <span className="mb-3 inline-block rounded-full bg-marca px-3 py-1 text-xs font-bold uppercase tracking-wider text-tinta">
                            {entrenamiento.categoria}
                        </span>
                        <h1 data-testid="detalle-titulo" className="font-titulo text-4xl font-extrabold uppercase sm:text-5xl">
                            {entrenamiento.titulo}
                        </h1>
                    </div>

                    <div className="p-8">
                        <dl className="mb-8 grid grid-cols-3 gap-4 text-center">
                            <div className="rounded-2xl bg-neutral-100 p-4">
                                <dt className="text-xs font-bold uppercase tracking-wider text-neutral-500">Duración</dt>
                                <dd className="font-titulo text-3xl font-extrabold">{entrenamiento.duracion} min</dd>
                            </div>
                            <div className="rounded-2xl bg-neutral-100 p-4">
                                <dt className="text-xs font-bold uppercase tracking-wider text-neutral-500">Nivel</dt>
                                <dd className="font-titulo text-3xl font-extrabold">{entrenamiento.nivel}</dd>
                            </div>
                            <div className="rounded-2xl bg-marca p-4">
                                <dt className="text-xs font-bold uppercase tracking-wider text-tinta/70">Calorías</dt>
                                <dd data-testid="detalle-calorias" className="font-titulo text-3xl font-extrabold">
                                    {entrenamiento.caloriasQuemadas} kcal
                                </dd>
                            </div>
                        </dl>

                        <h2 className="mb-3 font-titulo text-2xl font-bold uppercase">Ejercicios</h2>
                        <table data-testid="lista-ejercicios" className="mb-8 w-full text-left">
                            <thead className="border-b-2 border-tinta text-xs uppercase tracking-wider text-neutral-500">
                                <tr>
                                    <th className="py-2">Ejercicio</th>
                                    <th className="py-2">Series</th>
                                    <th className="py-2">Repeticiones</th>
                                </tr>
                            </thead>
                            <tbody>
                                {entrenamiento.ejercicios.map((ejercicio) => (
                                    <tr key={ejercicio.nombre} data-testid="ejercicio" className="border-b border-neutral-200">
                                        <td className="py-3 font-semibold">{ejercicio.nombre}</td>
                                        <td className="py-3">{ejercicio.series}</td>
                                        <td className="py-3">{ejercicio.repeticiones}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>

                        {enPlan ? (
                            <p data-testid="en-plan" className="font-semibold">
                                <span className="mr-2 rounded-full bg-marca px-2 py-0.5">✓</span>
                                Este entrenamiento ya está en tu plan.{" "}
                                <Link to="/mi-plan" className="font-bold uppercase underline decoration-marca decoration-2">
                                    Ver mi plan
                                </Link>
                            </p>
                        ) : (
                            <Boton onClick={() => agregar(entrenamiento)} data-testid="boton-agregar-plan">
                                Agregar a mi plan
                            </Boton>
                        )}
                    </div>
                </article>
            )}
        </section>
    );
}