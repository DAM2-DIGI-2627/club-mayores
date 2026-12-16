# Modelo de Datos · Club Mayores (Hito 1)

- **Estado:** borrador operativo para implementación en SQLite (`server/`)
- **Autor:** @abel-garnun
- **Fecha:** 2026-12-16
- **Relacionado con:** Decisión `0002-datos.md`, `alta-por-enlace.md` y `datos-personales.md`

---

## 1. Principios de diseño aplicados

1. **Minimización de datos personales (`datos-personales.md`):** De las personas socias se guarda únicamente lo imprescindible para identificarlas en la asociación y enviarles avisos, sin datos sensibles ni contraseñas.
2. **Seguridad en las invitaciones (`alta-por-enlace.md`):** Nunca se guarda el token original en claro en la base de datos, sino su **hash criptográfico** (SHA-256), junto con su fecha de caducidad (48 horas) y una marca de uso único.
3. **Aislamiento por asociación:** Toda consulta se filtra siempre por `asociacion_id`, garantizando que una persona socia solo vea los datos de su propia asociación.

---

## 2. Diagrama de relaciones

- Una **Asociación** (`1`) tiene muchos **Socios** (`N`), emite muchas **Invitaciones** (`N`) y organiza muchas **Actividades** (`N`).
- Una **Invitación** (`1`) pertenece a una **Asociación** (`1`) y, al consumirse, da lugar al alta de un **Socio** (`0..1`).
- Una **Actividad** (`1`) recibe muchas **Respuestas** (`N`) de distintos **Socios** (`N`).

---

## 3. Entidades y campos

### 3.1. `asociacion`
| Campo | Tipo (SQLite) | Restricciones | Descripción |
|---|---|---|---|
| `id` | `INTEGER` | `PRIMARY KEY AUTOINCREMENT` | Identificador único de la asociación. |
| `nombre` | `TEXT` | `NOT NULL` | Nombre del club (ej. *Club de Mayores del Barrio*). |
| `localidad` | `TEXT` | `NULL` | Municipio o barrio de la sede. |
| `creada_en` | `TEXT` | `NOT NULL DEFAULT CURRENT_TIMESTAMP` | Fecha ISO-8601 de creación. |

### 3.2. `socio`
| Campo | Tipo (SQLite) | Restricciones | Descripción |
|---|---|---|---|
| `id` | `INTEGER` | `PRIMARY KEY AUTOINCREMENT` | Identificador único de la persona socia. |
| `asociacion_id` | `INTEGER` | `NOT NULL, FOREIGN KEY -> asociacion(id)` | Asociación a la que pertenece. |
| `nombre` | `TEXT` | `NOT NULL` | Nombre o alias de identificación (ej. *Socia 78 años*). |
| `telefono` | `TEXT` | `NULL` | Teléfono de contacto opcional. |
| `rol` | `TEXT` | `NOT NULL DEFAULT 'socio'` | Rol en el club (`'junta'` o `'socio'`). |
| `estado_cuota` | `TEXT` | `NOT NULL DEFAULT 'pendiente'` | Estado de cuota (`'al_corriente'` o `'pendiente'`). |
| `activo` | `INTEGER` | `NOT NULL DEFAULT 1` | Alta activa (`1`) o baja (`0`). |
| `alta_en` | `TEXT` | `NOT NULL DEFAULT CURRENT_TIMESTAMP` | Fecha ISO-8601 de alta. |

### 3.3. `invitacion`
| Campo | Tipo (SQLite) | Restricciones | Descripción |
|---|---|---|---|
| `id` | `INTEGER` | `PRIMARY KEY AUTOINCREMENT` | Identificador único de la invitación. |
| `asociacion_id` | `INTEGER` | `NOT NULL, FOREIGN KEY -> asociacion(id)` | Asociación asociada al enlace. |
| `token_hash` | `TEXT` | `NOT NULL UNIQUE` | Hash SHA-256 del token (`?inv=...`). Nunca en claro. |
| `creada_en` | `TEXT` | `NOT NULL DEFAULT CURRENT_TIMESTAMP` | Fecha ISO-8601 de generación. |
| `caduca_en` | `TEXT` | `NOT NULL` | Fecha ISO-8601 límite de validez (+48 h). |
| `usada` | `INTEGER` | `NOT NULL DEFAULT 0` | `0` = pendiente, `1` = consumida al confirmar el alta. |
| `usada_en` | `TEXT` | `NULL` | Fecha ISO-8601 en la que se confirmó el alta. |
| `revocada` | `INTEGER` | `NOT NULL DEFAULT 0` | `1` si la junta anula el enlace manualmente. |
| `socio_id` | `INTEGER` | `NULL, FOREIGN KEY -> socio(id)` | Socio dado de alta tras usar esta invitación. |

