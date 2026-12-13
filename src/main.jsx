import { ApolloProvider } from "@apollo/client/react";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";
import App from "./App";
import ErrorBoundary from "./componentes/ErrorBoundary";
import { apolloClient } from "./graphql/client";
import "./index.css";

/**
 * MSW se inicia antes de renderizar para que las primeras peticiones
 * (REST y GraphQL) ya sean interceptadas. Los mocks siempre están activos (no backend).
 */
async function iniciarAplicacion() {
  const { worker } = await import("./mocks/browser");
  await worker.start({ onUnhandledRequest: "bypass" });

  createRoot(document.getElementById("root")).render(
    <StrictMode>
      <ErrorBoundary>
        <ApolloProvider client={apolloClient}>
          <BrowserRouter>
            <App />
          </BrowserRouter>
        </ApolloProvider>
      </ErrorBoundary>
    </StrictMode>
  );
}

iniciarAplicacion().catch((error) => {
  console.error("No se pudo iniciar la aplicación:", error);
  document.getElementById("root").textContent =
    "No se pudo iniciar la aplicación. Revisa la consola del navegador.";
});