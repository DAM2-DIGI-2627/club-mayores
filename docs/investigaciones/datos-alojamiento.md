# Investigación: Datos y Alojamiento (AE2.1 · Base de la decisión 0002)

**Módulo:** Digitalización aplicada (1665) · 2º DAM  
**Autor / Alumno:** Abel García Núñez  
**Fecha:** 09/12/2026  
**Fichero:** `docs/investigaciones/datos-alojamiento.md`  

---

## La pregunta a responder

**Los socios, las actividades y las cuotas de Club Mayores, ¿dónde se guardan y cuánto cuesta?** La app de David es una PWA y, como él mismo escribe, necesita un servidor para las altas y los avisos.

---

## 1. Tecnología habilitadora detrás de la solución

Para que la aplicación web progresiva (PWA) de **Club Mayores** pueda gestionar en tiempo real el censo de socios, las inscripciones a actividades, el control de cuotas y el envío de avisos entre distintos dispositivos de la junta directiva, intervienen las siguientes tecnologías habilitadoras digitales (THD):

* **Computación en la nube (*Cloud Computing* - PaaS):** Permite desplegar y ejecutar el servidor (*backend*) de la aplicación en una infraestructura remota accesible por Internet las 24 horas (en este caso, mediante alojamiento web/PaaS en **redime.com**), evitando que la asociación tenga que comprar, configurar o mantener ordenadores físicos encendidos en el local.
* **Base de datos como servicio (*DBaaS* / *BaaS*):** Sistemas de almacenamiento estructurado en la nube (como PostgreSQL gestionado, Supabase o Firebase) que guardan de forma persistente y relacional las tablas de socios, actividades, inscripciones y pagos, ofreciendo copias de seguridad automáticas, acceso concurrente desde varios dispositivos y control de permisos por rol.

---

## 2. Casos reales de empresas o proyectos que la usan

1. **Clupik (España):** Plataforma de gestión integral para clubes deportivos y asociaciones sin ánimo de lucro que emplea computación en la nube y bases de datos gestionadas para administrar el censo de socios, el cobro de cuotas periódicas, las inscripciones a eventos y el envío de notificaciones a través de aplicaciones web y móviles.
2. **Wallapop (España):** Utiliza infraestructuras en la nube (AWS) y bases de datos como servicio para almacenar millones de perfiles de usuario, gestionar transacciones y enviar notificaciones en tiempo real, escalando automáticamente su capacidad según la demanda sin mantener servidores físicos propios.

---

## 3. Alternativas evaluadas para Club Mayores

| Criterio | Alternativa A: Servidor y base de datos en la nube con nivel gratuito (PaaS / DBaaS) | Alternativa B: Servidor propio local (*Self-hosted* en el local del club) |
| :--- | :--- | :--- |
| **Descripción** | Alojar el backend y la base de datos en un proveedor cloud (como redime.com / Render / Supabase). | Instalar un mini-PC o servidor físico en la sede del club conectado a la red local e Internet. |
| **Coste inicial y mensual** | **0 €/mes** en la capa gratuita inicial. | **150 € - 300 €** de compra de hardware + consumo eléctrico e Internet fijo. |
| **Ventajas** | Cero mantenimiento de hardware, acceso desde cualquier lugar (sede o domicilio de la junta), copias de seguridad automatizadas y despliegue rápido. | Control físico total del equipo y ausencia de cuotas o límites impuestos por terceros. |
| **Inconvenientes** | Dependencia del proveedor, restricciones de recursos en el plan gratuito (posible latencia tras inactividad) y ubicación geográfica de los datos según el plan. | Si hay un corte de luz o falla el router del local la PWA deja de funcionar; requiere mantenimiento técnico presencial y gestión manual de backups y seguridad. |

### ¿Qué pasa si se supera el nivel gratuito?
* **En el alojamiento del servidor (PaaS):** Si se superan las horas de ejecución gratuitas al mes, el ancho de banda o se necesita evitar que el servidor entre en modo reposo tras unos minutos de inactividad (lo que provoca esperas de 30-50 segundos al abrir la app), es necesario pasar a un plan de pago básico (entre **5 € y 15 €/mes**).
* **En la base de datos gestionada (DBaaS):** Si se excede el límite gratuito de almacenamiento (habitualmente entre 500 MB y 1 GB) o el número máximo de lecturas/escrituras simultáneas, el proveedor puede bloquear temporalmente nuevas inserciones o exigir el paso a un plan superior (alrededor de **15 € - 25 €/mes**). Dado que Club Mayores maneja principalmente datos de texto (nombres, cuotas, fechas e inscripciones de unos cientos de socios), el volumen ocupado apenas alcanzará unas pocas decenas de megabytes, por lo que es muy improbable superar el nivel gratuito a corto o medio plazo.

