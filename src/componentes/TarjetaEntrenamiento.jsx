import { Link } from "react-router";

export default function TarjetaEntrenamiento({ entrenamiento }) {
    const { id, titulo, duracion, categoria, nivel } = entrenamiento;

    return (
        <article
            data-testid="tarjeta-entrenamiento"
            className="flex flex-col overflow-hidden rounded-2xl border-t-4 border-marca bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
        >
            <span className="mb-4 w-fit rounded-full bg-tinta px-3 py-1 text-xs font-bold uppercase tracking-wider text-marca">
                {categoria}
            </span>
            <h2 className="mb-1 font-titulo text-2xl font-bold uppercase leading-tight">{titulo}</h2>
            <p className="mb-6 text-sm font-medium text-neutral-500">
                {duracion} min · {nivel}
            </p>
            <Link
                to={`/entrenamientos/${id}`}
                data-testid={`ver-detalle-${id}`}
                className="mt-auto w-fit rounded-full bg-marca px-5 py-2 text-sm font-bold uppercase tracking-wide text-tinta transition hover:bg-marca-oscuro"
            >
                Ver detalle
            </Link>
        </article>
    );
}