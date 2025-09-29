# APIs REST CRUD

[![Node.js](https://img.shields.io/badge/Node.js-v18%2B-brightgreen)](https://nodejs.org)
[![NestJS](https://img.shields.io/badge/NestJS-v11-blue)](https://nestjs.com)
[![Prisma](https://img.shields.io/badge/Prisma-v6.16.2-orange)](https://prisma.io)
[![SQLite](https://img.shields.io/badge/SQLite-lightblue)](https://sqlite.org)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![pnpm](https://img.shields.io/badge/pnpm-%3E%3D8-purple)](https://pnpm.io)

## Tabla de Contenidos

- [Resumen](#resumen)
- [Características](#características)
- [Pila Tecnológica](#pila-tecnológica)
- [Requisitos](#requisitos)
- [Instalación](#instalación)
- [Configuración](#configuración)
- [Uso](#uso)
- [Estructura del Proyecto](#estructura-del-proyecto)
- [Documentación de la API](#documentación-de-la-api)
- [Pruebas](#pruebas)
- [Despliegue](#despliegue)
- [Mejoras Potenciales](#mejoras-potenciales)
- [Contribuyendo](#contribuyendo)
- [Licencia](#licencia)

## Resumen

Este proyecto es un backend de gestión de tareas con NestJS y Prisma. Asegúrate de que siga exactamente esta estructura y estilo para consistencia en todos los proyectos:

La arquitectura sigue el patrón MVC modular de NestJS, enfatizando la escalabilidad mediante módulos independientes que facilitan la adición de nuevas funcionalidades como autenticación o más entidades.

El enfoque está en la creación de endpoints limpios y tipados con TypeScript, asegurando robustez y mantenibilidad para aplicaciones escalables.

## Características

- Operaciones CRUD completas para entidades de tareas (crear, leer, actualizar, eliminar).
- Integración nativa con Prisma para consultas seguras y tipadas a la base de datos.
- Estructura modular de NestJS para fácil extensión (ej. agregar módulos de usuarios o autenticación).
- Soporte para validación de datos en endpoints.
- Configuración para desarrollo con hot-reload y compilación incremental.

## Pila Tecnológica

| Categoría       | Tecnología/Dependecia  | Versión/Descripción            |
| --------------- | ---------------------- | ------------------------------ |
| Runtime         | Node.js                | v18+                           |
| Framework       | NestJS                 | ^11.0.1                        |
| ORM             | Prisma                 | ^6.16.2                        |
| Base de Datos   | SQLite                 | Embebida                       |
| Paquete Manager | pnpm                   | Recomendado                    |
| Lenguaje        | TypeScript             | ^5.7.3                         |
| Otras           | Reflect Metadata, RxJS | Para decoradores y observables |

_Nota: Dependencias no usadas como Supertest o Jest pueden removerse si no se implementan pruebas._

## Requisitos

- Node.js versión 18 o superior.
- pnpm (recomendado) o npm/yarn para gestión de paquetes.
- Editor de código con soporte para TypeScript (ej. VS Code).

## Instalación

1. Clona el repositorio o navega al directorio del proyecto:

   ```
   git clone <URL_DEL_REPOSITORIO>
   cd apis-rest-crud
   ```

2. Instala las dependencias:

   ```
   pnpm install
   # O con npm: npm install
   ```

3. Configura la base de datos (ver sección Configuración).

4. Genera el cliente de Prisma:

   ```
   npx prisma generate
   ```

5. Aplica cambios a la base de datos:
   ```
   npx prisma db push
   ```

## Configuración

Crea un archivo `.env` en la raíz del proyecto con la siguiente estructura:

```
DATABASE_URL="file:./dev.db"
```

- `DATABASE_URL`: URL de conexión a SQLite (archivo local para desarrollo).

Para ejecutar en desarrollo:

```
pnpm run start:dev
```

Para producción:

```
pnpm run build
pnpm run start:prod
```

## Uso

### Módulo de Tareas

El proyecto incluye un módulo para gestión de tareas con los siguientes endpoints. Base URL: `http://localhost:3000/tasks`.

| Método | Endpoint   | Descripción               | Parámetros/Body               | Autenticación |
| ------ | ---------- | ------------------------- | ----------------------------- | ------------- |
| GET    | /tasks     | Obtiene todas las tareas. | Ninguno                       | No            |
| POST   | /tasks     | Crea una nueva tarea.     | Body: `{ "title": "string" }` | No            |
| GET    | /tasks/:id | Obtiene una tarea por ID. | Path: `id` (number)           | No            |
| DELETE | /tasks/:id | Elimina una tarea por ID. | Path: `id` (number)           | No            |

_Nota: El endpoint de actualización (PUT/PATCH /tasks/:id) está disponible en el service pero no expuesto en el controller. Agrega el decorador correspondiente para habilitarlo._

Ejemplo de uso con curl:

```
# Crear tarea
curl -X POST http://localhost:3000/tasks -H "Content-Type: application/json" -d '{"title": "Mi tarea"}'

# Listar tareas
curl http://localhost:3000/tasks
```

## Estructura del Proyecto

```
apis-rest-crud/
├── src/
│   ├── main.ts                 # Punto de entrada de la app
│   ├── app.module.ts           # Módulo raíz
│   ├── task/                   # Módulo de tareas (modularidad NestJS)
│   │   ├── task.controller.ts
│   │   ├── task.service.ts
│   │   └── task.module.ts
│   └── prisma/                 # Servicio de conexión a DB
│       └── prisma.service.ts
├── prisma/
│   └── schema.prisma           # Modelo de datos (Task: id Int @id @default(autoincrement()), title String, completed Boolean @default(false), createdAt DateTime @default(now()), updatedAt DateTime @updatedAt)
├── package.json
├── tsconfig.json
├── .env                        # Variables de entorno
└── README.md
```

Esta estructura resalta la modularidad: cada feature (como 'task') tiene su propio módulo, facilitando la escalabilidad.

## Documentación de la API

Para documentación interactiva, integra Swagger con `@nestjs/swagger`. Instala:

```
pnpm add @nestjs/swagger swagger-ui-express
```

En `main.ts`, agrega:

```typescript
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';

const config = new DocumentBuilder()
  .setTitle('APIs REST CRUD')
  .setDescription('API para gestión de tareas')
  .setVersion('1.0')
  .build();
const document = SwaggerModule.createDocument(app, config);
SwaggerModule.setup('api', app, document);
```

Accede en `http://localhost:3000/api`. Detalles de endpoints se generan automáticamente con decoradores como `@ApiOperation`.

## Pruebas

El proyecto usa Jest para pruebas unitarias e integrales (configurado en package.json). Para agregar pruebas:

1. Instala dependencias si no están:

   ```
   pnpm add -D @nestjs/testing supertest
   ```

2. Crea archivos `.spec.ts` en cada módulo, ej. `task.controller.spec.ts`:

   ```typescript
   import { Test, TestingModule } from '@nestjs/testing';
   import { TaskController } from './task.controller';
   import { TaskService } from './task.service';

   describe('TaskController', () => {
     let controller: TaskController;

     beforeEach(async () => {
       const module: TestingModule = await Test.createTestingModule({
         controllers: [TaskController],
         providers: [TaskService],
       }).compile();

       controller = module.get<TaskController>(TaskController);
     });

     it('should be defined', () => {
       expect(controller).toBeDefined();
     });
   });
   ```

Ejecuta pruebas:

```
pnpm run test
pnpm run test:cov  # Cobertura
```

## Despliegue

### Local/Producción

- Compila: `pnpm run build`
- Ejecuta con PM2 para procesos persistentes:
  ```
  pnpm add -g pm2
  pm2 start dist/main.js --name "apis-rest-crud"
  ```

### Contenedores

Usa Docker para empaquetar:
Crea `Dockerfile`:

```
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN pnpm install
COPY . .
RUN pnpm run build
CMD ["pnpm", "run", "start:prod"]
```

Construye y ejecuta:

```
docker build -t apis-rest-crud .
docker run -p 3000:3000 apis-rest-crud
```

### Plataformas

- Vercel/Netlify: Para serverless (adapta con NestJS CLI).
- Heroku/AWS: Sube vía Git y configura DATABASE_URL.

## Mejoras Potenciales

- **Seguridad**: Agrega autenticación JWT con `@nestjs/jwt` y guards para endpoints protegidos.
- **Escalabilidad**: Implementa paginación en consultas Prisma y caching con Redis.
- **Consistencia**: Agrega validación con class-validator y DTOs para todos los endpoints.
- **Logging/Monitoring**: Integra Winston para logs y Prometheus para métricas.
- **Tests E2E**: Expande con Supertest para simular requests HTTP.
- **Migraciones**: Usa `prisma migrate` para entornos con DB relacional.

## Contribuyendo

1. Fork el repositorio.
2. Crea una branch: `git checkout -b feature/nueva-funcionalidad`.
3. Commit cambios: `git commit -m "Agrega nueva funcionalidad"`.
4. Push a la branch: `git push origin feature/nueva-funcionalidad`.
5. Abre un Pull Request explicando cambios.

Estándares de código: Usa ESLint y Prettier (ejecuta `pnpm run lint`). Mantén commits atómicos y describe el "porqué" en mensajes.

## Licencia

Este proyecto está bajo la [Licencia MIT](LICENSE). Ver [LICENSE](LICENSE) para detalles.

_Última Actualización: Sun Sep 28 2025_

Para reportar issues o feedback, visita [https://github.com/sst/opencode/issues](https://github.com/sst/opencode/issues).