---

## 4. Ubicación de los servidores e implicaciones legales

### País y ubicación del servidor
El servidor utilizado por el proyecto a través de **redime.com** se encuentra alojado físicamente en **Oregón (Estados Unidos)**.

### Relación con las exigencias legales (`datos-personales.md`)
Tal y como recoge la investigación de Luis Eduardo en `docs/investigaciones/datos-personales.md`, la aplicación tratará datos personales de las personas socias agrupados en categorías como **identificación y contacto** (nombre, apellidos, teléfono, dirección), **condición de socio** (alta, participación), **inscripciones**, **pagos y gastos** (cuotas abonadas, recibos) y **comunicaciones** (mensajes y avisos), pudiendo existir incluso datos especialmente sensibles (salud o discapacidad asociada a una actividad).

El hecho de almacenar estos datos en un servidor situado en **Oregón (Estados Unidos)** tiene implicaciones directas bajo el **Reglamento General de Protección de Datos (RGPD)** y la **Ley Orgánica 3/2018 (LOPDGDD)**:

1. **Transferencia Internacional de Datos:** Al encontrarse el servidor fuera del Espacio Económico Europeo (EEE), guardar allí los datos de los socios constituye una transferencia internacional de datos. Para que sea legal conforme al RGPD, la asociación debe verificar que el proveedor de alojamiento y su infraestructura en EE. UU. estén adheridos al **Marco de Privacidad de Datos UE-EE. UU. (*EU-U.S. Data Privacy Framework*)** o cuenten con **Cláusulas Contractuales Tipo (SCC)** aprobadas por la Comisión Europea.
2. **Deber de información y transparencia:** Como indica `datos-personales.md`, antes o en el momento de recoger los datos se debe informar claramente a las personas socias sobre quién es el responsable del tratamiento, con qué finalidad y base jurídica se tratan y **a quién se comunican o dónde se alojan** (indicando explícitamente en la política de privacidad la existencia de dicha transferencia internacional).
3. **Contrato de Encargado del Tratamiento (DPA):** El proveedor de alojamiento actúa como encargado del tratamiento, por lo que la junta directiva debe aceptar y conservar el correspondiente contrato de encargo de tratamiento que garantice la confidencialidad y el cifrado de la información.
4. **Minimización, control de acceso y copias de seguridad:** Para cumplir con los principios básicos y los cambios prácticos señalados en `datos-personales.md`, la base de datos alojada en el servidor debe almacenar únicamente los datos estrictamente necesarios, evitar el almacenamiento de datos sensibles sin base jurídica reforzada, restringir el acceso mediante **cuentas individuales y permisos por rol** (Presidencia, Secretaría y Tesorería) y disponer de **copias de seguridad cifradas** (facilitando además el ejercicio de los derechos de acceso, rectificación y supresión, y la notificación a la AEPD en menos de 72 horas ante cualquier brecha de seguridad).
5. **Recomendación técnica para producción:** Aunque en fase de desarrollo el servidor en Oregón es funcional, de cara a la puesta en marcha real para la asociación se recomienda migrar o seleccionar una región de alojamiento ubicada dentro de la **Unión Europea** (por ejemplo, Frankfurt, París o Irlanda) siempre que el proveedor lo permita, simplificando así el cumplimiento normativo y evitando transferencias internacionales innecesarias.

---

## 5. Declaración de Uso de Inteligencia Artificial

Se ha utilizado inteligencia artificial (Gemini) como herramienta de apoyo para estructurar el documento en formato Markdown, contrastar las implicaciones técnicas y económicas de los modelos de alojamiento en la nube y relacionar la ubicación geográfica del servidor con los requisitos legales recogidos en `datos-personales.md`. Todo el contenido ha sido revisado, adaptado al contexto real de Club Mayores y comprendido íntegramente por el autor.
