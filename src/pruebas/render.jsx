import { ApolloProvider } from "@apollo/client/react";
import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { crearClienteApollo } from "../graphql/client";

/**
 * Renderiza un componente dentro de MemoryRouter y, opcionalmente,
 * de un ApolloProvider con un cliente nuevo (sin caché compartida).
 */
export function renderizar(ui, { initialEntries = ["/"], conApollo = false } = {}) {
    const contenido = conApollo ? (
        <ApolloProvider client={crearClienteApollo()}>{ui}</ApolloProvider>
    ) : (
        ui
    );

    return render(<MemoryRouter initialEntries={initialEntries}>{contenido}</MemoryRouter>);
}