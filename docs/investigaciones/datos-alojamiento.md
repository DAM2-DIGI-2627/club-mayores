# Investigación: Datos y Alojamiento (AE2.1 · Base de la decisión 0002)

**Módulo:** Digitalización aplicada (1665) · 2º DAM  
**Autor / Alumno:** Abel García Núñez  
**Fecha:** 09/12/2026  
**Fichero:** `docs/investigaciones/datos-alojamiento.md`  

---

## La pregunta a responder

**Los socios, las actividades y las cuotas de Club Mayores, ¿dónde se guardan y cuánto cuesta?**

---

## 1. Tecnología habilitadora detrás de la solución

Para que la aplicación web progresiva (PWA) prevista para **Club Mayores** pueda gestionar en tiempo real el censo de socios, las inscripciones a actividades, el control de cuotas y el envío de avisos entre distintos dispositivos de la junta directiva, intervienen las siguientes tecnologías habilitadoras digitales (THD):

* **Computación en la nube (*Cloud Computing* - PaaS):** Permite desplegar y ejecutar el servidor (*backend*) de la aplicación en una infraestructura remota accesible por Internet las 24 horas (como la plataforma **Render**, prevista para el proyecto), evitando que la asociación tenga que comprar, configurar o mantener ordenadores físicos encendidos en el local.
* **Base de datos como servicio (*DBaaS*):** Sistemas de almacenamiento estructurado en la nube (como PostgreSQL gestionado) que guardan de forma persistente y relacional las tablas de socios, actividades, inscripciones y pagos, ofreciendo copias de seguridad, acceso concurrente desde varios dispositivos y control de permisos por rol.

---

## 2. Casos reales de empresas o proyectos que la usan

Según los casos de clientes publicados por **Render**, organizaciones reales utilizan su infraestructura en la nube y bases de datos gestionadas en producción:

1. **Watershed:** Plataforma empresarial de sostenibilidad climática que ejecuta su arquitectura web y bases de datos gestionadas en Render para procesar grandes volúmenes de datos y dar servicio continuo a sus clientes sin dedicar equipos a mantener servidores físicos.
2. **Red Bull:** Utiliza servicios web alojados en Render para desplegar aplicaciones y experiencias digitales interactivas capaces de escalar automáticamente ante picos de tráfico sin gestionar infraestructura propia.

---

## 3. Alternativas evaluadas para Club Mayores

| Criterio | Alternativa A: Servidor y base de datos en la nube con nivel gratuito (Render PaaS / DBaaS) | Alternativa B: Servidor propio local (*Self-hosted* en el local del club) |
| :--- | :--- | :--- |
| **Descripción** | Alojar el backend y la base de datos en la plataforma cloud gestionada **Render** (opción prevista). | Instalar un mini-PC o servidor físico en la sede del club conectado a la red local e Internet. |
| **Coste inicial y mensual** | **0 $/mes** en la capa gratuita (*Free* con 750 horas/mes de instancia web). | **150 € - 300 €** de compra de hardware + consumo eléctrico e Internet fijo. |
| **Ventajas** | Cero mantenimiento de hardware, accesible desde cualquier lugar (sede o domicilio de la junta), despliegue automático desde GitHub y cifrado HTTPS incluido. | Control físico total del equipo y ausencia de suspensiones por inactividad o límites de terceros. |
| **Inconvenientes** | En el plan gratuito de Render el servidor entra en reposo tras 15 minutos sin tráfico (tardando ~30-50 segundos en despertar) y la base de datos gratuita caduca a los 30 días. | Si hay un corte de luz o falla el router del local la PWA deja de funcionar; requiere mantenimiento técnico presencial y gestión manual de backups y seguridad. |

### ¿Qué pasa si se supera el nivel gratuito?
* **En el alojamiento del servidor web (Render):** El nivel gratuito incluye **750 horas de ejecución al mes** por espacio de trabajo y 100 GB de ancho de banda, pero el servicio se suspende tras 15 minutos de inactividad. Si se superan las horas gratuitas al tener varios servicios activos o se necesita disponibilidad inmediata sin tiempos de espera al abrir la app, es necesario pasar al plan *Starter* de pago (**7 $/mes** más uso de cómputo).
* **En la base de datos gestionada (PostgreSQL en Render):** El plan gratuito ofrece **1 GB de almacenamiento** y **expira a los 30 días** si no se actualiza a un plan de pago, momento en el que la base de datos queda inaccesible y posteriormente se elimina. Para mantener los datos de forma permanente en producción es necesario pasar al plan *Basic* de base de datos (desde **7 $/mes**). Aunque el volumen de datos de Club Mayores (unos cientos de socios, cuotas y actividades en formato texto) apenas ocupará unas decenas de megabytes, este coste mínimo de mantenimiento es el que garantiza la continuidad del servicio.

---

## 4. Ubicación de los servidores e implicaciones legales

### País y ubicación del servidor
En la configuración prevista en **Render**, la región por defecto de despliegue es **Oregón (Estados Unidos)** (*US West - Oregon*), aunque la plataforma dispone también de regiones en **Europa (Frankfurt, Alemania)**, Singapur y otras zonas de EE. UU.

