import { ApolloClient, HttpLink, InMemoryCache } from "@apollo/client";
import { GRAPHQL_ENDPOINT } from "../config/rutasApi";

export function crearClienteApollo() {
    return new ApolloClient({
        link: new HttpLink({ uri: GRAPHQL_ENDPOINT }),
        cache: new InMemoryCache(),
    });
}

export const apolloClient = crearClienteApollo();