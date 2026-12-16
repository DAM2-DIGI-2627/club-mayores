// Club Mayores · base de datos SQLite en un fichero.
// Usa node:sqlite, que ya viene dentro de Node 24: no hay que instalar nada.
const { DatabaseSync } = require('node:sqlite');
const fs = require('node:fs');
const path = require('node:path');

// El fichero está en server/datos/ y ese .db está en .gitignore: nunca se sube.
const RUTA_DB = process.env.DB_PATH || path.join(__dirname, 'datos', 'club.db');

function abrirBaseDeDatos() {
  fs.mkdirSync(path.dirname(RUTA_DB), { recursive: true }); // crea la carpeta si no existe
  const db = new DatabaseSync(RUTA_DB); // si el fichero no existe, SQLite lo crea

  // Tabla mínima para demostrar que SQLite abre y escribe: apunta cada arranque.
  db.exec(`
    CREATE TABLE IF NOT EXISTS arranques (
      id      INTEGER PRIMARY KEY,
      momento TEXT NOT NULL
    )
  `);
  return db;
}

module.exports = { abrirBaseDeDatos };
