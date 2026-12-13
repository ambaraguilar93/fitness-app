import { NavLink, Outlet } from "react-router";
import { usePlanStore } from "../store/usePlanStore";

const estiloEnlace = ({ isActive }) =>
    `rounded-full px-4 py-2 text-sm font-bold uppercase tracking-wide transition ${isActive ? "bg-marca text-tinta" : "text-white hover:text-marca"
    }`;

export default function Layout() {
    const cantidadEnPlan = usePlanStore((estado) => estado.entrenamientos.length);

    return (
        <div className="flex min-h-screen flex-col bg-neutral-100 text-tinta">
            <header className="bg-tinta">
                <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-4">
                    <NavLink to="/" className="font-titulo text-3xl font-extrabold uppercase tracking-tight text-white">
                        Fit<span className="text-marca">Plan</span>
                    </NavLink>
                    <nav aria-label="Navegación principal" className="flex flex-wrap gap-1">
                        <NavLink to="/" end className={estiloEnlace} data-testid="nav-inicio">
                            Inicio
                        </NavLink>
                        <NavLink to="/entrenamientos" className={estiloEnlace} data-testid="nav-entrenamientos">
                            Entrenamientos
                        </NavLink>
                        <NavLink to="/mi-plan" className={estiloEnlace} data-testid="nav-mi-plan">
                            Mi plan <span data-testid="contador-plan">({cantidadEnPlan})</span>
                        </NavLink>
                    </nav>
                </div>
            </header>

            <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-10">
                <Outlet />
            </main>

            <footer className="bg-tinta py-6 text-center text-sm text-neutral-400">
                <span className="font-titulo font-bold uppercase text-white">
                    Fit<span className="text-marca">Plan</span>
                </span>{" "}
                · Desarrollo Frontend II.
            </footer>
        </div>
    );
}