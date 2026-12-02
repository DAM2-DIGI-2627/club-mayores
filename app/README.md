# App de Club Mayores (esqueleto PWA)

Web instalable (PWA) hecha con HTML, CSS y JavaScript sueltos, sin frameworks ni
compilación. Se publica tal cual en
<https://dam2-digi-2627.github.io/club-mayores/app/>.

El botón «Me apunto» todavía no guarda nada: de momento solo muestra un mensaje.

## Qué es cada fichero

| Fichero | Para qué sirve |
|---|---|
| `index.html` | Pantalla de bienvenida: título, frase y botón «Me apunto». Enlaza el CSS, el JS, el manifest y los iconos. |
| `style.css` | Estilos para socios de 70-80 años: letra de 22 px, contraste de 7:1 o más, botones de 56 px o más y foco visible. |
| `app.js` | Al pulsar «Me apunto» escribe un mensaje en la página (zona `aria-live`) y registra el service worker. |
| `manifest.webmanifest` | Datos para instalar la web en el móvil: nombre, colores, iconos y modo `standalone`. Rutas relativas. |
| `sw.js` | Service worker: guarda los ficheros en una caché con versión y los sirve desde ahí para que abra sin conexión. |
| `icons/icon-192.png`, `icons/icon-512.png` | Iconos del manifest (Android y escritorio). |
| `icons/apple-touch-icon.png` | Icono de 180 px para iPhone, que no usa el manifest para el icono. |

## Cómo probarlo

Desde la **raíz del repositorio**:

```bash
python3 -m http.server 8000
```

y abre `http://localhost:8000/app/`. En un Codespace, abre el puerto 8000 desde
la pestaña «Puertos» y añade `/app/` al final de la URL: la raíz del servidor
muestra el listado del repo, no la web. Para instalarla en el móvil hace falta
HTTPS (la URL del Codespace con el puerto público o GitHub Pages).

El modo sin conexión solo funciona después de abrir la web una vez con conexión:
hasta entonces la caché está vacía.

## Al cambiar un fichero

Sube la versión de `CACHE` en `sw.js` (`club-mayores-v1` → `club-mayores-v2`).
Si no, los móviles que ya la tienen instalada seguirán viendo la versión antigua.
