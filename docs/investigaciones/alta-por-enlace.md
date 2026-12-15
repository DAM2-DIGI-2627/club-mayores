# AE2.1 – Alta de una socia mediante un enlace de WhatsApp sin contraseña

**Proyecto:** Club Mayores  
**Caso analizado:** alta de una socia de 78 años  
**Archivo:** `alta-por-enlace.md`

## 1. Objetivo y funcionamiento

El objetivo es permitir que una persona se incorpore a la asociación sin tener que crear una contraseña ni completar un proceso complicado.

La junta genera una invitación individual y la envía por WhatsApp. La socia abre el enlace desde su móvil, consulta la información de la asociación y completa un formulario sencillo con los datos necesarios para el alta.

El sistema valida la invitación y, si es correcta, crea la cuenta y la vincula a la asociación correspondiente.

Este sistema se conoce como autenticación o acceso sin contraseña (*passwordless*). En lugar de recordar una contraseña, la persona utiliza un elemento temporal que demuestra que dispone del enlace recibido.

## 2. Tecnología que hay detrás

El enlace contiene un **token**, es decir, una cadena aleatoria y difícil de adivinar que identifica una invitación.

El funcionamiento propuesto sería:

1. Una persona autorizada solicita crear una invitación.
2. El servidor genera un token aleatorio y lo asocia a una invitación pendiente.
3. Se crea un enlace HTTPS que contiene ese token.
4. La junta lo comparte con la socia mediante WhatsApp.
5. La socia abre el enlace y completa el formulario.
6. El servidor comprueba que el token existe, no ha caducado y no se ha utilizado.
7. Si todo es correcto, registra el alta y marca la invitación como utilizada.

El token debe ser suficientemente largo, impredecible, de un solo uso y tener una fecha de caducidad. Es recomendable guardar en la base de datos su hash, en lugar del token original, para reducir el impacto si alguien accede a los datos almacenados.

También es importante no consumir la invitación simplemente al abrir la página: algunas aplicaciones pueden revisar los enlaces automáticamente. Debe marcarse como utilizada cuando la persona confirma el alta.

WhatsApp facilita la entrega del enlace, pero no demuestra por sí solo la identidad legal de quien lo abre. Si la asociación necesita comprobar quién es la persona, deberá realizar una verificación adicional.

## 3. Ejemplos reales de aplicaciones

**Medium**

Medium permite acceder sin contraseña mediante un código enviado al correo electrónico o un enlace de acceso. Su documentación indica que el código de acceso caduca a los 20 minutos y el enlace a las dos horas; ambos son de un solo uso. Es un ejemplo real de autenticación sin contraseña.  
Fuente: [Medium – Sign in to Medium](https://help.medium.com/hc/en-us/articles/115004915268-Sign-in-to-Medium).

**Slack**

Slack permite acceder mediante un código de confirmación enviado al correo, una passkey o una cuenta de Google o Apple, según la configuración disponible. Es un ejemplo de aplicación que ofrece distintos métodos para evitar depender únicamente de una contraseña.  
Fuente: [Slack – Sign in to Slack](https://slack.com/help/articles/212681477-Sign-in-to-Slack).

## 4. Alternativas posibles

| Método | Ventajas | Inconvenientes |
|---|---|---|
| Enlace de invitación de un solo uso | Muy sencillo: basta con pulsar el enlace recibido. | Si otra persona obtiene el enlace, podría utilizarlo antes que la destinataria. |
| Código OTP de 6 cifras | Se puede introducir manualmente y permite comprobar que la persona tiene acceso al canal donde recibe el código. | Hay que copiarlo correctamente y puede resultar más difícil para algunas personas. Debe limitarse el número de intentos. |
| Acceso con Google | Evita crear una contraseña nueva si la persona ya utiliza una cuenta de Google. | Obliga a disponer de esa cuenta, elegirla y aceptar el proceso de autorización. |

El acceso con Google suele implementarse mediante OAuth 2.0 y OpenID Connect. La aplicación recibe y valida un token de identidad emitido por Google, siguiendo el protocolo correspondiente.

## 5. Recomendación para Club Mayores

La opción más adecuada para el primer hito es el **enlace individual de invitación enviado por WhatsApp**.

La razón principal es la facilidad de uso: la socia no necesita recordar una contraseña, copiar un código ni configurar una cuenta externa. Solo debe abrir el enlace y completar un formulario claro.

Medidas recomendadas:

- Generar un token aleatorio y diferente para cada invitación.
- Utilizar HTTPS para proteger la comunicación.
- Establecer una caducidad de 48 horas.
- Permitir un único uso por invitación.
- Guardar el hash del token y no el token original.
- Comprobar la validez en el servidor antes de crear el alta.
- Limitar los intentos y registrar los errores relevantes.
- Mostrar mensajes claros si el enlace ha caducado o ya se ha utilizado.
- Ofrecer una alternativa de ayuda presencial o telefónica si la persona tiene dificultades.

La invitación debe ser enviada por una persona autorizada y no debe publicarse en grupos abiertos. Si se reenvía, la asociación debe poder revocarla y generar otra.

## 6. Pruebas y conclusión

Para comprobar el funcionamiento del primer hito se deberían realizar, como mínimo, estas pruebas:

1. Abrir una invitación válida desde un segundo móvil y completar el alta.
2. Intentar utilizar de nuevo el mismo enlace: el sistema debe rechazarlo.
3. Abrir un enlace caducado: debe mostrarse un mensaje comprensible.
4. Modificar el token: el sistema debe rechazar la invitación.
5. Abrir el enlace sin completar el formulario y comprobar que no se consume automáticamente.

La solución recomendada es sencilla para la socia y permite a la asociación controlar las invitaciones. Sin embargo, el enlace funciona como una credencial temporal: quien lo tenga podría utilizarlo. Por eso debe tratarse como información privada y combinarse con controles de seguridad.

**Fuentes consultadas**

1. [OWASP – Forgot Password Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Forgot_Password_Cheat_Sheet.html). Recomendaciones sobre tokens seguros, caducidad, uso único y almacenamiento.
2. [Firebase – Autenticación mediante enlace de correo electrónico](https://firebase.google.com/docs/auth/web/email-link-auth?hl=es). Documentación técnica sobre autenticación sin contraseña y uso de enlaces seguros.
3. [Medium – Sign in to Medium](https://help.medium.com/hc/en-us/articles/115004915268-Sign-in-to-Medium). Ejemplo real de códigos y enlaces de acceso de un solo uso.
4. [Slack – Sign in to Slack](https://slack.com/help/articles/212681477-Sign-in-to-Slack). Ejemplo real de acceso mediante código, passkey o cuenta externa.
5. [Google – OpenID Connect](https://developers.google.com/identity/openid-connect/openid-connect). Documentación oficial del acceso mediante una cuenta de Google.

**Uso de inteligencia artificial**

Se ha utilizado ChatGPT para organizar la investigación, explicar los conceptos técnicos y comparar los métodos de acceso. Las fuentes enlazadas se han consultado para contrastar la información. La recomendación final se ha redactado teniendo en cuenta las necesidades del proyecto Club Mayores.