### 3.4. `actividad`
| Campo | Tipo (SQLite) | Restricciones | Descripción |
|---|---|---|---|
| `id` | `INTEGER` | `PRIMARY KEY AUTOINCREMENT` | Identificador único de la actividad. |
| `asociacion_id` | `INTEGER` | `NOT NULL, FOREIGN KEY -> asociacion(id)` | Asociación organizadora. |
| `titulo` | `TEXT` | `NOT NULL` | Nombre de la actividad (ej. *Comida de hermandad*). |
| `descripcion` | `TEXT` | `NULL` | Detalles prácticos (lugar, hora o notas). |
| `fecha_evento` | `TEXT` | `NOT NULL` | Fecha y hora ISO-8601 del evento. |
| `plazas_max` | `INTEGER` | `NULL` | Límite de plazas (`NULL` si es sin límite). |
| `creada_en` | `TEXT` | `NOT NULL DEFAULT CURRENT_TIMESTAMP` | Fecha ISO-8601 de publicación. |

### 3.5. `respuesta`
| Campo | Tipo (SQLite) | Restricciones | Descripción |
|---|---|---|---|
| `id` | `INTEGER` | `PRIMARY KEY AUTOINCREMENT` | Identificador único de la respuesta. |
| `actividad_id` | `INTEGER` | `NOT NULL, FOREIGN KEY -> actividad(id)` | Actividad a la que responde. |
| `socio_id` | `INTEGER` | `NOT NULL, FOREIGN KEY -> socio(id)` | Persona socia que responde. |
| `estado` | `TEXT` | `NOT NULL DEFAULT 'apuntado'` | `'apuntado'`, `'no_asiste'` o `'lista_espera'`. |
| `respondido_en` | `TEXT` | `NOT NULL DEFAULT CURRENT_TIMESTAMP` | Fecha ISO-8601 de inscripción. |

---

## 4. Esquema SQL de referencia para SQLite (`server/`)

```sql
PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS asociacion (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nombre TEXT NOT NULL,
    localidad TEXT,
    creada_en TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS socio (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    asociacion_id INTEGER NOT NULL,
    nombre TEXT NOT NULL,
    telefono TEXT,
    rol TEXT NOT NULL DEFAULT 'socio' CHECK (rol IN ('junta', 'socio')),
    estado_cuota TEXT NOT NULL DEFAULT 'pendiente' CHECK (estado_cuota IN ('al_corriente', 'pendiente')),
    activo INTEGER NOT NULL DEFAULT 1 CHECK (activo IN (0, 1)),
    alta_en TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (asociacion_id) REFERENCES asociacion(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS invitacion (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    asociacion_id INTEGER NOT NULL,
    token_hash TEXT NOT NULL UNIQUE,
    creada_en TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    caduca_en TEXT NOT NULL,
    usada INTEGER NOT NULL DEFAULT 0 CHECK (usada IN (0, 1)),
    usada_en TEXT,
    revocada INTEGER NOT NULL DEFAULT 0 CHECK (revocada IN (0, 1)),
    socio_id INTEGER,
    FOREIGN KEY (asociacion_id) REFERENCES asociacion(id) ON DELETE CASCADE,
    FOREIGN KEY (socio_id) REFERENCES socio(id) ON DELETE SET NULL
);

CREATE TABLE IF NOT EXISTS actividad (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    asociacion_id INTEGER NOT NULL,
    titulo TEXT NOT NULL,
    descripcion TEXT,
    fecha_evento TEXT NOT NULL,
    plazas_max INTEGER,
    creada_en TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (asociacion_id) REFERENCES asociacion(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS respuesta (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    actividad_id INTEGER NOT NULL,
    socio_id INTEGER NOT NULL,
    estado TEXT NOT NULL DEFAULT 'apuntado' CHECK (estado IN ('apuntado', 'no_asiste', 'lista_espera')),
    respondido_en TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    UNIQUE (actividad_id, socio_id),
    FOREIGN KEY (actividad_id) REFERENCES actividad(id) ON DELETE CASCADE,
    FOREIGN KEY (socio_id) REFERENCES socio(id) ON DELETE CASCADE
);
```

---

## 5. Fuentes y referencias

1. **Documentación oficial de SQLite — Claves foráneas (`FOREIGN KEY`) e integridad referencial:** [https://www.sqlite.org/foreignkeys.html](https://www.sqlite.org/foreignkeys.html)
2. **Documentación oficial de SQLite — Tipos de datos y restricciones `CHECK` / `UNIQUE`:** [https://www.sqlite.org/datatype3.html](https://www.sqlite.org/datatype3.html)
3. **OWASP — Cheat Sheet de almacenamiento seguro de tokens mediante hash criptográfico:** [https://cheatsheetseries.owasp.org/cheatsheets/Forgot_Password_Cheat_Sheet.html](https://cheatsheetseries.owasp.org/cheatsheets/Forgot_Password_Cheat_Sheet.html)

## Uso de inteligencia artificial

Se ha utilizado inteligencia artificial (Gemini y Copilot) como apoyo para estructurar las entidades y relaciones de la base de datos, redactar las restricciones SQL compatibles con SQLite y verificar el cumplimiento de las normas de privacidad de `AGENTS.md`. Todo el modelo de datos ha sido revisado y comprendido por el autor (`@abel-garnun`).
