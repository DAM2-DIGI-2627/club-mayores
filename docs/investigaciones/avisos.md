# Avisos: ¿cómo llega una notificación al móvil desde una web?

- **Autor:** @DavidSierra-HER
- **Fecha:** 9 de diciembre de 2026
- **Parte de #6** (issue abierta por @IvanArnPla)

## Pregunta

¿Cómo llega una notificación a un Android y a un iPhone desde una web? ¿Qué
tiene que hacer el usuario? ¿Qué hacemos con quien no la instale?

Parto de lo que escribió Iván en la issue: en los dos móviles se usa Web Push
con un service worker; en iPhone, además, hay que añadir la web a la pantalla
de inicio.

## a) Qué tecnología hay detrás

- **Service worker:** un script de la web que el navegador ejecuta aparte de
  la página. Web Push usa juntos el service worker, la Push API y la
  Notifications API [1].
- **Push API:** la web se suscribe con `pushManager.subscribe()` y obtiene una
  dirección (*endpoint*) que se envía a nuestro servidor [2].
- **Servicio de push del navegador:** recibe el mensaje de nuestro servidor y
  lo entrega al móvil. En iPhone es el mismo servicio de Apple que usan las
  apps nativas (APNs) [1].
- **Notifications API:** muestra el aviso en pantalla [1].

**Qué hace la persona:**

- **Android:** entra en la web, pulsa «Activar avisos» y luego «Permitir».
  Que funcione sin añadir la web a la pantalla de inicio: **no comprobado**.
- **iPhone (iOS 16.4 o superior):** abre la web en Safari, pulsa Compartir y
  «Añadir a pantalla de inicio», abre la web desde el icono, pulsa «Activar
  avisos» y luego «Permitir» [1]. La web necesita un manifiesto con `display`
  en `standalone`; el nuestro ya lo tiene [1].

**Casos reales** (las cifras las publican las propias empresas en web.dev, la
web de Google para desarrolladores):

- **eXtra Electronics** (tienda en línea): antes avisaba sobre todo por
  correo; ahora las notificaciones web son su canal que mejor funciona para que
  los clientes vuelvan, por delante del correo [4].
- **Carnival Cruise Line** (cruceros): usa los avisos web para recordar a sus
  clientes que terminen de pagar su reserva. Un 24 % acepta recibirlos: un
  32 % en el móvil y un 16 % en el ordenador [5].

## b) Alternativas

| | 1. Web Push con claves propias | 2. Firebase Cloud Messaging (FCM) | 3. Enlace por WhatsApp (propuesta nuestra) |
|---|---|---|---|
| Cómo | Nuestro servidor envía a cada navegador | Firebase envía por nosotros | El admin pega el enlace en el grupo |
| Ventajas | Estándar, un solo código, sin cuenta de Apple [1] | Firebase gestiona los envíos | Llega a todos, sin servidor |
| Inconvenientes | Hay que montar el servidor | Dependemos de Google | Manual; vuelve el ruido del grupo |
| Coste | **No comprobado** | FCM gratis en todos los planes [3] | Gratis; tiempo del admin |

## c) Qué hace falta en el servidor

- **Quién envía:** nuestro servidor, no la web. La app está en GitHub Pages,
  que solo sirve ficheros, así que hará falta un servidor aparte o Firebase
  (propuesta nuestra). Si se usa Cloud Functions de Firebase, solo está en el
  plan Blaze, de pago por uso [3].
- **Claves VAPID:** la clave pública se pasa al suscribirse, en
  `applicationServerKey`. Cada mensaje lleva un token firmado con la clave
  privada, y así el servicio de push sabe que viene de nuestro servidor [2].
- **Dónde se guardan:** la clave privada nunca va al repositorio. Va en una
  variable de entorno o en un fichero `.env`, que el `.gitignore` ya excluye
  (propuesta nuestra, según las normas del proyecto).

**Qué le falta a `app/sw.js`** (hoy solo tiene `install`, `activate` y
`fetch`):

1. **Evento `push`:** leer el mensaje y mostrar el aviso. Chrome y Edge
   rechazan la suscripción si no se pide con `userVisibleOnly: true`, es decir,
   con la promesa de mostrar siempre un aviso [2]. Que Safari anule la
   suscripción si no se muestra: **no comprobado**.
2. **Evento `notificationclick`:** al tocar el aviso, abrir la web en la
   actividad (propuesta nuestra).
3. **Subir la versión de `CACHE`** (`club-mayores-v1` → `v2`), como pide
   `app/README.md`. Si no, los móviles seguirán con el `sw.js` antiguo.

## d) Quién no la instala o no da permiso

**Propuesta nuestra.** El permiso debe pedirse al pulsar un botón, no al
abrir la página [1]. Si alguien lo deniega, volver a pedirlo desde la web no
es posible: **no comprobado**.

Plan para el Hito 2:

1. Tras el primer «Me apunto», preguntar: «¿Quiere que le avisemos de la
   próxima excursión?», con un botón grande.
2. En iPhone, si la web no está en la pantalla de inicio, mostrar los pasos
   con dibujos.
3. El admin ve qué socios no tienen avisos y les manda el enlace por WhatsApp.
4. La web funciona igual sin avisos: se ve el tablón y se responde.
5. Prueba: primero un Android; después el iPhone de una socia de 78 años,
   siguiendo solo la pantalla de ayuda.

## Fuentes

1. WebKit, «Web Push for Web Apps on iOS and iPadOS»:
   https://webkit.org/blog/13878/web-push-for-web-apps-on-ios-and-ipados/
2. MDN, «PushManager: subscribe() method»:
   https://developer.mozilla.org/en-US/docs/Web/API/PushManager/subscribe
3. Firebase, «Firebase pricing plans»:
   https://firebase.google.com/docs/projects/billing/firebase-pricing-plans
4. web.dev, caso eXtra Electronics:
   https://web.dev/case-studies/extra
5. web.dev, caso Carnival Cruise Line:
   https://web.dev/case-studies/carnival

## Uso de IA

Se ha usado IA (Claude) para buscar fuentes y para estructurar y redactar el
borrador.
