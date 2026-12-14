# Gobernanza Ágil, Estrategia de Ramas, DoR y DoD (T.06)

Este documento define las reglas de trabajo del equipo para `epn-event-manager` y los 4 repositorios CRUD del grupo (`polimovie`, `crud-canciones-ecuatorianas`, `crud-karate`, `crud-postres`).

---

## 1. Clasificación de Tickets (Issues)

Todo trabajo debe registrarse como Issue antes de iniciarse, usando obligatoriamente una de las categorías principales:

- **`Feature`**: Nuevas funcionalidades o mejoras visibles al usuario/cliente.
- **`Bug`**: Corrección de errores funcionales o regresiones.
- **`Technical Debt`**: Refactorización, aplicación de Clean Code, arquitectura en capas, eliminación de *God Objects* y aumento de cobertura.
- **`Task`**: Documentación, investigación técnica (*Spikes* / `Obtención de Conocimiento`) o configuración (`CI/CD`).

Etiquetas complementarias: `Historia Técnica`, `Obtención de Conocimiento`, `Mejora UI`, `Testing & Coverage`, `CI/CD`, `Priority: High | Medium | Low`.

---

## 2. Definition of Ready (DoR) — *Antes de pasar a In Progress*

Un ticket **NO** se inicia si no contiene toda la información necesaria para que cualquier desarrollador del equipo entienda qué hacer sin ambigüedades:

1. **Descripción clara del problema o necesidad**: Qué se busca lograr y por qué.
2. **Prototipo, Mockup o Contrato Técnico**:
   - Si tiene interfaz gráfica: wireframe, captura o descripción visual de componentes/estados.
   - Si es API/Backend: endpoint, método HTTP, payload JSON esperado, códigos de respuesta.
   - Si es Refactorización: archivos/clases exactos con deuda técnica y arquitectura objetivo.
   - Si es Bug: pasos exactos para reproducirlo (`curl`, payload, logs, captura) y comportamiento actual vs. esperado.
3. **Alcance técnico y plan de pruebas**: Qué módulos/capas se deben implementar o corregir y qué casos se deben probar.
4. **Criterios de Aceptación verificables**: Lista concreta de condiciones para dar por válida la entrega.

---

## 3. Definition of Done (DoD) — *Antes de cerrar el ticket / hacer Merge*

Una tarea **NO** se cierra ni se mergea si no cumple todos los criterios:

1. **Clean Code y Arquitectura**:
   - Código legible, nombres auto-explicativos, sin variables mágicas.
   - Funciones cortas y cumplimiento del Principio de Responsabilidad Única (SRP).
   - Separación clara entre controladores/rutas, servicios de negocio y persistencia/infraestructura.
   - Sin *God Objects* ni lógica duplicada.
2. **Logs Estructurados**:
   - Uso correcto de niveles de severidad: `DEBUG`, `INFO`, `WARN`, `ERROR`.
3. **Pruebas y Cobertura >= 80%**:
   - Pruebas unitarias y/o de integración pasando al 100%.
   - Mínimo **80% de cobertura** en la lógica de negocio.
4. **Pipeline de CI en verde**:
   - Ejecución secuencial exitosa: `Linting` -> `Build` -> `Tests` -> `Coverage Check (>= 80%)`.
5. **Documentación**:
   - README, docstrings/JSDoc o guías técnicas actualizadas cuando aplique.
6. **Code Review aprobado**:
   - Pull Request formal usando la plantilla del repositorio, con **al menos 1 aprobación técnica** de otro integrante del equipo.

---

## 4. Estrategia de Ramas (Feature Branches)

Queda **estrictamente prohibido** realizar `push` directo a `main` (o `develop`).

- `feature/<numero-issue>-<descripcion-corta>` (ej. `feature/13-ui-feedback-errors`)
- `fix/<numero-issue>-<descripcion-corta>` (ej. `fix/5-delete-persistence`)
- `refactor/<numero-issue>-<descripcion-corta>` (ej. `refactor/3-events-service-srp`)
- `chore/<numero-issue>-<descripcion-corta>` (ej. `chore/1-governance-ci`)

Flujo obligatorio:
1. Tomar un Issue en estado **Ready** y asignárselo.
2. Crear rama desde `main` actualizado.
3. Implementar, probar localmente (`lint`, `build`, `test:cov`) y subir la rama.
4. Abrir **Pull Request** vinculando el Issue (`Closes #<num>`).
5. Esperar a que el **CI** pase en verde y obtener **1 aprobación** de un compañero antes de hacer **Merge**.
