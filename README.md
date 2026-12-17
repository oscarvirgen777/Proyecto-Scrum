# 🚀 Help Desk API

API backend para la gestión del Help Desk, que permite la creación, seguimiento, asignación y organización de tickets con notificaciones en tiempo real.

**Índice rápido:** [Tecnologías](#-tecnologías-utilizadas) · [Requisitos](#-requisitos-previos) · [Instalación](#️-configuración-del-proyecto-primera-vez) · [Aplicación y Swagger](#-aplicación) · [Métricas](#-métricas-de-tickets-get-metricas) · [Notificaciones](#-notificaciones-y-decisiones-de-negocio) · [Flujo con Git](#-flujo-de-trabajo-con-git)

## 🧱 Tecnologías utilizadas

- **NestJS**
- **Prisma ORM**
- **PostgreSQL**
- **WebSockets (Socket.io)**
- **Swagger** (documentación interactiva en `/api` con Bearer Auth)
- **JWT / Passport** (autenticación)

## 📦 Requisitos previos

Antes de comenzar, necesitas tener instalado:

- **Node.js** y **pnpm**
- **PostgreSQL** activo y accesible
- **Git**

## ⚙️ Configuración del proyecto (primera vez)

### 1. Clonar el repositorio

Abre tu terminal (PowerShell, CMD o Git Bash) en la carpeta donde guardas tus proyectos. Git creará automáticamente la carpeta `Proyecto-Scrum`:

```bash
git clone [https://github.com/oscarvirgen77/Proyecto-Scrum.git](https://github.com/oscarvirgen77/Proyecto-Scrum.git)
```

### 2. Entrar a la carpeta del proyecto

Muévete dentro de la carpeta que se acaba de crear para ejecutar los siguientes comandos ahí:

```bash
cd Proyecto-Scrum
```

### 3. Instalar dependencias

Descarga todos los paquetes que necesita NestJS y Prisma:

```bash
pnpm install
```

### 4. Configurar variables de entorno

Crea un archivo llamado `.env` en la raíz del proyecto tomando como base `.env.example` y completa tus datos locales:

| Variable       | Requerida  | Descripción                               | Ejemplo                                                                |
| -------------- | ---------- | ----------------------------------------- | ---------------------------------------------------------------------- |
| `DATABASE_URL` | Sí         | Cadena de conexión a PostgreSQL           | `postgresql://usuario:password@localhost:5432/nombre_bd?schema=public` |
| `PORT`         | (Opcional) | Puerto donde escuchará la API (`main.ts`) | `3000`                                                                 |
| `JWT_SECRET`   | (Opcional) | Clave para firmar JWT (`AuthModule`)      | `clave_secreta_super_segura`                                           |

### 5. Generar el cliente de Prisma

Prepara Prisma para conectarse con tu base de datos usando el esquema del proyecto:

```bash
pnpm run prisma:generate
```

### 6. Poblar datos de prueba (seed)

Carga los usuarios, tickets `[DEMO]` y comentarios iniciales sin duplicar registros si lo corres más de una vez:

```bash
pnpm run db:seed
```

#### 👥 Usuarios de prueba (`seed` — solo entorno local/demo)

_(Reemplaza estos valores con las credenciales exactas definidas en `prisma/seed.ts`)_

| Rol        | Correo              | Contraseña |
| ---------- | ------------------- | ---------- |
| `ADMIN`    | `admin@demo.com`    | `********` |
| `AGENTE`   | `agente@demo.com`   | `********` |
| `EMPLEADO` | `empleado@demo.com` | `********` |

### 7. Ejecutar la aplicación

Levanta el servidor en modo desarrollo:

```bash
pnpm run start:dev
```

---

## 🌐 Aplicación

- **API:** `http://localhost:3000`
- **Documentación Swagger:** `http://localhost:3000/api`
- **WebSockets (Socket.io):** conectado al mismo servidor (`http://localhost:3000`)

## 📊 Métricas de Tickets (`GET /metricas`)

Devuelve el total de tickets agrupados por categoría (respetando su `orden`) y por estado, las categorías o estados sin tickets registrados se incluyen con valor `0`.

- **Acceso:** `Authorization: Bearer <token>` — **Roles:** `ADMIN`, `AGENTE` (`EMPLEADO` → `403`).

```json
{
  "porCategoria": [
    { "categoria_id": 1, "nombre": "Soporte Técnico", "orden": 1, "total": 12 }
  ],
  "porEstado": [
    { "estado": "ABIERTO", "total": 5 },
    { "estado": "EN_PROCESO", "total": 4 },
    { "estado": "RESUELTO", "total": 3 },
    { "estado": "CERRADO", "total": 0 }
  ]
}
```

## ⚠️ Mejores prácticas

- No subas tu archivo `.env` al repositorio; utiliza `.env.example` como plantilla.
- Mantén siempre el proyecto actualizado con `git pull`.
- El script de `seed` es idempotente: puedes ejecutar `pnpm run db:seed` varias veces sin duplicar registros.
- Realiza commits claros y descriptivos siguiendo **Conventional Commits**.

## 🔔 Notificaciones y decisiones de negocio

### Elección del sistema de notificaciones: WebSockets (Socket.io) vs. Correo electrónico (Nodemailer)

Para el módulo de notificaciones se eligió **WebSockets con Socket.io** (`@nestjs/platform-socket.io` y `socket.io`) en lugar de correo electrónico con Nodemailer por las siguientes razones:

- **Tiempo real:** Permite avisar al instante a los usuarios cuando ocurre un evento (como un cambio de estado o un nuevo comentario en un ticket) sin que tengan que recargar la página ni revisar su bandeja de correo.
- **Sin dependencias ni credenciales externas:** No requiere configurar servidores SMTP, cuentas de correo ni llaves adicionales en el `.env`, lo que facilita que cualquier integrante levante el proyecto en local sin bloqueos.
- **Reutilizable y desacoplado:** Facilita centralizar la emisión de eventos en un módulo de notificaciones independiente para que cualquier otro módulo del backend pueda disparar avisos de forma sencilla.

### Decisiones de negocio

- Se manejan tres roles (`ADMIN`, `AGENTE`, `EMPLEADO`), estados y prioridades de tickets, y un `seed` idempotente que evita duplicar registros al reejecutarse.
- **Eventos en tiempo real:** _(indica aquí los nombres exactos de los eventos emitidos en tu Gateway de Socket.io, por ejemplo `ticket:statusChanged` o `comment:created`)_.

---

## 🌱 Flujo de trabajo con Git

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

### 📌 Convención para mensajes de confirmación (Commits)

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

### 🔄 Flujo de trabajo con Pull Requests

1. Crear una rama nueva a partir de `main`.
2. Desarrollar la funcionalidad asignada.
3. Probar los cambios realizados.
4. Registrar los cambios mediante commits siguiendo la convención establecida.
5. Subir la rama al repositorio remoto.
6. Crear un Pull Request dirigido a `main`.
7. Revisar los cambios y fusionar el Pull Request cuando sea aprobado.

Todos los integrantes deben trabajar en sus propias ramas y evitar realizar cambios directamente en `main`.
