/**
 * @jest-environment node
 */
import { GET } from './route';

async function get(name: string) {
	const res = await GET(
		new Request(`http://localhost/api/sw/EmployeeByName/${name}`),
		{ params: Promise.resolve({ name }) },
	);
	return { status: res.status, body: await res.json() };
}

const luke = {
	eid: '0925',
	firstName: 'Luke',
	lastName: 'Skywalker',
	homeAddress: '3787 Hamill Dr, Tatooine',
	email: 'lskywalker@starwars.com',
};

it('Finds an employee by first and last name', async () => {
	expect(await get('Luke-Skywalker')).toEqual({ status: 200, body: luke });
});

it('Ignores case', async () => {
	expect(await get('luke-skywalker')).toEqual({ status: 200, body: luke });
});

it('Finds names that contain a hyphen', async () => {
	const { status, body } = await get('Obi-Wan-Kenobi');
	expect(status).toBe(200);
	expect(body.eid).toBe('0402');
});

it('Finds an employee with no last name by first name', async () => {
	const { status, body } = await get('Chewbacca');
	expect(status).toBe(200);
	expect(body.eid).toBe('0519');
});

it('Does not match a trailing hyphen', async () => {
	expect((await get('Chewbacca-')).status).toBe(404);
});

it('Does not find employees by EID', async () => {
	expect((await get('0925')).status).toBe(404);
});

it('Returns 404 for an unknown name', async () => {
	expect(await get('Jar-Jar-Binks')).toEqual({
		status: 404,
		body: { error: "No employee found named 'Jar-Jar-Binks'" },
	});
});
