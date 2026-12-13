//Configuración de Jest.

module.exports = {
    testEnvironment: "jest-fixed-jsdom",
    testEnvironmentOptions: { url: "http://localhost/" },
    roots: ["<rootDir>/src"],
    testMatch: ["**/*.test.{js,jsx}"],
    setupFiles: ["<rootDir>/src/pruebas/entorno.js"],
    setupFilesAfterEnv: ["<rootDir>/src/pruebas/setupTests.js"],
    transform: {
        "^.+\\.(js|jsx|mjs)$": "babel-jest",
    },
    transformIgnorePatterns: [
        "node_modules/(?!(react-router|@remix-run/route-pattern|cookie-es|rettime|until-async|headers-polyfill|tough-cookie|@open-draft/deferred-promise)/)",
    ],
    moduleNameMapper: {
        "\\.(css|less|scss|sass)$": "<rootDir>/src/pruebas/__mocks__/archivoMock.js",
        "\\.(png|jpe?g|gif|svg|webp|avif)$": "<rootDir>/src/pruebas/__mocks__/archivoMock.js",
    },
    clearMocks: true,
    restoreMocks: true,
    collectCoverageFrom: [
        "src/**/*.{js,jsx}",
        "!src/main.jsx",
        "!src/mocks/**",
        "!src/pruebas/**",
        "!src/assets/**",
        "!src/**/*.test.{js,jsx}",
    ],
    coverageReporters: ["text", "lcov", "html"],
    coverageThreshold: {
        global: { statements: 90, functions: 90, lines: 90, branches: 80 },
    },
};