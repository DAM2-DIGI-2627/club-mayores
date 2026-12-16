// Club Mayores · servidor.
// Con Express enseña la carpeta app/ (la PWA) en /app/ y abre la base SQLite.
const path = require('node:path');
const express = require('express');
const { abrirBaseDeDatos } = require('./db');

const PUERTO = Number(process.env.PORT) || 3000;
const CARPETA_APP = path.resolve(__dirname, '..', 'app');

const db = abrirBaseDeDatos();

// Escribir en la base al arrancar: si esto funciona, SQLite funciona.
// Las "?" las rellena SQLite con los valores: nunca se pega texto dentro del SQL.
db.prepare('INSERT INTO arranques (momento) VALUES (?)').run(new Date().toISOString());

const app = express();

// Comprobación: lee de la base cuántas veces se ha arrancado el servidor.
app.get('/api/salud', (req, res) => {
  const { total } = db.prepare('SELECT COUNT(*) AS total FROM arranques').get();
  res.json({ ok: true, arranques: total });
});

// La PWA, en /app/. express.static entrega el fichero que toque (index.html por defecto)
// y no deja salir de la carpeta con rutas como /app/../.
app.use('/app', express.static(CARPETA_APP, {
  setHeaders(res, ficheroServido) {
    // El service worker no se cachea: así el móvil se entera de las versiones nuevas.
    if (path.basename(ficheroServido) === 'sw.js') res.set('Cache-Control', 'no-cache');
  },
}));

// La raíz lleva a la app (quien abra solo la dirección del servidor, aterriza en la PWA).
app.get('/', (req, res) => res.redirect('/app/'));

// 0.0.0.0: necesario en Codespaces para que el reenvío de puertos llegue al servidor.
app.listen(PUERTO, '0.0.0.0', () => {
  console.log(`Club Mayores escuchando en el puerto ${PUERTO} · abre /app/`);
});
