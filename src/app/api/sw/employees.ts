import path from 'node:path';
import { DatabaseSync, type StatementSync } from 'node:sqlite';

export type Employee = {
	eid: string;
	firstName: string;
	lastName: string | null;
	homeAddress: string | null;
	email: string;
};

// Built from `data/employees.sql` by `scripts/build-db.mjs`
const dbFile = path.join(process.cwd(), 'data', 'employees.db');

const selectEmployee = `
	SELECT
		eid,
		first_name AS firstName,
		last_name AS lastName,
		home_address AS homeAddress,
		email
	FROM employees
`;

// Open the database on first use and keep it open for later requests
let statements: { byId: StatementSync; byName: StatementSync } | undefined;
function getStatements() {
	if (!statements) {
		const db = new DatabaseSync(dbFile, { readOnly: true });
		statements = {
			byId: db.prepare(`${selectEmployee} WHERE eid = ?`),
			// Ignoring case, the first and last name joined with a hyphen,
			// or just the first name when there is no last name
			byName: db.prepare(
				`${selectEmployee} WHERE lower(first_name || coalesce('-' || last_name, '')) = lower(?)`,
			),
		};
	}
	return statements;
}

// Find an employee by EID, e.g., '0925'
export function findEmployeeById(eid: string): Employee | undefined {
	return getStatements().byId.get(eid) as Employee | undefined;
}

// Find an employee by first and last name joined with a hyphen,
// e.g., 'Luke-Skywalker'
export function findEmployeeByName(name: string): Employee | undefined {
	return getStatements().byName.get(name) as Employee | undefined;
}
