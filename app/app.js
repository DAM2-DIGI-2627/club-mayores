// Club Mayores · comportamiento de la pantalla de bienvenida.

document.addEventListener('DOMContentLoaded', () => {
  const boton = document.getElementById('boton-apuntarse');
  const mensaje = document.getElementById('mensaje');

  boton.addEventListener('click', () => {
    // Se escribe en la zona aria-live: el lector de pantalla lo lee en voz alta.
    mensaje.textContent = '¡Apuntado! De momento es una prueba: todavía no se guarda nada.';
  });
});

// Registro del service worker con ruta relativa: la web vive en /club-mayores/app/,
// no en la raíz del dominio.
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch((error) => {
      console.error('No se pudo registrar el service worker:', error);
    });
  });
}
