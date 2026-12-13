import { Link } from "react-router";

export default function PaginaNoEncontrada() {
    return (
        <section className="py-16 text-center">
            <p className="font-titulo text-8xl font-extrabold text-marca" aria-hidden="true">
                404
            </p>
            <h1 className="mb-2 font-titulo text-4xl font-extrabold uppercase">Página no encontrada</h1>
            <p className="mb-8 text-neutral-600">La dirección que buscas no existe.</p>
            <Link
                to="/"
                className="inline-block rounded-full bg-marca px-6 py-2.5 font-bold uppercase tracking-wide text-tinta hover:bg-marca-oscuro"
            >
                Volver al inicio
            </Link>
        </section>
    );
}