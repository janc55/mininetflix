# Mini-Netflix Backend

Este proyecto es una API RESTful para una plataforma de streaming, desarrollada con **NestJS**, **PostgreSQL**, **TypeORM** y **JWT**.

## 🚀 Requisitos Técnicos

- Node.js (v18+)
- PostgreSQL
- Docker (opcional, para base de datos local)

## 🛠️ Instalación y Configuración

1. **Clonar el repositorio**:
   ```bash
   git clone <URL_REPOSITORIO>
   cd mini-netflix
   ```

2. **Instalar dependencias**:
   ```bash
   npm install
   ```

3. **Configurar Entorno**:
   Copia el archivo `.env.example` a `.env` y ajusta las variables si es necesario:
   ```bash
   cp .env.example .env
   ```

4. **Levantar Base de Datos (Docker)**:
   Si tienes Docker instalado, puedes usar el siguiente comando para levantar PostgreSQL rápidamente:
   ```bash
   docker-compose up -d
   ```

## ▶️ Ejecución

- **Desarrollo**:
  ```bash
  npm run start:dev
  ```
- **Producción**:
  ```bash
  npm run build
  npm run start:prod
  ```

## 🧪 Endpoints y Pruebas

La API corre por defecto en `http://localhost:3000`.

### Autenticación
- **POST /auth/login**
  - Body: `{ "username": "admin", "password": "admin" }`
  - Response: `{ "access_token": "..." }`

### Series
- **GET /series** (Público) - Lista todas las series con sus episodios.
- **GET /series/:id** (Público) - Detalle de una serie.
- **POST /series** (Privado/JWT) - Crear serie.
- **PATCH /series/:id** (Privado/JWT) - Actualizar serie.
- **DELETE /series/:id** (Privado/JWT) - Eliminar serie.

### Episodios
- **GET /episodios** (Público)
- **POST /episodios** (Privado/JWT) - Requiere `serieId` válido.
- **PATCH /episodios/:id** (Privado/JWT)
- **DELETE /episodios/:id** (Privado/JWT)

**Nota**: Para las rutas privadas, incluir el header: `Authorization: Bearer <TOKEN>`

## ☁️ Despliegue en Render

1. Crear un servicio **Web Service** en Render.
2. Conectar el repositorio de GitHub.
3. Configurar:
   - **Build Command**: `npm install && npm run build`
   - **Start Command**: `npm run start:prod`
4. Agregar variables de entorno en Render (`DB_HOST`, `DB_PASSWORD`, `JWT_SECRET`, etc.).

---
Desarrollado como parte del examen final del curso NestJS.
