# Guía paso a paso: Spring Boot + Angular (Alquiler de Autos)

Esta guía sigue el mismo método del "Laboratorio 13-1" del profesor:
CORS en el backend → `ng new` → `provideHttpClient()` → modelos → servicios → componentes con CRUD → mostrarlos en `app.html` → `ng serve`.

Hay dos carpetas en los zips:

| Zip | Qué es |
|---|---|
| `backend-alquiler-autos-web.zip` | Tu proyecto de Spring Tools con las APIs completas y CORS |
| `frontend-alquiler.zip` | El proyecto Angular que muestra toda la base de datos |

---

## PARTE 1: Backend (Spring Tools)

### Paso 1. Base de datos
En MySQL Workbench ejecuta `ALQUILER_AUTOS2026Script.txt` (si ya lo hiciste, no hace falta repetirlo).

### Paso 2. Copiar los archivos Java nuevos
Tu proyecto ya funciona, así que **no reemplaces tu `application.properties`** (ahí está tu contraseña de MySQL).

1. Descomprime `backend-alquiler-autos-web.zip`.
2. Copia la carpeta `alquiler-autos-web/src/main/java/com/alquiler/autos` del zip
   y pégala encima de la misma carpeta en tu proyecto:
   `C:\Users\admin\git\Alquiler-auto-api\proyecto de aplicaciones web 1\alquiler-autos-web\src\main\java\com\alquiler\autos`
   Cuando Windows pregunte, elige **Reemplazar los archivos**.
3. En Spring Tools: clic derecho al proyecto → **Refresh** (F5) → **Maven → Update Project**.

Si prefieres importar el zip completo como proyecto nuevo, abre su `application.properties`
y cambia `TU_PASSWORD_DE_MYSQL` por tu contraseña real.

### Qué cambió en el backend
| Archivo | Cambio |
|---|---|
| `config/CorsConfig.java` (nuevo) | Permite que Angular (`http://localhost:4200`) llame a `/api/**` |
| Los 4 controllers | `@CrossOrigin(origins = "http://localhost:4200")`, como en el ejemplo del profesor |
| `AutoController` / `AutoService` | Se agregó **PUT** (actualizar) y mensaje si intentas borrar un auto con alquileres |
| `AlquilerController` / `AlquilerService` | Se agregó **GET por id** y **PUT** `/api/alquileres/{id}/auto/{autoId}` |
| `RolController` / `RolService` | Mensaje claro si intentas borrar un rol que tiene usuarios |
| `UsuarioService` | Antes buscaba el rol `USER`, que **no existe** en tu BD (fallaba al crear). Ahora usa el rol que eliges en el formulario (o `CLIENTE` por defecto) y llena `fecha_registro` |
| `Usuario.java` | `fechaRegistro` ahora es `LocalDateTime` (muestra bien la hora) |

### Paso 3. Ejecutar y probar
Run As → **Spring Boot App**. Luego abre en el navegador:

| Tabla | URL de la API |
|---|---|
| roles | http://localhost:8080/api/roles |
| autos | http://localhost:8080/api/autos |
| usuario | http://localhost:8080/api/usuarios |
| alquileres | http://localhost:8080/api/alquileres |

Debes ver el JSON con los datos. (La página `http://localhost:8080/` da 404 y es **normal**: no hay nada en la raíz.)

#### Todas las APIs
| Método | URL | Hace |
|---|---|---|
| GET | `/api/autos` · `/api/autos/{id}` | Listar / buscar |
| POST | `/api/autos` | Crear |
| PUT | `/api/autos/{id}` | Actualizar |
| DELETE | `/api/autos/{id}` | Eliminar |
| GET / POST / PUT / DELETE | `/api/roles` y `/api/roles/{idRol}` | CRUD de roles |
| GET / POST / PUT / DELETE | `/api/usuarios` y `/api/usuarios/{id}` | CRUD de usuarios (el rol se envía como `"rol": {"idRol": 3}`) |
| POST | `/api/usuarios/login` | Login con `correo` y `contraseña` |
| GET | `/api/alquileres` · `/api/alquileres/{id}` · `/api/alquileres/auto/{autoId}` | Listar |
| POST | `/api/alquileres/auto/{autoId}` | Crear alquiler para un auto |
| PUT | `/api/alquileres/{id}/auto/{autoId}` | Actualizar |
| DELETE | `/api/alquileres/{id}` | Eliminar |

