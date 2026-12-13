import { setupServer } from "msw/node";
import { handlers } from "./handlers";

// Lista de handlers para Node/Jest.
export const server = setupServer(...handlers);