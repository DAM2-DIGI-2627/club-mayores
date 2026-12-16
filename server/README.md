# Servidor de Club Mayores

Servidor Node con Express. Enseña la carpeta `app/` (la PWA) en `/app/` y guarda en
SQLite, en un fichero. De momento no tiene nada más: es la base.

## Cómo se arranca

En un Codespace nuevo no hay que instalar nada: al crearse ya se ejecuta `npm install`.

```bash
cd server
npm start
```

Usa el **puerto 3000** (otro puerto: `PORT=3100 npm start`). Abre `/app/`, o la raíz
`/`, que redirige a `/app/`. Comprobación rápida: `/api/salud` responde
`{"ok":true,"arranques":N}`; ese N sale de la base SQLite.

## Cómo se pone en público (para probar desde el móvil)

El Codespace da HTTPS solo. Por defecto el puerto es privado y pide iniciar sesión en GitHub.
Para abrirlo desde el móvil: pestaña **Puertos** → clic derecho en el 3000 →
**Visibilidad del puerto** → **Público**. La dirección acaba en `-3000.app.github.dev`;
añade `/app/` al final. Cuando termines, vuelve a ponerlo en **Privado**.

## Ficheros

| Fichero | Para qué sirve |
|---|---|
| `server.js` | Arranca Express, sirve `app/` en `/app/` y atiende `/api/salud`. |
| `db.js` | Abre SQLite (`datos/club.db`) y crea la tabla `arranques`. |
| `datos/club.db` | La base de datos. Se crea sola al arrancar y está en `.gitignore`. Borrarla = empezar de cero. |
