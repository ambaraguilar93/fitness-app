import { Component } from "react";

/**
 * Si un componente falla al renderizar, muestra un mensaje con opción de 
 * reintentar en vez de una pantalla vacía. Debe ser un componente de clase 
 * porque React no tiene un hook equivalente.
 */
export default class ErrorBoundary extends Component {
    state = { hayError: false };

    static getDerivedStateFromError() {
        return { hayError: true };
    }

    componentDidCatch(error, info) {
        console.error("Error inesperado en la interfaz:", error, info.componentStack);
    }

    reintentar = () => {
        this.setState({ hayError: false });
    };

    render() {
        if (this.state.hayError) {
            return (
                <div role="alert" data-testid="error-global" className="mx-auto max-w-lg p-10 text-center">
                    <h1 className="mb-2 font-titulo text-4xl font-extrabold uppercase">Algo salió mal</h1>
                    <p className="mb-6 text-neutral-600">Ocurrió un error inesperado. Puedes intentar nuevamente.</p>
                    <button
                        type="button"
                        onClick={this.reintentar}
                        className="rounded-full bg-marca px-6 py-2.5 font-bold uppercase tracking-wide text-tinta hover:bg-marca-oscuro"
                    >
                        Reintentar
                    </button>
                </div>
            );
        }

        return this.props.children;
    }
}