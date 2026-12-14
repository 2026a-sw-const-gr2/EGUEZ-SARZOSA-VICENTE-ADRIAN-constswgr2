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

## 2. Anillo de Revisión Cruzada (Peer Review)

Ningún autor puede aprobar su propio PR. Usaremos este anillo de revisión:

- **Andrés Veas (`AndresVeas`)** revisa los PRs de **Jhonatan (`TheJhonatan144`)**.
- **Jhonatan Torres (`TheJhonatan144`)** revisa los PRs de **Sabina (`SabinaZabala`)**.
- **Sabina Zabala (`SabinaZabala`)** revisa los PRs de **Jeimy-Jhair (`Jeimy-Jhair`)** *(y el PR consolidado #2 de `AndresVeas`)*.
- **Jeimy-Jhair (`Jeimy-Jhair`)** revisa los PRs de **Andrés (`AndresVeas`)**.

---

## 3. Paso 0: Consolidación de los 4 Mantenimientos (Issue #2)

Para no mezclar los CRUDs que quedaron en ramas antiguas (`mantenimiento-perfectivo` y `mantenimientoPreventivo`), el líder (`AndresVeas`) consolida únicamente los commits de mantenimiento de `epn-event-manager` en la rama `feat/2-consolidar-mantenimientos`:

1. `mantenimiento-adaptativo` (`AndresVeas`)
2. `fix/mantenimiento-correctivo-sabina` (`SabinaZabala`)
3. Commit `18cedc4` de `mantenimiento-perfectivo` (`TheJhonatan144`)
4. Commit `4f3c1a4` de `mantenimientoPreventivo` (`Jeimy-Jhair`)

- **PR hacia `main`:** `feat/2-consolidar-mantenimientos` → `main` (`Closes #2`)
- **Revisora asignada:** `SabinaZabala`

---

## 4. Pasos Exactos por Integrante para Subir su CRUD a `cruds/` (en Nueva Rama)

Cada integrante debe esperar a que `main` tenga el PR #15 (gobernanza) y el PR de consolidación (#2) mergeados, actualizar `main` y crear **una nueva rama dedicada solo para su CRUD dentro de `cruds/`**, aplicando Clean Code, logs estructurados, ESLint, tests ≥ 80% y CI.

### 1) Andrés Veas (`AndresVeas`) — `cruds/polimovie/` (Issues #3, #8, #9)
- **Rama para CRUD:** `feat/9-crud-polimovie` (creada desde `main`)
- **Pasos:**
  ```bash
  git checkout main
  git pull origin main
  git checkout -b feat/9-crud-polimovie
  # Copiar/mover polimovie dentro de cruds/polimovie/ (sin su .git interno)
  # Refactorizar server.js en src/controllers/, src/services/, src/stores/, src/utils/logger.js
  # Agregar eslint.config.mjs, tests/ (>= 80% coverage) y actualizar README.md
  git add cruds/polimovie/
  git commit -m "feat(polimovie): agregar CRUD refactorizado en capas, logs y tests >= 80%"
  git push -u origin feat/9-crud-polimovie
  ```
- **PR a `main`:** `Closes #9` → Revisor: `Jeimy-Jhair`.
- **Otros Issues en `epn-event-manager`:**
  - `#3` (rama `refactor/3-events-service-srp`): extraer handlers `CREATE/UPDATE/DELETE/QUERY` en `epn-event-manager/src/modules/events/handlers/`. Revisor: `Jeimy-Jhair`.
  - `#8` (rama `docs/8-crud-clean-code-standard`): documentar estándar común en `docs/ESTANDAR-CRUDS-T06.md`. Revisor: `Jeimy-Jhair`.

### 2) Jhonatan Torres (`TheJhonatan144`) — `cruds/crud-canciones-ecuatorianas/` (Issues #6, #10)
- **Rama para CRUD:** `feat/10-crud-canciones` (creada desde `main`)
- **Pasos:**
  ```bash
  git checkout main
  git pull origin main
  git checkout -b feat/10-crud-canciones
  # Traer SOLO la carpeta crud-canciones-ecuatorianas desde mantenimiento-perfectivo hacia cruds/
  git checkout origin/mantenimiento-perfectivo -- crud-canciones-ecuatorianas
  mkdir -p cruds
  git mv crud-canciones-ecuatorianas cruds/crud-canciones-ecuatorianas
  # Refactorizar en capas (controllers/services/repositories/logger.js), agregar ESLint y tests >= 80%
  git add cruds/crud-canciones-ecuatorianas/
  git commit -m "feat(canciones): agregar CRUD en cruds/ con Clean Code, logs y tests >= 80%"
  git push -u origin feat/10-crud-canciones
  ```
- **PR a `main`:** `Closes #10` → Revisor: `AndresVeas`.
- **Otro Issue en `epn-event-manager`:**
  - `#6` (rama `refactor/6-stats-service-sorting`): crear `StatsService` y corregir ordenamiento cronológico en `EventsService.findAll()`. Revisor: `AndresVeas`.

### 3) Jeimy-Jhair (`Jeimy-Jhair`) — `cruds/crud-torneos-karate/` (Issues #7, #11, #14)
- **Rama para CRUD:** `feat/11-crud-karate` (creada desde `main`)
- **Pasos:**
  ```bash
  git checkout main
  git pull origin main
  git checkout -b feat/11-crud-karate
  # Traer SOLO los archivos de su CRUD desde origin/mantenimientoPreventivo hacia cruds/crud-torneos-karate/
  # (evitando sobrescribir epn-event-manager/)
  # Organizar en src/controllers/, src/services/, src/repositories/, src/utils/logger.js, tests/ (>= 80%)
  git add cruds/crud-torneos-karate/
  git commit -m "feat(karate): agregar CRUD en cruds/ con Clean Code, logs y tests >= 80%"
  git push -u origin feat/11-crud-karate
  ```
- **PR a `main`:** `Closes #11` → Revisor: `SabinaZabala`.
- **Otros Issues en `epn-event-manager`:**
  - `#7` (rama `test/7-epn-event-manager-coverage-80`): añadir `*.spec.ts` para `events`, `stats`, `health` y `coverageThreshold` ≥ 80% en `epn-event-manager/package.json`. Revisor: `SabinaZabala`.
  - `#14` (rama `docs/14-validacion-final-dod`): auditar checklist DoD final en `docs/VALIDACION-FINAL-DOD.md`. Revisor: `SabinaZabala`.

### 4) Sabina Zabala (`SabinaZabala`) — `cruds/crud-postres/` (Issues #4, #5, #12, #13)
- **Rama para CRUD:** `feat/12-crud-postres` (creada desde `main`)
- **Pasos:**
  ```bash
  git checkout main
  git pull origin main
  git checkout -b feat/12-crud-postres
  # Traer SOLO cruds/crud-postres desde origin/feat/crud-postres
  git checkout origin/feat/crud-postres -- cruds/crud-postres
  # Modularizar app.js (services/, api-client.js, ui.js, logger.js), agregar package.json, ESLint, tests >= 80% y mejoras UI (#13)
  git add cruds/crud-postres/
  git commit -m "feat(postres): modularizar CRUD en cruds/ con ESLint, logs, UI y tests >= 80%"
  git push -u origin feat/12-crud-postres
  ```
- **PR a `main`:** `Closes #12, Closes #13` → Revisor: `TheJhonatan144`.
- **Otros Issues en `epn-event-manager`:**
  - `#5` (rama `fix/5-delete-validation-pipe`): `ValidationPipe` global en `main.ts`, validación DTO y error HTTP en acción inválida. Revisor: `TheJhonatan144`.
  - `#4` (rama `feat/4-structured-logging`): `StructuredLoggerService` (`DEBUG`, `INFO`, `WARN`, `ERROR`) en controladores, servicios y filtro global. Revisor: `TheJhonatan144`.
