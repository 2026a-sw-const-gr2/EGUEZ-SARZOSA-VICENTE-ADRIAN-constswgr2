## Descripción de los cambios
<!-- Explica qué se implementó/corrigió/refactorizó y por qué. Vincula el Issue: Closes #<numero> -->
Closes #

## Tipo de Ticket
- [ ] `Feature` (Nueva funcionalidad)
- [ ] `Bug` (Corrección de error)
- [ ] `Technical Debt` (Refactorización / Clean Code)
- [ ] `Task` (Documentación, investigación o configuración)

## Evidencia de Pruebas y Cobertura
- Comando ejecutado: `npm run test:cov` (o equivalente del CRUD)
- Cobertura obtenida en lógica de negocio: `____%` (mínimo exigido: **80%**)
- Captura / resumen de salida (opcional):

## Definition of Done (DoD)
Una tarea solo se cierra si cumple **todos** los puntos siguientes:

### 1. Clean Code y Arquitectura
- [ ] Nombres de variables, funciones y clases claros y auto-explicativos (sin variables mágicas).
- [ ] Funciones cortas que cumplen el Principio de Responsabilidad Única (SRP).
- [ ] Separación clara de capas (controladores/HTTP, lógica de negocio/servicios, infraestructura/persistencia).
- [ ] Sin *God Objects*, código duplicado ni *code smells* nuevos.

### 2. Observabilidad y Manejo de Errores
- [ ] Logs estructurados implementados con niveles correctos (`DEBUG`, `INFO`, `WARN`, `ERROR`).
- [ ] Validación de entradas y manejo controlado de excepciones.

### 3. Pruebas y Automatización (CI)
- [ ] Pruebas unitarias y/o de integración agregadas o actualizadas.
- [ ] Cobertura >= **80%** en la lógica de negocio verificada.
- [ ] Pipeline de CI (`Linting` -> `Build` -> `Tests` -> `Coverage Check`) ejecutado y en **verde**.

### 4. Documentación y Revisión Técnica
- [ ] Documentación técnica, comentarios relevantes o README actualizados.
- [ ] PR revisado y aprobado técnicamente por **al menos 1 compañero** distinto al autor.
