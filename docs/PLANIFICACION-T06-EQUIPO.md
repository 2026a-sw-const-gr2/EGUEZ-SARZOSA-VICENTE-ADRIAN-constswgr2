# Planificación Detallada T.06 — Equipo de 4 Integrantes

Repositorio principal (fork): `TheJhonatan144/EGUEZ-SARZOSA-VICENTE-ADRIAN-constswgr2`  
Tablero Kanban / Backlog: [GitHub Project #1](https://github.com/users/AndresVeas/projects/1)

---

## 1. Estructura del Repositorio (`epn-event-manager/` + `cruds/`)

Todo el trabajo del equipo vivirá organizado de forma limpia en `main` bajo esta estructura:

```text
EGUEZ-SARZOSA-VICENTE-ADRIAN-constswgr2/
├── .github/
│   ├── ISSUE_TEMPLATE/                       # Templates DoR (Feature, Bug, Technical Debt, Task)
│   ├── PULL_REQUEST_TEMPLATE.md              # Template DoD
│   └── workflows/
│       └── ci.yml                            # CI: Linting -> Build -> Tests -> Coverage >= 80%
├── docs/
│   ├── GOVERNANCE-DOR-DOD.md                 # Reglas DoR, DoD y Feature Branches
│   └── PLANIFICACION-T06-EQUIPO.md           # Este documento
├── epn-event-manager/                        # Hub central NestJS (mantenimientos consolidados)
└── cruds/                                    # Los 4 CRUDs integrados por ramas dedicadas
    ├── polimovie/                            # AndresVeas
    ├── crud-canciones-ecuatorianas/          # TheJhonatan144
    ├── crud-torneos-karate/                  # Jeimy-Jhair
    └── crud-postres/                         # SabinaZabala
```

---

## 2. Etapas del Taller y Dependencias

Para que nadie se bloquee esperando a otro, el trabajo se divide en **5 etapas claras**:

| Etapa | Qué se hace | Quién participa | Dependencia | Estado |
| :--- | :--- | :--- | :--- | :--- |
| **Etapa 0: Gobernanza** | Backlog (14 issues), etiquetas, Project Kanban, templates DoR/DoD, CI base (`#1`) | `AndresVeas` (Líder) | Ninguna | **Completada** |
| **Etapa 1: Consolidación** | Unir los 4 mantenimientos previos en `epn-event-manager` (`#2`) | `AndresVeas` | Etapa 0 | **Completada** |
| **Etapa 2A: CRUDs en `cruds/`** | Cada uno sube su CRUD en rama nueva a `cruds/`, aplicando Clean Code, capas, logs, ESLint, tests ≥ 80% y CI (`#9`, `#10`, `#11`, `#12`, `#13`) | Los 4 en paralelo | Etapa 1 (`main` actualizado) | **En curso** |
| **Etapa 2B: Refactor `epn-event-manager`** | Clean Code/SRP (`#3`), Logs (`#4`), Validaciones (`#5`), `StatsService` (`#6`), Estándar (`#8`) | `AndresVeas`, `SabinaZabala`, `TheJhonatan144` | Etapa 1 (`main` actualizado) | **En curso** |
| **Etapa 3: Cobertura ≥ 80% Hub** | Pruebas unitarias/integración en `epn-event-manager` + `coverageThreshold` ≥ 80% (`#7`) | `Jeimy-Jhair` | **Esperar `#3`, `#4`, `#5`, `#6`** (mientras avanza con `#11`) | Pendiente |
| **Etapa 4: Auditoría DoD** | Verificar CI en verde, ≥ 1 aprobación en cada PR y tablero en `Done` (`#14`) | `Jeimy-Jhair` + todos | Etapas 2 y 3 | Pendiente |

---

## 3. Estándar Técnico Común (Obligatorio en `epn-event-manager` y los 4 CRUDs)

Todos los integrantes deben aplicar estos 4 pilares en sus ramas antes de abrir Pull Request:

### A. Arquitectura en Capas y Clean Code (Cap. 3)
- **Controladores / Rutas (`controllers/`):** Solo reciben HTTP (`req`), validan entrada/DTO y devuelven respuestas HTTP (`res`). **Cero lógica de negocio o acceso directo a BD/archivos.**
- **Servicios (`services/`):** Contienen las reglas de negocio. Funciones cortas (< 25-30 líneas), nombres auto-explicativos, sin variables mágicas ni *God Objects*. Cumplir **SRP**.
- **Repositorios / Stores (`repositories/` o `stores/`):** Solo lectura/escritura en SQLite, JSON o memoria.
- **Clientes externos (`clients/`):** Comunicación HTTP hacia `epn-event-manager` (`POST /events`, `GET /events`).

### B. Estrategia de Logs Estructurados (`DEBUG`, `INFO`, `WARN`, `ERROR`)
Implementar un logger (`Logger` en NestJS o `src/utils/logger.js` en Node) usando exactamente el nivel correcto:
- **`DEBUG`**: Detalles técnicos internos (payloads recibidos, parámetros de filtro, queries ejecutadas).
- **`INFO`**: Hitos normales del sistema (arranque del servidor, evento registrado, recurso creado/actualizado/eliminado).
- **`WARN`**: Situaciones anómalas recuperables (acción no reconocida, validación de entrada fallida `400`, `epn-event-manager` temporalmente caído).
- **`ERROR`**: Fallos graves o excepciones no esperadas (error de escritura en SQLite/disco, excepción `500` con stack trace).

### C. Pruebas y Cobertura ≥ 80%
- Escribir pruebas unitarias (y de integración si aplica) cubriendo la lógica de negocio (`services`, `controllers`, validaciones y manejo de errores).
- Verificar localmente antes de hacer `push`:
  - **Linting:** `npm run lint` (0 errores, 0 warnings críticos).
  - **Build:** `npm run build` (en TypeScript/NestJS) o verificación de sintaxis.
  - **Tests + Coverage:** `npm run test:cov` → **≥ 80%** en `statements`, `branches`, `functions` y `lines`.

---

## 4. Flujo Diario en Kanban, Ramas y Pull Requests

1. **Actualizar `main` local:** `git checkout main && git pull origin main`.
2. **Mover tarjeta en GitHub Project:** Pasar tu Issue de `Backlog` / `Todo` → `In Progress`.
3. **Crear *feature branch*:** `git checkout -b <tipo>/<issue>-<descripcion>` (ej. `feat/9-crud-polimovie`). **Prohibido hacer push directo a `main`.**
4. **Desarrollar y validar localmente:** `lint` → `build` → `test` → `test:cov` (≥ 80%).
5. **Abrir Pull Request:** Usar la plantilla de PR, completar el checklist **DoD**, escribir `Closes #<numero>` y asignar al **revisor** según el anillo de revisión.
6. **Mover tarjeta a `In Review`** y avisar al revisor.
7. **Merge y cierre:** Una vez que el CI esté en verde y tu revisor apruebe el PR, hacer merge a `main` y confirmar que la tarjeta pase a **`Done`**.

---

## 5. Anillo de Revisión Cruzada (Peer Review)

Ningún autor puede aprobar su propio PR. Usaremos este anillo de revisión:

- **Andrés Veas (`AndresVeas`)** revisa los PRs de **Jhonatan (`TheJhonatan144`)**.
- **Jhonatan Torres (`TheJhonatan144`)** revisa los PRs de **Sabina (`SabinaZabala`)**.
- **Sabina Zabala (`SabinaZabala`)** revisa los PRs de **Jeimy-Jhair (`Jeimy-Jhair`)**.
- **Jeimy-Jhair (`Jeimy-Jhair`)** revisa los PRs de **Andrés (`AndresVeas`)**.

---

## 6. Pasos Exactos por Integrante (Issues, Ramas, Archivos y PRs)

### 1) Andrés Veas (`AndresVeas`) — `cruds/polimovie/` (Issues #3, #8, #9)
- **Issue #9 (Etapa 2A)** — Rama: `feat/9-crud-polimovie` (desde `main`)
  ```bash
  git checkout main
  git pull origin main
  git checkout -b feat/9-crud-polimovie
  # Mover polimovie dentro de cruds/polimovie/ (sin su .git interno)
  # Refactorizar server.js en src/controllers/, src/services/, src/stores/, src/utils/logger.js
  # Agregar eslint.config.mjs, tests/ (>= 80% coverage) y actualizar README.md
  git add cruds/polimovie/
  git commit -m "feat(polimovie): agregar CRUD refactorizado en capas, logs y tests >= 80%"
  git push -u origin feat/9-crud-polimovie
  ```
  - **PR a `main`:** `Closes #9` → Revisor: `Jeimy-Jhair`.
- **Issue #3 (Etapa 2B)** — Rama: `refactor/3-events-service-srp`
  - Archivos: `epn-event-manager/src/modules/events/handlers/*.ts`, `events.service.ts`, `events.module.ts`, `events.service.spec.ts`.
  - Qué hacer: Eliminar los `if (action === ...)` en `registerEvent` usando handlers por tipo de evento (Strategy/SRP).
  - **PR a `main`:** `Closes #3` → Revisor: `Jeimy-Jhair`.
- **Issue #8 (Etapa 2B)** — Rama: `docs/8-crud-clean-code-standard`
  - Archivo: `docs/ESTANDAR-CRUDS-T06.md` (plantilla de CI y checklist para los 4 CRUDs).
  - **PR a `main`:** `Closes #8` → Revisor: `Jeimy-Jhair`.

### 2) Jhonatan Torres (`TheJhonatan144`) — `cruds/crud-canciones-ecuatorianas/` (Issues #6, #10)
- **Acción de Admin (inmediata):** En GitHub → `Settings → Branches` activar protección de `main` (`Require PR + 1 approval + quality-gate`) y en `Projects → Link a project` vincular [Project #1](https://github.com/users/AndresVeas/projects/1).
- **Issue #10 (Etapa 2A)** — Rama: `feat/10-crud-canciones` (desde `main`)
  ```bash
  git checkout main
  git pull origin main
  git checkout -b feat/10-crud-canciones
  git checkout origin/mantenimiento-perfectivo -- crud-canciones-ecuatorianas
  mkdir -p cruds
  git mv crud-canciones-ecuatorianas cruds/crud-canciones-ecuatorianas
  # Refactorizar en capas (controllers/services/repositories/logger.js), agregar ESLint y tests >= 80%
  git add cruds/crud-canciones-ecuatorianas/
  git commit -m "feat(canciones): agregar CRUD en cruds/ con Clean Code, logs y tests >= 80%"
  git push -u origin feat/10-crud-canciones
  ```
  - **PR a `main`:** `Closes #10` → Revisor: `AndresVeas`.
- **Issue #6 (Etapa 2B)** — Rama: `refactor/6-stats-service-sorting`
  - Archivos: `epn-event-manager/src/modules/stats/stats.service.ts` (nuevo), `stats.controller.ts`, `stats.module.ts`, `stats.service.spec.ts`.
  - Qué hacer: Desacoplar `StatsController` de `EventsService` moviendo `getStats()` y `countGroupedBy()` a `StatsService`.
  - **PR a `main`:** `Closes #6` → Revisor: `AndresVeas`.

### 3) Sabina Zabala (`SabinaZabala`) — `cruds/crud-postres/` (Issues #4, #5, #12, #13)
- **Issue #12 y #13 (Etapa 2A)** — Rama: `feat/12-crud-postres` (desde `main`)
  ```bash
  git checkout main
  git pull origin main
  git checkout -b feat/12-crud-postres
  git checkout origin/feat/crud-postres -- cruds/crud-postres
  # Modularizar app.js (services/, api-client.js, ui.js, logger.js), agregar package.json, ESLint, tests >= 80% y feedback UI (#13)
  git add cruds/crud-postres/
  git commit -m "feat(postres): modularizar CRUD en cruds/ con ESLint, logs, UI y tests >= 80%"
  git push -u origin feat/12-crud-postres
  ```
  - **PR a `main`:** `Closes #12, Closes #13` → Revisor: `TheJhonatan144`.
- **Issue #5 (Etapa 2B)** — Rama: `fix/5-delete-validation-pipe`
  - Archivos: `epn-event-manager/src/main.ts`, `src/modules/events/dto/create-event.dto.ts`, `src/modules/events/events.service.ts`.
  - Qué hacer: Consolidar `ValidationPipe` estricto y pruebas de validación en `POST /events`.
  - **PR a `main`:** `Closes #5` → Revisor: `TheJhonatan144`.
- **Issue #4 (Etapa 2B)** — Rama: `feat/4-structured-logging`
  - Archivos: `epn-event-manager/src/common/logger/structured-logger.service.ts` (nuevo), `all-exceptions.filter.ts`, `events.controller.ts`, `events.service.ts`, `health.controller.ts`, `stats.controller.ts`.
  - Qué hacer: Aplicar logs estructurados (`DEBUG`, `INFO`, `WARN`, `ERROR`) en todos los módulos.
  - **PR a `main`:** `Closes #4` → Revisor: `TheJhonatan144`.

### 4) Jeimy-Jhair (`Jeimy-Jhair`) — `cruds/crud-torneos-karate/` (Issues #7, #11, #14)
- **Issue #11 (Etapa 2A — empezar aquí mientras se mergean #3–#6)** — Rama: `feat/11-crud-karate` (desde `main`)
  ```bash
  git checkout main
  git pull origin main
  git checkout -b feat/11-crud-karate
  # Traer SOLO los archivos de tu CRUD desde origin/mantenimientoPreventivo hacia cruds/crud-torneos-karate/
  # (NO sobrescribir epn-event-manager/)
  # Organizar en src/controllers/, src/services/, src/repositories/, src/utils/logger.js, tests/ (>= 80%)
  git add cruds/crud-torneos-karate/
  git commit -m "feat(karate): agregar CRUD en cruds/ con Clean Code, logs y tests >= 80%"
  git push -u origin feat/11-crud-karate
  ```
  - **PR a `main`:** `Closes #11` → Revisor: `SabinaZabala`.
- **Issue #7 (Etapa 3 — después de mergear `#3`, `#4`, `#5`, `#6`)** — Rama: `test/7-epn-event-manager-coverage-80`
  - Archivos: `events.service.spec.ts`, `events.controller.spec.ts`, `stats.controller.spec.ts`, `health.controller.spec.ts`, `epn-event-manager/package.json` (`coverageThreshold` ≥ 80%).
  - **PR a `main`:** `Closes #7` → Revisor: `SabinaZabala`.
- **Issue #14 (Etapa 4 — cierre final)** — Rama: `docs/14-validacion-final-dod`
  - Archivo: `docs/VALIDACION-FINAL-DOD.md` con evidencia de pipelines CI en verde, cobertura ≥ 80% y aprobaciones de PR en todos los módulos.
  - **PR a `main`:** `Closes #14` → Revisor: `SabinaZabala`.
