# Fitness Plan · Seguimiento de entrenamientos

App en React para explorar entrenamientos, ver su detalle y armar un plan personal. El listado viene de una **API REST** y el detalle de una **API GraphQL**, ambas simuladas con **MSW**.

Actividad sumativa Semana 8 · **Desarrollo Frontend II** · Duoc UC.

<p align="center">
  <img src="docs/evidencias/inicio.png" alt="Página de inicio de Fitness Plan" width="700">
</p>

## Funcionalidades
- **Listado (REST):** título, duración, categoría y nivel, con filtro por categoría.
- **Detalle (GraphQL):** ejercicios, series, repeticiones y calorías.
- **Mi plan (Zustand + persist):** agregar, marcar como completado, progreso y minutos totales.
- **Errores:** carga, vacío, 404/500/red/datos y GraphQL, con reintento. ErrorBoundary global y página 404.

## Stack
React 19 · Vite 8 · Tailwind 4 · React Router 8 · Apollo Client 4 · MSW 2 · Zustand 5 · ESLint 10 · Jest 30 + RTL · Cypress 16

Requiere **Node 22.12+**.

## Comandos
```bash
npm install
npm run dev            # http://localhost:5173
npm run lint           # ESLint
npm run test:coverage  # Jest + RTL con cobertura (umbral 90%)
npm run e2e            # Levanta Vite y ejecuta Cypress
```

## Resultados
| Herramienta | Resultado |
|---|---|
| Jest + RTL + MSW | 54 pruebas · **100%** en sentencias, ramas, funciones y líneas |
| Cypress | 5 pruebas E2E · todas pasan |
| ESLint | Sin errores |

> [!IMPORTANT]
> 📋 **Documentación completa de pruebas, configuración y evidencias:** [docs/PRUEBAS.md](docs/PRUEBAS.md)

## Mejoras aplicadas de la retroalimentación anterior
`coverageThreshold` y mocks excluidos de la cobertura · sin `eslint-disable` en hooks · lógica de carga y error reutilizable (`EstadoPeticion`) · errores simulados sin recargar la página · selector agrupado de Zustand (`useShallow`) · `ErrorBoundary` global · `engines` en `package.json`.