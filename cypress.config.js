import { defineConfig } from "cypress";

export default defineConfig({
    e2e: {
        baseUrl: "http://localhost:5173",
        specPattern: "cypress/e2e/**/*.cy.js",
        supportFile: "cypress/support/e2e.js",
        video: false,
        screenshotOnRunFailure: true,
    },
    // Los mocks de MSW tienen delays.
    defaultCommandTimeout: 10000,
    viewportWidth: 1280,
    viewportHeight: 800,
});