---

## PARTE 2: Frontend (Angular)

### Opción rápida (recomendada): usar el proyecto del zip
Necesitas Node.js instalado (versión 22 o más nueva).

```bash
npm install -g @angular/cli
```

Descomprime `frontend-alquiler.zip`, abre una terminal (CMD) **dentro** de la carpeta `frontend-alquiler` y ejecuta:

```bash
npm install
ng serve
```

Abre **http://localhost:4200**. Spring Boot tiene que estar corriendo al mismo tiempo.

### Cómo se construyó (mismo método del profesor)
Si el profesor te pide demostrar los comandos, estos son los que se usaron:

```bash
ng new frontend-alquiler        # Estilo: CSS, SSR: No
cd frontend-alquiler

ng generate interface models/rol
ng generate interface models/auto
ng generate interface models/usuario
ng generate interface models/alquiler

ng generate service services/rol.service
ng generate service services/auto.service
ng generate service services/usuario.service
ng generate service services/alquiler.service

ng generate component components/inicio
ng generate component components/autos
ng generate component components/alquileres
ng generate component components/usuarios
ng generate component components/roles
```

Después de cada comando se reemplazó el contenido del archivo por el que está en el zip.

### Estructura
```
src/
├── styles.css                  ← estilos globales (tablas, formularios, botones, colores)
└── app/
    ├── app.config.ts           ← provideHttpClient() (igual que el profesor)
    ├── app.ts / app.html / app.css   ← menú superior y secciones
    ├── models/                 ← rol.ts, auto.ts, usuario.ts, alquiler.ts
    ├── services/               ← un servicio CRUD por tabla (GET, POST, PUT, DELETE)
    └── components/
        ├── inicio/             ← tarjetas con el total de cada tabla
        ├── autos/              ← formulario + tabla de autos
        ├── alquileres/         ← formulario (combo de autos) + tabla
        ├── usuarios/           ← formulario (combo de roles) + tabla
        └── roles/              ← formulario + tabla de roles
```

### Dos diferencias con el ejemplo del profesor (y por qué)
1. **`signal` en lugar de un arreglo normal.** El ejemplo usa `productos: Producto[] = []`.
   En Angular 22 (la versión que se instala hoy con `npm install -g @angular/cli`)
   la pantalla no se actualiza sola con un arreglo normal cuando llega la respuesta de la API.
   Por eso se usa `autos = signal<Auto[]>([])` y `this.autos.set(data)`.
   En el HTML se lee con paréntesis: `autos()`.
2. **`@for` / `@if` en lugar de `*ngFor` / `*ngIf`.** Hacen lo mismo; es la sintaxis nueva
   de Angular y no necesita importar `CommonModule`.

---

## Problemas comunes
| Problema | Solución |
|---|---|
| Sale el mensaje rojo "No se pudo conectar con la API" | Spring Boot no está corriendo, o no está en el puerto 8080 |
| Error de CORS en la consola del navegador (F12) | Revisa que copiaste `config/CorsConfig.java` y que Angular corre en el puerto 4200 |
| "No se puede eliminar: el auto tiene alquileres" | Es correcto: primero borra los alquileres de ese auto |
| `ng` no se reconoce como comando | Ejecuta `npm install -g @angular/cli` y abre una terminal nueva |
| Windows no deja ejecutar `ng` en PowerShell | Usa CMD, o ejecuta `npx ng serve` |
