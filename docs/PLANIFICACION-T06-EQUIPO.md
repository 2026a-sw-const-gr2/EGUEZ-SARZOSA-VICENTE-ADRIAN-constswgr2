# Planificación Detallada T.06 — Equipo de 4 Integrantes

Repositorio principal (fork): `TheJhonatan144/EGUEZ-SARZOSA-VICENTE-ADRIAN-constswgr2`  
Tablero Kanban / Backlog: [GitHub Project #1](https://github.com/users/AndresVeas/projects/1)

---

## 1. Matriz de Roles, Issues, Ramas y Revisiones Cruzadas (Peer Review)

Para cumplir con la regla de que **ningún autor puede aprobar su propio PR**, el equipo usará un **anillo de revisión cruzada**:

- **Andrés Veas (`AndresVeas`)** revisa los PRs de **Jhonatan (`TheJhonatan144`)**.
- **Jhonatan Torres (`TheJhonatan144`)** revisa los PRs de **Sabina (`SabinaZabala`)**.
- **Sabina Zabala (`SabinaZabala`)** revisa los PRs de **Jeimy-Jhair (`Jeimy-Jhair`)**.
- **Jeimy-Jhair (`Jeimy-Jhair`)** revisa los PRs de **Andrés (`AndresVeas`)**.

### Paso 0 Obligatorio: Integrar los 4 Mantenimientos Previos hacia `main`

Antes de iniciar refactorizaciones sobre `main`, cada responsable debe integrar su rama de mantenimiento mediante Pull Request:

| Responsable | Rama origen | Rama destino | Issue | Revisor asignado |
| :--- | :--- | :--- | :--- | :--- |
| `AndresVeas` | `mantenimiento-adaptativo` | `main` | #2 | `Jeimy-Jhair` |
| `TheJhonatan144` | `mantenimiento-perfectivo` | `main` | #2 | `AndresVeas` |
| `Jeimy-Jhair` | `mantenimientoPreventivo` | `main` | #2 | `SabinaZabala` |
| `SabinaZabala` | `fix/mantenimiento-correctivo-sabina` | `main` | #2 | `TheJhonatan144` |

> **Nota sobre conflictos:** Al mergear los 4 mantenimientos en `main`, resolver conflictos en `epn-event-manager/src/modules/events/events.service.ts` conservando: timestamps UTC (`adaptativo`), persistencia `DELETE` (`correctivo`), ordenamiento/paginación/métricas (`perfectivo`) y validaciones/excepciones (`preventivo`).

---

## 2. Estructura de Carpetas Objetivo

### A. `epn-event-manager/` (Arquitectura en Capas + Clean Code)

```text
epn-event-manager/
├── src/
│   ├── common/
│   │   ├── filters/
│   │   │   └── all-exceptions.filter.ts      # Manejo global de errores + log ERROR/WARN
│   │   └── logger/
│   │       └── structured-logger.service.ts  # Wrapper de Logger (DEBUG, INFO, WARN, ERROR)
│   ├── database/
│   │   ├── database.module.ts
│   │   └── entities/
│   │       ├── create-event.entity.ts
│   │       ├── update-event.entity.ts
│   │       ├── delete-event.entity.ts
│   │       └── query-event.entity.ts
│   ├── modules/
│   │   ├── events/
│   │   │   ├── dto/
│   │   │   │   └── create-event.dto.ts       # Validado con class-validator
│   │   │   ├── handlers/                     # Patrón Strategy/Handler por acción (SRP)
│   │   │   │   ├── event-action.handler.ts   # Interfaz común
│   │   │   │   ├── create-event.handler.ts
│   │   │   │   ├── update-event.handler.ts
│   │   │   │   ├── delete-event.handler.ts
│   │   │   │   └── query-event.handler.ts
│   │   │   ├── events.controller.ts          # Solo HTTP routing y DTOs
│   │   │   ├── events.controller.spec.ts     # Tests unitarios controlador
│   │   │   ├── events.service.ts             # Orquestación limpia sin if/else gigantes
│   │   │   ├── events.service.spec.ts        # Tests unitarios servicio (>= 80%)
│   │   │   └── events.module.ts
│   │   ├── stats/
│   │   │   ├── stats.controller.ts
│   │   │   ├── stats.controller.spec.ts
│   │   │   ├── stats.service.ts              # Desacoplado de EventsService
│   │   │   ├── stats.service.spec.ts
│   │   │   └── stats.module.ts
│   │   └── health/
│   │       ├── health.controller.ts
│   │       ├── health.controller.spec.ts
│   │       └── health.module.ts
│   ├── app.module.ts
│   └── main.ts                               # ValidationPipe global + CORS + Logger
└── test/
    └── app.e2e-spec.ts
```

### B. Estructura Estándar para los 4 CRUDs Personales

Cada CRUD (en su propio repo o carpeta según corresponda) debe seguir una separación en capas equivalente:

```text
<nombre-crud>/
├── .github/
│   ├── ISSUE_TEMPLATE/                       # Copiar de epn-event-manager
│   ├── PULL_REQUEST_TEMPLATE.md              # Copiar de epn-event-manager
│   └── workflows/
│       └── ci.yml                            # Linting -> Build/Syntax -> Tests -> Coverage >= 80%
├── eslint.config.mjs (o .eslintrc.json)      # Reglas de estilo de código
├── package.json                              # Scripts: lint, build, test, test:cov
├── README.md                                 # Documentación actualizada (arquitectura, uso, CI)
├── src/
│   ├── config/                               # Variables de entorno / constantes (sin magic values)
│   ├── controllers/                          # Manejo de req/res HTTP
│   ├── services/                             # Lógica de negocio (SRP) + Logger
│   ├── repositories/ (o stores/)             # Persistencia (JSON, SQLite, memoria, etc.)
│   ├── clients/                              # Cliente HTTP hacia epn-event-manager
│   └── utils/
│       └── logger.js                         # Logs estructurados (DEBUG, INFO, WARN, ERROR)
├── tests/                                    # Pruebas unitarias e integración (>= 80% coverage)
└── server.js (o index.js)                    # Solo bootstrap del servidor
```

---

## 3. Plan Detallado por Integrante

### 1) Andrés Veas (`AndresVeas`) — Líder de Grupo
- **Issues asignados:** `#1`, `#3`, `#8`, `#9`
- **Tareas y Ramas:**
  1. **Issue #1** — Rama: `chore/1-governance-ci` (desde `main`)
     - Archivos: `.github/ISSUE_TEMPLATE/*.yml`, `.github/PULL_REQUEST_TEMPLATE.md`, `.github/workflows/ci.yml`, `docs/GOVERNANCE-DOR-DOD.md`, `docs/PLANIFICACION-T06-EQUIPO.md`.
     - PR a `main` → Revisor: `Jeimy-Jhair`.
  2. **Issue #3** — Rama: `refactor/3-events-service-srp` (desde `main` actualizado)
     - Archivos a modificar/crear:
       - `epn-event-manager/src/modules/events/handlers/*.ts`
       - `epn-event-manager/src/modules/events/events.service.ts`
       - `epn-event-manager/src/modules/events/events.module.ts`
       - `epn-event-manager/src/modules/events/events.service.spec.ts`
     - Qué hacer: Eliminar los bloques `if (action === ...)` en `registerEvent`, extraer handlers por tipo de evento, funciones cortas y nombres auto-explicativos.
     - PR a `main` → Revisor: `Jeimy-Jhair`.
  3. **Issue #8** — Rama: `docs/8-crud-clean-code-standard` (desde `main`)
     - Archivo a crear: `docs/ESTANDAR-CRUDS-T06.md` con guía de ESLint, Logger, Jest/Vitest/c8 ≥ 80% y plantilla de `.github/workflows/ci.yml` para Node.js.
     - PR a `main` → Revisor: `Jeimy-Jhair`.
  4. **Issue #9** — Repo `AndresVeas/polimovie`, Rama: `refactor/9-polimovie-clean-code-ci` (desde `main`)
     - Archivos a modificar/crear: dividir `server.js` en `src/controllers/`, `src/services/`, `src/routes/`, `src/utils/logger.js`; agregar `eslint.config.mjs`, `tests/*.test.js` (≥ 80% coverage), `.github/workflows/ci.yml`, `README.md`.
     - PR en `AndresVeas/polimovie` → Revisor: `Jeimy-Jhair`.

---

### 2) Jhonatan Torres (`TheJhonatan144`) — Dueño del Fork y Backend Stats
- **Issues asignados:** `#2`, `#6`, `#10`
- **Tareas y Ramas:**
  1. **Acciones de Admin (sin rama):** Activar **Branch Protection Rules** en `main` (*Require PR + 1 approval + Require status checks: `quality-gate`*) y vincular el Project #1 en la pestaña *Projects* del fork.
  2. **Issue #2** — PR de `mantenimiento-perfectivo` → `main` (y coordinar los 4 merges de mantenimiento).
     - Revisor: `AndresVeas`.
  3. **Issue #6** — Rama: `refactor/6-stats-service-sorting` (desde `main` actualizado)
     - Archivos a modificar/crear:
       - `epn-event-manager/src/modules/stats/stats.service.ts` (nuevo)
       - `epn-event-manager/src/modules/stats/stats.controller.ts`
       - `epn-event-manager/src/modules/stats/stats.module.ts`
       - `epn-event-manager/src/modules/events/events.service.ts` (corregir ordenamiento cronológico en `findAll()` usando `Date.parse()` / timestamps UTC en vez de `localeCompare`).
       - `epn-event-manager/src/modules/stats/stats.service.spec.ts`
     - PR a `main` → Revisor: `AndresVeas`.
  4. **Issue #10** — Repo/carpeta `crud-canciones-ecuatorianas`, Rama: `refactor/10-canciones-clean-code-ci`
     - Archivos a modificar/crear: refactorizar `src/server.js`, `src/repository.js`, `src/event-publisher.js` en capas limpias; agregar `logger.js` (`DEBUG/INFO/WARN/ERROR`), ESLint, pruebas ≥ 80% coverage, `.github/workflows/ci.yml` y actualizar `crud-canciones-ecuatorianas/README.md`.
     - PR → Revisor: `AndresVeas`.

---

### 3) Sabina Zabala (`SabinaZabala`) — Logs, Validaciones, Fix DELETE y CRUD Postres
- **Issues asignados:** `#4`, `#5`, `#12`, `#13`
- **Tareas y Ramas:**
  1. **Issue #2** — Abrir PR de `fix/mantenimiento-correctivo-sabina` → `main`.
     - Revisor: `TheJhonatan144`.
  2. **Issue #5** — Rama: `fix/5-delete-validation-pipe` (desde `main` actualizado)
     - Archivos a modificar:
       - `epn-event-manager/src/main.ts` (activar `app.useGlobalPipes(new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true }))`).
       - `epn-event-manager/src/modules/events/dto/create-event.dto.ts` (validar `source`, `entity`, `action` enum, `title`).
       - `epn-event-manager/src/modules/events/events.service.ts` (asegurar `save()` en `DELETE` y lanzar `BadRequestException` ante acción inválida).
     - PR a `main` → Revisor: `TheJhonatan144`.
  3. **Issue #4** — Rama: `feat/4-structured-logging` (desde `main` actualizado)
     - Archivos a modificar/crear:
       - `epn-event-manager/src/common/logger/structured-logger.service.ts` (nuevo)
       - `epn-event-manager/src/common/filters/all-exceptions.filter.ts`
       - `epn-event-manager/src/modules/events/events.service.ts` y `events.controller.ts`
       - `epn-event-manager/src/modules/health/health.controller.ts`
       - `epn-event-manager/src/modules/stats/stats.controller.ts`
     - Niveles: `DEBUG` (payloads/filtros), `INFO` (operaciones exitosas), `WARN` (inputs/acciones inválidas), `ERROR` (excepciones/fallos de BD).
     - PR a `main` → Revisor: `TheJhonatan144`.
  4. **Issue #12 y #13** — Rama: `refactor/12-postres-clean-code-ci` (y `feature/13-ui-feedback`)
     - Archivos a modificar/crear en `cruds/crud-postres/`: modularizar `app.js` en `services/`, `api-client.js`, `ui.js`; agregar `package.json`, ESLint, tests ≥ 80% de cobertura, feedback visual de carga/error en UI, workflow CI y `README.md`.
     - PR → Revisor: `TheJhonatan144`.

---

### 4) Jeimy-Jhair (`Jeimy-Jhair`) — Cobertura ≥ 80%, CRUD Karate-Do y Validación DoD
- **Issues asignados:** `#7`, `#11`, `#14`
- **Tareas y Ramas:**
  1. **Issue #2** — Abrir PR de `mantenimientoPreventivo` → `main`.
     - Revisor: `SabinaZabala`.
  2. **Issue #7** — Rama: `test/7-epn-event-manager-coverage-80` (desde `main` después de los refactors `#3`, `#4`, `#5`, `#6`)
     - Archivos a crear/modificar:
       - `epn-event-manager/src/modules/events/events.service.spec.ts`
       - `epn-event-manager/src/modules/events/events.controller.spec.ts`
       - `epn-event-manager/src/modules/stats/stats.controller.spec.ts`
       - `epn-event-manager/src/modules/health/health.controller.spec.ts`
       - `epn-event-manager/test/app.e2e-spec.ts`
       - `epn-event-manager/package.json` (agregar `coverageThreshold` ≥ 80% en Jest).
     - PR a `main` → Revisor: `SabinaZabala`.
  3. **Issue #11** — CRUD Torneos de Karate-Do, Rama: `refactor/11-karate-clean-code-ci`
     - Archivos a modificar/crear: separar controladores, servicios y persistencia; agregar logger estructurado (`DEBUG/INFO/WARN/ERROR`), linter, pruebas unitarias ≥ 80%, `.github/workflows/ci.yml` y `README.md`.
     - PR → Revisor: `SabinaZabala`.
  4. **Issue #14** — Verificación final de DoD (auditoría de tablero, CI verde en todos los repos y al menos 1 aprobación en cada PR) — documentar en `docs/VALIDACION-FINAL-DOD.md`.
     - PR → Revisor: `SabinaZabala`.

---

## 4. Comandos Rápidos para cada Integrante

```bash
# 1. Actualizar main y crear feature branch (NUNCA trabajar directo en main)
git checkout main
git pull origin main
git checkout -b <tipo>/<issue>-<descripcion>

# 2. Verificar calidad localmente en epn-event-manager antes de subir
cd epn-event-manager
npm run lint
npm run build
npm test
npm run test:cov

# 3. Subir rama y abrir Pull Request
git push -u origin <tipo>/<issue>-<descripcion>
```
