import { Link } from "react-router";
import { useShallow } from "zustand/react/shallow";
import Boton from "../componentes/Boton";
import { usePlanStore } from "../store/usePlanStore";

export default function MiPlan() {
    const { entrenamientos, alternarCompletado, quitar, vaciar } = usePlanStore(
        useShallow((estado) => ({
            entrenamientos: estado.entrenamientos,
            alternarCompletado: estado.alternarCompletado,
            quitar: estado.quitar,
            vaciar: estado.vaciar,
        }))
    );

    if (entrenamientos.length === 0) {
        return (
            <section>
                <h1 className="mb-6 font-titulo text-4xl font-extrabold uppercase">Mi plan</h1>
                <div data-testid="mi-plan-vacio" className="rounded-3xl border-2 border-dashed border-neutral-300 bg-white p-10 text-center">
                    <p className="mb-5 text-neutral-600">Aún no agregas entrenamientos a tu plan.</p>
                    <Link
                        to="/entrenamientos"
                        className="inline-block rounded-full bg-marca px-6 py-2.5 font-bold uppercase tracking-wide text-tinta hover:bg-marca-oscuro"
                    >
                        Explorar entrenamientos
                    </Link>
                </div>
            </section>
        );
    }

    const completados = entrenamientos.filter((e) => e.completado).length;
    const porcentaje = Math.round((completados / entrenamientos.length) * 100);
    const minutosTotales = entrenamientos.reduce((suma, e) => suma + e.duracion, 0);

    return (
        <section>
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                <h1 className="font-titulo text-4xl font-extrabold uppercase">Mi plan</h1>
                <Boton variante="peligro" onClick={vaciar} data-testid="vaciar-plan">
                    Vaciar plan
                </Boton>
            </div>

            <div className="mb-6 rounded-3xl bg-tinta p-6 text-white">
                <p data-testid="progreso-plan" className="mb-3 font-semibold">
                    <span className="font-titulo text-3xl font-extrabold text-marca">{porcentaje}%</span>{" "}
                    · {completados} de {entrenamientos.length} completados · {minutosTotales} min en total
                </p>
                <div
                    role="progressbar"
                    aria-label="Progreso del plan"
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-valuenow={porcentaje}
                    className="h-3 overflow-hidden rounded-full bg-carbon"
                >
                    <div className="h-full rounded-full bg-marca transition-all" style={{ width: `${porcentaje}%` }} />
                </div>
            </div>

            <ul className="space-y-3">
                {entrenamientos.map((item) => (
                    <li
                        key={item.id}
                        data-testid="item-plan"
                        className={`flex flex-wrap items-center justify-between gap-3 rounded-2xl border-l-4 bg-white p-5 shadow-sm ${item.completado ? "border-marca" : "border-neutral-300"
                            }`}
                    >
                        <label className="flex cursor-pointer items-center gap-3">
                            <input
                                type="checkbox"
                                checked={item.completado}
                                onChange={() => alternarCompletado(item.id)}
                                aria-label={`Completado: ${item.titulo}`}
                                data-testid={`alternar-completado-${item.id}`}
                                className="h-5 w-5 accent-marca"
                            />
                            <span className={item.completado ? "text-neutral-400 line-through" : ""}>
                                <strong className="font-titulo text-lg uppercase">{item.titulo}</strong> · {item.categoria} ·{" "}
                                {item.duracion} min
                            </span>
                        </label>
                        <Boton variante="secundario" onClick={() => quitar(item.id)} data-testid={`quitar-${item.id}`}>
                            Quitar
                        </Boton>
                    </li>
                ))}
            </ul>
        </section>
    );
}