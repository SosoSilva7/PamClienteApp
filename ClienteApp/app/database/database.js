import * as SQLite from 'expo-sqlite';
import { useEffect } from 'react';

let db;

export async function getDBConnection() {
  if (!db) {
    db = await SQLite.openDatabaseAsync('clientes.db');
  }
  return db;
}

export async function createTable() {
  const database = await getDBConnection();
  await database.execAsync(`
    CREATE TABLE IF NOT EXISTS clientes (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nome TEXT NOT NULL,
      idade INTEGER,
      uf TEXT
    );
  `);
}
// inicializa o banco de dados ao iniciar o app
export async function initDatabase() {
  const database = await getDBConnection();
  await createTable();
}
// export default function useInitDatabase() {
//   useEffect(() => {
//     (async () => {
//       await createTable(); // cria a tabela se não existir
//     })();
//   }, []);
// }
//buscar todos os clientes
export async function getClientes() {
  const database = await getDBConnection();
  return await database.getAllAsync('SELECT * FROM clientes');
}

export async function getClienteById(id) {
  const database = await getDBConnection();
  const results = await database.getAllAsync(  
    'SELECT * FROM clientes WHERE id = ?',
    [id]
  );
  return results.length > 0 ? results[0] : null;
}
export async function addCliente(nome, idade, uf) {
  const database = await getDBConnection();
  await database.runAsync(
    'INSERT INTO clientes (nome, idade, uf) VALUES (?, ?, ?)',
    [nome, idade, uf]
  );
}

  export async function updateCliente(id, nome, idade, uf) {
    const database = await getDBConnection();
    await database.runAsync(
      'UPDATE clientes SET nome = ?, idade = ?, uf = ? WHERE id = ?',
      [nome, idade, uf, id]
    );
  }

  export async function deleteCliente(id) {
    const database = await getDBConnection();
    await database.runAsync(
      'DELETE FROM clientes WHERE id = ?',
      [id]
    );
  }

