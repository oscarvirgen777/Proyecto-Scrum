## Flujo de trabajo con Git

### Convención para nombrar ramas

Cada nueva funcionalidad o corrección debe desarrollarse en una rama independiente. La rama `main` debe contener código estable y revisado.

| Prefijo | Propósito | Ejemplo |
|---|---|---|
| `feature/` | Nuevas funcionalidades | `feature/modulo-usuarios` |
| `fix/` | Corrección de errores | `fix/validacion-login` |
| `refactor/` | Mejoras en el código | `refactor/servicio-auth` |
| `docs/` | Cambios en la documentación | `docs/actualizar-readme` |
| `test/` | Creación o modificación de pruebas | `test/servicio-tickets` |
| `chore/` | Configuración y mantenimiento | `chore/configuracion-proyecto` |

### Convención para mensajes de confirmación (Commits)

Utilizamos la convención **Conventional Commits**, siguiendo esta estructura:

`tipo: descripción breve del cambio`

| Tipo | Propósito |
|---|---|
| `feat` | Agregar funcionalidades |
| `fix` | Corregir errores |
| `docs` | Modificar documentación |
| `refactor` | Mejorar la estructura del código |
| `test` | Agregar o modificar pruebas |
| `chore` | Mantenimiento y configuración |
| `style` | Cambios de formato y estilo |

**Ejemplos:**

- `chore: inicializar proyecto Help Desk`
- `feat: implementar registro de usuarios`
- `feat: agregar autenticación JWT`
- `feat: crear módulo de categorías`
- `fix: validar asignación de tickets`
- `docs: actualizar documentación de la API`
- `test: agregar pruebas de autenticación`

### Flujo de trabajo con Pull Requests

1. Crear una rama nueva a partir de `main`.
2. Desarrollar la funcionalidad asignada.
3. Probar los cambios realizados.
4. Registrar los cambios mediante commits siguiendo la convención establecida.
5. Subir la rama al repositorio remoto.
6. Crear un Pull Request dirigido a `main`.
7. Revisar los cambios y fusionar el Pull Request cuando sea aprobado.

Todos los integrantes deben trabajar en sus propias ramas y evitar realizar cambios directamente en `main`.