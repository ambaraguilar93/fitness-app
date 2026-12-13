import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import { defineConfig, globalIgnores } from 'eslint/config'

export default defineConfig([
    // Carpetas generadas o archivos de terceros que no se revisan.
    globalIgnores(['dist', 'coverage', 'public/mockServiceWorker.js']),
    {
        files: ['**/*.{js,jsx}'],
        extends: [
            js.configs.recommended,
            reactHooks.configs.flat.recommended,
            reactRefresh.configs.vite,
        ],
        languageOptions: {
            globals: globals.browser,
            parserOptions: { ecmaFeatures: { jsx: true } },
        },
    },
    {
        // Pruebas unitarias (junto a cada componente) y utilidades de prueba.
        files: ['src/**/*.test.{js,jsx}', 'src/pruebas/**/*.{js,jsx}'],
        languageOptions: {
            globals: { ...globals.jest, ...globals.node },
        },
    },
    {
        // Archivos de configuración que se ejecutan en Node.
        files: ['*.config.{js,cjs}', 'babel.config.cjs', 'jest.config.cjs'],
        languageOptions: { globals: globals.node },
    },
    {
        // Pruebas E2E de Cypress.
        files: ['cypress/**/*.js', 'cypress.config.js'],
        languageOptions: {
            globals: {
                ...globals.browser,
                ...globals.mocha,
                cy: 'readonly',
                Cypress: 'readonly',
                expect: 'readonly',
            },
        },
    },
])