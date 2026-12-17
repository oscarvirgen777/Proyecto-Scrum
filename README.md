# Help Desk API

API backend desarrollada con **NestJS**, **Prisma ORM** y **PostgreSQL** para la gestión de tickets, usuarios, categorías, comentarios y notificaciones en tiempo real.

## Requisitos previos

- **Node.js** y **pnpm** instalados
- **PostgreSQL** activo y accesible

## Instalación y configuración desde cero

1. **Clonar el repositorio:**

   ```bash
   git clone <url-del-repositorio>
   cd <carpeta-del-proyecto>
   ```

2. **Instalar dependencias:**

   ```bash
   pnpm install
   ```

3. **Configurar variables de entorno:**
   Crea tu archivo `.env` a partir de `.env.example` y coloca tu cadena de conexión real de PostgreSQL en `DATABASE_URL`.

4. **Generar el cliente de Prisma:**

   ```bash
   pnpm run prisma:generate
   ```

5. **Ejecutar migraciones y poblar datos de prueba (seed):**
   Aplica las migraciones de tu base de datos y ejecuta el seed para cargar los datos iniciales y de prueba (12 tickets `[DEMO]` y 8 comentarios sin duplicados):
   ```bash
   pnpm run db:seed
   ```

## Levantar el proyecto

- **Modo desarrollo:**

  ```bash
  pnpm run start:dev
  ```

- **Compilar y ejecutar en producción:**
  ```bash
  pnpm run build
  pnpm run start:prod
  ```

## Notificaciones y decisiones de negocio

### Elección del sistema de notificaciones: WebSockets (Socket.io) vs. Correo electrónico (Nodemailer)

Para el módulo de notificaciones se eligió **WebSockets con Socket.io** (`@nestjs/platform-socket.io` y `socket.io`) en lugar de correo electrónico con Nodemailer por las siguientes razones:

- **Tiempo real:** Permite avisar al instante a los usuarios cuando ocurre un evento (como un cambio de estado o un nuevo comentario en un ticket) sin que tengan que recargar la página ni revisar su bandeja de correo.
- **Sin dependencias ni credenciales externas:** No requiere configurar servidores SMTP, cuentas de correo ni llaves adicionales en el `.env`, lo que facilita que cualquier integrante levante el proyecto en local sin bloqueos.
- **Reutilizable y desacoplado:** Facilita centralizar la emisión de eventos en un módulo de notificaciones independiente para que cualquier otro módulo del backend pueda disparar avisos de forma sencilla.

### Decisiones de negocio

- Se manejan tres roles (`ADMIN`, `AGENTE`, `EMPLEADO`), estados y prioridades de tickets, y un `seed` idempotente que evita duplicar registros al reejecutarse.

## Flujo de trabajo con Git

### Convención para nombrar ramas

Cada nueva funcionalidad o corrección debe desarrollarse en una rama independiente. La rama `main` debe contener código estable y revisado.

| Prefijo     | Propósito                          | Ejemplo                        |
| ----------- | ---------------------------------- | ------------------------------ |
| `feature/`  | Nuevas funcionalidades             | `feature/modulo-usuarios`      |
| `fix/`      | Corrección de errores              | `fix/validacion-login`         |
| `refactor/` | Mejoras en el código               | `refactor/servicio-auth`       |
| `docs/`     | Cambios en la documentación        | `docs/actualizar-readme`       |
| `test/`     | Creación o modificación de pruebas | `test/servicio-tickets`        |
| `chore/`    | Configuración y mantenimiento      | `chore/configuracion-proyecto` |

### Convención para mensajes de confirmación (Commits)

Utilizamos la convención **Conventional Commits**, siguiendo esta estructura:

`tipo: descripción breve del cambio`

| Tipo       | Propósito                        |
| ---------- | -------------------------------- |
| `feat`     | Agregar funcionalidades          |
| `fix`      | Corregir errores                 |
| `docs`     | Modificar documentación          |
| `refactor` | Mejorar la estructura del código |
| `test`     | Agregar o modificar pruebas      |
| `chore`    | Mantenimiento y configuración    |
| `style`    | Cambios de formato y estilo      |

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
