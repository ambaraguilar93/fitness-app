import { Link } from "react-router";

const CARACTERISTICAS = [
    { titulo: "Explora", texto: "Revisa entrenamientos de cardio, fuerza, HIIT y flexibilidad." },
    { titulo: "Conoce el detalle", texto: "Ejercicios, series, repeticiones y calorías estimadas." },
    { titulo: "Arma tu plan", texto: "Agrega entrenamientos y marca los que vas completando." },
];

export default function Inicio() {
    return (
        <section>
            <div className="relative overflow-hidden rounded-3xl bg-tinta p-10 text-white sm:p-14">
                <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-marca opacity-90" aria-hidden="true" />
                <div className="relative max-w-xl">
                    <h1 className="mb-4 font-titulo text-5xl font-extrabold uppercase leading-none sm:text-6xl">
                        Sigue tus <span className="text-marca">entrenamientos</span>
                    </h1>
                    <p className="mb-8 text-lg text-neutral-300">
                        Registra tu plan de ejercicios y lleva el control de tu progreso semana a semana.
                    </p>
                    <Link
                        to="/entrenamientos"
                        data-testid="cta-entrenamientos"
                        className="inline-block rounded-full bg-marca px-7 py-3 font-bold uppercase tracking-wide text-tinta transition hover:bg-marca-oscuro"
                    >
                        Ver entrenamientos
                    </Link>
                </div>
            </div>

            <div className="mt-10 grid gap-5 sm:grid-cols-3">
                {CARACTERISTICAS.map(({ titulo, texto }, indice) => (
                    <article key={titulo} className="rounded-2xl bg-white p-6 shadow-sm">
                        <span className="mb-3 block font-titulo text-4xl font-extrabold text-marca">0{indice + 1}</span>
                        <h2 className="mb-1 font-titulo text-xl font-bold uppercase">{titulo}</h2>
                        <p className="text-sm text-neutral-600">{texto}</p>
                    </article>
                ))}
            </div>
        </section>
    );
}