### Relación con las exigencias legales (`datos-personales.md`)
Tal y como recoge la investigación de Luis Eduardo en `docs/investigaciones/datos-personales.md`, la aplicación tratará datos personales de las personas socias agrupados en categorías como **identificación y contacto** (nombre, apellidos, teléfono, dirección), **condición de socio** (alta, participación), **inscripciones**, **pagos y gastos** (cuotas abonadas, recibos) y **comunicaciones** (mensajes y avisos), pudiendo existir incluso datos especialmente sensibles (salud o discapacidad asociada a una actividad).

Alojar estos datos en un servidor situado en **Oregón (Estados Unidos)** tiene implicaciones directas bajo el **Reglamento General de Protección de Datos (RGPD)** y la **Ley Orgánica 3/2018 (LOPDGDD)**:

1. **Transferencia Internacional de Datos:** Al encontrarse el servidor fuera del Espacio Económico Europeo (EEE), guardar allí los datos de los socios constituye una transferencia internacional de datos. Para que sea conforme al RGPD, es necesario que exista una decisión de adecuación —como el **Marco de Privacidad de Datos UE-EE. UU. (*EU-U.S. Data Privacy Framework*)** aprobado por la Comisión Europea— o garantías adecuadas mediante **Cláusulas Contractuales Tipo (SCC)**, tal como exige la Agencia Española de Protección de Datos (AEPD).
2. **Contrato de Encargado del Tratamiento (DPA):** Render actúa como encargado del tratamiento (*Data Processor*) y ofrece en su documentación legal un **Data Processing Addendum (DPA)** que incorpora las Cláusulas Contractuales Tipo de la UE y medidas técnicas de cifrado en tránsito y en reposo, el cual debe formalizarse por la asociación.
3. **Deber de información y transparencia:** Como indica `datos-personales.md`, antes o en el momento de recoger los datos se debe informar claramente a las personas socias sobre quién es el responsable del tratamiento, con qué finalidad y base jurídica se tratan y **dónde se alojan o si existen transferencias internacionales**.
4. **Minimización, control de acceso y copias de seguridad:** Para cumplir con los principios básicos señalados en `datos-personales.md`, la base de datos debe almacenar únicamente los datos estrictamente necesarios, restringir el acceso mediante **cuentas individuales y permisos por rol** (Presidencia, Secretaría y Tesorería) y disponer de **copias de seguridad cifradas** (facilitando el ejercicio de los derechos de acceso, rectificación y supresión, así como la notificación a la AEPD en menos de 72 horas ante cualquier brecha de seguridad).
5. **Uso de la región europea de Render en producción:** Dado que Render cuenta con centros de datos en **Frankfurt (Alemania / Unión Europea)**, seleccionar esta región en el despliegue definitivo evita realizar transferencias internacionales de datos fuera del EEE y simplifica el cumplimiento normativo de la asociación.

---

## Recomendación

Para **Club Mayores** recomiendo la **Alternativa A (Render en la nube)** desplegada en la **región europea de Frankfurt** y pasando al plan básico de pago para la base de datos cuando entre en producción (unos 7 $/mes), porque evita el mantenimiento técnico y los riesgos de caída eléctrica de un servidor local en la sede, garantiza la persistencia de los datos y cumple directamente con el RGPD al mantener la información dentro de la Unión Europea.

---

## Fuentes

1. **Render — Precios y planes de instancias y PostgreSQL:** [https://render.com/pricing](https://render.com/pricing)
2. **Render — Documentación oficial sobre regiones disponibles (Oregón y Frankfurt UE):** [https://docs.render.com/regions](https://docs.render.com/regions)
3. **Render — Contrato de Encargado del Tratamiento (DPA) y privacidad:** [https://render.com/dpa](https://render.com/dpa)
4. **Render — Casos de éxito de clientes reales (Watershed, Red Bull):** [https://render.com/customers](https://render.com/customers)
5. **Agencia Española de Protección de Datos (AEPD) — Transferencias internacionales de datos:** [https://www.aepd.es/derechos-y-deberes/cumple-tus-deberes/medidas-de-cumplimiento/transferencias-internacionales](https://www.aepd.es/derechos-y-deberes/cumple-tus-deberes/medidas-de-cumplimiento/transferencias-internacionales)
6. **Comisión Europea — Marco de Privacidad de Datos UE-EE. UU. (*EU-U.S. Data Privacy Framework*):** [https://commission.europa.eu/law/law-topic/data-protection/international-dimension-data-protection/eu-us-data-transfers_en](https://commission.europa.eu/law/law-topic/data-protection/international-dimension-data-protection/eu-us-data-transfers_en)

---

## Declaración de Uso de Inteligencia Artificial

Se ha utilizado inteligencia artificial (Gemini) como herramienta de apoyo para estructurar el documento en formato Markdown, contrastar la documentación técnica y legal de Render y relacionar la ubicación geográfica del servidor con las exigencias normativas recogidas en `datos-personales.md`. Todo el contenido ha sido revisado, adaptado al contexto real de Club Mayores y comprendido íntegramente por el autor.
