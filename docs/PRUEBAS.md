# Documentación de pruebas

## 1. Linting
`eslint.config.js` usa las reglas recomendadas de `@eslint/js`, `react-hooks` (incluida `exhaustive-deps`) y `react-refresh`, con globals para Jest, Cypress y Node. No hay ningún `eslint-disable`.

![Lint](evidencias/lint.png)

## 2. Pruebas unitarias e integración (Jest + RTL + MSW)
- **Configuración:** `jest-fixed-jsdom` (APIs que necesita MSW), Babel solo para Jest (reemplaza `import.meta`) y `coverageThreshold` de 90%.
- **MSW:** los mismos handlers sirven para el navegador y para Jest. REST acepta `?error=404|500|red|vacio`, y GraphQL simula errores e ids inexistentes. Los casos especiales usan `server.use(...)`.
- **Buenas prácticas:** consultas accesibles (`getByRole`), `user-event`, nombres descriptivos (`debería…`), pruebas independientes y casos de éxito y de error.

| Área | Qué se prueba |
|---|---|
| App (integración) | Inicio → listado → detalle → agregar al plan → completar · 404 |
| Entrenamientos | Carga, filtro (clic y URL), errores con reintento, lista vacía, conservar datos al fallar |
| Detalle | Datos GraphQL, id inexistente, error simulado, reintento, agregar al plan |
| Mi plan y store | Progreso, completar, quitar, vaciar, sin duplicados, persistencia |
| Servicio y hook | Errores HTTP, de red y de datos, cancelación con AbortController |
| Componentes | ErrorBoundary, EstadoPeticion, FiltroCategoria, Tarjeta |

**Cobertura:** 54 pruebas · **100%** en sentencias, ramas, funciones y líneas.

![Cobertura](evidencias/cobertura.png)

## 3. Pruebas E2E (Cypress)
Cada prueba parte con `cy.visit` desde un estado limpio, es independiente de las demás y usa selectores `data-testid`.

| Archivo | Flujo |
|---|---|
| `navegacion.cy.js` | Inicio → listado REST |
| `listado.cy.js` | Filtrar por categoría · error 500 → reintentar |
| `detalle.cy.js` | Listado → detalle GraphQL (ejercicios y calorías) |
| `mi-plan.cy.js` | Agregar → completar → se conserva al recargar |

![Cypress](evidencias/cypress.png)