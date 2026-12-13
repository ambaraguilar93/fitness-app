const VARIANTES = {
    primario: "bg-marca text-tinta hover:bg-marca-oscuro",
    secundario: "bg-white text-tinta border-2 border-tinta hover:bg-tinta hover:text-white",
    peligro: "bg-white text-red-600 border-2 border-red-500 hover:bg-red-50",
};

/** Botón reutilizable con variantes visuales. */
export default function Boton({ variante = "primario", className = "", ...props }) {
    return (
        <button
            type="button"
            className={`rounded-full px-5 py-2 text-sm font-bold uppercase tracking-wide transition disabled:cursor-not-allowed disabled:opacity-50 ${VARIANTES[variante]} ${className}`}
            {...props}
        />
    );
}