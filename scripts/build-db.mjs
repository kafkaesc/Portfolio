// Build data/employees.db from data/employees.sql. Runs before dev, build,
// and tests, so the database file never needs to be committed.

import { readFileSync, rmSync } from 'node:fs';
import { DatabaseSync } from 'node:sqlite';
import { fileURLToPath } from 'node:url';

const sqlFile = fileURLToPath(
	new URL('../data/employees.sql', import.meta.url),
);
const dbFile = fileURLToPath(new URL('../data/employees.db', import.meta.url));

// Start from an empty file so the db always matches employees.sql
rmSync(dbFile, { force: true });
const db = new DatabaseSync(dbFile);
try {
	db.exec(readFileSync(sqlFile, 'utf8'));
} finally {
	db.close();
}

console.log('Built data/employees.db');
