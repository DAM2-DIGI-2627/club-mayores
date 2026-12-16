# 0002 · Almacenamiento de datos y alojamiento del servidor

- **Estado:** propuesta
- **Autor/a:** @abel-garnun
- **Fecha:** 2026-12-16
- **Issue:** #N

## Problema

Debemos decidir dónde se guardan los datos de asociaciones, socios, invitaciones, actividades y respuestas, y dónde se ejecuta el servidor que atiende las altas y los avisos de la PWA de Club Mayores. Necesitamos una solución sin coste ni configuración compleja durante el desarrollo y las demostraciones en el aula, pero que sea viable, segura y legal cuando una asociación real la utilice en producción.

## Requisitos que debe cumplir

- **Sin instalar nada en el aula:** El entorno de desarrollo debe funcionar directamente al abrir el Codespace sin requerir cuentas nuevas ni instalaciones locales.
- **Unirse con un enlace y sin contraseñas:** El servidor debe validar tokens de invitación de un solo uso y caducidad limitada (48 h) sin exigir contraseñas a las personas socias.
- **Soporte para PWA y avisos:** El servidor debe ofrecer HTTPS para que el *Service Worker* y las notificaciones funcionen correctamente en móviles.
- **Bajo coste y mantenimiento mínimo:** Coste 0 € durante el desarrollo y demostraciones, y una tarifa asumible y sin mantenimiento de hardware para la asociación en producción.
- **Datos protegidos (RGPD / LOPDGDD):** Minimización de datos personales, almacenamiento seguro (hash del token en lugar del token en claro) y alojamiento dentro de la Unión Europea en producción para evitar transferencias internacionales innecesarias.

## Alternativas estudiadas

| Opción | A favor | En contra | Coste (nivel gratuito y qué pasa si se supera) |
|---|---|---|---|
| **A. Servidor Node + SQLite en GitHub Codespaces (solo desarrollo/demo)** | Cero configuración, HTTPS público automático en el puerto expuesto, fichero SQLite local rápido y 0 € sin crear cuentas externas. | El Codespace se detiene por inactividad y no sirve como servidor permanente para una asociación real en producción. | **0 €** dentro de las horas mensuales gratuitas de GitHub Codespaces; si se agotan, habría que pagar por hora de cómputo o cambiar de entorno. |
| **B. Render en la nube (región Frankfurt, UE) + PostgreSQL gestionado (producción)** | Despliegue automático desde Git, HTTPS incluido, cero mantenimiento físico en la sede y cumplimiento directo del RGPD al alojar los datos en la Unión Europea. | En el nivel gratuito la instancia web entra en reposo tras 15 min de inactividad y la base de datos gratuita caduca a los 30 días. | **0 $/mes** inicialmente; como la base de datos gratuita caduca a los 30 días, en producción se pasa al plan básico (**desde 7 $/mes** la BD y **7 $/mes** la instancia sin reposo). |
| **C. Servidor físico propio (*Self-hosted* en el local del club)** | Control físico total del equipo y ausencia de límites de almacenamiento o caducidad impuestos por terceros. | Si se va la luz o cae el router del local la app deja de funcionar; requiere comprar equipo y mantenimiento técnico presencial. | **150 € - 300 €** de compra inicial de hardware más consumo eléctrico y conexión a Internet fija. |

## Decisión

Elegimos **una arquitectura híbrida por fases**: usar **Node + SQLite en GitHub Codespaces** para el desarrollo y las demostraciones del curso (Hitos 1 y 2), y **Render desplegado en la región europea de Frankfurt (Alemania)** con base de datos gestionada de pago básico para la puesta en marcha real en una asociación.

Descartamos usar ya el nivel gratuito de Render en esta fase porque **su base de datos gratuita caduca a los 30 días**, lo que provocaría la pérdida de datos durante el curso y obligaría a gestionar cuentas externas cuando Codespaces ya nos ofrece Node, SQLite y HTTPS público a coste 0 €. Para producción real elegimos Render en Frankfurt porque elimina el mantenimiento físico en la sede y mantiene los datos dentro de la Unión Europea conforme al RGPD.

## Consecuencias

- **Qué ganamos:** David y todo el equipo pueden arrancar el servidor y probar la PWA en móviles reales desde hoy mismo con `npm start` en Codespaces, sin costes ni cuentas extra, manteniendo un modelo de datos relacional compatible con la futura migración a PostgreSQL en Europa.
- **Qué perdemos:** Durante las demostraciones el servidor solo estará activo mientras el Codespace esté encendido, y los datos de prueba en SQLite son locales al entorno de desarrollo.
- **Qué queda más difícil a partir de ahora:** Al pasar a producción en Render (Frankfurt), la asociación deberá asumir el coste fijo mensual del plan básico de base de datos (desde ~7 $/mes) para evitar la caducidad de los 30 días, y el código del servidor deberá separar la capa de acceso a datos para migrar de SQLite a PostgreSQL sin reescribir la lógica.

## Fuentes

1. **Render — Precios y condiciones del nivel gratuito (caducidad de 30 días en bases de datos Free):** [https://render.com/pricing](https://render.com/pricing)
2. **Render — Regiones de despliegue disponibles (Frankfurt, Unión Europea):** [https://docs.render.com/regions](https://docs.render.com/regions)
3. **Agencia Española de Protección de Datos (AEPD) — Transferencias internacionales de datos y RGPD:** [https://www.aepd.es/derechos-y-deberes/cumple-tus-deberes/medidas-de-cumplimiento/transferencias-internacionales](https://www.aepd.es/derechos-y-deberes/cumple-tus-deberes/medidas-de-cumplimiento/transferencias-internacionales)
4. **GitHub Docs — Reenvío de puertos HTTPS públicos en GitHub Codespaces:** [https://docs.github.com/es/codespaces/developing-in-a-codespace/forwarding-ports-in-your-codespace](https://docs.github.com/es/codespaces/developing-in-a-codespace/forwarding-ports-in-your-codespace)

## Uso de inteligencia artificial

Se ha utilizado inteligencia artificial (Gemini) para estructurar el registro de decisión conforme a la plantilla del repositorio, redactar la comparativa técnica de alternativas y contrastar las condiciones del nivel gratuito y regiones de Render con las fuentes oficiales. Todo el contenido ha sido revisado y comprendido por el autor.
